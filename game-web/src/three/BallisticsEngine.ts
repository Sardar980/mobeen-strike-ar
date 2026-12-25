// Mobeen Strike AR v8.0.0 — Authoritative Camera-Ray Ballistics, Wall Occlusion & Anatomical Hitbox Engine
// Created by Sardar Mobeen — Mobeen Digital Solutions

import * as THREE from 'three';

export interface SimpleAabbCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  maxY: number;
}

export type HitZone = 'head' | 'torso' | 'limb';

export interface AnatomicalHitResult {
  hit: boolean;
  zone: HitZone;
  damageMultiplier: number;
  distance: number;
  hitPoint: THREE.Vector3;
}

/**
 * Exact ray-vs-AABB slab intersection across all solid map/building colliders.
 * Returns the nearest distance along the ray where a solid wall/building blocks the shot,
 * or maxDist if line-of-sight is completely clear.
 */
export function raycastColliders(
  origin: THREE.Vector3,
  dir: THREE.Vector3,
  maxDist: number,
  colliders: SimpleAabbCollider[]
): number {
  let closest = maxDist;
  const invX = Math.abs(dir.x) > 1e-6 ? 1 / dir.x : 1e9;
  const invY = Math.abs(dir.y) > 1e-6 ? 1 / dir.y : 1e9;
  const invZ = Math.abs(dir.z) > 1e-6 ? 1 / dir.z : 1e9;

  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    const t1 = (c.minX - origin.x) * invX;
    const t2 = (c.maxX - origin.x) * invX;
    const t3 = (0 - origin.y) * invY;
    const t4 = (c.maxY - origin.y) * invY;
    const t5 = (c.minZ - origin.z) * invZ;
    const t6 = (c.maxZ - origin.z) * invZ;

    const tmin = Math.max(Math.min(t1, t2), Math.min(t3, t4), Math.min(t5, t6));
    const tmax = Math.min(Math.max(t1, t2), Math.max(t3, t4), Math.max(t5, t6));
    if (tmax >= 0 && tmin <= tmax && tmin > 0.12 && tmin < closest) {
      closest = tmin;
    }
  }
  return closest;
}

/**
 * Checks whether a line of sight between two 3D points is completely unobstructed by solid walls/buildings.
 */
export function hasLineOfSight(
  from: THREE.Vector3,
  to: THREE.Vector3,
  colliders: SimpleAabbCollider[]
): boolean {
  const delta = to.clone().sub(from);
  const dist = delta.length();
  if (dist < 0.2) return true;
  const dir = delta.divideScalar(dist);
  const wallDist = raycastColliders(from, dir, dist, colliders);
  return wallDist >= dist - 0.35;
}

function raySphereDistance(
  origin: THREE.Vector3,
  dir: THREE.Vector3,
  center: THREE.Vector3,
  radius: number
): number | null {
  const ocX = origin.x - center.x;
  const ocY = origin.y - center.y;
  const ocZ = origin.z - center.z;
  const b = ocX * dir.x + ocY * dir.y + ocZ * dir.z;
  const c = ocX * ocX + ocY * ocY + ocZ * ocZ - radius * radius;
  const disc = b * b - c;
  if (disc < 0) return null;
  const sqrtD = Math.sqrt(disc);
  const t0 = -b - sqrtD;
  if (t0 > 0.15) return t0;
  const t1 = -b + sqrtD;
  if (t1 > 0.15) return t1;
  return null;
}

/**
 * Forward-only anatomical hitbox intersection test (never registers hits behind camera!).
 * - Human operators: Head (2.0x), Torso (1.0x), Arms/Legs (0.75x)
 * - Military UAVs & Drones: Sensor Core (1.85x), Airframe Hull (1.0x)
 */
export function raycastAnatomicalHitbox(
  origin: THREE.Vector3,
  dir: THREE.Vector3,
  maxDist: number,
  entityPos: THREE.Vector3,
  isHuman: boolean,
  hitRadius: number
): AnatomicalHitResult | null {
  if (isHuman) {
    const headCenter = new THREE.Vector3(entityPos.x, entityPos.y + 1.66, entityPos.z);
    const chestCenter = new THREE.Vector3(entityPos.x, entityPos.y + 1.24, entityPos.z);
    const pelvisCenter = new THREE.Vector3(entityPos.x, entityPos.y + 0.92, entityPos.z);
    const legsCenter = new THREE.Vector3(entityPos.x, entityPos.y + 0.45, entityPos.z);

    // 1. Headshot precision check first (highest priority, tight anatomical sphere)
    const tHead = raySphereDistance(origin, dir, headCenter, 0.23);
    if (tHead !== null && tHead <= maxDist) {
      return {
        hit: true,
        zone: 'head',
        damageMultiplier: 2.0,
        distance: tHead,
        hitPoint: origin.clone().addScaledVector(dir, tHead),
      };
    }

    // 2. Torso / upper & lower chest
    const tChest = raySphereDistance(origin, dir, chestCenter, 0.36);
    const tPelvis = raySphereDistance(origin, dir, pelvisCenter, 0.34);
    const tTorso =
      tChest !== null && tPelvis !== null ? Math.min(tChest, tPelvis) : tChest !== null ? tChest : tPelvis;
    if (tTorso !== null && tTorso <= maxDist) {
      return {
        hit: true,
        zone: 'torso',
        damageMultiplier: 1.0,
        distance: tTorso,
        hitPoint: origin.clone().addScaledVector(dir, tTorso),
      };
    }

    // 3. Arms / legs
    const tLegs = raySphereDistance(origin, dir, legsCenter, 0.36);
    if (tLegs !== null && tLegs <= maxDist) {
      return {
        hit: true,
        zone: 'limb',
        damageMultiplier: 0.75,
        distance: tLegs,
        hitPoint: origin.clone().addScaledVector(dir, tLegs),
      };
    }
    return null;
  }

  // Military UAV / Drone: tight sensor core precision + full airframe hull
  const tCore = raySphereDistance(origin, dir, entityPos, Math.max(0.24, hitRadius * 0.44));
  if (tCore !== null && tCore <= maxDist) {
    return {
      hit: true,
      zone: 'head',
      damageMultiplier: 1.85,
      distance: tCore,
      hitPoint: origin.clone().addScaledVector(dir, tCore),
    };
  }
  const tHull = raySphereDistance(origin, dir, entityPos, Math.max(0.42, hitRadius));
  if (tHull !== null && tHull <= maxDist) {
    return {
      hit: true,
      zone: 'torso',
      damageMultiplier: 1.0,
      distance: tHull,
      hitPoint: origin.clone().addScaledVector(dir, tHull),
    };
  }
  return null;
}

/**
 * Computes exact converging direction vector from the 3D weapon muzzle to the camera-ray impact point.
 * Eliminates sideways/parallax bullet drift completely!
 */
export function computeMuzzleToTargetDir(muzzleWorld: THREE.Vector3, targetPoint: THREE.Vector3): THREE.Vector3 {
  const delta = targetPoint.clone().sub(muzzleWorld);
  if (delta.lengthSq() < 1e-4) return new THREE.Vector3(0, 0, -1);
  return delta.normalize();
}

/**
 * Anti-spawn-camp TDM respawn selector: chooses the spawn point with maximum clearance from all enemy positions.
 */
export function selectAntiSpawnCampPoint(
  spawns: Array<[number, number]>,
  enemyPositions: Array<{ x: number; z: number }>
): [number, number] {
  if (spawns.length === 0) return [0, 14];
  if (enemyPositions.length === 0) return spawns[Math.floor(Math.random() * spawns.length)];

  let best = spawns[0];
  let bestMinDist = -1;
  for (const sp of spawns) {
    let minD = Infinity;
    for (const ep of enemyPositions) {
      const d = Math.hypot(sp[0] - ep.x, sp[1] - ep.z);
      if (d < minD) minD = d;
    }
    if (minD > bestMinDist) {
      bestMinDist = minD;
      best = sp;
    }
  }
  return best;
}
