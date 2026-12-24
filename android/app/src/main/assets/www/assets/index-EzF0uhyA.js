var pu=Object.defineProperty;var mu=(s,e,t)=>e in s?pu(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var F=(s,e,t)=>mu(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();class gu{constructor(){F(this,"ctx",null);F(this,"masterVolume",.8);F(this,"sfxVolume",.85);F(this,"musicVolume",.35);F(this,"musicTimer",null);F(this,"musicStep",0)}configure(e,t,i){this.masterVolume=Math.max(0,Math.min(1,e)),this.sfxVolume=Math.max(0,Math.min(1,t)),this.musicVolume=Math.max(0,Math.min(1,i))}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}gain(){return this.masterVolume*this.sfxVolume}playWeaponFire(e){const t=this.ensureContext(),i=this.gain();if(!t||i<=.01)return;const n=t.currentTime,r=t.createOscillator(),a=t.createGain();switch(r.connect(a),a.connect(t.destination),e){case"pistol":r.type="triangle",r.frequency.setValueAtTime(920,n),r.frequency.exponentialRampToValueAtTime(240,n+.09),a.gain.setValueAtTime(.24*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.1),r.start(n),r.stop(n+.11);break;case"rifle":r.type="sawtooth",r.frequency.setValueAtTime(680,n),r.frequency.exponentialRampToValueAtTime(160,n+.12),a.gain.setValueAtTime(.22*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.13),r.start(n),r.stop(n+.14);break;case"smg":r.type="square",r.frequency.setValueAtTime(1150,n),r.frequency.exponentialRampToValueAtTime(380,n+.06),a.gain.setValueAtTime(.15*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.065),r.start(n),r.stop(n+.07);break;case"shotgun":r.type="sawtooth",r.frequency.setValueAtTime(310,n),r.frequency.exponentialRampToValueAtTime(55,n+.22),a.gain.setValueAtTime(.36*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.23),r.start(n),r.stop(n+.24);break;case"sniper":r.type="sine",r.frequency.setValueAtTime(1680,n),r.frequency.exponentialRampToValueAtTime(210,n+.24),a.gain.setValueAtTime(.32*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.26),r.start(n),r.stop(n+.27);break;case"cannon":r.type="sawtooth",r.frequency.setValueAtTime(220,n),r.frequency.exponentialRampToValueAtTime(42,n+.34),a.gain.setValueAtTime(.42*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.36),r.start(n),r.stop(n+.37);break;case"dual":r.type="triangle",r.frequency.setValueAtTime(1080,n),r.frequency.exponentialRampToValueAtTime(320,n+.075),a.gain.setValueAtTime(.2*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),r.start(n),r.stop(n+.09);break}}playHit(e){const t=this.ensureContext(),i=this.gain();if(!t||i<=.01)return;const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.connect(a),a.connect(t.destination),r.type="sine",r.frequency.setValueAtTime(e?1560:980,n),r.frequency.exponentialRampToValueAtTime(e?2200:1220,n+.07),a.gain.setValueAtTime(.22*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.085),r.start(n),r.stop(n+.09)}playKill(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime;[520,780,1040].forEach((n,r)=>{const a=e.createOscillator(),o=e.createGain();a.connect(o),o.connect(e.destination),a.type="triangle",a.frequency.setValueAtTime(n,i+r*.055),o.gain.setValueAtTime(.18*t,i+r*.055),o.gain.exponentialRampToValueAtTime(.001,i+r*.055+.14),a.start(i+r*.055),a.stop(i+r*.055+.15)})}playReload(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type="sine",n.frequency.setValueAtTime(280,i),n.frequency.linearRampToValueAtTime(760,i+.25),r.gain.setValueAtTime(.16*t,i),r.gain.exponentialRampToValueAtTime(.001,i+.28),n.start(i),n.stop(i+.3)}playAbility(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type="sine",n.frequency.setValueAtTime(420,i),n.frequency.exponentialRampToValueAtTime(1280,i+.26),r.gain.setValueAtTime(.24*t,i),r.gain.exponentialRampToValueAtTime(.001,i+.3),n.start(i),n.stop(i+.32)}playDamage(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type="sawtooth",n.frequency.setValueAtTime(160,i),n.frequency.exponentialRampToValueAtTime(70,i+.18),r.gain.setValueAtTime(.28*t,i),r.gain.exponentialRampToValueAtTime(.001,i+.2),n.start(i),n.stop(i+.21)}playUiClick(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type="sine",n.frequency.setValueAtTime(720,i),n.frequency.exponentialRampToValueAtTime(980,i+.035),r.gain.setValueAtTime(.09*t,i),r.gain.exponentialRampToValueAtTime(.001,i+.045),n.start(i),n.stop(i+.05)}playStartupChord(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime;[130.81,196,261.63,329.63,523.25].forEach((n,r)=>{const a=e.createOscillator(),o=e.createGain();a.connect(o),o.connect(e.destination),a.type=r<2?"sawtooth":"triangle",a.frequency.setValueAtTime(n,i+r*.06),o.gain.setValueAtTime(.001,i+r*.06),o.gain.linearRampToValueAtTime(.09*t,i+r*.06+.14),o.gain.exponentialRampToValueAtTime(8e-4,i+r*.06+1.15),a.start(i+r*.06),a.stop(i+r*.06+1.2)})}startAmbientPulse(){if(this.musicTimer!==null)return;const e=[110,130.81,146.83,164.81,146.83,130.81];this.musicTimer=window.setInterval(()=>{const t=this.masterVolume*this.musicVolume;if(t<=.02||!this.ctx||this.ctx.state!=="running")return;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.connect(r),r.connect(this.ctx.destination),n.type="sine",n.frequency.setValueAtTime(e[this.musicStep%e.length],i),r.gain.setValueAtTime(.04*t,i),r.gain.exponentialRampToValueAtTime(5e-4,i+.55),n.start(i),n.stop(i+.58),this.musicStep++},700)}stopAmbientPulse(){this.musicTimer!==null&&(clearInterval(this.musicTimer),this.musicTimer=null)}}const Ct=new gu,vu="modulepreload",_u=function(s,e){return new URL(s,e).href},vl={},is=function(e,t,i){let n=Promise.resolve();if(t&&t.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");n=Promise.allSettled(t.map(c=>{if(c=_u(c,i),c in vl)return;vl[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!i)for(let g=a.length-1;g>=0;g--){const v=a[g];if(v.href===c&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":vu,d||(p.as="script"),p.crossOrigin="",p.href=c,l&&p.setAttribute("nonce",l),document.head.appendChild(p),d)return new Promise((g,v)=>{p.addEventListener("load",g),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return n.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},yu=s=>{let e;return s?e=s:typeof fetch>"u"?e=(...t)=>is(async()=>{const{default:i}=await Promise.resolve().then(()=>ms);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)};class zo extends Error{constructor(e,t="FunctionsError",i){super(e),this.name=t,this.context=i}}class bu extends zo{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class xu extends zo{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class Su extends zo{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var Na;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(Na||(Na={}));var wu=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};class Mu{constructor(e,{headers:t={},customFetch:i,region:n=Na.Any}={}){this.url=e,this.headers=t,this.region=n,this.fetch=yu(i)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var i;return wu(this,void 0,void 0,function*(){try{const{headers:n,method:r,body:a}=t;let o={},{region:l}=t;l||(l=this.region),l&&l!=="any"&&(o["x-region"]=l);let c;a&&(n&&!Object.prototype.hasOwnProperty.call(n,"Content-Type")||!n)&&(typeof Blob<"u"&&a instanceof Blob||a instanceof ArrayBuffer?(o["Content-Type"]="application/octet-stream",c=a):typeof a=="string"?(o["Content-Type"]="text/plain",c=a):typeof FormData<"u"&&a instanceof FormData?c=a:(o["Content-Type"]="application/json",c=JSON.stringify(a)));const d=yield this.fetch(`${this.url}/${e}`,{method:r||"POST",headers:Object.assign(Object.assign(Object.assign({},o),this.headers),n),body:c}).catch(g=>{throw new bu(g)}),u=d.headers.get("x-relay-error");if(u&&u==="true")throw new xu(d);if(!d.ok)throw new Su(d);let h=((i=d.headers.get("Content-Type"))!==null&&i!==void 0?i:"text/plain").split(";")[0].trim(),p;return h==="application/json"?p=yield d.json():h==="application/octet-stream"?p=yield d.blob():h==="text/event-stream"?p=d:h==="multipart/form-data"?p=yield d.formData():p=yield d.text(),{data:p,error:null}}catch(n){return{data:null,error:n}}})}}function Eu(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}function Au(s){if(s.__esModule)return s;var e=s.default;if(typeof e=="function"){var t=function i(){return this instanceof i?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};t.prototype=e.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(s).forEach(function(i){var n=Object.getOwnPropertyDescriptor(s,i);Object.defineProperty(t,i,n.get?n:{enumerable:!0,get:function(){return s[i]}})}),t}var wt={},An={},Tn={},Rn={},Cn={},Pn={},Tu=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},ns=Tu();const Ru=ns.fetch,nd=ns.fetch.bind(ns),sd=ns.Headers,Cu=ns.Request,Pu=ns.Response,ms=Object.freeze(Object.defineProperty({__proto__:null,Headers:sd,Request:Cu,Response:Pu,default:nd,fetch:Ru},Symbol.toStringTag,{value:"Module"})),Lu=Au(ms);var Xs={},_l;function rd(){if(_l)return Xs;_l=1,Object.defineProperty(Xs,"__esModule",{value:!0});class s extends Error{constructor(t){super(t.message),this.name="PostgrestError",this.details=t.details,this.hint=t.hint,this.code=t.code}}return Xs.default=s,Xs}var yl;function ad(){if(yl)return Pn;yl=1;var s=Pn&&Pn.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(Pn,"__esModule",{value:!0});const e=s(Lu),t=s(rd());class i{constructor(r){this.shouldThrowOnError=!1,this.method=r.method,this.url=r.url,this.headers=r.headers,this.schema=r.schema,this.body=r.body,this.shouldThrowOnError=r.shouldThrowOnError,this.signal=r.signal,this.isMaybeSingle=r.isMaybeSingle,r.fetch?this.fetch=r.fetch:typeof fetch>"u"?this.fetch=e.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(r,a){return this.headers=Object.assign({},this.headers),this.headers[r]=a,this}then(r,a){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),this.method!=="GET"&&this.method!=="HEAD"&&(this.headers["Content-Type"]="application/json");const o=this.fetch;let l=o(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async c=>{var d,u,h;let p=null,g=null,v=null,m=c.status,f=c.statusText;if(c.ok){if(this.method!=="HEAD"){const R=await c.text();R===""||(this.headers.Accept==="text/csv"||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?g=R:g=JSON.parse(R))}const S=(d=this.headers.Prefer)===null||d===void 0?void 0:d.match(/count=(exact|planned|estimated)/),_=(u=c.headers.get("content-range"))===null||u===void 0?void 0:u.split("/");S&&_&&_.length>1&&(v=parseInt(_[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(g)&&(g.length>1?(p={code:"PGRST116",details:`Results contain ${g.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},g=null,v=null,m=406,f="Not Acceptable"):g.length===1?g=g[0]:g=null)}else{const S=await c.text();try{p=JSON.parse(S),Array.isArray(p)&&c.status===404&&(g=[],p=null,m=200,f="OK")}catch{c.status===404&&S===""?(m=204,f="No Content"):p={message:S}}if(p&&this.isMaybeSingle&&(!((h=p?.details)===null||h===void 0)&&h.includes("0 rows"))&&(p=null,m=200,f="OK"),p&&this.shouldThrowOnError)throw new t.default(p)}return{error:p,data:g,count:v,status:m,statusText:f}});return this.shouldThrowOnError||(l=l.catch(c=>{var d,u,h;return{error:{message:`${(d=c?.name)!==null&&d!==void 0?d:"FetchError"}: ${c?.message}`,details:`${(u=c?.stack)!==null&&u!==void 0?u:""}`,hint:"",code:`${(h=c?.code)!==null&&h!==void 0?h:""}`},data:null,count:null,status:0,statusText:""}})),l.then(r,a)}returns(){return this}overrideTypes(){return this}}return Pn.default=i,Pn}var bl;function od(){if(bl)return Cn;bl=1;var s=Cn&&Cn.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Cn,"__esModule",{value:!0});const e=s(ad());class t extends e.default{select(n){let r=!1;const a=(n??"*").split("").map(o=>/\s/.test(o)&&!r?"":(o==='"'&&(r=!r),o)).join("");return this.url.searchParams.set("select",a),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(n,{ascending:r=!0,nullsFirst:a,foreignTable:o,referencedTable:l=o}={}){const c=l?`${l}.order`:"order",d=this.url.searchParams.get(c);return this.url.searchParams.set(c,`${d?`${d},`:""}${n}.${r?"asc":"desc"}${a===void 0?"":a?".nullsfirst":".nullslast"}`),this}limit(n,{foreignTable:r,referencedTable:a=r}={}){const o=typeof a>"u"?"limit":`${a}.limit`;return this.url.searchParams.set(o,`${n}`),this}range(n,r,{foreignTable:a,referencedTable:o=a}={}){const l=typeof o>"u"?"offset":`${o}.offset`,c=typeof o>"u"?"limit":`${o}.limit`;return this.url.searchParams.set(l,`${n}`),this.url.searchParams.set(c,`${r-n+1}`),this}abortSignal(n){return this.signal=n,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return this.method==="GET"?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:n=!1,verbose:r=!1,settings:a=!1,buffers:o=!1,wal:l=!1,format:c="text"}={}){var d;const u=[n?"analyze":null,r?"verbose":null,a?"settings":null,o?"buffers":null,l?"wal":null].filter(Boolean).join("|"),h=(d=this.headers.Accept)!==null&&d!==void 0?d:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${c}; for="${h}"; options=${u};`,c==="json"?this:this}rollback(){var n;return((n=this.headers.Prefer)!==null&&n!==void 0?n:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}}return Cn.default=t,Cn}var xl;function $o(){if(xl)return Rn;xl=1;var s=Rn&&Rn.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Rn,"__esModule",{value:!0});const e=s(od());class t extends e.default{eq(n,r){return this.url.searchParams.append(n,`eq.${r}`),this}neq(n,r){return this.url.searchParams.append(n,`neq.${r}`),this}gt(n,r){return this.url.searchParams.append(n,`gt.${r}`),this}gte(n,r){return this.url.searchParams.append(n,`gte.${r}`),this}lt(n,r){return this.url.searchParams.append(n,`lt.${r}`),this}lte(n,r){return this.url.searchParams.append(n,`lte.${r}`),this}like(n,r){return this.url.searchParams.append(n,`like.${r}`),this}likeAllOf(n,r){return this.url.searchParams.append(n,`like(all).{${r.join(",")}}`),this}likeAnyOf(n,r){return this.url.searchParams.append(n,`like(any).{${r.join(",")}}`),this}ilike(n,r){return this.url.searchParams.append(n,`ilike.${r}`),this}ilikeAllOf(n,r){return this.url.searchParams.append(n,`ilike(all).{${r.join(",")}}`),this}ilikeAnyOf(n,r){return this.url.searchParams.append(n,`ilike(any).{${r.join(",")}}`),this}is(n,r){return this.url.searchParams.append(n,`is.${r}`),this}in(n,r){const a=Array.from(new Set(r)).map(o=>typeof o=="string"&&new RegExp("[,()]").test(o)?`"${o}"`:`${o}`).join(",");return this.url.searchParams.append(n,`in.(${a})`),this}contains(n,r){return typeof r=="string"?this.url.searchParams.append(n,`cs.${r}`):Array.isArray(r)?this.url.searchParams.append(n,`cs.{${r.join(",")}}`):this.url.searchParams.append(n,`cs.${JSON.stringify(r)}`),this}containedBy(n,r){return typeof r=="string"?this.url.searchParams.append(n,`cd.${r}`):Array.isArray(r)?this.url.searchParams.append(n,`cd.{${r.join(",")}}`):this.url.searchParams.append(n,`cd.${JSON.stringify(r)}`),this}rangeGt(n,r){return this.url.searchParams.append(n,`sr.${r}`),this}rangeGte(n,r){return this.url.searchParams.append(n,`nxl.${r}`),this}rangeLt(n,r){return this.url.searchParams.append(n,`sl.${r}`),this}rangeLte(n,r){return this.url.searchParams.append(n,`nxr.${r}`),this}rangeAdjacent(n,r){return this.url.searchParams.append(n,`adj.${r}`),this}overlaps(n,r){return typeof r=="string"?this.url.searchParams.append(n,`ov.${r}`):this.url.searchParams.append(n,`ov.{${r.join(",")}}`),this}textSearch(n,r,{config:a,type:o}={}){let l="";o==="plain"?l="pl":o==="phrase"?l="ph":o==="websearch"&&(l="w");const c=a===void 0?"":`(${a})`;return this.url.searchParams.append(n,`${l}fts${c}.${r}`),this}match(n){return Object.entries(n).forEach(([r,a])=>{this.url.searchParams.append(r,`eq.${a}`)}),this}not(n,r,a){return this.url.searchParams.append(n,`not.${r}.${a}`),this}or(n,{foreignTable:r,referencedTable:a=r}={}){const o=a?`${a}.or`:"or";return this.url.searchParams.append(o,`(${n})`),this}filter(n,r,a){return this.url.searchParams.append(n,`${r}.${a}`),this}}return Rn.default=t,Rn}var Sl;function ld(){if(Sl)return Tn;Sl=1;var s=Tn&&Tn.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Tn,"__esModule",{value:!0});const e=s($o());class t{constructor(n,{headers:r={},schema:a,fetch:o}){this.url=n,this.headers=r,this.schema=a,this.fetch=o}select(n,{head:r=!1,count:a}={}){const o=r?"HEAD":"GET";let l=!1;const c=(n??"*").split("").map(d=>/\s/.test(d)&&!l?"":(d==='"'&&(l=!l),d)).join("");return this.url.searchParams.set("select",c),a&&(this.headers.Prefer=`count=${a}`),new e.default({method:o,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(n,{count:r,defaultToNull:a=!0}={}){const o="POST",l=[];if(this.headers.Prefer&&l.push(this.headers.Prefer),r&&l.push(`count=${r}`),a||l.push("missing=default"),this.headers.Prefer=l.join(","),Array.isArray(n)){const c=n.reduce((d,u)=>d.concat(Object.keys(u)),[]);if(c.length>0){const d=[...new Set(c)].map(u=>`"${u}"`);this.url.searchParams.set("columns",d.join(","))}}return new e.default({method:o,url:this.url,headers:this.headers,schema:this.schema,body:n,fetch:this.fetch,allowEmpty:!1})}upsert(n,{onConflict:r,ignoreDuplicates:a=!1,count:o,defaultToNull:l=!0}={}){const c="POST",d=[`resolution=${a?"ignore":"merge"}-duplicates`];if(r!==void 0&&this.url.searchParams.set("on_conflict",r),this.headers.Prefer&&d.push(this.headers.Prefer),o&&d.push(`count=${o}`),l||d.push("missing=default"),this.headers.Prefer=d.join(","),Array.isArray(n)){const u=n.reduce((h,p)=>h.concat(Object.keys(p)),[]);if(u.length>0){const h=[...new Set(u)].map(p=>`"${p}"`);this.url.searchParams.set("columns",h.join(","))}}return new e.default({method:c,url:this.url,headers:this.headers,schema:this.schema,body:n,fetch:this.fetch,allowEmpty:!1})}update(n,{count:r}={}){const a="PATCH",o=[];return this.headers.Prefer&&o.push(this.headers.Prefer),r&&o.push(`count=${r}`),this.headers.Prefer=o.join(","),new e.default({method:a,url:this.url,headers:this.headers,schema:this.schema,body:n,fetch:this.fetch,allowEmpty:!1})}delete({count:n}={}){const r="DELETE",a=[];return n&&a.push(`count=${n}`),this.headers.Prefer&&a.unshift(this.headers.Prefer),this.headers.Prefer=a.join(","),new e.default({method:r,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}}return Tn.default=t,Tn}var ys={},bs={},wl;function Iu(){return wl||(wl=1,Object.defineProperty(bs,"__esModule",{value:!0}),bs.version=void 0,bs.version="0.0.0-automated"),bs}var Ml;function Du(){if(Ml)return ys;Ml=1,Object.defineProperty(ys,"__esModule",{value:!0}),ys.DEFAULT_HEADERS=void 0;const s=Iu();return ys.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${s.version}`},ys}var El;function ku(){if(El)return An;El=1;var s=An&&An.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(An,"__esModule",{value:!0});const e=s(ld()),t=s($o()),i=Du();class n{constructor(a,{headers:o={},schema:l,fetch:c}={}){this.url=a,this.headers=Object.assign(Object.assign({},i.DEFAULT_HEADERS),o),this.schemaName=l,this.fetch=c}from(a){const o=new URL(`${this.url}/${a}`);return new e.default(o,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(a){return new n(this.url,{headers:this.headers,schema:a,fetch:this.fetch})}rpc(a,o={},{head:l=!1,get:c=!1,count:d}={}){let u;const h=new URL(`${this.url}/rpc/${a}`);let p;l||c?(u=l?"HEAD":"GET",Object.entries(o).filter(([v,m])=>m!==void 0).map(([v,m])=>[v,Array.isArray(m)?`{${m.join(",")}}`:`${m}`]).forEach(([v,m])=>{h.searchParams.append(v,m)})):(u="POST",p=o);const g=Object.assign({},this.headers);return d&&(g.Prefer=`count=${d}`),new t.default({method:u,url:h,headers:g,schema:this.schemaName,body:p,fetch:this.fetch,allowEmpty:!1})}}return An.default=n,An}var Al;function Uu(){if(Al)return wt;Al=1;var s=wt&&wt.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(wt,"__esModule",{value:!0}),wt.PostgrestError=wt.PostgrestBuilder=wt.PostgrestTransformBuilder=wt.PostgrestFilterBuilder=wt.PostgrestQueryBuilder=wt.PostgrestClient=void 0;const e=s(ku());wt.PostgrestClient=e.default;const t=s(ld());wt.PostgrestQueryBuilder=t.default;const i=s($o());wt.PostgrestFilterBuilder=i.default;const n=s(od());wt.PostgrestTransformBuilder=n.default;const r=s(ad());wt.PostgrestBuilder=r.default;const a=s(rd());return wt.PostgrestError=a.default,wt.default={PostgrestClient:e.default,PostgrestQueryBuilder:t.default,PostgrestFilterBuilder:i.default,PostgrestTransformBuilder:n.default,PostgrestBuilder:r.default,PostgrestError:a.default},wt}var Nu=Uu();const Ou=Eu(Nu),{PostgrestClient:Fu,PostgrestQueryBuilder:o0,PostgrestFilterBuilder:l0,PostgrestTransformBuilder:c0,PostgrestBuilder:d0,PostgrestError:u0}=Ou,Bu="2.11.2",zu={"X-Client-Info":`realtime-js/${Bu}`},$u="1.0.0",cd=1e4,Hu=1e3;var Zn;(function(s){s[s.connecting=0]="connecting",s[s.open=1]="open",s[s.closing=2]="closing",s[s.closed=3]="closed"})(Zn||(Zn={}));var Zt;(function(s){s.closed="closed",s.errored="errored",s.joined="joined",s.joining="joining",s.leaving="leaving"})(Zt||(Zt={}));var hi;(function(s){s.close="phx_close",s.error="phx_error",s.join="phx_join",s.reply="phx_reply",s.leave="phx_leave",s.access_token="access_token"})(hi||(hi={}));var Oa;(function(s){s.websocket="websocket"})(Oa||(Oa={}));var mn;(function(s){s.Connecting="connecting",s.Open="open",s.Closing="closing",s.Closed="closed"})(mn||(mn={}));class Vu{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{})}_binaryDecode(e){const t=new DataView(e),i=new TextDecoder;return this._decodeBroadcast(e,t,i)}_decodeBroadcast(e,t,i){const n=t.getUint8(1),r=t.getUint8(2);let a=this.HEADER_LENGTH+2;const o=i.decode(e.slice(a,a+n));a=a+n;const l=i.decode(e.slice(a,a+r));a=a+r;const c=JSON.parse(i.decode(e.slice(a,e.byteLength)));return{ref:null,topic:o,event:l,payload:c}}}class dd{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}}var lt;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(lt||(lt={}));const Tl=(s,e,t={})=>{var i;const n=(i=t.skipTypes)!==null&&i!==void 0?i:[];return Object.keys(e).reduce((r,a)=>(r[a]=Gu(a,s,e,n),r),{})},Gu=(s,e,t,i)=>{const n=e.find(o=>o.name===s),r=n?.type,a=t[s];return r&&!i.includes(r)?ud(r,a):Fa(a)},ud=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return Xu(e,t)}switch(s){case lt.bool:return qu(e);case lt.float4:case lt.float8:case lt.int2:case lt.int4:case lt.int8:case lt.numeric:case lt.oid:return Wu(e);case lt.json:case lt.jsonb:return ju(e);case lt.timestamp:return Yu(e);case lt.abstime:case lt.date:case lt.daterange:case lt.int4range:case lt.int8range:case lt.money:case lt.reltime:case lt.text:case lt.time:case lt.timestamptz:case lt.timetz:case lt.tsrange:case lt.tstzrange:return Fa(e);default:return Fa(e)}},Fa=s=>s,qu=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},Wu=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},ju=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch(e){return console.log(`JSON parse error: ${e}`),s}return s},Xu=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,i=s[t];if(s[0]==="{"&&i==="}"){let r;const a=s.slice(1,t);try{r=JSON.parse("["+a+"]")}catch{r=a?a.split(","):[]}return r.map(o=>ud(e,o))}return s},Yu=s=>typeof s=="string"?s.replace(" ","T"):s,hd=s=>{let e=s;return e=e.replace(/^ws/i,"http"),e=e.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),e.replace(/\/+$/,"")};class Xr{constructor(e,t,i={},n=cd){this.channel=e,this.event=t,this.payload=i,this.timeout=n,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var i;return this._hasReceived(e)&&t((i=this.receivedResp)===null||i===void 0?void 0:i.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);const e=t=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)};this.channel._on(this.refEvent,{},e),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter(i=>i.status===e).forEach(i=>i.callback(t))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}}var Rl;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(Rl||(Rl={}));class Is{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};const i=t?.events||{state:"presence_state",diff:"presence_diff"};this.channel._on(i.state,{},n=>{const{onJoin:r,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel._joinRef(),this.state=Is.syncState(this.state,n,r,a),this.pendingDiffs.forEach(l=>{this.state=Is.syncDiff(this.state,l,r,a)}),this.pendingDiffs=[],o()}),this.channel._on(i.diff,{},n=>{const{onJoin:r,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(n):(this.state=Is.syncDiff(this.state,n,r,a),o())}),this.onJoin((n,r,a)=>{this.channel._trigger("presence",{event:"join",key:n,currentPresences:r,newPresences:a})}),this.onLeave((n,r,a)=>{this.channel._trigger("presence",{event:"leave",key:n,currentPresences:r,leftPresences:a})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(e,t,i,n){const r=this.cloneDeep(e),a=this.transformState(t),o={},l={};return this.map(r,(c,d)=>{a[c]||(l[c]=d)}),this.map(a,(c,d)=>{const u=r[c];if(u){const h=d.map(m=>m.presence_ref),p=u.map(m=>m.presence_ref),g=d.filter(m=>p.indexOf(m.presence_ref)<0),v=u.filter(m=>h.indexOf(m.presence_ref)<0);g.length>0&&(o[c]=g),v.length>0&&(l[c]=v)}else o[c]=d}),this.syncDiff(r,{joins:o,leaves:l},i,n)}static syncDiff(e,t,i,n){const{joins:r,leaves:a}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return i||(i=()=>{}),n||(n=()=>{}),this.map(r,(o,l)=>{var c;const d=(c=e[o])!==null&&c!==void 0?c:[];if(e[o]=this.cloneDeep(l),d.length>0){const u=e[o].map(p=>p.presence_ref),h=d.filter(p=>u.indexOf(p.presence_ref)<0);e[o].unshift(...h)}i(o,d,l)}),this.map(a,(o,l)=>{let c=e[o];if(!c)return;const d=l.map(u=>u.presence_ref);c=c.filter(u=>d.indexOf(u.presence_ref)<0),e[o]=c,n(o,c,l),c.length===0&&delete e[o]}),e}static map(e,t){return Object.getOwnPropertyNames(e).map(i=>t(i,e[i]))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,i)=>{const n=e[i];return"metas"in n?t[i]=n.metas.map(r=>(r.presence_ref=r.phx_ref,delete r.phx_ref,delete r.phx_ref_prev,r)):t[i]=n,t},{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}}var Cl;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(Cl||(Cl={}));var Pl;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(Pl||(Pl={}));var Li;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(Li||(Li={}));class Ho{constructor(e,t={config:{}},i){this.topic=e,this.params=t,this.socket=i,this.bindings={},this.state=Zt.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new Xr(this,hi.join,this.params,this.timeout),this.rejoinTimer=new dd(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=Zt.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(n=>n.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=Zt.closed,this.socket._remove(this)}),this._onError(n=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,n),this.state=Zt.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=Zt.errored,this.rejoinTimer.scheduleTimeout())}),this._on(hi.reply,{},(n,r)=>{this._trigger(this._replyEventName(r),n)}),this.presence=new Is(this),this.broadcastEndpointURL=hd(this.socket.endPoint)+"/api/broadcast",this.private=this.params.config.private||!1}subscribe(e,t=this.timeout){var i,n;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{const{config:{broadcast:r,presence:a,private:o}}=this.params;this._onError(d=>e?.(Li.CHANNEL_ERROR,d)),this._onClose(()=>e?.(Li.CLOSED));const l={},c={broadcast:r,presence:a,postgres_changes:(n=(i=this.bindings.postgres_changes)===null||i===void 0?void 0:i.map(d=>d.filter))!==null&&n!==void 0?n:[],private:o};this.socket.accessTokenValue&&(l.access_token=this.socket.accessTokenValue),this.updateJoinPayload(Object.assign({config:c},l)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",async({postgres_changes:d})=>{var u;if(this.socket.setAuth(),d===void 0){e?.(Li.SUBSCRIBED);return}else{const h=this.bindings.postgres_changes,p=(u=h?.length)!==null&&u!==void 0?u:0,g=[];for(let v=0;v<p;v++){const m=h[v],{filter:{event:f,schema:y,table:S,filter:_}}=m,R=d&&d[v];if(R&&R.event===f&&R.schema===y&&R.table===S&&R.filter===_)g.push(Object.assign(Object.assign({},m),{id:R.id}));else{this.unsubscribe(),e?.(Li.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=g,e&&e(Li.SUBSCRIBED);return}}).receive("error",d=>{e?.(Li.CHANNEL_ERROR,new Error(JSON.stringify(Object.values(d).join(", ")||"error")))}).receive("timeout",()=>{e?.(Li.TIMED_OUT)})}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,i){return this._on(e,t,i)}async send(e,t={}){var i,n;if(!this._canPush()&&e.type==="broadcast"){const{event:r,payload:a}=e,l={method:"POST",headers:{Authorization:this.socket.accessTokenValue?`Bearer ${this.socket.accessTokenValue}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:r,payload:a,private:this.private}]})};try{const c=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(i=t.timeout)!==null&&i!==void 0?i:this.timeout);return await((n=c.body)===null||n===void 0?void 0:n.cancel()),c.ok?"ok":"error"}catch(c){return c.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var a,o,l;const c=this._push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((l=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||l===void 0)&&l.ack)&&r("ok"),c.receive("ok",()=>r("ok")),c.receive("error",()=>r("error")),c.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=Zt.leaving;const t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(hi.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise(i=>{const n=new Xr(this,hi.leave,{},e);n.receive("ok",()=>{t(),i("ok")}).receive("timeout",()=>{t(),i("timed out")}).receive("error",()=>{i("error")}),n.send(),this._canPush()||n.trigger("ok",{})})}async _fetchWithTimeout(e,t,i){const n=new AbortController,r=setTimeout(()=>n.abort(),i),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:n.signal}));return clearTimeout(r),a}_push(e,t,i=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let n=new Xr(this,e,t,i);return this._canPush()?n.send():(n.startTimeout(),this.pushBuffer.push(n)),n}_onMessage(e,t,i){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,i){var n,r;const a=e.toLocaleLowerCase(),{close:o,error:l,leave:c,join:d}=hi;if(i&&[o,l,c,d].indexOf(a)>=0&&i!==this._joinRef())return;let h=this._onMessage(a,t,i);if(t&&!h)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(a)?(n=this.bindings.postgres_changes)===null||n===void 0||n.filter(p=>{var g,v,m;return((g=p.filter)===null||g===void 0?void 0:g.event)==="*"||((m=(v=p.filter)===null||v===void 0?void 0:v.event)===null||m===void 0?void 0:m.toLocaleLowerCase())===a}).map(p=>p.callback(h,i)):(r=this.bindings[a])===null||r===void 0||r.filter(p=>{var g,v,m,f,y,S;if(["broadcast","presence","postgres_changes"].includes(a))if("id"in p){const _=p.id,R=(g=p.filter)===null||g===void 0?void 0:g.event;return _&&((v=t.ids)===null||v===void 0?void 0:v.includes(_))&&(R==="*"||R?.toLocaleLowerCase()===((m=t.data)===null||m===void 0?void 0:m.type.toLocaleLowerCase()))}else{const _=(y=(f=p?.filter)===null||f===void 0?void 0:f.event)===null||y===void 0?void 0:y.toLocaleLowerCase();return _==="*"||_===((S=t?.event)===null||S===void 0?void 0:S.toLocaleLowerCase())}else return p.type.toLocaleLowerCase()===a}).map(p=>{if(typeof h=="object"&&"ids"in h){const g=h.data,{schema:v,table:m,commit_timestamp:f,type:y,errors:S}=g;h=Object.assign(Object.assign({},{schema:v,table:m,commit_timestamp:f,eventType:y,new:{},old:{},errors:S}),this._getPayloadRecords(g))}p.callback(h,i)})}_isClosed(){return this.state===Zt.closed}_isJoined(){return this.state===Zt.joined}_isJoining(){return this.state===Zt.joining}_isLeaving(){return this.state===Zt.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,i){const n=e.toLocaleLowerCase(),r={type:n,filter:t,callback:i};return this.bindings[n]?this.bindings[n].push(r):this.bindings[n]=[r],this}_off(e,t){const i=e.toLocaleLowerCase();return this.bindings[i]=this.bindings[i].filter(n=>{var r;return!(((r=n.type)===null||r===void 0?void 0:r.toLocaleLowerCase())===i&&Ho.isEqual(n.filter,t))}),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const i in e)if(e[i]!==t[i])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(hi.close,{},e)}_onError(e){this._on(hi.error,{},t=>e(t))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=Zt.joining,this.joinPush.resend(e))}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=Tl(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=Tl(e.columns,e.old_record)),t}}const Ku=()=>{},Ju=typeof WebSocket<"u",Zu=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class Qu{constructor(e,t){var i;this.accessTokenValue=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=zu,this.params={},this.timeout=cd,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=Ku,this.conn=null,this.sendBuffer=[],this.serializer=new Vu,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.accessToken=null,this._resolveFetch=r=>{let a;return r?a=r:typeof fetch>"u"?a=(...o)=>is(async()=>{const{default:l}=await Promise.resolve().then(()=>ms);return{default:l}},void 0,import.meta.url).then(({default:l})=>l(...o)):a=fetch,(...o)=>a(...o)},this.endPoint=`${e}/${Oa.websocket}`,this.httpEndpoint=hd(e),t?.transport?this.transport=t.transport:this.transport=null,t?.params&&(this.params=t.params),t?.headers&&(this.headers=Object.assign(Object.assign({},this.headers),t.headers)),t?.timeout&&(this.timeout=t.timeout),t?.logger&&(this.logger=t.logger),t?.heartbeatIntervalMs&&(this.heartbeatIntervalMs=t.heartbeatIntervalMs);const n=(i=t?.params)===null||i===void 0?void 0:i.apikey;if(n&&(this.accessTokenValue=n,this.apiKey=n),this.reconnectAfterMs=t?.reconnectAfterMs?t.reconnectAfterMs:r=>[1e3,2e3,5e3,1e4][r-1]||1e4,this.encode=t?.encode?t.encode:(r,a)=>a(JSON.stringify(r)),this.decode=t?.decode?t.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new dd(async()=>{this.disconnect(),this.connect()},this.reconnectAfterMs),this.fetch=this._resolveFetch(t?.fetch),t?.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.worker=t?.worker||!1,this.workerUrl=t?.workerUrl}this.accessToken=t?.accessToken||null}connect(){if(!this.conn){if(this.transport){this.conn=new this.transport(this.endpointURL(),void 0,{headers:this.headers});return}if(Ju){this.conn=new WebSocket(this.endpointURL()),this.setupConnection();return}this.conn=new eh(this.endpointURL(),void 0,{close:()=>{this.conn=null}}),is(async()=>{const{default:e}=await import("./browser-C-6Mc3Y-.js").then(t=>t.b);return{default:e}},[],import.meta.url).then(({default:e})=>{this.conn=new e(this.endpointURL(),void 0,{headers:this.headers}),this.setupConnection()})}}endpointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:$u}))}disconnect(e,t){this.conn&&(this.conn.onclose=function(){},e?this.conn.close(e,t??""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){const e=await Promise.all(this.channels.map(t=>t.unsubscribe()));return this.disconnect(),e}log(e,t,i){this.logger(e,t,i)}connectionState(){switch(this.conn&&this.conn.readyState){case Zn.connecting:return mn.Connecting;case Zn.open:return mn.Open;case Zn.closing:return mn.Closing;default:return mn.Closed}}isConnected(){return this.connectionState()===mn.Open}channel(e,t={config:{}}){const i=new Ho(`realtime:${e}`,t,this);return this.channels.push(i),i}push(e){const{topic:t,event:i,payload:n,ref:r}=e,a=()=>{this.encode(e,o=>{var l;(l=this.conn)===null||l===void 0||l.send(o)})};this.log("push",`${t} ${i} (${r})`,n),this.isConnected()?a():this.sendBuffer.push(a)}async setAuth(e=null){let t=e||this.accessToken&&await this.accessToken()||this.accessTokenValue;if(t){let i=null;try{i=JSON.parse(atob(t.split(".")[1]))}catch{}if(i&&i.exp&&!(Math.floor(Date.now()/1e3)-i.exp<0))return this.log("auth",`InvalidJWTToken: Invalid value for JWT claim "exp" with value ${i.exp}`),Promise.reject(`InvalidJWTToken: Invalid value for JWT claim "exp" with value ${i.exp}`);this.accessTokenValue=t,this.channels.forEach(n=>{t&&n.updateJoinPayload({access_token:t}),n.joinedOnce&&n._isJoined()&&n._push(hi.access_token,{access_token:t})})}}async sendHeartbeat(){var e;if(this.isConnected()){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),(e=this.conn)===null||e===void 0||e.close(Hu,"hearbeat timeout");return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth()}}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find(i=>i.topic===e&&(i._isJoined()||i._isJoining()));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter(t=>t._joinRef()!==e._joinRef())}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_onConnMessage(e){this.decode(e.data,t=>{let{topic:i,event:n,payload:r,ref:a}=t;a&&a===this.pendingHeartbeatRef&&(this.pendingHeartbeatRef=null),this.log("receive",`${r.status||""} ${i} ${n} ${a&&"("+a+")"||""}`,r),this.channels.filter(o=>o._isMember(i)).forEach(o=>o._trigger(n,r,a)),this.stateChangeCallbacks.message.forEach(o=>o(t))})}async _onConnOpen(){if(this.log("transport",`connected to ${this.endpointURL()}`),this.flushSendBuffer(),this.reconnectTimer.reset(),!this.worker)this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this.sendHeartbeat(),this.heartbeatIntervalMs);else{this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this.workerRef.terminate()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}this.stateChangeCallbacks.open.forEach(e=>e())}_onConnClose(e){this.log("transport","close",e),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach(t=>t(e))}_onConnError(e){this.log("transport",e.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach(t=>t(e))}_triggerChanError(){this.channels.forEach(e=>e._trigger(hi.error))}_appendParams(e,t){if(Object.keys(t).length===0)return e;const i=e.match(/\?/)?"&":"?",n=new URLSearchParams(t);return`${e}${i}${n}`}_workerObjectUrl(e){let t;if(e)t=e;else{const i=new Blob([Zu],{type:"application/javascript"});t=URL.createObjectURL(i)}return t}}class eh{constructor(e,t,i){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=Zn.connecting,this.send=()=>{},this.url=null,this.url=e,this.close=i.close}}class Vo extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}}function Et(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}class th extends Vo{constructor(e,t){super(e),this.name="StorageApiError",this.status=t}toJSON(){return{name:this.name,message:this.message,status:this.status}}}class Ba extends Vo{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}}var ih=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};const fd=s=>{let e;return s?e=s:typeof fetch>"u"?e=(...t)=>is(async()=>{const{default:i}=await Promise.resolve().then(()=>ms);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)},nh=()=>ih(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield is(()=>Promise.resolve().then(()=>ms),void 0,import.meta.url)).Response:Response}),za=s=>{if(Array.isArray(s))return s.map(t=>za(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,i])=>{const n=t.replace(/([-_][a-z])/gi,r=>r.toUpperCase().replace(/[-_]/g,""));e[n]=za(i)}),e};var wn=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};const Yr=s=>s.msg||s.message||s.error_description||s.error||JSON.stringify(s),sh=(s,e,t)=>wn(void 0,void 0,void 0,function*(){const i=yield nh();s instanceof i&&!t?.noResolveJson?s.json().then(n=>{e(new th(Yr(n),s.status||500))}).catch(n=>{e(new Ba(Yr(n),n))}):e(new Ba(Yr(s),s))}),rh=(s,e,t,i)=>{const n={method:s,headers:e?.headers||{}};return s==="GET"?n:(n.headers=Object.assign({"Content-Type":"application/json"},e?.headers),i&&(n.body=JSON.stringify(i)),Object.assign(Object.assign({},n),t))};function zs(s,e,t,i,n,r){return wn(this,void 0,void 0,function*(){return new Promise((a,o)=>{s(t,rh(e,i,n,r)).then(l=>{if(!l.ok)throw l;return i?.noResolveJson?l:l.json()}).then(l=>a(l)).catch(l=>sh(l,o,i))})})}function Pr(s,e,t,i){return wn(this,void 0,void 0,function*(){return zs(s,"GET",e,t,i)})}function ji(s,e,t,i,n){return wn(this,void 0,void 0,function*(){return zs(s,"POST",e,i,n,t)})}function ah(s,e,t,i,n){return wn(this,void 0,void 0,function*(){return zs(s,"PUT",e,i,n,t)})}function oh(s,e,t,i){return wn(this,void 0,void 0,function*(){return zs(s,"HEAD",e,Object.assign(Object.assign({},t),{noResolveJson:!0}),i)})}function pd(s,e,t,i,n){return wn(this,void 0,void 0,function*(){return zs(s,"DELETE",e,i,n,t)})}var Ht=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};const lh={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Ll={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};class ch{constructor(e,t={},i,n){this.url=e,this.headers=t,this.bucketId=i,this.fetch=fd(n)}uploadOrUpdate(e,t,i,n){return Ht(this,void 0,void 0,function*(){try{let r;const a=Object.assign(Object.assign({},Ll),n);let o=Object.assign(Object.assign({},this.headers),e==="POST"&&{"x-upsert":String(a.upsert)});const l=a.metadata;typeof Blob<"u"&&i instanceof Blob?(r=new FormData,r.append("cacheControl",a.cacheControl),l&&r.append("metadata",this.encodeMetadata(l)),r.append("",i)):typeof FormData<"u"&&i instanceof FormData?(r=i,r.append("cacheControl",a.cacheControl),l&&r.append("metadata",this.encodeMetadata(l))):(r=i,o["cache-control"]=`max-age=${a.cacheControl}`,o["content-type"]=a.contentType,l&&(o["x-metadata"]=this.toBase64(this.encodeMetadata(l)))),n?.headers&&(o=Object.assign(Object.assign({},o),n.headers));const c=this._removeEmptyFolders(t),d=this._getFinalPath(c),u=yield this.fetch(`${this.url}/object/${d}`,Object.assign({method:e,body:r,headers:o},a?.duplex?{duplex:a.duplex}:{})),h=yield u.json();return u.ok?{data:{path:c,id:h.Id,fullPath:h.Key},error:null}:{data:null,error:h}}catch(r){if(Et(r))return{data:null,error:r};throw r}})}upload(e,t,i){return Ht(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",e,t,i)})}uploadToSignedUrl(e,t,i,n){return Ht(this,void 0,void 0,function*(){const r=this._removeEmptyFolders(e),a=this._getFinalPath(r),o=new URL(this.url+`/object/upload/sign/${a}`);o.searchParams.set("token",t);try{let l;const c=Object.assign({upsert:Ll.upsert},n),d=Object.assign(Object.assign({},this.headers),{"x-upsert":String(c.upsert)});typeof Blob<"u"&&i instanceof Blob?(l=new FormData,l.append("cacheControl",c.cacheControl),l.append("",i)):typeof FormData<"u"&&i instanceof FormData?(l=i,l.append("cacheControl",c.cacheControl)):(l=i,d["cache-control"]=`max-age=${c.cacheControl}`,d["content-type"]=c.contentType);const u=yield this.fetch(o.toString(),{method:"PUT",body:l,headers:d}),h=yield u.json();return u.ok?{data:{path:r,fullPath:h.Key},error:null}:{data:null,error:h}}catch(l){if(Et(l))return{data:null,error:l};throw l}})}createSignedUploadUrl(e,t){return Ht(this,void 0,void 0,function*(){try{let i=this._getFinalPath(e);const n=Object.assign({},this.headers);t?.upsert&&(n["x-upsert"]="true");const r=yield ji(this.fetch,`${this.url}/object/upload/sign/${i}`,{},{headers:n}),a=new URL(this.url+r.url),o=a.searchParams.get("token");if(!o)throw new Vo("No token returned by API");return{data:{signedUrl:a.toString(),path:e,token:o},error:null}}catch(i){if(Et(i))return{data:null,error:i};throw i}})}update(e,t,i){return Ht(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",e,t,i)})}move(e,t,i){return Ht(this,void 0,void 0,function*(){try{return{data:yield ji(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i?.destinationBucket},{headers:this.headers}),error:null}}catch(n){if(Et(n))return{data:null,error:n};throw n}})}copy(e,t,i){return Ht(this,void 0,void 0,function*(){try{return{data:{path:(yield ji(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i?.destinationBucket},{headers:this.headers})).Key},error:null}}catch(n){if(Et(n))return{data:null,error:n};throw n}})}createSignedUrl(e,t,i){return Ht(this,void 0,void 0,function*(){try{let n=this._getFinalPath(e),r=yield ji(this.fetch,`${this.url}/object/sign/${n}`,Object.assign({expiresIn:t},i?.transform?{transform:i.transform}:{}),{headers:this.headers});const a=i?.download?`&download=${i.download===!0?"":i.download}`:"";return r={signedUrl:encodeURI(`${this.url}${r.signedURL}${a}`)},{data:r,error:null}}catch(n){if(Et(n))return{data:null,error:n};throw n}})}createSignedUrls(e,t,i){return Ht(this,void 0,void 0,function*(){try{const n=yield ji(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),r=i?.download?`&download=${i.download===!0?"":i.download}`:"";return{data:n.map(a=>Object.assign(Object.assign({},a),{signedUrl:a.signedURL?encodeURI(`${this.url}${a.signedURL}${r}`):null})),error:null}}catch(n){if(Et(n))return{data:null,error:n};throw n}})}download(e,t){return Ht(this,void 0,void 0,function*(){const n=typeof t?.transform<"u"?"render/image/authenticated":"object",r=this.transformOptsToQueryString(t?.transform||{}),a=r?`?${r}`:"";try{const o=this._getFinalPath(e);return{data:yield(yield Pr(this.fetch,`${this.url}/${n}/${o}${a}`,{headers:this.headers,noResolveJson:!0})).blob(),error:null}}catch(o){if(Et(o))return{data:null,error:o};throw o}})}info(e){return Ht(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{const i=yield Pr(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:za(i),error:null}}catch(i){if(Et(i))return{data:null,error:i};throw i}})}exists(e){return Ht(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{return yield oh(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(i){if(Et(i)&&i instanceof Ba){const n=i.originalError;if([400,404].includes(n?.status))return{data:!1,error:i}}throw i}})}getPublicUrl(e,t){const i=this._getFinalPath(e),n=[],r=t?.download?`download=${t.download===!0?"":t.download}`:"";r!==""&&n.push(r);const o=typeof t?.transform<"u"?"render/image":"object",l=this.transformOptsToQueryString(t?.transform||{});l!==""&&n.push(l);let c=n.join("&");return c!==""&&(c=`?${c}`),{data:{publicUrl:encodeURI(`${this.url}/${o}/public/${i}${c}`)}}}remove(e){return Ht(this,void 0,void 0,function*(){try{return{data:yield pd(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(t){if(Et(t))return{data:null,error:t};throw t}})}list(e,t,i){return Ht(this,void 0,void 0,function*(){try{const n=Object.assign(Object.assign(Object.assign({},lh),t),{prefix:e||""});return{data:yield ji(this.fetch,`${this.url}/object/list/${this.bucketId}`,n,{headers:this.headers},i),error:null}}catch(n){if(Et(n))return{data:null,error:n};throw n}})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){const t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}}const dh="2.7.1",uh={"X-Client-Info":`storage-js/${dh}`};var Ln=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};class hh{constructor(e,t={},i){this.url=e,this.headers=Object.assign(Object.assign({},uh),t),this.fetch=fd(i)}listBuckets(){return Ln(this,void 0,void 0,function*(){try{return{data:yield Pr(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(Et(e))return{data:null,error:e};throw e}})}getBucket(e){return Ln(this,void 0,void 0,function*(){try{return{data:yield Pr(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(t){if(Et(t))return{data:null,error:t};throw t}})}createBucket(e,t={public:!1}){return Ln(this,void 0,void 0,function*(){try{return{data:yield ji(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(i){if(Et(i))return{data:null,error:i};throw i}})}updateBucket(e,t){return Ln(this,void 0,void 0,function*(){try{return{data:yield ah(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(i){if(Et(i))return{data:null,error:i};throw i}})}emptyBucket(e){return Ln(this,void 0,void 0,function*(){try{return{data:yield ji(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(t){if(Et(t))return{data:null,error:t};throw t}})}deleteBucket(e){return Ln(this,void 0,void 0,function*(){try{return{data:yield pd(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(t){if(Et(t))return{data:null,error:t};throw t}})}}class fh extends hh{constructor(e,t={},i){super(e,t,i)}from(e){return new ch(this.url,this.headers,e,this.fetch)}}const ph="2.49.4";let Cs="";typeof Deno<"u"?Cs="deno":typeof document<"u"?Cs="web":typeof navigator<"u"&&navigator.product==="ReactNative"?Cs="react-native":Cs="node";const mh={"X-Client-Info":`supabase-js-${Cs}/${ph}`},gh={headers:mh},vh={schema:"public"},_h={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},yh={};var bh=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};const xh=s=>{let e;return s?e=s:typeof fetch>"u"?e=nd:e=fetch,(...t)=>e(...t)},Sh=()=>typeof Headers>"u"?sd:Headers,wh=(s,e,t)=>{const i=xh(t),n=Sh();return(r,a)=>bh(void 0,void 0,void 0,function*(){var o;const l=(o=yield e())!==null&&o!==void 0?o:s;let c=new n(a?.headers);return c.has("apikey")||c.set("apikey",s),c.has("Authorization")||c.set("Authorization",`Bearer ${l}`),i(r,Object.assign(Object.assign({},a),{headers:c}))})};var Mh=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};function Eh(s){return s.replace(/\/$/,"")}function Ah(s,e){const{db:t,auth:i,realtime:n,global:r}=s,{db:a,auth:o,realtime:l,global:c}=e,d={db:Object.assign(Object.assign({},a),t),auth:Object.assign(Object.assign({},o),i),realtime:Object.assign(Object.assign({},l),n),global:Object.assign(Object.assign({},c),r),accessToken:()=>Mh(this,void 0,void 0,function*(){return""})};return s.accessToken?d.accessToken=s.accessToken:delete d.accessToken,d}const md="2.69.1",Xn=30*1e3,$a=3,Kr=$a*Xn,Th="http://localhost:9999",Rh="supabase.auth.token",Ch={"X-Client-Info":`gotrue-js/${md}`},Ha="X-Supabase-Api-Version",gd={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},Ph=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Lh=6e5;class Go extends Error{constructor(e,t,i){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=i}}function Oe(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class Ih extends Go{constructor(e,t,i){super(e,t,i),this.name="AuthApiError",this.status=t,this.code=i}}function Dh(s){return Oe(s)&&s.name==="AuthApiError"}class vd extends Go{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class tn extends Go{constructor(e,t,i,n){super(e,i,n),this.name=t,this.status=i}}class qi extends tn{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function kh(s){return Oe(s)&&s.name==="AuthSessionMissingError"}class Jr extends tn{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class Ys extends tn{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class Ks extends tn{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}function Uh(s){return Oe(s)&&s.name==="AuthImplicitGrantRedirectError"}class Il extends tn{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class Va extends tn{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function Zr(s){return Oe(s)&&s.name==="AuthRetryableFetchError"}class Dl extends tn{constructor(e,t,i){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=i}}class Ds extends tn{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const kl="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),Ul=` 	
\r=`.split(""),Nh=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<Ul.length;e+=1)s[Ul[e].charCodeAt(0)]=-2;for(let e=0;e<kl.length;e+=1)s[kl[e].charCodeAt(0)]=e;return s})();function _d(s,e,t){const i=Nh[s];if(i>-1)for(e.queue=e.queue<<6|i,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(i===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function Nl(s){const e=[],t=a=>{e.push(String.fromCodePoint(a))},i={utf8seq:0,codepoint:0},n={queue:0,queuedBits:0},r=a=>{Bh(a,i,t)};for(let a=0;a<s.length;a+=1)_d(s.charCodeAt(a),n,r);return e.join("")}function Oh(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function Fh(s,e){for(let t=0;t<s.length;t+=1){let i=s.charCodeAt(t);if(i>55295&&i<=56319){const n=(i-55296)*1024&65535;i=(s.charCodeAt(t+1)-56320&65535|n)+65536,t+=1}Oh(i,e)}}function Bh(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let i=1;i<6;i+=1)if(!(s>>7-i&1)){e.utf8seq=i;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function zh(s){const e=[],t={queue:0,queuedBits:0},i=n=>{e.push(n)};for(let n=0;n<s.length;n+=1)_d(s.charCodeAt(n),t,i);return new Uint8Array(e)}function $h(s){const e=[];return Fh(s,t=>e.push(t)),new Uint8Array(e)}function Hh(s){return Math.round(Date.now()/1e3)+s}function Vh(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(s){const e=Math.random()*16|0;return(s=="x"?e:e&3|8).toString(16)})}const _i=()=>typeof window<"u"&&typeof document<"u",rn={tested:!1,writable:!1},ks=()=>{if(!_i())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(rn.tested)return rn.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),rn.tested=!0,rn.writable=!0}catch{rn.tested=!0,rn.writable=!1}return rn.writable};function Gh(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((n,r)=>{e[r]=n})}catch{}return t.searchParams.forEach((i,n)=>{e[n]=i}),e}const yd=s=>{let e;return s?e=s:typeof fetch>"u"?e=(...t)=>is(async()=>{const{default:i}=await Promise.resolve().then(()=>ms);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)},qh=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",bd=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},Js=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return t}},Zs=async(s,e)=>{await s.removeItem(e)};class Fr{constructor(){this.promise=new Fr.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}Fr.promiseConstructor=Promise;function Qr(s){const e=s.split(".");if(e.length!==3)throw new Ds("Invalid JWT structure");for(let i=0;i<e.length;i++)if(!Ph.test(e[i]))throw new Ds("JWT not in base64url format");return{header:JSON.parse(Nl(e[0])),payload:JSON.parse(Nl(e[1])),signature:zh(e[2]),raw:{header:e[0],payload:e[1]}}}async function Wh(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function jh(s,e){return new Promise((i,n)=>{(async()=>{for(let r=0;r<1/0;r++)try{const a=await s(r);if(!e(r,null,a)){i(a);return}}catch(a){if(!e(r,a)){n(a);return}}})()})}function Xh(s){return("0"+s.toString(16)).substr(-2)}function Yh(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",i=t.length;let n="";for(let r=0;r<56;r++)n+=t.charAt(Math.floor(Math.random()*i));return n}return crypto.getRandomValues(e),Array.from(e,Xh).join("")}async function Kh(s){const t=new TextEncoder().encode(s),i=await crypto.subtle.digest("SHA-256",t),n=new Uint8Array(i);return Array.from(n).map(r=>String.fromCharCode(r)).join("")}async function Jh(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await Kh(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function In(s,e,t=!1){const i=Yh();let n=i;t&&(n+="/PASSWORD_RECOVERY"),await bd(s,`${e}-code-verifier`,n);const r=await Jh(i);return[r,i===r?"plain":"s256"]}const Zh=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function Qh(s){const e=s.headers.get(Ha);if(!e||!e.match(Zh))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function ef(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function tf(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}var nf=function(s,e){var t={};for(var i in s)Object.prototype.hasOwnProperty.call(s,i)&&e.indexOf(i)<0&&(t[i]=s[i]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,i=Object.getOwnPropertySymbols(s);n<i.length;n++)e.indexOf(i[n])<0&&Object.prototype.propertyIsEnumerable.call(s,i[n])&&(t[i[n]]=s[i[n]]);return t};const hn=s=>s.msg||s.message||s.error_description||s.error||JSON.stringify(s),sf=[502,503,504];async function Ol(s){var e;if(!qh(s))throw new Va(hn(s),0);if(sf.includes(s.status))throw new Va(hn(s),s.status);let t;try{t=await s.json()}catch(r){throw new vd(hn(r),r)}let i;const n=Qh(s);if(n&&n.getTime()>=gd["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?i=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(i=t.error_code),i){if(i==="weak_password")throw new Dl(hn(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(i==="session_not_found")throw new qi}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((r,a)=>r&&typeof a=="string",!0))throw new Dl(hn(t),s.status,t.weak_password.reasons);throw new Ih(hn(t),s.status||500,i)}const rf=(s,e,t,i)=>{const n={method:s,headers:e?.headers||{}};return s==="GET"?n:(n.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),n.body=JSON.stringify(i),Object.assign(Object.assign({},n),t))};async function Ge(s,e,t,i){var n;const r=Object.assign({},i?.headers);r[Ha]||(r[Ha]=gd["2024-01-01"].name),i?.jwt&&(r.Authorization=`Bearer ${i.jwt}`);const a=(n=i?.query)!==null&&n!==void 0?n:{};i?.redirectTo&&(a.redirect_to=i.redirectTo);const o=Object.keys(a).length?"?"+new URLSearchParams(a).toString():"",l=await af(s,e,t+o,{headers:r,noResolveJson:i?.noResolveJson},{},i?.body);return i?.xform?i?.xform(l):{data:Object.assign({},l),error:null}}async function af(s,e,t,i,n,r){const a=rf(e,i,n,r);let o;try{o=await s(t,Object.assign({},a))}catch(l){throw console.error(l),new Va(hn(l),0)}if(o.ok||await Ol(o),i?.noResolveJson)return o;try{return await o.json()}catch(l){await Ol(l)}}function Wi(s){var e;let t=null;df(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=Hh(s.expires_in)));const i=(e=s.user)!==null&&e!==void 0?e:s;return{data:{session:t,user:i},error:null}}function Fl(s){const e=Wi(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,i)=>t&&typeof i=="string",!0)&&(e.data.weak_password=s.weak_password),e}function Xi(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function of(s){return{data:s,error:null}}function lf(s){const{action_link:e,email_otp:t,hashed_token:i,redirect_to:n,verification_type:r}=s,a=nf(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:i,redirect_to:n,verification_type:r},l=Object.assign({},a);return{data:{properties:o,user:l},error:null}}function cf(s){return s}function df(s){return s.access_token&&s.refresh_token&&s.expires_in}var uf=function(s,e){var t={};for(var i in s)Object.prototype.hasOwnProperty.call(s,i)&&e.indexOf(i)<0&&(t[i]=s[i]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,i=Object.getOwnPropertySymbols(s);n<i.length;n++)e.indexOf(i[n])<0&&Object.prototype.propertyIsEnumerable.call(s,i[n])&&(t[i[n]]=s[i[n]]);return t};class hf{constructor({url:e="",headers:t={},fetch:i}){this.url=e,this.headers=t,this.fetch=yd(i),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t="global"){try{return await Ge(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(i){if(Oe(i))return{data:null,error:i};throw i}}async inviteUserByEmail(e,t={}){try{return await Ge(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:Xi})}catch(i){if(Oe(i))return{data:{user:null},error:i};throw i}}async generateLink(e){try{const{options:t}=e,i=uf(e,["options"]),n=Object.assign(Object.assign({},i),t);return"newEmail"in i&&(n.new_email=i?.newEmail,delete n.newEmail),await Ge(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:n,headers:this.headers,xform:lf,redirectTo:t?.redirectTo})}catch(t){if(Oe(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await Ge(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:Xi})}catch(t){if(Oe(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,i,n,r,a,o,l;try{const c={nextPage:null,lastPage:0,total:0},d=await Ge(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(i=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(r=(n=e?.perPage)===null||n===void 0?void 0:n.toString())!==null&&r!==void 0?r:""},xform:cf});if(d.error)throw d.error;const u=await d.json(),h=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,p=(l=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&l!==void 0?l:[];return p.length>0&&(p.forEach(g=>{const v=parseInt(g.split(";")[0].split("=")[1].substring(0,1)),m=JSON.parse(g.split(";")[1].split("=")[1]);c[`${m}Page`]=v}),c.total=parseInt(h)),{data:Object.assign(Object.assign({},u),c),error:null}}catch(c){if(Oe(c))return{data:{users:[]},error:c};throw c}}async getUserById(e){try{return await Ge(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:Xi})}catch(t){if(Oe(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){try{return await Ge(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:Xi})}catch(i){if(Oe(i))return{data:{user:null},error:i};throw i}}async deleteUser(e,t=!1){try{return await Ge(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:Xi})}catch(i){if(Oe(i))return{data:{user:null},error:i};throw i}}async _listFactors(e){try{const{data:t,error:i}=await Ge(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:n=>({data:{factors:n},error:null})});return{data:t,error:i}}catch(t){if(Oe(t))return{data:null,error:t};throw t}}async _deleteFactor(e){try{return{data:await Ge(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(Oe(t))return{data:null,error:t};throw t}}}const ff={getItem:s=>ks()?globalThis.localStorage.getItem(s):null,setItem:(s,e)=>{ks()&&globalThis.localStorage.setItem(s,e)},removeItem:s=>{ks()&&globalThis.localStorage.removeItem(s)}};function Bl(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}function pf(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}const Dn={debug:!!(globalThis&&ks()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")};class xd extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}class mf extends xd{}async function gf(s,e,t){Dn.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",s,e);const i=new globalThis.AbortController;return e>0&&setTimeout(()=>{i.abort(),Dn.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",s)},e),await Promise.resolve().then(()=>globalThis.navigator.locks.request(s,e===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:i.signal},async n=>{if(n){Dn.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",s,n.name);try{return await t()}finally{Dn.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",s,n.name)}}else{if(e===0)throw Dn.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",s),new mf(`Acquiring an exclusive Navigator LockManager lock "${s}" immediately failed`);if(Dn.debug)try{const r=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(r,null,"  "))}catch(r){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",r)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}}))}pf();const vf={url:Th,storageKey:Rh,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:Ch,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1};async function zl(s,e,t){return await t()}class Ns{constructor(e){var t,i;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=Ns.nextInstanceID,Ns.nextInstanceID+=1,this.instanceID>0&&_i()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");const n=Object.assign(Object.assign({},vf),e);if(this.logDebugMessages=!!n.debug,typeof n.debug=="function"&&(this.logger=n.debug),this.persistSession=n.persistSession,this.storageKey=n.storageKey,this.autoRefreshToken=n.autoRefreshToken,this.admin=new hf({url:n.url,headers:n.headers,fetch:n.fetch}),this.url=n.url,this.headers=n.headers,this.fetch=yd(n.fetch),this.lock=n.lock||zl,this.detectSessionInUrl=n.detectSessionInUrl,this.flowType=n.flowType,this.hasCustomAuthorizationHeader=n.hasCustomAuthorizationHeader,n.lock?this.lock=n.lock:_i()&&(!((t=globalThis?.navigator)===null||t===void 0)&&t.locks)?this.lock=gf:this.lock=zl,this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?n.storage?this.storage=n.storage:ks()?this.storage=ff:(this.memoryStorage={},this.storage=Bl(this.memoryStorage)):(this.memoryStorage={},this.storage=Bl(this.memoryStorage)),_i()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(r){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",r)}(i=this.broadcastChannel)===null||i===void 0||i.addEventListener("message",async r=>{this._debug("received broadcast notification from other tab or client",r),await this._notifyAllSubscribers(r.data.event,r.data.session,!1)})}this.initialize()}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${md}) ${new Date().toISOString()}`,...e),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){var e;try{const t=Gh(window.location.href);let i="none";if(this._isImplicitGrantCallback(t)?i="implicit":await this._isPKCECallback(t)&&(i="pkce"),_i()&&this.detectSessionInUrl&&i!=="none"){const{data:n,error:r}=await this._getSessionFromURL(t,i);if(r){if(this._debug("#_initialize()","error detecting session from URL",r),Uh(r)){const l=(e=r.details)===null||e===void 0?void 0:e.code;if(l==="identity_already_exists"||l==="identity_not_found"||l==="single_identity_not_deletable")return{error:r}}return await this._removeSession(),{error:r}}const{session:a,redirectType:o}=n;return this._debug("#_initialize()","detected session in URL",a,"redirect type",o),await this._saveSession(a),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",a):await this._notifyAllSubscribers("SIGNED_IN",a)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return Oe(t)?{error:t}:{error:new vd("Unexpected error during initialization",t)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,i,n;try{const r=await Ge(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(i=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&i!==void 0?i:{},gotrue_meta_security:{captcha_token:(n=e?.options)===null||n===void 0?void 0:n.captchaToken}},xform:Wi}),{data:a,error:o}=r;if(o||!a)return{data:{user:null,session:null},error:o};const l=a.session,c=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(r){if(Oe(r))return{data:{user:null,session:null},error:r};throw r}}async signUp(e){var t,i,n;try{let r;if("email"in e){const{email:d,password:u,options:h}=e;let p=null,g=null;this.flowType==="pkce"&&([p,g]=await In(this.storage,this.storageKey)),r=await Ge(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:h?.emailRedirectTo,body:{email:d,password:u,data:(t=h?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:h?.captchaToken},code_challenge:p,code_challenge_method:g},xform:Wi})}else if("phone"in e){const{phone:d,password:u,options:h}=e;r=await Ge(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:d,password:u,data:(i=h?.data)!==null&&i!==void 0?i:{},channel:(n=h?.channel)!==null&&n!==void 0?n:"sms",gotrue_meta_security:{captcha_token:h?.captchaToken}},xform:Wi})}else throw new Ys("You must provide either an email or phone number and a password");const{data:a,error:o}=r;if(o||!a)return{data:{user:null,session:null},error:o};const l=a.session,c=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(r){if(Oe(r))return{data:{user:null,session:null},error:r};throw r}}async signInWithPassword(e){try{let t;if("email"in e){const{email:r,password:a,options:o}=e;t=await Ge(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:r,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Fl})}else if("phone"in e){const{phone:r,password:a,options:o}=e;t=await Ge(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:r,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Fl})}else throw new Ys("You must provide either an email or phone number and a password");const{data:i,error:n}=t;return n?{data:{user:null,session:null},error:n}:!i||!i.session||!i.user?{data:{user:null,session:null},error:new Jr}:(i.session&&(await this._saveSession(i.session),await this._notifyAllSubscribers("SIGNED_IN",i.session)),{data:Object.assign({user:i.user,session:i.session},i.weak_password?{weakPassword:i.weak_password}:null),error:n})}catch(t){if(Oe(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOAuth(e){var t,i,n,r;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(i=e.options)===null||i===void 0?void 0:i.scopes,queryParams:(n=e.options)===null||n===void 0?void 0:n.queryParams,skipBrowserRedirect:(r=e.options)===null||r===void 0?void 0:r.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}async _exchangeCodeForSession(e){const t=await Js(this.storage,`${this.storageKey}-code-verifier`),[i,n]=(t??"").split("/");try{const{data:r,error:a}=await Ge(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:i},xform:Wi});if(await Zs(this.storage,`${this.storageKey}-code-verifier`),a)throw a;return!r||!r.session||!r.user?{data:{user:null,session:null,redirectType:null},error:new Jr}:(r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),{data:Object.assign(Object.assign({},r),{redirectType:n??null}),error:a})}catch(r){if(Oe(r))return{data:{user:null,session:null,redirectType:null},error:r};throw r}}async signInWithIdToken(e){try{const{options:t,provider:i,token:n,access_token:r,nonce:a}=e,o=await Ge(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:i,id_token:n,access_token:r,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:Wi}),{data:l,error:c}=o;return c?{data:{user:null,session:null},error:c}:!l||!l.session||!l.user?{data:{user:null,session:null},error:new Jr}:(l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers("SIGNED_IN",l.session)),{data:l,error:c})}catch(t){if(Oe(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOtp(e){var t,i,n,r,a;try{if("email"in e){const{email:o,options:l}=e;let c=null,d=null;this.flowType==="pkce"&&([c,d]=await In(this.storage,this.storageKey));const{error:u}=await Ge(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:o,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(i=l?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:c,code_challenge_method:d},redirectTo:l?.emailRedirectTo});return{data:{user:null,session:null},error:u}}if("phone"in e){const{phone:o,options:l}=e,{data:c,error:d}=await Ge(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:o,data:(n=l?.data)!==null&&n!==void 0?n:{},create_user:(r=l?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(a=l?.channel)!==null&&a!==void 0?a:"sms"}});return{data:{user:null,session:null,messageId:c?.message_id},error:d}}throw new Ys("You must provide either an email or phone number.")}catch(o){if(Oe(o))return{data:{user:null,session:null},error:o};throw o}}async verifyOtp(e){var t,i;try{let n,r;"options"in e&&(n=(t=e.options)===null||t===void 0?void 0:t.redirectTo,r=(i=e.options)===null||i===void 0?void 0:i.captchaToken);const{data:a,error:o}=await Ge(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:r}}),redirectTo:n,xform:Wi});if(o)throw o;if(!a)throw new Error("An error occurred on token verification.");const l=a.session,c=a.user;return l?.access_token&&(await this._saveSession(l),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(n){if(Oe(n))return{data:{user:null,session:null},error:n};throw n}}async signInWithSSO(e){var t,i,n;try{let r=null,a=null;return this.flowType==="pkce"&&([r,a]=await In(this.storage,this.storageKey)),await Ge(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:(i=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&i!==void 0?i:void 0}),!((n=e?.options)===null||n===void 0)&&n.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:r,code_challenge_method:a}),headers:this.headers,xform:of})}catch(r){if(Oe(r))return{data:null,error:r};throw r}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:i}=e;if(i)throw i;if(!t)throw new qi;const{error:n}=await Ge(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:n}})}catch(e){if(Oe(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{const t=`${this.url}/resend`;if("email"in e){const{email:i,type:n,options:r}=e,{error:a}=await Ge(this.fetch,"POST",t,{headers:this.headers,body:{email:i,type:n,gotrue_meta_security:{captcha_token:r?.captchaToken}},redirectTo:r?.emailRedirectTo});return{data:{user:null,session:null},error:a}}else if("phone"in e){const{phone:i,type:n,options:r}=e,{data:a,error:o}=await Ge(this.fetch,"POST",t,{headers:this.headers,body:{phone:i,type:n,gotrue_meta_security:{captcha_token:r?.captchaToken}}});return{data:{user:null,session:null,messageId:a?.message_id},error:o}}throw new Ys("You must provide either an email or phone number and a type")}catch(t){if(Oe(t))return{data:{user:null,session:null},error:t};throw t}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const i=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),n=(async()=>(await i,await t()))();return this.pendingInLock.push((async()=>{try{await n}catch{}})()),n}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const i=t();for(this.pendingInLock.push((async()=>{try{await i}catch{}})()),await i;this.pendingInLock.length;){const n=[...this.pendingInLock];await Promise.all(n),this.pendingInLock.splice(0,n.length)}return await i}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await Js(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const i=e.expires_at?e.expires_at*1e3-Date.now()<Kr:!1;if(this._debug("#__loadSession()",`session has${i?"":" not"} expired`,"expires_at",e.expires_at),!i){if(this.storage.isServer){let a=this.suppressGetSessionWarning;e=new Proxy(e,{get:(l,c,d)=>(!a&&c==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),a=!0,this.suppressGetSessionWarning=!0),Reflect.get(l,c,d))})}return{data:{session:e},error:null}}const{session:n,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{session:null},error:r}:{data:{session:n},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(e){try{return e?await Ge(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:Xi}):await this._useSession(async t=>{var i,n,r;const{data:a,error:o}=t;if(o)throw o;return!(!((i=a.session)===null||i===void 0)&&i.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new qi}:await Ge(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(r=(n=a.session)===null||n===void 0?void 0:n.access_token)!==null&&r!==void 0?r:void 0,xform:Xi})})}catch(t){if(Oe(t))return kh(t)&&(await this._removeSession(),await Zs(this.storage,`${this.storageKey}-code-verifier`)),{data:{user:null},error:t};throw t}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async i=>{const{data:n,error:r}=i;if(r)throw r;if(!n.session)throw new qi;const a=n.session;let o=null,l=null;this.flowType==="pkce"&&e.email!=null&&([o,l]=await In(this.storage,this.storageKey));const{data:c,error:d}=await Ge(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:t?.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:o,code_challenge_method:l}),jwt:a.access_token,xform:Xi});if(d)throw d;return a.user=c.user,await this._saveSession(a),await this._notifyAllSubscribers("USER_UPDATED",a),{data:{user:a.user},error:null}})}catch(i){if(Oe(i))return{data:{user:null},error:i};throw i}}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new qi;const t=Date.now()/1e3;let i=t,n=!0,r=null;const{payload:a}=Qr(e.access_token);if(a.exp&&(i=a.exp,n=i<=t),n){const{session:o,error:l}=await this._callRefreshToken(e.refresh_token);if(l)return{data:{user:null,session:null},error:l};if(!o)return{data:{user:null,session:null},error:null};r=o}else{const{data:o,error:l}=await this._getUser(e.access_token);if(l)throw l;r={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:i-t,expires_at:i},await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)}return{data:{user:r.user,session:r},error:null}}catch(t){if(Oe(t))return{data:{session:null,user:null},error:t};throw t}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{var i;if(!e){const{data:a,error:o}=t;if(o)throw o;e=(i=a.session)!==null&&i!==void 0?i:void 0}if(!e?.refresh_token)throw new qi;const{session:n,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{user:null,session:null},error:r}:n?{data:{user:n.user,session:n},error:null}:{data:{user:null,session:null},error:null}})}catch(t){if(Oe(t))return{data:{user:null,session:null},error:t};throw t}}async _getSessionFromURL(e,t){try{if(!_i())throw new Ks("No browser detected.");if(e.error||e.error_description||e.error_code)throw new Ks(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new Il("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new Ks("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Il("No code detected.");const{data:y,error:S}=await this._exchangeCodeForSession(e.code);if(S)throw S;const _=new URL(window.location.href);return _.searchParams.delete("code"),window.history.replaceState(window.history.state,"",_.toString()),{data:{session:y.session,redirectType:null},error:null}}const{provider_token:i,provider_refresh_token:n,access_token:r,refresh_token:a,expires_in:o,expires_at:l,token_type:c}=e;if(!r||!o||!a||!c)throw new Ks("No session defined in URL");const d=Math.round(Date.now()/1e3),u=parseInt(o);let h=d+u;l&&(h=parseInt(l));const p=h-d;p*1e3<=Xn&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${p}s, should have been closer to ${u}s`);const g=h-u;d-g>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",g,h,d):d-g<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",g,h,d);const{data:v,error:m}=await this._getUser(r);if(m)throw m;const f={provider_token:i,provider_refresh_token:n,access_token:r,expires_in:u,expires_at:h,refresh_token:a,token_type:c,user:v.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:f,redirectType:e.type},error:null}}catch(i){if(Oe(i))return{data:{session:null,redirectType:null},error:i};throw i}}_isImplicitGrantCallback(e){return!!(e.access_token||e.error_description)}async _isPKCECallback(e){const t=await Js(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:"global"}){return await this._useSession(async t=>{var i;const{data:n,error:r}=t;if(r)return{error:r};const a=(i=n.session)===null||i===void 0?void 0:i.access_token;if(a){const{error:o}=await this.admin.signOut(a,e);if(o&&!(Dh(o)&&(o.status===404||o.status===401||o.status===403)))return{error:o}}return e!=="others"&&(await this._removeSession(),await Zs(this.storage,`${this.storageKey}-code-verifier`)),{error:null}})}onAuthStateChange(e){const t=Vh(),i={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,i),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(t)})))(),{data:{subscription:i}}}async _emitInitialSession(e){return await this._useSession(async t=>{var i,n;try{const{data:{session:r},error:a}=t;if(a)throw a;await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}catch(r){await((n=this.stateChangeEmitters.get(e))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",r),console.error(r)}})}async resetPasswordForEmail(e,t={}){let i=null,n=null;this.flowType==="pkce"&&([i,n]=await In(this.storage,this.storageKey,!0));try{return await Ge(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:i,code_challenge_method:n,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(r){if(Oe(r))return{data:null,error:r};throw r}}async getUserIdentities(){var e;try{const{data:t,error:i}=await this.getUser();if(i)throw i;return{data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null}}catch(t){if(Oe(t))return{data:null,error:t};throw t}}async linkIdentity(e){var t;try{const{data:i,error:n}=await this._useSession(async r=>{var a,o,l,c,d;const{data:u,error:h}=r;if(h)throw h;const p=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(a=e.options)===null||a===void 0?void 0:a.redirectTo,scopes:(o=e.options)===null||o===void 0?void 0:o.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return await Ge(this.fetch,"GET",p,{headers:this.headers,jwt:(d=(c=u.session)===null||c===void 0?void 0:c.access_token)!==null&&d!==void 0?d:void 0})});if(n)throw n;return _i()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(i?.url),{data:{provider:e.provider,url:i?.url},error:null}}catch(i){if(Oe(i))return{data:{provider:e.provider,url:null},error:i};throw i}}async unlinkIdentity(e){try{return await this._useSession(async t=>{var i,n;const{data:r,error:a}=t;if(a)throw a;return await Ge(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(n=(i=r.session)===null||i===void 0?void 0:i.access_token)!==null&&n!==void 0?n:void 0})})}catch(t){if(Oe(t))return{data:null,error:t};throw t}}async _refreshAccessToken(e){const t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{const i=Date.now();return await jh(async n=>(n>0&&await Wh(200*Math.pow(2,n-1)),this._debug(t,"refreshing attempt",n),await Ge(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:Wi})),(n,r)=>{const a=200*Math.pow(2,n);return r&&Zr(r)&&Date.now()+a-i<Xn})}catch(i){if(this._debug(t,"error",i),Oe(i))return{data:{session:null,user:null},error:i};throw i}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const i=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",i),_i()&&!t.skipBrowserRedirect&&window.location.assign(i),{data:{provider:e,url:i},error:null}}async _recoverAndRefresh(){var e;const t="#_recoverAndRefresh()";this._debug(t,"begin");try{const i=await Js(this.storage,this.storageKey);if(this._debug(t,"session from storage",i),!this._isValidSession(i)){this._debug(t,"session is not valid"),i!==null&&await this._removeSession();return}const n=((e=i.expires_at)!==null&&e!==void 0?e:1/0)*1e3-Date.now()<Kr;if(this._debug(t,`session has${n?"":" not"} expired with margin of ${Kr}s`),n){if(this.autoRefreshToken&&i.refresh_token){const{error:r}=await this._callRefreshToken(i.refresh_token);r&&(console.error(r),Zr(r)||(this._debug(t,"refresh failed with a non-retryable error, removing the session",r),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",i)}catch(i){this._debug(t,"error",i),console.error(i);return}finally{this._debug(t,"end")}}async _callRefreshToken(e){var t,i;if(!e)throw new qi;if(this.refreshingDeferred)return this.refreshingDeferred.promise;const n=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(n,"begin");try{this.refreshingDeferred=new Fr;const{data:r,error:a}=await this._refreshAccessToken(e);if(a)throw a;if(!r.session)throw new qi;await this._saveSession(r.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",r.session);const o={session:r.session,error:null};return this.refreshingDeferred.resolve(o),o}catch(r){if(this._debug(n,"error",r),Oe(r)){const a={session:null,error:r};return Zr(r)||await this._removeSession(),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(a),a}throw(i=this.refreshingDeferred)===null||i===void 0||i.reject(r),r}finally{this.refreshingDeferred=null,this._debug(n,"end")}}async _notifyAllSubscribers(e,t,i=!0){const n=`#_notifyAllSubscribers(${e})`;this._debug(n,"begin",t,`broadcast = ${i}`);try{this.broadcastChannel&&i&&this.broadcastChannel.postMessage({event:e,session:t});const r=[],a=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(l){r.push(l)}});if(await Promise.all(a),r.length>0){for(let o=0;o<r.length;o+=1)console.error(r[o]);throw r[0]}}finally{this._debug(n,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0,await bd(this.storage,this.storageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await Zs(this.storage,this.storageKey),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&_i()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),Xn);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:i}}=t;if(!i||!i.refresh_token||!i.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const n=Math.floor((i.expires_at*1e3-e)/Xn);this._debug("#_autoRefreshTokenTick()",`access token expires in ${n} ticks, a tick lasts ${Xn}ms, refresh threshold is ${$a} ticks`),n<=$a&&await this._callRefreshToken(i.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e.isAcquireTimeout||e instanceof xd)this._debug("auto refresh token tick lock not available");else throw e}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!_i()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,i){const n=[`provider=${encodeURIComponent(t)}`];if(i?.redirectTo&&n.push(`redirect_to=${encodeURIComponent(i.redirectTo)}`),i?.scopes&&n.push(`scopes=${encodeURIComponent(i.scopes)}`),this.flowType==="pkce"){const[r,a]=await In(this.storage,this.storageKey),o=new URLSearchParams({code_challenge:`${encodeURIComponent(r)}`,code_challenge_method:`${encodeURIComponent(a)}`});n.push(o.toString())}if(i?.queryParams){const r=new URLSearchParams(i.queryParams);n.push(r.toString())}return i?.skipBrowserRedirect&&n.push(`skip_http_redirect=${i.skipBrowserRedirect}`),`${e}?${n.join("&")}`}async _unenroll(e){try{return await this._useSession(async t=>{var i;const{data:n,error:r}=t;return r?{data:null,error:r}:await Ge(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if(Oe(t))return{data:null,error:t};throw t}}async _enroll(e){try{return await this._useSession(async t=>{var i,n;const{data:r,error:a}=t;if(a)return{data:null,error:a};const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:{issuer:e.issuer}),{data:l,error:c}=await Ge(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(i=r?.session)===null||i===void 0?void 0:i.access_token});return c?{data:null,error:c}:(e.factorType==="totp"&&(!((n=l?.totp)===null||n===void 0)&&n.qr_code)&&(l.totp.qr_code=`data:image/svg+xml;utf-8,${l.totp.qr_code}`),{data:l,error:null})})}catch(t){if(Oe(t))return{data:null,error:t};throw t}}async _verify(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var i;const{data:n,error:r}=t;if(r)return{data:null,error:r};const{data:a,error:o}=await Ge(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token});return o?{data:null,error:o}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+a.expires_in},a)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",a),{data:a,error:o})})}catch(t){if(Oe(t))return{data:null,error:t};throw t}})}async _challenge(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var i;const{data:n,error:r}=t;return r?{data:null,error:r}:await Ge(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if(Oe(t))return{data:null,error:t};throw t}})}async _challengeAndVerify(e){const{data:t,error:i}=await this._challenge({factorId:e.factorId});return i?{data:null,error:i}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){const{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};const i=e?.factors||[],n=i.filter(a=>a.factor_type==="totp"&&a.status==="verified"),r=i.filter(a=>a.factor_type==="phone"&&a.status==="verified");return{data:{all:i,totp:n,phone:r},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async e=>{var t,i;const{data:{session:n},error:r}=e;if(r)return{data:null,error:r};if(!n)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:a}=Qr(n.access_token);let o=null;a.aal&&(o=a.aal);let l=o;((i=(t=n.user.factors)===null||t===void 0?void 0:t.filter(u=>u.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(l="aal2");const d=a.amr||[];return{data:{currentLevel:o,nextLevel:l,currentAuthenticationMethods:d},error:null}}))}async fetchJwk(e,t={keys:[]}){let i=t.keys.find(a=>a.kid===e);if(i||(i=this.jwks.keys.find(a=>a.kid===e),i&&this.jwks_cached_at+Lh>Date.now()))return i;const{data:n,error:r}=await Ge(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(r)throw r;if(!n.keys||n.keys.length===0)throw new Ds("JWKS is empty");if(this.jwks=n,this.jwks_cached_at=Date.now(),i=n.keys.find(a=>a.kid===e),!i)throw new Ds("No matching signing key found in JWKS");return i}async getClaims(e,t={keys:[]}){try{let i=e;if(!i){const{data:p,error:g}=await this.getSession();if(g||!p.session)return{data:null,error:g};i=p.session.access_token}const{header:n,payload:r,signature:a,raw:{header:o,payload:l}}=Qr(i);if(ef(r.exp),!n.kid||n.alg==="HS256"||!("crypto"in globalThis&&"subtle"in globalThis.crypto)){const{error:p}=await this.getUser(i);if(p)throw p;return{data:{claims:r,header:n,signature:a},error:null}}const c=tf(n.alg),d=await this.fetchJwk(n.kid,t),u=await crypto.subtle.importKey("jwk",d,c,!0,["verify"]);if(!await crypto.subtle.verify(c,u,a,$h(`${o}.${l}`)))throw new Ds("Invalid JWT signature");return{data:{claims:r,header:n,signature:a},error:null}}catch(i){if(Oe(i))return{data:null,error:i};throw i}}}Ns.nextInstanceID=0;const _f=Ns;class yf extends _f{constructor(e){super(e)}}var bf=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};class xf{constructor(e,t,i){var n,r,a;if(this.supabaseUrl=e,this.supabaseKey=t,!e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supabaseKey is required.");const o=Eh(e);this.realtimeUrl=`${o}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${o}/auth/v1`,this.storageUrl=`${o}/storage/v1`,this.functionsUrl=`${o}/functions/v1`;const l=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,c={db:vh,realtime:yh,auth:Object.assign(Object.assign({},_h),{storageKey:l}),global:gh},d=Ah(i??{},c);this.storageKey=(n=d.auth.storageKey)!==null&&n!==void 0?n:"",this.headers=(r=d.global.headers)!==null&&r!==void 0?r:{},d.accessToken?(this.accessToken=d.accessToken,this.auth=new Proxy({},{get:(u,h)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(h)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((a=d.auth)!==null&&a!==void 0?a:{},this.headers,d.global.fetch),this.fetch=wh(t,this._getAccessToken.bind(this),d.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers,accessToken:this._getAccessToken.bind(this)},d.realtime)),this.rest=new Fu(`${o}/rest/v1`,{headers:this.headers,schema:d.db.schema,fetch:this.fetch}),d.accessToken||this._listenForAuthEvents()}get functions(){return new Mu(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new fh(this.storageUrl,this.headers,this.fetch)}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},i={}){return this.rest.rpc(e,t,i)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return bf(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();const{data:i}=yield this.auth.getSession();return(t=(e=i.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:null})}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:n,storageKey:r,flowType:a,lock:o,debug:l},c,d){const u={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new yf({url:this.authUrl,headers:Object.assign(Object.assign({},u),c),storageKey:r,autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:n,flowType:a,lock:o,debug:l,fetch:d,hasCustomAuthorizationHeader:"Authorization"in this.headers})}_initRealtimeClient(e){return new Qu(this.realtimeUrl,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,i)=>{this._handleTokenChanged(t,"CLIENT",i?.access_token)})}_handleTokenChanged(e,t,i){(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==i?this.changedAccessToken=i:e==="SIGNED_OUT"&&(this.realtime.setAuth(),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}}const Sf=(s,e,t)=>new xf(s,e,t),ss={common:{label:"COMMON",color:"#94a3b8",bg:"rgba(148,163,184,0.16)",glow:"rgba(148,163,184,0.35)"},uncommon:{label:"UNCOMMON",color:"#22c55e",bg:"rgba(34,197,94,0.16)",glow:"rgba(34,197,94,0.4)"},rare:{label:"RARE",color:"#38bdf8",bg:"rgba(56,189,248,0.18)",glow:"rgba(56,189,248,0.45)"},epic:{label:"EPIC",color:"#a855f7",bg:"rgba(168,85,247,0.2)",glow:"rgba(168,85,247,0.5)"},legendary:{label:"LEGENDARY",color:"#facc15",bg:"rgba(250,204,21,0.2)",glow:"rgba(250,204,21,0.55)"},mythic:{label:"MYTHIC",color:"#ff2e63",bg:"rgba(255,46,99,0.22)",glow:"rgba(255,46,99,0.6)"}},Nt=[{id:"viper_pistol",name:"Viper Pistol",slot:"secondary",category:"Tactical Sidearm",rarity:"common",description:"Standard-issue Mobeen Strike AR laser sidearm. Crisp recoil control, fast energy cell swap, and pinpoint close-range accuracy.",damage:25,accuracyStat:84,fireRateMs:250,ammoCapacity:15,reloadMs:1050,rangeMeters:35,pellets:1,spread:.014,precisionMultiplier:1.8,beamColor:"#00f0ff",bodyColor:"#1e293b",accentColor:"#00f0ff",unlockLevel:1,unlockCost:0,soundType:"pistol",modelShape:"pistol"},{id:"gaper",name:"Gaper",slot:"secondary",category:"High-Impact Sidearm",rarity:"uncommon",description:"Twin-capacitor heavy energy pistol built to punch through drone shields with wider plasma impact.",damage:36,accuracyStat:78,fireRateMs:340,ammoCapacity:12,reloadMs:1250,rangeMeters:40,pellets:1,spread:.02,precisionMultiplier:1.9,beamColor:"#22c55e",bodyColor:"#17261f",accentColor:"#22c55e",unlockLevel:2,unlockCost:420,soundType:"pistol",modelShape:"heavy_pistol"},{id:"onyx",name:"Onyx",slot:"secondary",category:"Stealth Precision Pistol",rarity:"rare",description:"Carbon-obsidian silenced rail pistol delivering high-velocity core-piercing bolts with minimal bloom.",damage:44,accuracyStat:92,fireRateMs:310,ammoCapacity:10,reloadMs:1180,rangeMeters:52,pellets:1,spread:.008,precisionMultiplier:2.15,beamColor:"#38bdf8",bodyColor:"#090d16",accentColor:"#38bdf8",unlockLevel:3,unlockCost:750,soundType:"pistol",modelShape:"heavy_pistol"},{id:"phantom_9",name:"Phantom-9 Burst",slot:"secondary",category:"Auto-Burst Pistol",rarity:"epic",description:"Rapid triple-diode sidearm engineered for aggressive close-quarters arena flanks.",damage:22,accuracyStat:80,fireRateMs:145,ammoCapacity:24,reloadMs:1300,rangeMeters:34,pellets:1,spread:.028,precisionMultiplier:1.65,beamColor:"#a855f7",bodyColor:"#1e1035",accentColor:"#c084fc",unlockLevel:5,unlockCost:1150,soundType:"smg",modelShape:"pistol"},{id:"solaris_sidearm",name:"Solaris Gold-X",slot:"secondary",category:"Legendary Hand Cannon",rarity:"legendary",description:"Superheated gold-alloy thermal emitter that melts boss armor plates on precision hits.",damage:62,accuracyStat:90,fireRateMs:420,ammoCapacity:8,reloadMs:1400,rangeMeters:58,pellets:1,spread:.01,precisionMultiplier:2.3,beamColor:"#facc15",bodyColor:"#29200b",accentColor:"#facc15",unlockLevel:7,unlockCost:1850,soundType:"sniper",modelShape:"heavy_pistol"},{id:"mythic_eclipse",name:"Eclipse Nova Mk-IX",slot:"secondary",category:"Mythic Plasma Sidearm",rarity:"mythic",description:"Experimental crimson-core dual-beam pistol forged in the Mobeen Factory with zero thermal falloff.",damage:42,accuracyStat:95,fireRateMs:210,ammoCapacity:18,reloadMs:1100,rangeMeters:62,pellets:2,spread:.014,precisionMultiplier:2.2,beamColor:"#ff2e63",bodyColor:"#240814",accentColor:"#ff2e63",unlockLevel:10,unlockCost:3200,soundType:"dual",modelShape:"heavy_pistol"},{id:"vanguard_plasma",name:"Vanguard Plasma Rifle",slot:"primary",category:"Assault Blaster",rarity:"common",description:"Balanced military-grade magnetic rail rifle tuned for mid-range AR skirmishes and drone waves.",damage:29,accuracyStat:83,fireRateMs:165,ammoCapacity:30,reloadMs:1500,rangeMeters:60,pellets:1,spread:.02,precisionMultiplier:1.7,beamColor:"#00ffd5",bodyColor:"#132238",accentColor:"#00ffd5",unlockLevel:1,unlockCost:0,soundType:"rifle",modelShape:"rifle"},{id:"hyperion_smg",name:"Hyperion Laser SMG",slot:"primary",category:"Rapid Photon SMG",rarity:"uncommon",description:"Ultra-high fire-rate photon carbine that saturates fast-moving scout drones and arena opponents.",damage:18,accuracyStat:74,fireRateMs:88,ammoCapacity:42,reloadMs:1320,rangeMeters:34,pellets:1,spread:.038,precisionMultiplier:1.48,beamColor:"#ff2e93",bodyColor:"#25122b",accentColor:"#ff2e93",unlockLevel:2,unlockCost:480,soundType:"smg",modelShape:"smg"},{id:"nova_scatter",name:"Nova Scatter Blaster",slot:"primary",category:"CQB Energy Shotgun",rarity:"rare",description:"Six-beam wide plasma burst emitter devastating against close-range drone swarms.",damage:17,accuracyStat:66,fireRateMs:650,ammoCapacity:8,reloadMs:1850,rangeMeters:24,pellets:6,spread:.09,precisionMultiplier:1.38,beamColor:"#f97316",bodyColor:"#29170b",accentColor:"#f97316",unlockLevel:3,unlockCost:720,soundType:"shotgun",modelShape:"shotgun"},{id:"helios_carbine",name:"Helios Tactical Carbine",slot:"primary",category:"Precision Pulse Rifle",rarity:"rare",description:"Stabilized burst-capable military laser carbine with integrated holographic optics.",damage:35,accuracyStat:89,fireRateMs:185,ammoCapacity:26,reloadMs:1420,rangeMeters:72,pellets:1,spread:.012,precisionMultiplier:1.9,beamColor:"#38bdf8",bodyColor:"#102138",accentColor:"#38bdf8",unlockLevel:4,unlockCost:960,soundType:"rifle",modelShape:"rifle"},{id:"spectre_precision",name:"Spectre Precision Rail",slot:"primary",category:"Marksman Rail Blaster",rarity:"epic",description:"Long-barrel coherent plasma railgun built for massive critical core multiplier strikes.",damage:86,accuracyStat:97,fireRateMs:880,ammoCapacity:6,reloadMs:2050,rangeMeters:110,pellets:1,spread:.004,precisionMultiplier:2.45,beamColor:"#a855f7",bodyColor:"#19112b",accentColor:"#c084fc",unlockLevel:5,unlockCost:1350,soundType:"sniper",modelShape:"sniper"},{id:"gemini_dual",name:"Gemini Dual Blasters",slot:"primary",category:"Synchronized Akimbo",rarity:"legendary",description:"Paired left/right twin photon blasters alternating relentless dual energy arcs.",damage:23,accuracyStat:79,fireRateMs:110,ammoCapacity:38,reloadMs:1620,rangeMeters:42,pellets:2,spread:.04,precisionMultiplier:1.55,beamColor:"#facc15",bodyColor:"#26210c",accentColor:"#facc15",unlockLevel:6,unlockCost:1950,soundType:"dual",modelShape:"dual"},{id:"titan_cannon",name:"Titan Ion Cannon",slot:"primary",category:"Mythic Heavy Siege",rarity:"mythic",description:"Apex heavy ion accelerator engineered to shatter multi-phase Boss Drone shields.",damage:112,accuracyStat:85,fireRateMs:1080,ammoCapacity:5,reloadMs:2350,rangeMeters:85,pellets:1,spread:.015,precisionMultiplier:1.75,beamColor:"#ff2e63",bodyColor:"#260b14",accentColor:"#ff2e63",unlockLevel:8,unlockCost:2800,soundType:"cannon",modelShape:"cannon"}];function Gt(s){return Nt.find(e=>e.id===s)||Nt.find(e=>e.id==="vanguard_plasma")}const si=[{id:"energy_grenade",name:"Energy Grenade",kind:"grenade",rarity:"common",icon:"💥",description:"Virtual plasma charge triggering a 3D shockwave dealing heavy AoE damage to nearby drones.",cooldownSec:12,durationSec:1.2,maxChargesPerMatch:5,unlockCost:0,color:"#ff6b35"},{id:"flashbang",name:"Photon Flashbang",kind:"grenade",rarity:"uncommon",icon:"✨",description:"Blinding holographic flashburst that disorients enemy drones and interrupts incoming fire for 3.5s.",cooldownSec:13,durationSec:3.5,maxChargesPerMatch:5,unlockCost:280,color:"#fef08a"},{id:"emp_pulse",name:"EMP Pulse",kind:"grenade",rarity:"rare",icon:"⚡",description:"Electromagnetic shockwave that strips enemy shields instantly and stuns drones for 4.5s.",cooldownSec:15,durationSec:4.5,maxChargesPerMatch:4,unlockCost:450,color:"#38bdf8"},{id:"shield_device",name:"Shield Device",kind:"tactical",rarity:"common",icon:"🛡️",description:"Projects a hexagonal frontal holographic barrier reducing incoming virtual blasts by 70% for 6s.",cooldownSec:14,durationSec:6,maxChargesPerMatch:6,unlockCost:0,color:"#00f0ff"},{id:"repair_module",name:"Healing / Repair Module",kind:"tactical",rarity:"uncommon",icon:"💚",description:"Suit nanobots immediately restore +48 HP and +30 Shield energy during intense waves.",cooldownSec:16,durationSec:2,maxChargesPerMatch:5,unlockCost:340,color:"#10b981"},{id:"tactical_scanner",name:"Tactical Scanner",kind:"tactical",rarity:"rare",icon:"📡",description:"Sweeps the room with 3D AR pulse highlighting stealth drones, piercing cover, and granting +25% damage.",cooldownSec:14,durationSec:7,maxChargesPerMatch:6,unlockCost:480,color:"#a855f7"},{id:"drone_disruptor",name:"Drone Disruptor",kind:"tactical",rarity:"epic",icon:"🧲",description:"Hacks hostile drone navigation, slowing all targets by 65% and exposing critical cores for 6s.",cooldownSec:17,durationSec:6,maxChargesPerMatch:4,unlockCost:650,color:"#facc15"},{id:"decoy_device",name:"Decoy Device",kind:"tactical",rarity:"epic",icon:"👤",description:"Deploys a 3D holographic operator decoy that attracts hostile laser fire away from you for 6.5s.",cooldownSec:15,durationSec:6.5,maxChargesPerMatch:5,unlockCost:560,color:"#ec4899"}],Lr=[{id:"vanguard_ops",name:"Commander Vanguard",callsign:"UNIT-01",rarity:"common",description:"Frontline futuristic military operator outfitted in balanced titanium-composite AR armor.",primaryColor:"#1e3a5f",visorColor:"#00f0ff",unlockCost:0,bonusText:"+5% Reload Stability"},{id:"ghost_recon",name:"Spectre Recon",callsign:"GHOST-7",rarity:"rare",description:"Stealth cyber-infiltrator with optical HUD visor and lightweight carbon exosuit.",primaryColor:"#23163b",visorColor:"#a855f7",unlockCost:750,bonusText:"+8% Precision Core Bonus"},{id:"aegis_titan",name:"Aegis Heavy",callsign:"TITAN-4",rarity:"epic",description:"Reinforced defense specialist engineered for prolonged Drone Survival & Boss Hunt raids.",primaryColor:"#0f3329",visorColor:"#10b981",unlockCost:1100,bonusText:"+15 Max Shield Capacity"},{id:"valkyrie_prime",name:"Valkyrie Prime",callsign:"APEX-9",rarity:"legendary",description:"Elite gold-and-crimson tactical commander forged for Ranked Season champions.",primaryColor:"#36101e",visorColor:"#facc15",unlockCost:1800,bonusText:"+10% Match XP Boost"}],Kn=[{id:"scout_orb",name:"Scout Orb Mk-I",role:"Recon Assist",rarity:"common",description:"Orbits your 3D AR field and fires automated pulse tags every 2.2 seconds.",damagePerShot:14,fireIntervalMs:2200,shieldRegenBonus:1,unlockCost:0,color:"#00f0ff"},{id:"aegis_drone",name:"Aegis Guardian",role:"Shield Support",rarity:"rare",description:"Reinforces suit shield recharge and intercepts hostile drone volleys.",damagePerShot:12,fireIntervalMs:2400,shieldRegenBonus:4,unlockCost:650,color:"#10b981"},{id:"striker_wasp",name:"Striker Wasp X",role:"Heavy Offense",rarity:"epic",description:"Twin-emitter autonomous combat drone locking onto elite & boss weakpoints.",damagePerShot:24,fireIntervalMs:1450,shieldRegenBonus:1,unlockCost:980,color:"#f97316"}],Os=[{id:"obsidian_neon",name:"Obsidian Neon",color:"#00f0ff",body:"#0f172a",rarity:"common",cost:0},{id:"crimson_vanguard",name:"Crimson Vanguard",color:"#ff2e63",body:"#2a0c16",rarity:"rare",cost:450},{id:"emerald_phantom",name:"Emerald Phantom",color:"#10b981",body:"#09241d",rarity:"rare",cost:520},{id:"quantum_violet",name:"Quantum Violet",color:"#a855f7",body:"#1f1038",rarity:"epic",cost:800},{id:"solar_apex",name:"Solar Apex Gold",color:"#facc15",body:"#2b2009",rarity:"legendary",cost:1200}],Ga=[{id:"tactical_alloy",name:"Tactical Alloy",body:"#1e293b",energy:"#00f0ff",finish:"none",rarity:"common",cost:0},{id:"cyber_magenta",name:"Cyber Magenta",body:"#2b0f26",energy:"#ff2e93",finish:"plasma_pulse",rarity:"rare",cost:350},{id:"aurora_emerald",name:"Aurora Matrix",body:"#0c2620",energy:"#00ffd5",finish:"holo_grid",rarity:"epic",cost:550},{id:"solar_forge",name:"Solar Forge",body:"#2b1e08",energy:"#facc15",finish:"solar_flux",rarity:"legendary",cost:900},{id:"crimson_myth",name:"Crimson Overdrive",body:"#290710",energy:"#ff2e63",finish:"plasma_pulse",rarity:"mythic",cost:1450}],qa=[{id:"factory_steel",name:"Military Alloy",color:"#00f0ff",rarity:"common",cost:0},{id:"stealth_carbon",name:"Stealth Carbon",color:"#a855f7",rarity:"rare",cost:420},{id:"golden_sentinel",name:"Golden Sentinel",color:"#facc15",rarity:"legendary",cost:880}],Sd=[{id:"bundle_viper_elite",name:"Viper & Gaper Recon Pack",rarity:"rare",description:"Unlocks Gaper Sidearm + Cyber Magenta Skin + EMP Pulse at 25% discount.",items:["gaper","cyber_magenta","emp_pulse"],cost:890,originalCost:1220},{id:"bundle_onyx_ops",name:"Onyx Stealth Operations Pack",rarity:"epic",description:"Unlocks Onyx Pistol + Spectre Recon Character + Tactical Scanner.",items:["onyx","ghost_recon","tactical_scanner"],cost:1490,originalCost:1980}],wd=[{id:"cyber_striker",label:"Cyber Striker",emoji:"🦾",color:"#00f0ff"},{id:"neon_recon",label:"Neon Recon",emoji:"🕶️",color:"#a855f7"},{id:"aegis_titan",label:"Aegis Titan",emoji:"🛡️",color:"#10b981"},{id:"plasma_ace",label:"Plasma Ace",emoji:"⚡",color:"#facc15"},{id:"valkyrie_op",label:"Valkyrie Op",emoji:"🎯",color:"#ff2e63"},{id:"drone_master",label:"Drone Master",emoji:"🤖",color:"#38bdf8"}],wf=["Rookie Striker","Viper Specialist","Onyx Sharpshooter","AR Drone Hunter","Boss Slayer","Squad Commander","Season 1 Legend"],Mf=[{id:"starter_bolt",label:"Starter Bolt",icon:"⚡"},{id:"precision_eye",label:"Precision Eye",icon:"🎯"},{id:"shield_wall",label:"Aegis Wall",icon:"🛡️"},{id:"boss_crown",label:"Boss Crown",icon:"👑"},{id:"streak_flame",label:"Streak Flame",icon:"🔥"},{id:"squad_star",label:"Squad Alpha",icon:"🌟"}],Md=[{tier:1,title:"200 Arena Coins",type:"coins",value:200,rarity:"common",icon:"🪙"},{tier:2,title:"Title: Viper Specialist",type:"title",value:"Viper Specialist",rarity:"uncommon",icon:"🏷️"},{tier:3,title:"350 Arena Coins",type:"coins",value:350,rarity:"uncommon",icon:"🪙"},{tier:4,title:"Skin: Cyber Magenta",type:"skin",value:"cyber_magenta",rarity:"rare",icon:"🎨"},{tier:5,title:"Drone Skin: Stealth Carbon",type:"drone_skin",value:"stealth_carbon",rarity:"rare",icon:"🤖"},{tier:6,title:"500 Arena Coins",type:"coins",value:500,rarity:"rare",icon:"🪙"},{tier:7,title:"Weapon: Onyx Pistol",type:"weapon",value:"onyx",rarity:"rare",icon:"🔫"},{tier:8,title:"Badge: Boss Crown",type:"badge",value:"boss_crown",rarity:"epic",icon:"👑"},{tier:9,title:"Skin: Aurora Matrix",type:"skin",value:"aurora_emerald",rarity:"epic",icon:"✨"},{tier:10,title:"750 Arena Coins",type:"coins",value:750,rarity:"epic",icon:"🪙"},{tier:11,title:"Drone Skin: Golden Sentinel",type:"drone_skin",value:"golden_sentinel",rarity:"legendary",icon:"🛸"},{tier:12,title:"Skin: Solar Forge",type:"skin",value:"solar_forge",rarity:"legendary",icon:"🔥"},{tier:13,title:"1000 Arena Coins",type:"coins",value:1e3,rarity:"legendary",icon:"🪙"},{tier:14,title:"Title: Season 1 Legend",type:"title",value:"Season 1 Legend",rarity:"mythic",icon:"🏆"},{tier:15,title:"Skin: Crimson Overdrive",type:"skin",value:"crimson_myth",rarity:"mythic",icon:"💎"}],Wa={omega_sentinel:{id:"omega_sentinel",name:"OMEGA SENTINEL MK-IV",subtitle:"Tri-Phase Orbital Command Core",maxHp:950,maxShield:380,phases:3,color:"#ff2e63",xpReward:460,coinReward:290,description:"Cycles through Plasma Barrage, Rotating 3D Holo-Shield, and Overdrive Drone Summon phases."},plasma_leviathan:{id:"plasma_leviathan",name:"PLASMA LEVIATHAN",subtitle:"Heavy Siege Dreadnought",maxHp:1300,maxShield:520,phases:3,color:"#f97316",xpReward:600,coinReward:380,description:"Armored 3D dreadnought with exposed thermal vents and EMP shockwave pulses."},cyber_valkyrie:{id:"cyber_valkyrie",name:"CYBER VALKYRIE APEX",subtitle:"High-Mobility Stealth Commander",maxHp:1100,maxShield:450,phases:3,color:"#a855f7",xpReward:680,coinReward:440,description:"Rapid lateral dashes, optical stealth cloaking intervals, and precision laser volleys."}},$l=[{id:"m01_basic_training",order:1,title:"01. AR Room Calibration & First Contact",category:"training",difficulty:"Beginner",description:"Calibrate your real-world 3D AR room view and neutralize 6 scout drones.",objectiveText:"Eliminate 6 3D Scout Drones",requiredLevel:1,targetKills:6,timeLimitSec:90,enemyTypes:["practice_target","scout_drone"],xpReward:130,coinReward:90},{id:"m02_aim_calibration",order:2,title:"02. Precision Aim Training",category:"aim",difficulty:"Beginner",description:"Track fast-strafing 3D drones across your room using device gyro or touch.",objectiveText:"Destroy 10 moving targets",requiredLevel:1,targetKills:10,timeLimitSec:80,enemyTypes:["practice_target","scout_drone"],xpReward:160,coinReward:110},{id:"m03_accuracy_trial",order:3,title:"03. Viper Marksman Accuracy Trial",category:"accuracy",difficulty:"Standard",description:"Neutralize 8 drones while maintaining at least 55% accuracy.",objectiveText:"8 Eliminations with >= 55% Accuracy",requiredLevel:1,targetKills:8,timeLimitSec:90,minAccuracy:55,enemyTypes:["scout_drone","striker_drone"],xpReward:195,coinReward:135},{id:"m04_reload_drill",order:4,title:"04. Tactical Reload Mastery",category:"reload",difficulty:"Standard",description:"Perform 3 tactical reloads under pressure and eliminate 10 drones.",objectiveText:"10 Kills + 3 Tactical Reloads",requiredLevel:1,targetKills:10,timeLimitSec:100,requiredReloads:3,enemyTypes:["scout_drone","striker_drone"],xpReward:210,coinReward:145},{id:"m05_drone_sweep",order:5,title:"05. Sector Alpha Drone Sweep",category:"elimination",difficulty:"Standard",description:"Clear a mixed Scout and Striker drone squad invading your room.",objectiveText:"Eliminate 14 Hostile Drones",requiredLevel:2,targetKills:14,timeLimitSec:110,enemyTypes:["scout_drone","striker_drone"],xpReward:240,coinReward:165},{id:"m06_relay_defense",order:6,title:"06. Relay Core Defense",category:"defense",difficulty:"Standard",description:"Defend the 3D holographic Relay Core from striker and heavy waves.",objectiveText:"Defend Core & Eliminate 15 Drones",requiredLevel:2,targetKills:15,timeLimitSec:120,defenseCoreHp:320,enemyTypes:["scout_drone","striker_drone","heavy_shield_drone"],xpReward:275,coinReward:190},{id:"m07_shield_breakers",order:7,title:"07. Heavy Shield Breakers",category:"elimination",difficulty:"Hard",description:"Armored Heavy Shield Drones deployed! Use EMP Pulse or core hits.",objectiveText:"Destroy 12 Heavy & Striker Drones",requiredLevel:3,targetKills:12,timeLimitSec:120,enemyTypes:["heavy_shield_drone","striker_drone"],xpReward:310,coinReward:220},{id:"m08_blitz_timer",order:8,title:"08. 60-Second Blitz Challenge",category:"timed",difficulty:"Hard",description:"High-speed arena blitz: clear 12 drones before the countdown hits zero.",objectiveText:"12 Eliminations within 60 seconds",requiredLevel:3,targetKills:12,timeLimitSec:60,enemyTypes:["scout_drone","striker_drone"],xpReward:330,coinReward:235},{id:"m09_boss_omega",order:9,title:"09. BOSS HUNT: Omega Sentinel",category:"boss",difficulty:"Boss",description:"Confront the 3D Omega Sentinel Mk-IV across 3 combat phases.",objectiveText:"Defeat Omega Sentinel Mk-IV",requiredLevel:4,targetKills:1,timeLimitSec:180,bossId:"omega_sentinel",enemyTypes:["boss_omega","scout_drone"],xpReward:500,coinReward:340},{id:"m10_boss_leviathan",order:10,title:"10. BOSS HUNT: Plasma Leviathan",category:"boss",difficulty:"Boss",description:"Shatter the siege shield of the Plasma Leviathan Dreadnought.",objectiveText:"Defeat Plasma Leviathan",requiredLevel:5,targetKills:1,timeLimitSec:200,bossId:"plasma_leviathan",enemyTypes:["boss_leviathan","heavy_shield_drone"],xpReward:650,coinReward:430},{id:"m11_boss_valkyrie",order:11,title:"11. APEX BOSS: Cyber Valkyrie",category:"boss",difficulty:"Boss",description:"Defeat the fastest cloaked 3D drone commander in Mobeen Strike AR.",objectiveText:"Defeat Cyber Valkyrie Apex",requiredLevel:6,targetKills:1,timeLimitSec:210,bossId:"cyber_valkyrie",enemyTypes:["boss_valkyrie","stealth_assassin"],xpReward:820,coinReward:560}],Hl=[{id:"daily_elim_15",type:"daily",title:"Daily AR Sweep",description:"Score 15 eliminations in any 3D AR mode today.",progress:0,target:15,xpReward:180,coinReward:140,claimed:!1},{id:"daily_precision_5",type:"daily",title:"Core Precision",description:"Land 5 critical core hits today.",progress:0,target:5,xpReward:150,coinReward:110,claimed:!1},{id:"daily_mission_1",type:"daily",title:"Solo Operation",description:"Complete 1 Solo AR or Mission run.",progress:0,target:1,xpReward:160,coinReward:120,claimed:!1},{id:"weekly_wins_5",type:"weekly",title:"Weekly Champion",description:"Win 5 matches across Solo, FFA, Teams, or Boss Hunt.",progress:0,target:5,xpReward:500,coinReward:380,claimed:!1},{id:"weekly_kills_60",type:"weekly",title:"Drone Terminator",description:"Reach 60 eliminations this week.",progress:0,target:60,xpReward:540,coinReward:420,claimed:!1},{id:"event_neon_surge",type:"event",title:"Special Event: Cyber Vanguard",description:"Defeat any 3D Boss Drone during Season 1.",progress:0,target:1,xpReward:700,coinReward:550,claimed:!1},{id:"col_weapons_4",type:"collection",title:"Arsenal Collector",description:"Unlock 4 weapons in your Army collection.",progress:2,target:4,xpReward:400,coinReward:320,claimed:!1},{id:"ach_first_blood",type:"achievement",title:"First Contact",description:"Complete your first 3D AR combat match.",progress:0,target:1,xpReward:140,coinReward:110,claimed:!1},{id:"ach_boss_slayer",type:"achievement",title:"Apex Boss Slayer",description:"Defeat 3 Boss Drones.",progress:0,target:3,xpReward:650,coinReward:500,claimed:!1}],Ef={default:{hit:"#00f0ff",precision:"#facc15",damage:"#ff2e63",friendly:"#10b981",enemy:"#ff2e63"},protanopia:{hit:"#38bdf8",precision:"#fde047",damage:"#f97316",friendly:"#06b6d4",enemy:"#eab308"},deuteranopia:{hit:"#60a5fa",precision:"#facc15",damage:"#ec4899",friendly:"#38bdf8",enemy:"#f97316"},tritanopia:{hit:"#22d3ee",precision:"#fb7185",damage:"#ef4444",friendly:"#2dd4bf",enemy:"#f43f5e"}},Vl={};class Af{constructor(){F(this,"webVideoEl",null);F(this,"webStream",null);F(this,"cameraActive",!1)}get isAndroid(){return typeof window<"u"&&!!window.MobeenNative?.isNativeAndroid?.()}getAppInfo(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getAppInfo())}catch{}return{appName:"Mobeen Strike AR",packageName:"com.sardarmobeen.mobeenstrikear",versionName:"2.2.0",versionCode:4,creator:"Created & Developed by Sardar Mobeen"}}getBuildSupabaseConfig(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getBuildSupabaseConfig())}catch{return{url:"",anonKey:""}}return{url:Vl?.VITE_SUPABASE_URL||"",anonKey:Vl?.VITE_SUPABASE_ANON_KEY||""}}getDeviceCapabilities(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getDeviceCapabilities())}catch{}const e=typeof navigator<"u"?navigator:{},t=!!(e.mediaDevices&&e.mediaDevices.getUserMedia),i=e.hardwareConcurrency||4,n=(e.deviceMemory||4)*1024,r=n<=4096||i<=4;return{manufacturer:"Web Preview",model:"Browser Runtime",device:"web",androidVersion:"N/A (Install APK on Android 12-16 for CameraX & ARCore)",sdkInt:0,totalRamMb:n,availableRamMb:Math.round(n*.55),isLowRamDevice:r,cpuCores:i,hasCamera:t,hasBackCamera:t,cameraHardwareLevel:t?"WEB_MEDIA_DEVICES":"NONE",hasGyroscope:typeof DeviceOrientationEvent<"u",hasRotationVector:typeof DeviceOrientationEvent<"u",hasAccelerometer:typeof DeviceMotionEvent<"u",arCoreSupported:!1,arCoreStatus:"ANDROID_APK_REQUIRED",depthSupported:!1,recommendedArMode:t?"estimated_vision":"practice_fallback",modeExplanation:t?"Browser preview mode: real CameraX and Google ARCore activate automatically inside the Android APK.":"No camera detected. Running Non-AR Practice Arena fallback.",recommendedGraphics:r?"low":"medium",recommendedFps:r?30:60,android12Plus:!1}}hasCameraPermission(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.hasCameraPermission():this.cameraActive}requestCameraPermission(){return this.isAndroid&&window.MobeenNative?new Promise(e=>{const t=i=>{window.removeEventListener("native:cameraPermission",t);const n=i.detail;e(!!n?.granted)};window.addEventListener("native:cameraPermission",t),window.MobeenNative.requestCameraPermission()}):this.startCamera("medium")}async startCamera(e){if(typeof document<"u"&&(document.documentElement.classList.add("ar-camera-active"),document.body.classList.add("ar-camera-active")),this.isAndroid&&window.MobeenNative){const t=await new Promise(i=>{let n=!1;const r=c=>{n||(n=!0,window.removeEventListener("native:cameraState",a),window.removeEventListener("native:cameraPermission",o),window.clearTimeout(l),i(c))},a=c=>{const d=c.detail?.state;d==="active"?r(!0):(d==="error"||d==="permission_denied")&&r(!1)},o=c=>{c.detail?.granted===!1&&r(!1)},l=window.setTimeout(()=>{r(!!window.MobeenNative?.hasCameraPermission?.())},3500);window.addEventListener("native:cameraState",a),window.addEventListener("native:cameraPermission",o),window.MobeenNative.startCamera(e),window.MobeenNative.startSensors()});return this.cameraActive=t,!t&&typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),t}if(typeof navigator<"u"&&navigator.mediaDevices?.getUserMedia)try{const t=e==="low"?{width:640,height:480}:e==="high"?{width:1280,height:720}:{width:960,height:540};return this.webStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},...t},audio:!1}),this.webVideoEl||(this.webVideoEl=document.createElement("video"),this.webVideoEl.id="web-camera-bg",this.webVideoEl.autoplay=!0,this.webVideoEl.muted=!0,this.webVideoEl.playsInline=!0,document.body.prepend(this.webVideoEl)),this.webVideoEl.srcObject=this.webStream,await this.webVideoEl.play(),this.cameraActive=!0,!0}catch{return this.cameraActive=!1,typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),!1}return typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),!1}stopCamera(){if(typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),this.cameraActive=!1,this.isAndroid&&window.MobeenNative){window.MobeenNative.stopCamera(),window.MobeenNative.stopSensors();return}this.webStream&&(this.webStream.getTracks().forEach(e=>e.stop()),this.webStream=null),this.webVideoEl&&(this.webVideoEl.remove(),this.webVideoEl=null)}setCameraQuality(e){this.isAndroid&&window.MobeenNative&&window.MobeenNative.setCameraQuality(e)}triggerHaptic(e,t){if(t){if(this.isAndroid&&window.MobeenNative)window.MobeenNative.triggerHaptic(e);else if(typeof navigator<"u"&&navigator.vibrate){const i=e==="heavy_fire"?35:e==="damage"?[40,30,50]:18;navigator.vibrate(i)}}}openExternalAuthUrl(e){this.isAndroid&&window.MobeenNative?window.MobeenNative.openExternalAuthUrl(e):window.location.href=e}getLocalIp(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.getLocalIp():"192.168.1.100"}startLanHost(e,t,i){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.startLanHost(e,t,i))}catch(n){return{ok:!1,error:n.message}}return{ok:!1,error:"LAN Wi-Fi/Hotspot hosting requires the Android APK"}}connectLanHost(e,t){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.connectLanHost(e,t))}catch(i){return{ok:!1,error:i.message}}return{ok:!1,error:"LAN Wi-Fi connection requires the Android APK"}}sendLanMessage(e){return this.isAndroid&&window.MobeenNative?window.MobeenNative.sendLanMessage(JSON.stringify(e)):!1}startLanDiscovery(){this.isAndroid&&window.MobeenNative&&window.MobeenNative.startLanDiscovery()}stopLan(){this.isAndroid&&window.MobeenNative&&window.MobeenNative.stopLan()}clearCache(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.clearAppCache():!0}setOrientationMode(e){if(this.isAndroid&&window.MobeenNative){window.MobeenNative.setOrientationMode(e);return}typeof screen<"u"&&screen.orientation?.lock&&(e==="gameplay_landscape"||e==="landscape_lock"?screen.orientation.lock("landscape").catch(()=>{}):e==="portrait_menu"?screen.orientation.lock("portrait").catch(()=>{}):screen.orientation.unlock?.())}async shareInvite(e,t=!0){if(this.isAndroid&&window.MobeenNative)return window.MobeenNative.shareInvite(e,t),!0;if(t&&typeof window<"u")return window.open(`https://wa.me/?text=${encodeURIComponent(e)}`,"_blank","noopener"),!0;if(typeof navigator<"u"&&navigator.share)try{return await navigator.share({title:"Mobeen Strike AR Match Invite",text:e}),!0}catch{return!1}try{return await navigator.clipboard?.writeText(e),!0}catch{return!1}}onOrientationChanged(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n&&e(n)};return window.addEventListener("native:orientationChanged",t),()=>window.removeEventListener("native:orientationChanged",t)}onRoomInvite(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n?.roomCode&&e(n.roomCode)};return window.addEventListener("native:roomInvite",t),()=>window.removeEventListener("native:roomInvite",t)}onSensor(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n&&e(n)};return window.addEventListener("native:sensor",t),()=>window.removeEventListener("native:sensor",t)}onCoverFrame(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n&&e(n)};return window.addEventListener("native:coverFrame",t),()=>window.removeEventListener("native:coverFrame",t)}onOAuthCallback(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n?.url&&e(n.url)};return window.addEventListener("native:oauthCallback",t),()=>window.removeEventListener("native:oauthCallback",t)}onLanMessage(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n&&e(n)};return window.addEventListener("native:lan:message",t),()=>window.removeEventListener("native:lan:message",t)}onLanRooms(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n?.rooms&&e(n.rooms)};return window.addEventListener("native:lan:rooms",t),()=>window.removeEventListener("native:lan:rooms",t)}}const Pe=new Af,ea="https://ecuzkxkprmjhkesczccp.supabase.co",ta="sb_publishable_Z7cA3CldyWWrf5qNMHt-pw_r1LhIQQi",Mi={cloudConfig:"msar_cloud_config_v2",localState:"msar_local_state_v2",settings:"msar_settings_v2"},Gl={graphics:"medium",fpsLimit:60,textureQuality:"medium",shadowQuality:"low",effectsQuality:"medium",resolutionScale:1,dynamicResolution:!0,batterySaver:!1,cameraQuality:"medium",masterVolume:.85,sfxVolume:.9,musicVolume:.35,voiceChatMode:"muted",hapticsEnabled:!0,crosshairStyle:"tactical_cross",crosshairColor:"#00f0ff",crosshairSize:1,cameraSensitivity:1,aimSensitivity:1,adsSensitivity:.8,gyroEnabled:!0,orientationMode:"auto_rotate",hudLayout:"standard",leftHanded:!1,autoRotation:!0,hudOpacity:.9,colorblindMode:"default",language:"en",showCoverOverlay:!0,safePlayAcknowledged:!1};function Tf(s,e){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let i=s;for(let n=0;n<e;n++)i+=t[Math.floor(Math.random()*t.length)];return i}function xs(s){return Math.max(1,Math.floor(Math.sqrt(Math.max(0,s)/180))+1)}function Rf(s){return s>=3200?"Apex Legend":s>=2600?"Cyber Master":s>=2100?"Diamond I":s>=1750?"Platinum I":s>=1450?"Gold I":s>=1200?"Silver I":"Bronze I"}function ql(){return[{item_type:"primary",item_id:"vanguard_plasma",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"primary"},{item_type:"secondary",item_id:"viper_pistol",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"secondary"},{item_type:"tactical",item_id:"shield_device",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"tactical"},{item_type:"grenade",item_id:"energy_grenade",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"grenade"},{item_type:"character",item_id:"vanguard_ops",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"character"},{item_type:"skin",item_id:"obsidian_neon",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"armor_skin"},{item_type:"weapon_skin",item_id:"tactical_alloy",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{}},{item_type:"drone_skin",item_id:"factory_steel",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{}},{item_type:"companion",item_id:"scout_orb",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"companion"}]}function Wl(){return[{name:"Alpha Assault",primary:"vanguard_plasma",secondary:"viper_pistol",special:"vanguard_plasma",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"},{name:"Recon Strike",primary:"vanguard_plasma",secondary:"viper_pistol",special:"viper_pistol",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"},{name:"Boss Siege",primary:"vanguard_plasma",secondary:"viper_pistol",special:"vanguard_plasma",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"}]}function ia(s,e,t=!0){const i=e||`guest_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,n=(s||`Striker_${Math.floor(1e3+Math.random()*9e3)}`).replace(/[^a-zA-Z0-9_]/g,"").slice(0,20)||"Striker01";return{id:i,player_code:Tf("MS-",6),username:n,display_name:n,country_code:"PK",avatar_id:"cyber_striker",character_id:"vanguard_ops",armor_skin:"obsidian_neon",drone_skin:"factory_steel",title:"Rookie Striker",badge:"starter_bolt",squad_id:null,squad_name:null,squad_tag:null,is_guest:t,email:null,email_verified:!1,google_linked:!1,level:1,xp:0,coins:850,battle_pass_xp:0,battle_pass_tier:1,daily_login_streak:1,last_daily_claim_date:null,rank_points:1e3,rank_tier:"Bronze I",wins:0,losses:0,draws:0,matches_played:0,kills:0,deaths:0,shots_fired:0,shots_hit:0,precision_hits:0,win_streak:0,best_win_streak:0,total_play_seconds:0,armor_level:1,shield_level:1,active_companion:"scout_orb",online_status:"online",privacy_settings:{profileVisibility:"public",showOnline:!0,allowFriendRequests:!0,allowInvites:!0,showMatchHistory:!0,safePlayParentalLock:!1},alert_settings:{matchInvites:!0,friendRequests:!0,dailyRewards:!0,missionReminders:!0,squadAlerts:!0,events:!0}}}class Cf{constructor(){F(this,"supabase",null);F(this,"cloudConfig",{url:ea,anonKey:ta});F(this,"state");F(this,"settings");F(this,"listeners",new Set);F(this,"passwordRecoveryMode",!1);F(this,"passwordRecoveryError",null);F(this,"lastResetSentMs",0);this.settings=this.loadSettings(),this.state=this.loadLocalState(),this.initCloudClient(),this.bindOAuthDeepLink()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){this.saveLocalState(),this.listeners.forEach(e=>e())}get client(){return this.supabase}get isCloudConnected(){return this.supabase!==null}get isSignedInCloud(){return this.supabase!==null&&!!(this.state.profile&&!this.state.profile.is_guest)}getCloudConfig(){return{...this.cloudConfig}}setCloudConfig(e,t){const i=e.trim().replace(/\/+$/,""),n=t.trim();return!i||!n?(localStorage.removeItem(Mi.cloudConfig),this.cloudConfig={url:ea,anonKey:ta},this.initCloudClient(),this.emit(),{ok:!0}):i.startsWith("https://")?n.includes("service_role")||n.startsWith("sb_secret_")?{ok:!1,error:"Security block: never enter a service_role or secret key in the client app."}:(this.cloudConfig={url:i,anonKey:n},localStorage.setItem(Mi.cloudConfig,JSON.stringify(this.cloudConfig)),this.initCloudClient(),this.emit(),{ok:!0}):{ok:!1,error:"Supabase URL must start with https://"}}initCloudClient(){const e=Pe.getBuildSupabaseConfig();let t={};try{const r=localStorage.getItem(Mi.cloudConfig);r&&(t=JSON.parse(r))}catch{}const i=t.url||e.url||ea,n=t.anonKey||e.anonKey||ta;this.cloudConfig={url:i,anonKey:n},this.supabase=Sf(i,n,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,flowType:"pkce"},realtime:{params:{eventsPerSecond:20}}})}bindOAuthDeepLink(){Pe.onOAuthCallback(async e=>{await this.handleOAuthCallbackUrl(e)})}get isPasswordRecoveryActive(){return this.passwordRecoveryMode}get recoveryError(){return this.passwordRecoveryError}clearPasswordRecovery(){this.passwordRecoveryMode=!1,this.passwordRecoveryError=null,this.emit()}async handleOAuthCallbackUrl(e){if(!this.supabase)return{ok:!1,error:"Cloud client unavailable"};try{const t=new URL(e),i=t.searchParams.get("code"),n=t.searchParams.get("error_description")||t.searchParams.get("error"),r=t.searchParams.get("type")==="recovery"||t.hash.includes("type=recovery")||t.pathname.includes("reset");if(n){const a=decodeURIComponent(n.replace(/\+/g," "));return(r||a.toLowerCase().includes("expired")||a.toLowerCase().includes("otp"))&&(this.passwordRecoveryMode=!0,this.passwordRecoveryError=a,this.emit()),{ok:!1,recovery:r,error:a}}if(i){const{data:a,error:o}=await this.supabase.auth.exchangeCodeForSession(i);if(o)return r&&(this.passwordRecoveryMode=!0,this.passwordRecoveryError=o.message,this.emit()),{ok:!1,recovery:r,error:o.message};if(r)return this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit(),{ok:!0,recovery:!0};if(a.user)return await this.hydrateFromCloudUser(a.user),this.emit(),{ok:!0}}if(t.hash&&t.hash.includes("access_token=")){const a=new URLSearchParams(t.hash.slice(1)),o=a.get("access_token"),l=a.get("refresh_token");if(o&&l){const{data:c,error:d}=await this.supabase.auth.setSession({access_token:o,refresh_token:l});if(d)return{ok:!1,error:d.message};if(r)return this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit(),{ok:!0,recovery:!0};if(c.user)return await this.hydrateFromCloudUser(c.user),this.emit(),{ok:!0}}}return{ok:!1,error:"Callback contained no authorization code"}}catch(t){return{ok:!1,error:t.message}}}async restoreSession(){if(this.supabase){this.supabase.auth.onAuthStateChange(e=>{e==="PASSWORD_RECOVERY"&&(this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit())});try{if(typeof window<"u"&&(window.location.search.includes("code=")||window.location.hash.includes("access_token=")||window.location.search.includes("error=")||window.location.hash.includes("type=recovery"))&&(await this.handleOAuthCallbackUrl(window.location.href),this.passwordRecoveryMode))return null;const{data:e}=await this.supabase.auth.getUser();if(e.user)return await this.hydrateFromCloudUser(e.user),this.emit(),this.state.profile}catch{}}return this.state.profile}async hydrateFromCloudUser(e){if(!this.supabase)return;const t=this.state.profile?.is_guest?{...this.state.profile}:null,i=t?[...this.state.inventory]:[],{data:n}=await this.supabase.from("msar_profiles").select("*, msar_squads(name, tag)").eq("id",e.id).maybeSingle(),r=!!(e.app_metadata?.provider==="google"||e.identities?.some(u=>u.provider==="google"));if(n){const u=n.msar_squads,h=Array.isArray(n.guest_migrated_nonces)?n.guest_migrated_nonces:[],p=!!(t&&t.id&&!h.includes(t.id)&&(t.xp>0||t.coins>850)),g=p?Number(n.coins)+Math.max(0,t.coins-850):Number(n.coins),v=p?Number(n.xp)+t.xp:Number(n.xp);this.state.profile={...ia(n.username,e.id,!1),...n,coins:g,xp:v,level:xs(v),squad_name:u?.name||null,squad_tag:u?.tag||null,email:e.email||null,email_verified:!!e.email_confirmed_at,google_linked:r,is_guest:!1},p&&await this.supabase.from("msar_profiles").update({xp:v,coins:g,level:xs(v),guest_migrated_nonces:[...h,t.id],updated_at:new Date().toISOString()}).eq("id",e.id)}else{const u=(t?.username||e.user_metadata?.username||e.user_metadata?.full_name||e.email?.split("@")[0]||"Striker").replace(/[^a-zA-Z0-9_]/g,"").slice(0,15),h=`${u.length>=3?u:"Striker"}_${e.id.slice(0,5)}`,p=ia(h,e.id,!1);p.display_name=e.user_metadata?.full_name||t?.display_name||h,p.avatar_url=e.user_metadata?.avatar_url||null,p.email=e.email||null,p.email_verified=!!e.email_confirmed_at,p.google_linked=r,t&&(p.xp=t.xp,p.level=xs(t.xp),p.coins=Math.max(p.coins,t.coins),p.wins=t.wins,p.kills=t.kills,p.matches_played=t.matches_played),await this.supabase.from("msar_profiles").upsert({id:e.id,player_code:p.player_code,username:p.username,display_name:p.display_name,avatar_url:p.avatar_url,country_code:p.country_code,level:p.level,xp:p.xp,coins:p.coins,wins:p.wins,kills:p.kills,matches_played:p.matches_played,guest_migrated_nonces:t?[t.id]:[],is_guest:!1,online_status:"online"}),this.state.profile=p;const g=i.length>0?i:ql();for(const v of g)await this.supabase.from("msar_inventory").upsert({user_id:e.id,...v},{onConflict:"user_id,item_type,item_id"})}const[a,o,l,c,d]=await Promise.all([this.supabase.from("msar_inventory").select("*").eq("user_id",e.id),this.supabase.from("msar_mission_progress").select("*").eq("user_id",e.id),this.supabase.from("msar_battle_pass_claims").select("tier").eq("user_id",e.id),this.supabase.from("msar_match_participants").select("*, msar_matches(game_mode, is_multiplayer, is_ranked, ar_mode, duration_seconds, server_validated, metadata)").eq("user_id",e.id).order("created_at",{ascending:!1}).limit(25),this.supabase.from("msar_transactions").select("*").eq("user_id",e.id).order("created_at",{ascending:!1}).limit(30)]);if(a.data&&a.data.length>0&&(this.state.inventory=a.data),o.data){const u={};for(const h of o.data)u[h.mission_id]=h;this.state.missions=u}l.data&&(this.state.claimedBattlePassTiers=l.data.map(u=>Number(u.tier))),d.data&&(this.state.transactions=d.data),c.data&&(this.state.matches=c.data.map(u=>{const h=u.msar_matches||{},p=h.metadata||{};return{id:String(u.match_id||u.id),game_mode:String(h.game_mode||"solo"),is_multiplayer:!!h.is_multiplayer,is_ranked:!!h.is_ranked,ar_mode:h.ar_mode||"estimated_vision",duration_seconds:Number(h.duration_seconds||0),outcome:u.outcome||"win",kills:Number(u.kills||0),deaths:Number(u.deaths||0),shots_fired:Number(u.shots_fired||0),shots_hit:Number(u.shots_hit||0),precision_hits:Number(u.precision_hits||0),accuracy:Number(u.accuracy||0),damage_dealt:Number(u.damage_dealt||0),xp_earned:Number(u.xp_earned||0),coins_earned:Number(u.coins_earned||0),rank_delta:Number(u.rank_delta||0),server_validated:!!h.server_validated,mission_id:p.mission_id||null,waves_cleared:Number(p.waves_cleared||0),boss_defeated:!!p.boss_defeated,opponents:Array.isArray(u.opponents)?u.opponents:[],created_at:String(u.created_at||new Date().toISOString())}})),await this.supabase.from("msar_profiles").update({online_status:"online",last_seen_at:new Date().toISOString()}).eq("id",e.id),this.pushLocalNotification("system","Cloud Account Synced",`Welcome back, ${this.state.profile?.display_name}!`)}async signInWithGoogle(){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const e=Pe.isAndroid?"com.sardarmobeen.mobeenstrikear://auth/callback":window.location.origin+window.location.pathname,{data:t,error:i}=await this.supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:e,skipBrowserRedirect:Pe.isAndroid,queryParams:{prompt:"select_account",access_type:"offline"}}});return i?{ok:!1,error:i.message}:(t?.url&&Pe.isAndroid&&Pe.openExternalAuthUrl(t.url),{ok:!0,message:"Opening Google Sign-In..."})}async signInEmail(e,t){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const{data:i,error:n}=await this.supabase.auth.signInWithPassword({email:e.trim(),password:t});return n?{ok:!1,error:n.message}:(i.user&&(await this.hydrateFromCloudUser(i.user),this.emit()),{ok:!0})}async signUpEmail(e,t,i){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const n=i.trim().replace(/[^a-zA-Z0-9_]/g,"").slice(0,20);if(n.length<3)return{ok:!1,error:"Username must be at least 3 characters."};const{data:r,error:a}=await this.supabase.auth.signUp({email:e.trim(),password:t,options:{data:{username:n,full_name:n},emailRedirectTo:Pe.isAndroid?"com.sardarmobeen.mobeenstrikear://auth/callback":window.location.origin}});return a?{ok:!1,error:a.message}:r.user&&r.user.identities&&r.user.identities.length===0?{ok:!1,error:"An account with this email already exists. Try signing in or using Forgot Password."}:r.user&&r.session?(await this.hydrateFromCloudUser(r.user),this.emit(),{ok:!0,message:"Account created & signed in!"}):{ok:!0,message:"Account created! Check your email inbox to confirm your account."}}async signInGuest(e){return(!this.state.profile||!this.state.profile.is_guest)&&(this.state.profile=ia(e?.trim()||void 0,void 0,!0)),this.emit(),{ok:!0,message:"Offline Guest Mode active — full Solo 3D AR, Army, Factory & Coins work offline and safely merge once when linked."}}async linkGuestWithEmail(e,t){const i=this.state.profile?.username||"Striker";return this.signUpEmail(e,t,i)}async resetPassword(e){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const t=Date.now(),i=6e4-(t-this.lastResetSentMs);if(i>0)return{ok:!1,error:`Please wait ${Math.ceil(i/1e3)}s before resending a reset link.`,cooldownSec:Math.ceil(i/1e3)};const n=Pe.isAndroid?"com.sardarmobeen.mobeenstrikear://auth/callback?type=recovery":`${window.location.origin}${window.location.pathname}?type=recovery`,{error:r}=await this.supabase.auth.resetPasswordForEmail(e.trim(),{redirectTo:n});return r?{ok:!1,error:r.message}:(this.lastResetSentMs=t,{ok:!0,message:"Password reset email sent! Open the link in your inbox to set a new password."})}async updatePassword(e){if(!this.supabase)return{ok:!1,error:"Cloud account required."};if(e.length<6)return{ok:!1,error:"Password must be at least 6 characters."};const{error:t}=await this.supabase.auth.updateUser({password:e});return t?{ok:!1,error:t.message}:(this.passwordRecoveryMode=!1,this.passwordRecoveryError=null,this.emit(),{ok:!0})}async updateEmail(e){if(!this.supabase)return{ok:!1,error:"Cloud account required."};const{error:t}=await this.supabase.auth.updateUser({email:e.trim()});return t?{ok:!1,error:t.message}:{ok:!0,message:"Confirmation links sent to verify your new email address."}}async revokeAllSessions(){if(!this.supabase)return{ok:!0};const{error:e}=await this.supabase.auth.signOut({scope:"global"});return this.state.profile=null,this.emit(),e?{ok:!1,error:e.message}:{ok:!0}}async runNetworkDiagnostics(){const e=performance.now();let t=!1;try{t=(await fetch(`${this.cloudConfig.url}/auth/v1/health`,{headers:{apikey:this.cloudConfig.anonKey}})).ok}catch{t=!1}return{cloudReachable:t,latencyMs:Math.round(performance.now()-e),localIp:Pe.getLocalIp(),online:typeof navigator<"u"?navigator.onLine:!0}}async signOut(){this.supabase&&this.state.profile&&!this.state.profile.is_guest&&(await this.supabase.from("msar_profiles").update({online_status:"offline",last_seen_at:new Date().toISOString()}).eq("id",this.state.profile.id),await this.supabase.auth.signOut()),this.state.profile=null,this.emit()}async deleteAccount(){if(this.supabase&&this.state.profile&&!this.state.profile.is_guest){const{error:e}=await this.supabase.functions.invoke("msar-delete-account",{body:{}});if(e)return{ok:!1,error:e.message};await this.supabase.auth.signOut({scope:"global"})}return localStorage.removeItem(Mi.localState),this.state=this.createEmptyState(),this.emit(),{ok:!0}}getState(){return this.state}getProfile(){return this.state.profile}getSettings(){return{...this.settings}}getActiveLoadout(){return this.state.loadouts[this.state.activeLoadoutIndex]||this.state.loadouts[0]}selectLoadout(e){e>=0&&e<this.state.loadouts.length&&(this.state.activeLoadoutIndex=e,this.emit())}updateActiveLoadout(e){const t=this.getActiveLoadout();this.state.loadouts[this.state.activeLoadoutIndex]={...t,...e},e.character&&this.state.profile&&(this.state.profile.character_id=e.character),this.isSignedInCloud&&this.state.profile&&this.supabase.from("msar_profiles").update({loadouts:this.state.loadouts,active_loadout_index:this.state.activeLoadoutIndex,character_id:this.state.profile.character_id}).eq("id",this.state.profile.id),this.emit()}updateSettings(e){return this.settings={...this.settings,...e},localStorage.setItem(Mi.settings,JSON.stringify(this.settings)),this.emit(),this.settings}async updateProfile(e){if(!this.state.profile)return{ok:!1,error:"Not signed in"};if(this.state.profile={...this.state.profile,...e},this.isSignedInCloud){const t=this.state.profile,{error:i}=await this.supabase.from("msar_profiles").update({display_name:t.display_name,country_code:t.country_code,avatar_id:t.avatar_id,character_id:t.character_id,armor_skin:t.armor_skin,title:t.title,badge:t.badge,armor_level:t.armor_level,shield_level:t.shield_level,active_companion:t.active_companion,privacy_settings:t.privacy_settings,alert_settings:t.alert_settings,updated_at:new Date().toISOString()}).eq("id",t.id);if(i)return{ok:!1,error:i.message}}return this.emit(),{ok:!0}}isItemUnlocked(e,t){return this.state.inventory.some(i=>i.item_type===e&&i.item_id===t)}getInventoryItem(e,t){return this.state.inventory.find(i=>i.item_type===e&&i.item_id===t)}getWeaponCustomization(e){const t=Nt.find(r=>r.id===e)||Nt[0],n=this.getInventoryItem(t.slot,e)?.custom_config||{};return{skinId:n.skinId||"tactical_alloy",primaryColor:n.primaryColor||t.bodyColor,energyColor:n.energyColor||t.beamColor,animatedFinish:n.animatedFinish||"none",optics:!!n.optics,energyCore:!!n.energyCore,coolingVent:!!n.coolingVent}}async saveWeaponCustomization(e,t){const i=Nt.find(r=>r.id===e);if(!i)return;const n=this.getInventoryItem(i.slot,e);n&&(n.custom_config={...n.custom_config,...t},this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_inventory").update({custom_config:n.custom_config}).eq("user_id",this.state.profile.id).eq("item_type",i.slot).eq("item_id",e),this.emit())}async purchaseItem(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};if(this.isItemUnlocked(e.type,e.id))return{ok:!0};if(e.requiredLevel&&t.level<e.requiredLevel)return{ok:!1,error:`Requires Level ${e.requiredLevel}`};if(t.coins<e.cost)return{ok:!1,error:`Insufficient coins (need ${e.cost}, have ${t.coins})`};t.coins-=e.cost;const i={item_type:e.type,item_id:e.id,rarity:e.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}};this.state.inventory.push(i);const n={id:`tx_${Date.now()}`,item_id:e.id,item_name:e.name,category:e.type,coins_spent:e.cost,coins_earned:0,balance_after:t.coins,created_at:new Date().toISOString()};this.state.transactions=[n,...this.state.transactions].slice(0,40);const r=this.state.challenges.find(a=>a.id==="col_weapons_4");if(r&&(e.type==="primary"||e.type==="secondary")){const a=this.state.inventory.filter(o=>o.item_type==="primary"||o.item_type==="secondary").length;r.progress=Math.min(r.target,a)}return this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_profiles").update({coins:t.coins}).eq("id",t.id),this.supabase.from("msar_inventory").upsert({user_id:t.id,...i},{onConflict:"user_id,item_type,item_id"}),this.supabase.from("msar_transactions").insert({user_id:t.id,item_id:e.id,item_name:e.name,category:e.type,coins_spent:e.cost,balance_after:t.coins})]),this.emit(),{ok:!0}}async purchaseBundle(e){const t=Sd.find(r=>r.id===e),i=this.state.profile;if(!t||!i)return{ok:!1,error:"Bundle unavailable"};if(i.coins<t.cost)return{ok:!1,error:`Need ${t.cost} coins`};i.coins-=t.cost;const n={gaper:{type:"secondary",rarity:"uncommon"},onyx:{type:"secondary",rarity:"rare"},cyber_magenta:{type:"weapon_skin",rarity:"rare"},emp_pulse:{type:"grenade",rarity:"rare"},ghost_recon:{type:"character",rarity:"rare"},tactical_scanner:{type:"tactical",rarity:"rare"}};for(const r of t.items){const a=n[r];a&&!this.isItemUnlocked(a.type,r)&&this.state.inventory.push({item_type:a.type,item_id:r,rarity:a.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}})}return this.state.transactions=[{id:`tx_${Date.now()}`,item_id:t.id,item_name:t.name,category:"bundle",coins_spent:t.cost,coins_earned:0,balance_after:i.coins,created_at:new Date().toISOString()},...this.state.transactions].slice(0,40),this.isSignedInCloud&&await this.supabase.from("msar_profiles").update({coins:i.coins}).eq("id",i.id),this.emit(),{ok:!0}}async upgradeWeapon(e){const t=Nt.find(a=>a.id===e),i=this.state.profile;if(!t||!i)return{ok:!1,error:"Weapon not found"};const n=this.getInventoryItem(t.slot,e);if(!n)return{ok:!1,error:"Unlock weapon first"};if(n.upgrade_level>=5)return{ok:!1,error:"Max upgrade level (5)"};const r=n.upgrade_level*220;return i.coins<r?{ok:!1,error:`Need ${r} coins`}:(i.coins-=r,n.upgrade_level+=1,this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_profiles").update({coins:i.coins}).eq("id",i.id),this.supabase.from("msar_inventory").update({upgrade_level:n.upgrade_level}).eq("user_id",i.id).eq("item_type",t.slot).eq("item_id",e)]),this.emit(),{ok:!0})}async claimDailyLoginReward(){const e=this.state.profile;if(!e)return{ok:!1,error:"Sign in required"};const t=new Date().toISOString().slice(0,10);if(e.last_daily_claim_date===t)return{ok:!1,error:"Already claimed today! Come back tomorrow."};const i=150+Math.min(6,e.daily_login_streak)*50;return e.coins+=i,e.daily_login_streak+=1,e.last_daily_claim_date=t,this.state.transactions=[{id:`daily_${Date.now()}`,item_id:"daily_login",item_name:`Day ${e.daily_login_streak} Login Bonus`,category:"daily_reward",coins_spent:0,coins_earned:i,balance_after:e.coins,created_at:new Date().toISOString()},...this.state.transactions].slice(0,40),this.isSignedInCloud&&await this.supabase.from("msar_profiles").update({coins:e.coins,daily_login_streak:e.daily_login_streak,last_daily_claim_date:t}).eq("id",e.id),this.emit(),{ok:!0,coins:i}}async claimBattlePassTier(e){const t=this.state.profile,i=Md.find(n=>n.tier===e);if(!t||!i)return{ok:!1,error:"Reward unavailable"};if(t.battle_pass_tier<e)return{ok:!1,error:`Reach Battle Pass Tier ${e} first`};if(this.state.claimedBattlePassTiers.includes(e))return{ok:!1,error:"Already claimed"};if(this.state.claimedBattlePassTiers.push(e),i.type==="coins")t.coins+=Number(i.value);else if(i.type==="skin")this.isItemUnlocked("weapon_skin",String(i.value))||this.state.inventory.push({item_type:"weapon_skin",item_id:String(i.value),rarity:i.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}});else if(i.type==="drone_skin")this.isItemUnlocked("drone_skin",String(i.value))||this.state.inventory.push({item_type:"drone_skin",item_id:String(i.value),rarity:i.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}});else if(i.type==="weapon"){const n=Nt.find(r=>r.id===i.value);n&&!this.isItemUnlocked(n.slot,n.id)&&this.state.inventory.push({item_type:n.slot,item_id:n.id,rarity:n.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}})}else i.type==="title"?t.title=String(i.value):i.type==="badge"&&(t.badge=String(i.value));return this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_battle_pass_claims").upsert({user_id:t.id,season_id:"S1_CYBER_VANGUARD",tier:e},{onConflict:"user_id,season_id,tier"}),this.supabase.from("msar_profiles").update({coins:t.coins,title:t.title,badge:t.badge}).eq("id",t.id)]),this.emit(),{ok:!0,message:`Claimed Tier ${e}: ${i.title}!`}}getWeaponStats(e){const t=Nt.find(a=>a.id===e)||Nt[0],i=this.getInventoryItem(t.slot,e),n=i?.upgrade_level||1,r=i?.custom_config||{};return{damage:Math.round(t.damage*(1+(n-1)*.12)*(r.energyCore?1.15:1)),accuracyStat:Math.min(99,t.accuracyStat+(n-1)*2+(r.optics?6:0)),fireRateMs:Math.round(t.fireRateMs*(r.coolingVent?.88:1)),ammoCapacity:t.ammoCapacity+(n-1)*2,reloadMs:Math.round(t.reloadMs*(r.coolingVent?.85:1)),precisionMultiplier:Number((t.precisionMultiplier+(r.optics?.25:0)).toFixed(2))}}async submitMatchResult(e){const t=this.state.profile,i=e.shots_fired>0?Number((e.shots_hit/e.shots_fired*100).toFixed(1)):0,n=`msar_${Date.now()}_${Math.random().toString(36).slice(2,10)}`;let r=!1,a=(e.outcome==="win"?180:e.outcome==="draw"?95:55)+e.kills*24+e.precision_hits*12+(e.waves_cleared||0)*40+(e.boss_defeated?180:0),o=(e.outcome==="win"?95:e.outcome==="draw"?50:30)+e.kills*10+(e.waves_cleared||0)*20+(e.boss_defeated?150:0),l=Math.round(a*.65),c=e.is_ranked||e.is_multiplayer?e.outcome==="win"?30:e.outcome==="draw"?6:-16:e.outcome==="win"?10:0,d=n;if(this.isSignedInCloud&&t)try{const{data:h,error:p}=await this.supabase.functions.invoke("msar-validate-match",{body:{...e,client_match_nonce:n}});!p&&h&&!h.duplicate&&(r=!!h.validated,a=Number(h.xp_earned??a),o=Number(h.coins_earned??o),l=Number(h.bp_xp_earned??l),c=Number(h.rank_delta??c),d=String(h.match_id||d))}catch{}const u={id:d,game_mode:e.game_mode,is_multiplayer:e.is_multiplayer,is_ranked:e.is_ranked,ar_mode:e.ar_mode,duration_seconds:e.duration_seconds,outcome:e.outcome,kills:e.kills,deaths:e.deaths,shots_fired:e.shots_fired,shots_hit:e.shots_hit,precision_hits:e.precision_hits,accuracy:i,damage_dealt:e.damage_dealt,xp_earned:a,coins_earned:o,rank_delta:c,server_validated:r,mission_id:e.mission_id||null,waves_cleared:e.waves_cleared||0,boss_defeated:e.boss_defeated||!1,opponents:e.opponents||[],created_at:new Date().toISOString()};if(t){t.xp+=a,t.level=xs(t.xp),t.coins+=o,t.battle_pass_xp+=l,t.battle_pass_tier=Math.min(15,Math.floor(t.battle_pass_xp/450)+1),t.rank_points=Math.max(0,t.rank_points+c),t.rank_tier=Rf(t.rank_points),t.matches_played+=1,e.outcome==="win"?(t.wins+=1,t.win_streak+=1,t.best_win_streak=Math.max(t.best_win_streak,t.win_streak)):e.outcome==="loss"?(t.losses+=1,t.win_streak=0):t.draws+=1,t.kills+=e.kills,t.deaths+=e.deaths,t.shots_fired+=e.shots_fired,t.shots_hit+=e.shots_hit,t.precision_hits+=e.precision_hits,t.total_play_seconds+=e.duration_seconds;const h=this.getActiveLoadout(),p=this.getInventoryItem("primary",h.primary);p&&(p.mastery_xp=(p.mastery_xp||0)+e.kills*15+25)}if(e.mission_id){const h=this.state.missions[e.mission_id],p=e.mission_stars||(e.outcome==="win"?1:0);this.state.missions[e.mission_id]={mission_id:e.mission_id,completed:!!(h?.completed||e.outcome==="win"),stars:Math.max(h?.stars||0,p),best_score:Math.max(h?.best_score||0,e.damage_dealt+e.kills*100),best_time_seconds:e.outcome==="win"?h?.best_time_seconds?Math.min(h.best_time_seconds,e.duration_seconds):e.duration_seconds:h?.best_time_seconds||null,attempts:(h?.attempts||0)+1}}for(const h of this.state.challenges)h.id==="daily_elim_15"||h.id==="weekly_kills_60"?h.progress=Math.min(h.target,h.progress+e.kills):h.id==="daily_precision_5"?h.progress=Math.min(h.target,h.progress+e.precision_hits):(h.id==="daily_mission_1"&&e.outcome==="win"||h.id==="weekly_wins_5"&&e.outcome==="win"||(h.id==="event_neon_surge"||h.id==="ach_boss_slayer")&&e.boss_defeated||h.id==="ach_first_blood")&&(h.progress=Math.min(h.target,h.progress+1));return this.state.matches=[u,...this.state.matches].slice(0,50),this.state.rewards=[{id:`rew_${Date.now()}`,source:e.game_mode,title:`${e.game_mode.toUpperCase()} (${e.outcome.toUpperCase()})`,xp_delta:a,coins_delta:o,created_at:new Date().toISOString()},...this.state.rewards].slice(0,50),this.emit(),u}claimChallenge(e){const t=this.state.challenges.find(n=>n.id===e),i=this.state.profile;return!t||!i?{ok:!1,error:"Challenge not found"}:t.claimed?{ok:!1,error:"Already claimed"}:t.progress<t.target?{ok:!1,error:"Complete objective first"}:(t.claimed=!0,i.xp+=t.xpReward,i.coins+=t.coinReward,i.level=xs(i.xp),this.isSignedInCloud&&this.supabase.from("msar_profiles").update({xp:i.xp,coins:i.coins,level:i.level}).eq("id",i.id),this.emit(),{ok:!0})}async createSquad(e,t,i){const n=this.state.profile;if(!n)return{ok:!1,error:"Sign in required"};const r=e.trim().slice(0,28),a=t.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5);if(r.length<3||a.length<2)return{ok:!1,error:"Squad name (3+ chars) and tag (2-5 chars) required."};let o=`sq_${Date.now()}`;if(this.isSignedInCloud){const{data:l,error:c}=await this.supabase.from("msar_squads").insert({name:r,tag:a,badge:i,leader_id:n.id}).select("id").single();if(c||!l)return{ok:!1,error:c?.message||"Could not create squad"};o=l.id,await Promise.all([this.supabase.from("msar_squad_members").upsert({squad_id:o,user_id:n.id,role:"leader"}),this.supabase.from("msar_profiles").update({squad_id:o}).eq("id",n.id)])}return n.squad_id=o,n.squad_name=r,n.squad_tag=a,this.state.mySquad={id:o,name:r,tag:a,badge:i,description:"Elite AR Strike Squad",leader_id:n.id,total_xp:n.xp,total_wins:n.wins,total_matches:n.matches_played,member_count:1,members:[{user_id:n.id,username:n.username,role:"leader",level:n.level}]},this.emit(),{ok:!0}}async fetchPublicSquads(){if(this.isSignedInCloud){const{data:e}=await this.supabase.from("msar_squad_leaderboard").select("*").limit(30);if(e&&e.length>0)return e}return this.state.mySquad?[this.state.mySquad]:[]}async joinSquad(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};if(this.isSignedInCloud){const{error:i}=await this.supabase.from("msar_squad_members").upsert({squad_id:e.id,user_id:t.id,role:"member"},{onConflict:"user_id"});if(i)return{ok:!1,error:i.message};await this.supabase.from("msar_profiles").update({squad_id:e.id}).eq("id",t.id)}return t.squad_id=e.id,t.squad_name=e.name,t.squad_tag=e.tag,this.state.mySquad=e,this.emit(),{ok:!0}}async leaveSquad(){const e=this.state.profile;e&&(this.isSignedInCloud&&e.squad_id&&await Promise.all([this.supabase.from("msar_squad_members").delete().eq("user_id",e.id),this.supabase.from("msar_profiles").update({squad_id:null}).eq("id",e.id)]),e.squad_id=null,e.squad_name=null,e.squad_tag=null,this.state.mySquad=null,this.emit())}async searchPlayers(e){if(!this.isSignedInCloud||!e.trim())return[];const t=e.trim(),{data:i}=await this.supabase.from("msar_profiles").select("*").or(`username.ilike.%${t}%,player_code.ilike.%${t}%`).limit(15),n=this.state.profile?.id;return(i||[]).filter(r=>r.id!==n&&!this.state.blockedIds.includes(r.id))}async loadFriends(){const e=this.state.profile;if(!this.isSignedInCloud||!e)return this.state.friends;const{data:t}=await this.supabase.from("msar_friendships").select("id, requester_id, addressee_id, status").or(`requester_id.eq.${e.id},addressee_id.eq.${e.id}`).in("status",["pending","accepted"]);if(!t||t.length===0)return this.state.friends=[],this.emit(),[];const i=t.map(a=>a.requester_id===e.id?a.addressee_id:a.requester_id),{data:n}=await this.supabase.from("msar_profiles").select("id, username, display_name, player_code, level, rank_tier, online_status").in("id",i),r=new Map((n||[]).map(a=>[a.id,a]));return this.state.friends=t.map(a=>{const o=a.requester_id===e.id?a.addressee_id:a.requester_id,l=r.get(o);return l?{friendship_id:String(a.id),user_id:o,username:l.username,display_name:l.display_name,player_code:l.player_code,level:l.level,rank_tier:l.rank_tier,online_status:l.online_status,status:a.status==="accepted"?"accepted":a.addressee_id===e.id?"pending_incoming":"pending_outgoing"}:null}).filter(a=>a!==null),this.emit(),this.state.friends}async sendFriendRequest(e){const t=this.state.profile;if(!this.isSignedInCloud||!t)return{ok:!1,error:"Sign in with Google or Email to add online friends."};const{error:i}=await this.supabase.from("msar_friendships").insert({requester_id:t.id,addressee_id:e,status:"pending"});return i?{ok:!1,error:i.message}:(await this.loadFriends(),{ok:!0})}async respondFriendRequest(e,t){this.isSignedInCloud&&(await this.supabase.from("msar_friendships").update({status:t?"accepted":"rejected"}).eq("id",Number(e)),await this.loadFriends())}async removeFriend(e){this.isSignedInCloud?(await this.supabase.from("msar_friendships").delete().eq("id",Number(e)),await this.loadFriends()):(this.state.friends=this.state.friends.filter(t=>t.friendship_id!==e),this.emit())}async blockPlayer(e){this.state.blockedIds.includes(e)||this.state.blockedIds.push(e),this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_blocked_players").upsert({blocker_id:this.state.profile.id,blocked_id:e},{onConflict:"blocker_id,blocked_id"}),this.emit()}async reportPlayer(e,t,i){this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_reports").insert({reporter_id:this.state.profile.id,reported_id:e,reason:t,details:i.slice(0,480)})}async sendRoomInvite(e,t){const i=this.state.profile;if(!this.isSignedInCloud||!i)return{ok:!1,error:"Online account required for cloud invites."};const{error:n}=await this.supabase.from("msar_room_invites").insert({room_id:e,sender_id:i.id,recipient_id:t});return n?{ok:!1,error:n.message}:{ok:!0}}async fetchWorldLeaderboard(){if(this.isSignedInCloud){const{data:i}=await this.supabase.from("msar_world_leaderboard").select("*").limit(50);if(i&&i.length>0)return{live:!0,rows:i}}const e=this.state.profile;if(!e)return{live:!1,rows:[]};const t=e.shots_fired>0?Number((e.shots_hit/e.shots_fired*100).toFixed(1)):0;return{live:!1,rows:[{id:e.id,player_code:e.player_code,username:e.username,display_name:e.display_name,country_code:e.country_code,avatar_id:e.avatar_id,level:e.level,xp:e.xp,rank_points:e.rank_points,rank_tier:e.rank_tier,wins:e.wins,kills:e.kills,squad_name:e.squad_name,accuracy:t}]}}pushLocalNotification(e,t,i){this.state.notifications=[{id:`n_${Date.now()}_${Math.random()}`,category:e,title:t,body:i,is_read:!1,created_at:new Date().toISOString()},...this.state.notifications].slice(0,25),this.emit()}markAllNotificationsRead(){this.state.notifications.forEach(e=>e.is_read=!0),this.emit()}async upgradeSuit(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};const i=e==="armor"?t.armor_level:t.shield_level;if(i>=10)return{ok:!1,error:"Already Max Level (10)"};const n=i*200;return t.coins<n?{ok:!1,error:`Need ${n} coins`}:(t.coins-=n,e==="armor"?t.armor_level+=1:t.shield_level+=1,await this.updateProfile({coins:t.coins,armor_level:t.armor_level,shield_level:t.shield_level}),{ok:!0})}clearAllCache(){Pe.clearCache(),localStorage.removeItem(Mi.settings),this.settings=this.loadSettings(),this.emit()}createEmptyState(){return{profile:null,inventory:ql(),loadouts:Wl(),activeLoadoutIndex:0,missions:{},matches:[],rewards:[],transactions:[],claimedBattlePassTiers:[],challenges:Hl.map(e=>({...e})),notifications:[{id:"welcome_1",category:"daily_reward",title:"Daily Login Bonus Ready!",body:"Claim your free Arena Coins in the Store.",is_read:!1,created_at:new Date().toISOString()},{id:"welcome_2",category:"event",title:"Season 1: Cyber Vanguard Live",body:"Earn free Battle Pass rewards including Onyx Pistol & Crimson Overdrive skin.",is_read:!1,created_at:new Date().toISOString()}],friends:[],blockedIds:[],mySquad:null}}loadLocalState(){try{const e=localStorage.getItem(Mi.localState);if(e){const t=JSON.parse(e);return{...this.createEmptyState(),...t,loadouts:t.loadouts&&t.loadouts.length>0?t.loadouts:Wl(),challenges:t.challenges&&t.challenges.length>0?t.challenges:Hl.map(i=>({...i}))}}}catch{}return this.createEmptyState()}saveLocalState(){try{localStorage.setItem(Mi.localState,JSON.stringify(this.state))}catch{}}loadSettings(){try{const t=localStorage.getItem(Mi.settings);if(t)return{...Gl,...JSON.parse(t)}}catch{}const e=Pe.getDeviceCapabilities();return{...Gl,graphics:e.recommendedGraphics,fpsLimit:e.recommendedFps,cameraQuality:e.isLowRamDevice?"low":"medium",batterySaver:e.isLowRamDevice}}}const P=new Cf;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qo="171",Pf=0,jl=1,Lf=2,Ed=1,If=2,Pi=3,Zi=0,qt=1,Di=2,Ki=0,Qn=1,Xl=2,Yl=3,Kl=4,Df=5,gn=100,kf=101,Uf=102,Nf=103,Of=104,Ff=200,Bf=201,zf=202,$f=203,ja=204,Xa=205,Hf=206,Vf=207,Gf=208,qf=209,Wf=210,jf=211,Xf=212,Yf=213,Kf=214,Ya=0,Ka=1,Ja=2,rs=3,Za=4,Qa=5,eo=6,to=7,Ad=0,Jf=1,Zf=2,Ji=0,Qf=1,ep=2,tp=3,Br=4,ip=5,np=6,sp=7,Td=300,as=301,os=302,io=303,no=304,zr=306,Fs=1e3,_n=1001,so=1002,gi=1003,rp=1004,Qs=1005,bi=1006,na=1007,yn=1008,Fi=1009,Rd=1010,Cd=1011,Bs=1012,Wo=1013,xn=1014,Ui=1015,$s=1016,jo=1017,Xo=1018,ls=1020,Pd=35902,Ld=1021,Id=1022,mi=1023,Dd=1024,kd=1025,es=1026,cs=1027,Ud=1028,Yo=1029,Nd=1030,Ko=1031,Jo=1033,Mr=33776,Er=33777,Ar=33778,Tr=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,uo=37492,ho=37496,fo=37808,po=37809,mo=37810,go=37811,vo=37812,_o=37813,yo=37814,bo=37815,xo=37816,So=37817,wo=37818,Mo=37819,Eo=37820,Ao=37821,Rr=36492,To=36494,Ro=36495,Od=36283,Co=36284,Po=36285,Lo=36286,ap=3200,op=3201,Fd=0,lp=1,Yi="",ni="srgb",ds="srgb-linear",Ir="linear",nt="srgb",kn=7680,Jl=519,cp=512,dp=513,up=514,Bd=515,hp=516,fp=517,pp=518,mp=519,Zl=35044,Ql="300 es",Ni=2e3,Dr=2001;class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sa=Math.PI/180,Io=180/Math.PI;function Hs(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function gp(s,e){return(s%e+e)%e}function ra(s,e,t){return(1-t)*s+t*e}function Ss(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Vt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,i,n,r,a,o,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=n,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],p=i[5],g=i[8],v=n[0],m=n[3],f=n[6],y=n[1],S=n[4],_=n[7],R=n[2],E=n[5],T=n[8];return r[0]=a*v+o*y+l*R,r[3]=a*m+o*S+l*E,r[6]=a*f+o*_+l*T,r[1]=c*v+d*y+u*R,r[4]=c*m+d*S+u*E,r[7]=c*f+d*_+u*T,r[2]=h*v+p*y+g*R,r[5]=h*m+p*S+g*E,r[8]=h*f+p*_+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+n*r*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,p=c*r-a*l,g=t*u+i*h+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(n*c-d*i)*v,e[2]=(o*i-n*a)*v,e[3]=h*v,e[4]=(d*t-n*l)*v,e[5]=(n*r-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(aa.makeScale(e,t)),this}rotate(e){return this.premultiply(aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const aa=new Fe;function zd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vp(){const s=kr("canvas");return s.style.display="block",s}const ec={};function Yn(s){s in ec||(ec[s]=!0,console.warn(s))}function _p(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function yp(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bp(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const tc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){const s={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(n.r=Oi(n.r),n.g=Oi(n.g),n.b=Oi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(n.r=ts(n.r),n.g=ts(n.g),n.b=ts(n.b))),n},fromWorkingColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},toWorkingColorSpace:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yi?Ir:this.spaces[n].transfer},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ds]:{primaries:e,whitePoint:i,transfer:Ir,toXYZ:tc,fromXYZ:ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:tc,fromXYZ:ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),s}const Qe=xp();function Oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Un;class Sp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Un===void 0&&(Un=kr("canvas")),Un.width=e.width,Un.height=e.height;const i=Un.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Un}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=kr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oi(t[i]/255)*255):t[i]=Oi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wp=0;class $d{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(oa(n[a].image)):r.push(oa(n[a]))}else r=oa(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function oa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mp=0;class Bt extends gs{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,i=_n,n=_n,r=bi,a=yn,o=mi,l=Fi,c=Bt.DEFAULT_ANISOTROPY,d=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Hs(),this.name="",this.source=new $d(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fs:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fs:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Td;Bt.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,i=0,n=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,_=(p+1)/2,R=(f+1)/2,E=(d+h)/4,T=(u+v)/4,C=(g+m)/4;return S>_&&S>R?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=E/i,r=T/i):_>R?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=E/n,r=C/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=T/r,n=C/r),this.set(i,n,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(h-d)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ep extends gs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Bt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new $d(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Ep{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Hd extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gi,this.minFilter=gi,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ap extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gi,this.minFilter=gi,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vs{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],d=i[n+2],u=i[n+3];const h=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==h||c!==p||d!==g){let m=1-o;const f=l*h+c*p+d*g+u*v,y=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const R=Math.sqrt(S),E=Math.atan2(R,f*y);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R}const _=o*y;if(l=l*m+h*_,c=c*m+p*_,d=d*m+g*_,u=u*m+v*_,m===1-o){const R=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=R,c*=R,d*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],d=i[n+3],u=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*u+l*p-c*h,e[t+1]=l*g+d*h+c*u-o*p,e[t+2]=c*g+d*p+o*h-l*u,e[t+3]=d*g-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(n/2),u=o(r/2),h=l(i/2),p=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"YXZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"ZXY":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"ZYX":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"YZX":this._x=h*d*u+c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u-h*p*g;break;case"XZY":this._x=h*d*u-c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+n*c-r*l,this._y=n*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-n*o,this._w=a*d-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=n*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),d=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=n+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const la=new D,nc=new Vs;class Gs{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),er.copy(i.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}const n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),tr.subVectors(this.max,ws),Nn.subVectors(e.a,ws),On.subVectors(e.b,ws),Fn.subVectors(e.c,ws),Bi.subVectors(On,Nn),zi.subVectors(Fn,On),an.subVectors(Nn,Fn);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-an.z,an.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,an.z,0,-an.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-an.y,an.x,0];return!ca(t,Nn,On,Fn,tr)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,Nn,On,Fn,tr))?!1:(ir.crossVectors(Bi,zi),t=[ir.x,ir.y,ir.z],ca(t,Nn,On,Fn,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ei=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,er=new Gs,Nn=new D,On=new D,Fn=new D,Bi=new D,zi=new D,an=new D,ws=new D,tr=new D,ir=new D,on=new D;function ca(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){on.fromArray(s,r);const o=n.x*Math.abs(on.x)+n.y*Math.abs(on.y)+n.z*Math.abs(on.z),l=e.dot(on),c=t.dot(on),d=i.dot(on);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Tp=new Gs,Ms=new D,da=new D;class qs{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Tp.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);const t=Ms.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ms,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(da)),this.expandByPoint(Ms.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ai=new D,ua=new D,nr=new D,$i=new D,ha=new D,sr=new D,fa=new D;class $r{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ua.copy(e).add(t).multiplyScalar(.5),nr.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(ua);const r=e.distanceTo(t)*.5,a=-this.direction.dot(nr),o=$i.dot(this.direction),l=-$i.dot(nr),c=$i.lengthSq(),d=Math.abs(1-a*a);let u,h,p,g;if(d>0)if(u=a*l-o,h=a*o-l,g=r*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ua).addScaledVector(nr,h),p}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);const i=Ai.dot(this.direction),n=Ai.dot(Ai)-i*i,r=e.radius*e.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,n,r){ha.subVectors(t,e),sr.subVectors(i,e),fa.crossVectors(ha,sr);let a=this.direction.dot(fa),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,e);const l=o*this.direction.dot(sr.crossVectors($i,sr));if(l<0)return null;const c=o*this.direction.dot(ha.cross($i));if(c<0||l+c>a)return null;const d=-o*$i.dot(fa);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,n,r,a,o,l,c,d,u,h,p,g,v,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,d,u,h,p,g,v,m)}set(e,t,i,n,r,a,o,l,c,d,u,h,p,g,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/Bn.setFromMatrixColumn(e,0).length(),r=1/Bn.setFromMatrixColumn(e,1).length(),a=1/Bn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,p=a*u,g=o*d,v=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,p=l*u,g=c*d,v=c*u;t[0]=h+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,p=l*u,g=c*d,v=c*u;t[0]=h-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,p=a*u,g=o*d,v=o*u;t[0]=l*d,t[4]=g*c-p,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*d,t[4]=v-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+g,t[10]=h-v*u}else if(e.order==="XZY"){const h=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+v,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Cp)}lookAt(e,t,i){const n=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Hi.crossVectors(i,Kt),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Hi.crossVectors(i,Kt)),Hi.normalize(),rr.crossVectors(Kt,Hi),n[0]=Hi.x,n[4]=rr.x,n[8]=Kt.x,n[1]=Hi.y,n[5]=rr.y,n[9]=Kt.y,n[2]=Hi.z,n[6]=rr.z,n[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],y=i[3],S=i[7],_=i[11],R=i[15],E=n[0],T=n[4],C=n[8],M=n[12],x=n[1],L=n[5],H=n[9],B=n[13],k=n[2],G=n[6],z=n[10],Q=n[14],j=n[3],re=n[7],fe=n[11],Se=n[15];return r[0]=a*E+o*x+l*k+c*j,r[4]=a*T+o*L+l*G+c*re,r[8]=a*C+o*H+l*z+c*fe,r[12]=a*M+o*B+l*Q+c*Se,r[1]=d*E+u*x+h*k+p*j,r[5]=d*T+u*L+h*G+p*re,r[9]=d*C+u*H+h*z+p*fe,r[13]=d*M+u*B+h*Q+p*Se,r[2]=g*E+v*x+m*k+f*j,r[6]=g*T+v*L+m*G+f*re,r[10]=g*C+v*H+m*z+f*fe,r[14]=g*M+v*B+m*Q+f*Se,r[3]=y*E+S*x+_*k+R*j,r[7]=y*T+S*L+_*G+R*re,r[11]=y*C+S*H+_*z+R*fe,r[15]=y*M+S*B+_*Q+R*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*u-n*c*u-r*o*h+i*c*h+n*o*p-i*l*p)+v*(+t*l*p-t*c*h+r*a*h-n*a*p+n*c*d-r*l*d)+m*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*d-i*c*d)+f*(-n*o*d-t*l*u+t*o*h+n*a*u-i*a*h+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],y=u*m*c-v*h*c+v*l*p-o*m*p-u*l*f+o*h*f,S=g*h*c-d*m*c-g*l*p+a*m*p+d*l*f-a*h*f,_=d*v*c-g*u*c+g*o*p-a*v*p-d*o*f+a*u*f,R=g*u*l-d*v*l-g*o*h+a*v*h+d*o*m-a*u*m,E=t*y+i*S+n*_+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=y*T,e[1]=(v*h*r-u*m*r-v*n*p+i*m*p+u*n*f-i*h*f)*T,e[2]=(o*m*r-v*l*r+v*n*c-i*m*c-o*n*f+i*l*f)*T,e[3]=(u*l*r-o*h*r-u*n*c+i*h*c+o*n*p-i*l*p)*T,e[4]=S*T,e[5]=(d*m*r-g*h*r+g*n*p-t*m*p-d*n*f+t*h*f)*T,e[6]=(g*l*r-a*m*r-g*n*c+t*m*c+a*n*f-t*l*f)*T,e[7]=(a*h*r-d*l*r+d*n*c-t*h*c-a*n*p+t*l*p)*T,e[8]=_*T,e[9]=(g*u*r-d*v*r-g*i*p+t*v*p+d*i*f-t*u*f)*T,e[10]=(a*v*r-g*o*r+g*i*c-t*v*c-a*i*f+t*o*f)*T,e[11]=(d*o*r-a*u*r-d*i*c+t*u*c+a*i*p-t*o*p)*T,e[12]=R*T,e[13]=(d*v*n-g*u*n+g*i*h-t*v*h-d*i*m+t*u*m)*T,e[14]=(g*o*n-a*v*n-g*i*l+t*v*l+a*i*m-t*o*m)*T,e[15]=(a*u*n-d*o*n+d*i*l-t*u*l-a*i*h+t*o*h)*T,this}scale(e){const t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,d*o+i,d*l-n*a,0,c*l-n*o,d*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,p=r*d,g=r*u,v=a*d,m=a*u,f=o*u,y=l*c,S=l*d,_=l*u,R=i.x,E=i.y,T=i.z;return n[0]=(1-(v+f))*R,n[1]=(p+_)*R,n[2]=(g-S)*R,n[3]=0,n[4]=(p-_)*E,n[5]=(1-(h+f))*E,n[6]=(m+y)*E,n[7]=0,n[8]=(g+S)*T,n[9]=(m-y)*T,n[10]=(1-(h+v))*T,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let r=Bn.set(n[0],n[1],n[2]).length();const a=Bn.set(n[4],n[5],n[6]).length(),o=Bn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],di.copy(this);const c=1/r,d=1/a,u=1/o;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=d,di.elements[5]*=d,di.elements[6]*=d,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=Ni){const l=this.elements,c=2*r/(t-e),d=2*r/(i-n),u=(t+e)/(t-e),h=(i+n)/(i-n);let p,g;if(o===Ni)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Ni){const l=this.elements,c=1/(t-e),d=1/(i-n),u=1/(a-r),h=(t+e)*c,p=(i+n)*d;let g,v;if(o===Ni)g=(a+r)*u,v=-2*u;else if(o===Dr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bn=new D,di=new ct,Rp=new D(0,0,0),Cp=new D(1,1,1),Hi=new D,rr=new D,Kt=new D,sc=new ct,rc=new Vs;class Si{constructor(e=0,t=0,i=0,n=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],d=n[9],u=n[2],h=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rc.setFromEuler(this),this.setFromQuaternion(rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class Zo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pp=0;const ac=new D,zn=new Vs,Ti=new ct,ar=new D,Es=new D,Lp=new D,Ip=new Vs,oc=new D(1,0,0),lc=new D(0,1,0),cc=new D(0,0,1),dc={type:"added"},Dp={type:"removed"},$n={type:"childadded",child:null},pa={type:"childremoved",child:null};class At extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new D,t=new Si,i=new Vs,n=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ct},normalMatrix:{value:new Fe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zn.setFromAxisAngle(e,t),this.quaternion.multiply(zn),this}rotateOnWorldAxis(e,t){return zn.setFromAxisAngle(e,t),this.quaternion.premultiply(zn),this}rotateX(e){return this.rotateOnAxis(oc,e)}rotateY(e){return this.rotateOnAxis(lc,e)}rotateZ(e){return this.rotateOnAxis(cc,e)}translateOnAxis(e,t){return ac.copy(e).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oc,e)}translateY(e){return this.translateOnAxis(lc,e)}translateZ(e){return this.translateOnAxis(cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ar.copy(e):ar.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Es,ar,this.up):Ti.lookAt(ar,Es,this.up),this.quaternion.setFromRotationMatrix(Ti),n&&(Ti.extractRotation(n.matrixWorld),zn.setFromRotationMatrix(Ti),this.quaternion.premultiply(zn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dc),$n.child=e,this.dispatchEvent($n),$n.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dp),pa.child=e,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dc),$n.child=e,this.dispatchEvent($n),$n.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}At.DEFAULT_UP=new D(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new D,Ri=new D,ma=new D,Ci=new D,Hn=new D,Vn=new D,uc=new D,ga=new D,va=new D,_a=new D,ya=new st,ba=new st,xa=new st;class pi{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ui.subVectors(e,t),n.cross(ui);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){ui.subVectors(n,t),Ri.subVectors(i,t),ma.subVectors(e,t);const a=ui.dot(ui),o=ui.dot(Ri),l=ui.dot(ma),c=Ri.dot(Ri),d=Ri.dot(ma),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,p=(c*l-o*d)*h,g=(a*d-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return ya.setScalar(0),ba.setScalar(0),xa.setScalar(0),ya.fromBufferAttribute(e,t),ba.fromBufferAttribute(e,i),xa.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ya,r.x),a.addScaledVector(ba,r.y),a.addScaledVector(xa,r.z),a}static isFrontFacing(e,t,i,n){return ui.subVectors(i,t),Ri.subVectors(e,t),ui.cross(Ri).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ui.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return pi.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,r=this.c;let a,o;Hn.subVectors(n,i),Vn.subVectors(r,i),ga.subVectors(e,i);const l=Hn.dot(ga),c=Vn.dot(ga);if(l<=0&&c<=0)return t.copy(i);va.subVectors(e,n);const d=Hn.dot(va),u=Vn.dot(va);if(d>=0&&u<=d)return t.copy(n);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(Hn,a);_a.subVectors(e,r);const p=Hn.dot(_a),g=Vn.dot(_a);if(g>=0&&p<=g)return t.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Vn,o);const m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return uc.subVectors(r,n),o=(u-d)/(u-d+(p-g)),t.copy(n).addScaledVector(uc,o);const f=1/(m+v+h);return a=v*f,o=h*f,t.copy(i).addScaledVector(Hn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},or={h:0,s:0,l:0};function Sa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ae{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Qe.workingColorSpace){if(e=gp(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sa(a,r,e+1/3),this.g=Sa(a,r,e),this.b=Sa(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,n),this}setStyle(e,t=ni){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const i=Vd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return Qe.fromWorkingColorSpace(It.copy(this),e),Math.round(qe(It.r*255,0,255))*65536+Math.round(qe(It.g*255,0,255))*256+Math.round(qe(It.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(It.copy(this),t);const i=It.r,n=It.g,r=It.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=ni){Qe.fromWorkingColorSpace(It.copy(this),e);const t=It.r,i=It.g,n=It.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(or);const i=ra(Vi.h,or.h,t),n=ra(Vi.s,or.s,t),r=ra(Vi.l,or.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new Ae;Ae.NAMES=Vd;let kp=0;class Mn extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Qn,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Xa,this.blendEquation=gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kn,this.stencilZFail=kn,this.stencilZPass=kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qn&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Xa&&(i.blendDst=this.blendDst),this.blendEquation!==gn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==kn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==kn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xi extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new D,lr=new Ve;class vi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zl,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),i=Vt(i,this.array),n=Vt(n,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zl&&(e.usage=this.usage),e}}class Gd extends vi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class qd extends vi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dt extends vi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Up=0;const ii=new ct,wa=new At,Gn=new D,Jt=new Gs,As=new Gs,Mt=new D;class Dt extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?qd:Gd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Fe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,r=e.length;n<r;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const r=t[i];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Jt.min,As.min),Jt.expandByPoint(Mt),Mt.addVectors(Jt.max,As.max),Jt.expandByPoint(Mt)):(Jt.expandByPoint(As.min),Jt.expandByPoint(As.max))}Jt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Mt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Mt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Mt.fromBufferAttribute(o,c),l&&(Gn.fromBufferAttribute(e,c),Mt.add(Gn)),n=Math.max(n,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vi(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new D,l[C]=new D;const c=new D,d=new D,u=new D,h=new Ve,p=new Ve,g=new Ve,v=new D,m=new D;function f(C,M,x){c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,M),u.fromBufferAttribute(i,x),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),d.sub(c),u.sub(c),p.sub(h),g.sub(h);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(L),o[C].add(v),o[M].add(v),o[x].add(v),l[C].add(m),l[M].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,M=y.length;C<M;++C){const x=y[C],L=x.start,H=x.count;for(let B=L,k=L+H;B<k;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const S=new D,_=new D,R=new D,E=new D;function T(C){R.fromBufferAttribute(n,C),E.copy(R);const M=o[C];S.copy(M),S.sub(R.multiplyScalar(R.dot(M))).normalize(),_.crossVectors(E,M);const L=_.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,L)}for(let C=0,M=y.length;C<M;++C){const x=y[C],L=x.start,H=x.count;for(let B=L,k=L+H;B<k;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const n=new D,r=new D,a=new D,o=new D,l=new D,c=new D,d=new D,u=new D;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(n,r),d.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)n.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(n,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*d;for(let f=0;f<d;f++)h[g++]=c[p++]}return new vi(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(n[l]=d,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const d=n[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hc=new ct,ln=new $r,cr=new qs,fc=new D,dr=new D,ur=new D,hr=new D,Ma=new D,fr=new D,pc=new D,pr=new D;class xe extends At{constructor(e=new Dt,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(r&&o){fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],u=r[l];d!==0&&(Ma.fromBufferAttribute(u,e),a?fr.addScaledVector(Ma,d):fr.addScaledVector(Ma.sub(t),d))}t.add(fr)}return t}raycast(e,t){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere),cr.applyMatrix4(r),ln.copy(e.ray).recast(e.near),!(cr.containsPoint(ln.origin)===!1&&(ln.intersectSphere(cr,fc)===null||ln.origin.distanceToSquared(fc)>(e.far-e.near)**2))&&(hc.copy(r).invert(),ln.copy(e.ray).applyMatrix4(hc),!(i.boundingBox!==null&&ln.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ln)))}_computeIntersections(e,t,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,R=S;_<R;_+=3){const E=o.getX(_),T=o.getX(_+1),C=o.getX(_+2);n=mr(this,f,e,i,c,d,u,E,T,C),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const y=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);n=mr(this,a,e,i,c,d,u,y,S,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const m=h[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,R=S;_<R;_+=3){const E=_,T=_+1,C=_+2;n=mr(this,f,e,i,c,d,u,E,T,C),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const y=m,S=m+1,_=m+2;n=mr(this,a,e,i,c,d,u,y,S,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function Np(s,e,t,i,n,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Zi,o),l===null)return null;pr.copy(o),pr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(pr);return c<t.near||c>t.far?null:{distance:c,point:pr.clone(),object:s}}function mr(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,dr),s.getVertexPosition(l,ur),s.getVertexPosition(c,hr);const d=Np(s,e,t,i,dr,ur,hr,pc);if(d){const u=new D;pi.getBarycoord(pc,dr,ur,hr,u),n&&(d.uv=pi.getInterpolatedAttribute(n,o,l,c,u,new Ve)),r&&(d.uv1=pi.getInterpolatedAttribute(r,o,l,c,u,new Ve)),a&&(d.normal=pi.getInterpolatedAttribute(a,o,l,c,u,new D),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new D,materialIndex:0};pi.getNormal(dr,ur,hr,h.normal),d.face=h,d.barycoord=u}return d}class at extends Dt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(u,2));function g(v,m,f,y,S,_,R,E,T,C,M){const x=_/T,L=R/C,H=_/2,B=R/2,k=E/2,G=T+1,z=C+1;let Q=0,j=0;const re=new D;for(let fe=0;fe<z;fe++){const Se=fe*L-B;for(let $e=0;$e<G;$e++){const rt=$e*x-H;re[v]=rt*y,re[m]=Se*S,re[f]=k,c.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[f]=E>0?1:-1,d.push(re.x,re.y,re.z),u.push($e/T),u.push(1-fe/C),Q+=1}}for(let fe=0;fe<C;fe++)for(let Se=0;Se<T;Se++){const $e=h+Se+G*fe,rt=h+Se+G*(fe+1),K=h+(Se+1)+G*(fe+1),se=h+(Se+1)+G*fe;l.push($e,rt,se),l.push(rt,K,se),j+=6}o.addGroup(p,j,M),p+=j,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new at(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function us(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Ut(s){const e={};for(let t=0;t<s.length;t++){const i=us(s[t]);for(const n in i)e[n]=i[n]}return e}function Op(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Wd(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Fp={clone:us,merge:Ut};var Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class jd extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new D,mc=new Ve,gc=new Ve;class Ot extends jd{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,mc,gc),t.subVectors(gc,mc)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sa*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qn=-90,Wn=1;class $p extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ot(qn,Wn,e,t);n.layers=this.layers,this.add(n);const r=new Ot(qn,Wn,e,t);r.layers=this.layers,this.add(r);const a=new Ot(qn,Wn,e,t);a.layers=this.layers,this.add(a);const o=new Ot(qn,Wn,e,t);o.layers=this.layers,this.add(o);const l=new Ot(qn,Wn,e,t);l.layers=this.layers,this.add(l);const c=new Ot(qn,Wn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xd extends Bt{constructor(e,t,i,n,r,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:as,super(e,t,i,n,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hp extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Xd(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new at(5,5,5),r=new Qi({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Ki});r.uniforms.tEquirect.value=t;const a=new xe(n,r),o=t.minFilter;return t.minFilter===yn&&(t.minFilter=bi),new $p(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}class Qo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new Qo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class el extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ea=new D,Vp=new D,Gp=new Fe;class fn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Ea.subVectors(i,t).cross(Vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ea),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Gp.getNormalMatrix(e),n=this.coplanarPoint(Ea).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cn=new qs,gr=new D;class tl{constructor(e=new fn,t=new fn,i=new fn,n=new fn,r=new fn,a=new fn){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni){const i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],d=n[5],u=n[6],h=n[7],p=n[8],g=n[9],v=n[10],m=n[11],f=n[12],y=n[13],S=n[14],_=n[15];if(i[0].setComponents(l-r,h-c,m-p,_-f).normalize(),i[1].setComponents(l+r,h+c,m+p,_+f).normalize(),i[2].setComponents(l+a,h+d,m+g,_+y).normalize(),i[3].setComponents(l-a,h-d,m-g,_-y).normalize(),i[4].setComponents(l-o,h-u,m-v,_-S).normalize(),t===Ni)i[5].setComponents(l+o,h+u,m+v,_+S).normalize();else if(t===Dr)i[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cn)}intersectsSprite(e){return cn.center.set(0,0,0),cn.radius=.7071067811865476,cn.applyMatrix4(e.matrixWorld),this.intersectsSphere(cn)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(gr.x=n.normal.x>0?e.max.x:e.min.x,gr.y=n.normal.y>0?e.max.y:e.min.y,gr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yd extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ur=new D,Nr=new D,vc=new ct,Ts=new $r,vr=new qs,Aa=new D,_c=new D;class qp extends At{constructor(e=new Dt,t=new Yd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)Ur.fromBufferAttribute(t,n-1),Nr.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ur.distanceTo(Nr);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(n),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;vc.copy(n).invert(),Ts.copy(e.ray).applyMatrix4(vc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const f=d.getX(v),y=d.getX(v+1),S=_r(this,e,Ts,l,f,y);S&&t.push(S)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(p),f=_r(this,e,Ts,l,v,m);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const f=_r(this,e,Ts,l,v,v+1);f&&t.push(f)}if(this.isLineLoop){const v=_r(this,e,Ts,l,g-1,p);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function _r(s,e,t,i,n,r){const a=s.geometry.attributes.position;if(Ur.fromBufferAttribute(a,n),Nr.fromBufferAttribute(a,r),t.distanceSqToSegment(Ur,Nr,Aa,_c)>i)return;Aa.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Aa);if(!(l<e.near||l>e.far))return{distance:l,point:_c.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const yc=new D,bc=new D;class Wp extends qp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)yc.fromBufferAttribute(t,n),bc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+yc.distanceTo(bc);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kd extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xc=new ct,Do=new $r,yr=new qs,br=new D;class jp extends At{constructor(e=new Dt,t=new Kd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yr.copy(i.boundingSphere),yr.applyMatrix4(n),yr.radius+=r,e.ray.intersectsSphere(yr)===!1)return;xc.copy(n).invert(),Do.copy(e.ray).applyMatrix4(xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=h,v=p;g<v;g++){const m=c.getX(g);br.fromBufferAttribute(u,m),Sc(br,m,l,n,e,t,this)}}else{const h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=h,v=p;g<v;g++)br.fromBufferAttribute(u,g),Sc(br,g,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sc(s,e,t,i,n,r,a){const o=Do.distanceSqToPoint(s);if(o<t){const l=new D;Do.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ri extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Xp extends Bt{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jd extends Bt{constructor(e,t,i,n,r,a,o,l,c,d=es){if(d!==es&&d!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===es&&(i=xn),i===void 0&&d===cs&&(i=ls),super(null,n,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:gi,this.minFilter=l!==void 0?l:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class il extends Dt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,d=new Ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ai extends Dt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const d=[],u=[],h=[],p=[];let g=0;const v=[],m=i/2;let f=0;y(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(p,2));function y(){const _=new D,R=new D;let E=0;const T=(t-e)/i;for(let C=0;C<=r;C++){const M=[],x=C/r,L=x*(t-e)+e;for(let H=0;H<=n;H++){const B=H/n,k=B*l+o,G=Math.sin(k),z=Math.cos(k);R.x=L*G,R.y=-x*i+m,R.z=L*z,u.push(R.x,R.y,R.z),_.set(G,T,z).normalize(),h.push(_.x,_.y,_.z),p.push(B,1-x),M.push(g++)}v.push(M)}for(let C=0;C<n;C++)for(let M=0;M<r;M++){const x=v[M][C],L=v[M+1][C],H=v[M+1][C+1],B=v[M][C+1];(e>0||M!==0)&&(d.push(x,L,B),E+=3),(t>0||M!==r-1)&&(d.push(L,H,B),E+=3)}c.addGroup(f,E,0),f+=E}function S(_){const R=g,E=new Ve,T=new D;let C=0;const M=_===!0?e:t,x=_===!0?1:-1;for(let H=1;H<=n;H++)u.push(0,m*x,0),h.push(0,x,0),p.push(.5,.5),g++;const L=g;for(let H=0;H<=n;H++){const k=H/n*l+o,G=Math.cos(k),z=Math.sin(k);T.x=M*z,T.y=m*x,T.z=M*G,u.push(T.x,T.y,T.z),h.push(0,x,0),E.x=G*.5+.5,E.y=z*.5*x+.5,p.push(E.x,E.y),g++}for(let H=0;H<n;H++){const B=R+H,k=L+H;_===!0?d.push(k,k+1,B):d.push(k+1,k,B),C+=3}c.addGroup(f,C,_===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nl extends ai{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new nl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hr extends Dt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const r=[],a=[];o(n),c(i),d(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const S=new D,_=new D,R=new D;for(let E=0;E<t.length;E+=3)p(t[E+0],S),p(t[E+1],_),p(t[E+2],R),l(S,_,R,y)}function l(y,S,_,R){const E=R+1,T=[];for(let C=0;C<=E;C++){T[C]=[];const M=y.clone().lerp(_,C/E),x=S.clone().lerp(_,C/E),L=E-C;for(let H=0;H<=L;H++)H===0&&C===E?T[C][H]=M:T[C][H]=M.clone().lerp(x,H/L)}for(let C=0;C<E;C++)for(let M=0;M<2*(E-C)-1;M++){const x=Math.floor(M/2);M%2===0?(h(T[C][x+1]),h(T[C+1][x]),h(T[C][x])):(h(T[C][x+1]),h(T[C+1][x+1]),h(T[C+1][x]))}}function c(y){const S=new D;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(y),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function d(){const y=new D;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];const _=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;a.push(_,1-R)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const S=a[y+0],_=a[y+2],R=a[y+4],E=Math.max(S,_,R),T=Math.min(S,_,R);E>.9&&T<.1&&(S<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function p(y,S){const _=y*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function g(){const y=new D,S=new D,_=new D,R=new D,E=new Ve,T=new Ve,C=new Ve;for(let M=0,x=0;M<r.length;M+=9,x+=6){y.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),E.set(a[x+0],a[x+1]),T.set(a[x+2],a[x+3]),C.set(a[x+4],a[x+5]),R.copy(y).add(S).add(_).divideScalar(3);const L=m(R);v(E,x+0,y,L),v(T,x+2,S,L),v(C,x+4,_,L)}}function v(y,S,_,R){R<0&&y.x===1&&(a[S]=y.x-1),_.x===0&&_.z===0&&(a[S]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.vertices,e.indices,e.radius,e.details)}}class Or extends Hr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Or(e.radius,e.detail)}}class hs extends Hr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new hs(e.radius,e.detail)}}class Vr extends Dt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,d=l+1,u=e/o,h=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<d;f++){const y=f*h-a;for(let S=0;S<c;S++){const _=S*u-r;g.push(_,-y,0),v.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const S=y+c*f,_=y+c*(f+1),R=y+1+c*(f+1),E=y+1+c*f;p.push(S,_,E),p.push(_,R,E)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.width,e.height,e.widthSegments,e.heightSegments)}}class fs extends Dt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new D,h=new D,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const y=[],S=f/i;let _=0;f===0&&a===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){const E=R/t;u.x=-e*Math.cos(n+E*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(n+E*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(E+_,1-S),y.push(c++)}d.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){const S=d[f][y+1],_=d[f][y],R=d[f+1][y],E=d[f+1][y+1];(f!==0||a>0)&&p.push(S,_,E),(f!==i-1||l<Math.PI)&&p.push(_,R,E)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class en extends Dt{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],d=new D,u=new D,h=new D;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const v=g/n*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const v=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,f=(n+1)*(p-1)+g,y=(n+1)*p+g;a.push(v,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ft extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fd,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yp extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kp extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class sl extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Ta=new ct,wc=new D,Mc=new D;class Zd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(wc),Mc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mc),t.updateMatrixWorld(),Ta.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ta),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ec=new ct,Rs=new D,Ra=new D;class Jp extends Zd{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Rs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Rs),Ra.copy(i.position),Ra.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ra),i.updateMatrixWorld(),n.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Ec.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec)}}class rl extends sl{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Jp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Qd extends jd{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Zp extends Zd{constructor(){super(new Qd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ps extends sl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Zp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class al extends sl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Qp extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Ac=new ct;class em{constructor(e,t,i=0,n=1/0){this.ray=new $r(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ac.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ac),this}intersectObject(e,t=!0,i=[]){return ko(e,this,i,t),i.sort(Tc),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)ko(e[n],this,i,t);return i.sort(Tc),i}}function Tc(s,e){return s.distance-e.distance}function ko(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)ko(r[a],e,t,!0)}}class Uo extends Wp{constructor(e=10,t=10,i=4473924,n=8947848){i=new Ae(i),n=new Ae(n);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let h=0,p=0,g=-o;h<=t;h++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const v=h===r?i:n;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}const d=new Dt;d.setAttribute("position",new dt(l,3)),d.setAttribute("color",new dt(c,3));const u=new Yd({vertexColors:!0,toneMapped:!1});super(d,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Rc(s,e,t,i){const n=tm(i);switch(t){case Ld:return s*e;case Dd:return s*e;case kd:return s*e*2;case Ud:return s*e/n.components*n.byteLength;case Yo:return s*e/n.components*n.byteLength;case Nd:return s*e*2/n.components*n.byteLength;case Ko:return s*e*2/n.components*n.byteLength;case Id:return s*e*3/n.components*n.byteLength;case mi:return s*e*4/n.components*n.byteLength;case Jo:return s*e*4/n.components*n.byteLength;case Mr:case Er:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ar:case Tr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ao:case lo:return Math.max(s,16)*Math.max(e,8)/4;case ro:case oo:return Math.max(s,8)*Math.max(e,8)/2;case co:case uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case go:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case vo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _o:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case yo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case So:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Rr:case To:case Ro:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Od:case Co:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Po:case Lo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(s){switch(s){case Fi:case Rd:return{byteLength:1,components:1};case Bs:case Cd:case $s:return{byteLength:2,components:1};case jo:case Xo:return{byteLength:2,components:4};case xn:case Wo:case Ui:return{byteLength:4,components:1};case Pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function eu(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function im(s){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const d=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<u.length;p++){const g=u[h],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Am=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Rm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ym=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ig=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$g=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,uv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_v=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ev=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Uv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:nm,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:am,alphatest_fragment:om,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:dm,batching_pars_vertex:um,batching_vertex:hm,begin_vertex:fm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:vm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:bm,clipping_planes_vertex:xm,color_fragment:Sm,color_pars_fragment:wm,color_pars_vertex:Mm,color_vertex:Em,common:Am,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Im,colorspace_fragment:Dm,colorspace_pars_fragment:km,envmap_fragment:Um,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Om,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Ym,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:$m,fog_fragment:Hm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:qm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:jm,lights_pars_begin:Xm,lights_toon_fragment:Km,lights_toon_pars_fragment:Jm,lights_phong_fragment:Zm,lights_phong_pars_fragment:Qm,lights_physical_fragment:eg,lights_physical_pars_fragment:tg,lights_fragment_begin:ig,lights_fragment_maps:ng,lights_fragment_end:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:dg,map_particle_fragment:ug,map_particle_pars_fragment:hg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:vg,morphtarget_pars_vertex:_g,morphtarget_vertex:yg,normal_fragment_begin:bg,normal_fragment_maps:xg,normal_pars_fragment:Sg,normal_pars_vertex:wg,normal_vertex:Mg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Pg,packing:Lg,premultiplied_alpha_fragment:Ig,project_vertex:Dg,dithering_fragment:kg,dithering_pars_fragment:Ug,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Bg,shadowmap_vertex:zg,shadowmask_pars_fragment:$g,skinbase_vertex:Hg,skinning_pars_vertex:Vg,skinning_vertex:Gg,skinnormal_vertex:qg,specularmap_fragment:Wg,specularmap_pars_fragment:jg,tonemapping_fragment:Xg,tonemapping_pars_fragment:Yg,transmission_fragment:Kg,transmission_pars_fragment:Jg,uv_pars_fragment:Zg,uv_pars_vertex:Qg,uv_vertex:ev,worldpos_vertex:tv,background_vert:iv,background_frag:nv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:av,cube_frag:ov,depth_vert:lv,depth_frag:cv,distanceRGBA_vert:dv,distanceRGBA_frag:uv,equirect_vert:hv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:vv,meshlambert_vert:_v,meshlambert_frag:yv,meshmatcap_vert:bv,meshmatcap_frag:xv,meshnormal_vert:Sv,meshnormal_frag:wv,meshphong_vert:Mv,meshphong_frag:Ev,meshphysical_vert:Av,meshphysical_frag:Tv,meshtoon_vert:Rv,meshtoon_frag:Cv,points_vert:Pv,points_frag:Lv,shadow_vert:Iv,shadow_frag:Dv,sprite_vert:kv,sprite_frag:Uv},ae={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},yi={basic:{uniforms:Ut([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ut([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ut([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ut([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ut([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ut([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ut([ae.points,ae.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ut([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ut([ae.common,ae.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ut([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ut([ae.sprite,ae.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ut([ae.common,ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ut([ae.lights,ae.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};yi.physical={uniforms:Ut([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const xr={r:0,b:0,g:0},dn=new Si,Nv=new ct;function Ov(s,e,t,i,n,r,a){const o=new Ae(0);let l=r===!0?0:1,c,d,u=null,h=0,p=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?t:e).get(_)),_}function v(S){let _=!1;const R=g(S);R===null?f(o,l):R&&R.isColor&&(f(R,1),_=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,_){const R=g(_);R&&(R.isCubeTexture||R.mapping===zr)?(d===void 0&&(d=new xe(new at(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:us(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),dn.copy(_.backgroundRotation),dn.x*=-1,dn.y*=-1,dn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(dn.y*=-1,dn.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(dn)),d.material.toneMapped=Qe.getTransfer(R.colorSpace)!==nt,(u!==R||h!==R.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,u=R,h=R.version,p=s.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new xe(new Vr(2,2),new Qi({name:"BackgroundMaterial",uniforms:us(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(R.colorSpace)!==nt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||h!==R.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,h=R.version,p=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,_){S.getRGB(xr,Wd(s)),i.buffers.color.setClear(xr.r,xr.g,xr.b,_,a)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:v,addToRenderList:m,dispose:y}}function Fv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null);let r=n,a=!1;function o(x,L,H,B,k){let G=!1;const z=u(B,H,L);r!==z&&(r=z,c(r.object)),G=p(x,B,H,k),G&&g(x,B,H,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(x,L,H,B),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function d(x){return s.deleteVertexArray(x)}function u(x,L,H){const B=H.wireframe===!0;let k=i[x.id];k===void 0&&(k={},i[x.id]=k);let G=k[L.id];G===void 0&&(G={},k[L.id]=G);let z=G[B];return z===void 0&&(z=h(l()),G[B]=z),z}function h(x){const L=[],H=[],B=[];for(let k=0;k<t;k++)L[k]=0,H[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:B,object:x,attributes:{},index:null}}function p(x,L,H,B){const k=r.attributes,G=L.attributes;let z=0;const Q=H.getAttributes();for(const j in Q)if(Q[j].location>=0){const fe=k[j];let Se=G[j];if(Se===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(Se=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(Se=x.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function g(x,L,H,B){const k={},G=L.attributes;let z=0;const Q=H.getAttributes();for(const j in Q)if(Q[j].location>=0){let fe=G[j];fe===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(fe=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(fe=x.instanceColor));const Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),k[j]=Se,z++}r.attributes=k,r.attributesNum=z,r.index=B}function v(){const x=r.newAttributes;for(let L=0,H=x.length;L<H;L++)x[L]=0}function m(x){f(x,0)}function f(x,L){const H=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;H[x]=1,B[x]===0&&(s.enableVertexAttribArray(x),B[x]=1),k[x]!==L&&(s.vertexAttribDivisor(x,L),k[x]=L)}function y(){const x=r.newAttributes,L=r.enabledAttributes;for(let H=0,B=L.length;H<B;H++)L[H]!==x[H]&&(s.disableVertexAttribArray(H),L[H]=0)}function S(x,L,H,B,k,G,z){z===!0?s.vertexAttribIPointer(x,L,H,k,G):s.vertexAttribPointer(x,L,H,B,k,G)}function _(x,L,H,B){v();const k=B.attributes,G=H.getAttributes(),z=L.defaultAttributeValues;for(const Q in G){const j=G[Q];if(j.location>=0){let re=k[Q];if(re===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(re=x.instanceColor)),re!==void 0){const fe=re.normalized,Se=re.itemSize,$e=e.get(re);if($e===void 0)continue;const rt=$e.buffer,K=$e.type,se=$e.bytesPerElement,ye=K===s.INT||K===s.UNSIGNED_INT||re.gpuType===Wo;if(re.isInterleavedBufferAttribute){const ce=re.data,Ce=ce.stride,ke=re.offset;if(ce.isInstancedInterleavedBuffer){for(let He=0;He<j.locationSize;He++)f(j.location+He,ce.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let He=0;He<j.locationSize;He++)m(j.location+He);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let He=0;He<j.locationSize;He++)S(j.location+He,Se/j.locationSize,K,fe,Ce*se,(ke+Se/j.locationSize*He)*se,ye)}else{if(re.isInstancedBufferAttribute){for(let ce=0;ce<j.locationSize;ce++)f(j.location+ce,re.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ce=0;ce<j.locationSize;ce++)m(j.location+ce);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let ce=0;ce<j.locationSize;ce++)S(j.location+ce,Se/j.locationSize,K,fe,Se*se,Se/j.locationSize*ce*se,ye)}}else if(z!==void 0){const fe=z[Q];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(j.location,fe);break;case 3:s.vertexAttrib3fv(j.location,fe);break;case 4:s.vertexAttrib4fv(j.location,fe);break;default:s.vertexAttrib1fv(j.location,fe)}}}}y()}function R(){C();for(const x in i){const L=i[x];for(const H in L){const B=L[H];for(const k in B)d(B[k].object),delete B[k];delete L[H]}delete i[x]}}function E(x){if(i[x.id]===void 0)return;const L=i[x.id];for(const H in L){const B=L[H];for(const k in B)d(B[k].object),delete B[k];delete L[H]}delete i[x.id]}function T(x){for(const L in i){const H=i[L];if(H[x.id]===void 0)continue;const B=H[x.id];for(const k in B)d(B[k].object),delete B[k];delete H[x.id]}}function C(){M(),a=!0,r!==n&&(r=n,c(r.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Bv(s,e,t){let i;function n(c){i=c}function r(c,d){s.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,u){u!==0&&(s.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=d[g];t.update(p,i,1)}function l(c,d,u,h){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],d[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v]*h[v];t.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zv(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==mi&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===$s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Fi&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ui&&!C)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:R,maxSamples:E}}function $v(s){const e=this;let t=null,i=0,n=!1,r=!1;const a=new fn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||i!==0||n;return n=h,i=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?d(null):c();else{const y=r?0:i,S=y*4;let _=f.clippingState||null;l.value=_,_=d(g,h,S,p);for(let R=0;R!==S;++R)_[R]=t[R];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=p;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Hv(s){let e=new WeakMap;function t(a,o){return o===io?a.mapping=as:o===no&&(a.mapping=os),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===io||o===no)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Hp(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Jn=4,Cc=[.125,.215,.35,.446,.526,.582],vn=20,Ca=new Qd,Pc=new Ae;let Pa=null,La=0,Ia=0,Da=!1;const pn=(1+Math.sqrt(5))/2,jn=1/pn,Lc=[new D(-pn,jn,0),new D(pn,jn,0),new D(-jn,0,pn),new D(jn,0,pn),new D(0,pn,-jn),new D(0,pn,jn),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Ic{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pa,La,Ia),this._renderer.xr.enabled=Da,e.scissorTest=!1,Sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:$s,format:mi,colorSpace:ds,depthBuffer:!1},n=Dc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vv(r)),this._blurMaterial=Gv(r,e,t)}return n}_compileMaterial(e){const t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,Ca)}_sceneToCubeUV(e,t,i,n){const o=new Ot(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(Pc),d.toneMapping=Ji,d.autoClear=!1;const p=new xi({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new xe(new at,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Pc),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const S=this._cubeSize;Sr(n,y*S,f>2?S:0,S,S),d.setRenderTarget(n),v&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===as||e.mapping===os;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kc());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Sr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ca)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lc[(n-r-1)%Lc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new xe(this._lodPlanes[n],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vn-1),v=r/g,m=isFinite(r)?1+Math.floor(d*v):vn;m>vn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vn}`);const f=[];let y=0;for(let T=0;T<vn;++T){const C=T/v,M=Math.exp(-C*C/2);f.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-i;const _=this._sizeLods[n],R=3*_*(n>S-Jn?n-S+Jn:0),E=4*(this._cubeSize-_);Sr(t,R,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Ca)}}function Vv(s){const e=[],t=[],i=[];let n=s;const r=s-Jn+1+Cc.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);t.push(o);let l=1/o;a>s-Jn?l=Cc[a-s+Jn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*p),S=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let E=0;E<p;E++){const T=E%3*2/3-1,C=E>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(M,v*g*E),S.set(h,m*g*E);const x=[E,E,E,E,E,E];_.set(x,f*g*E)}const R=new Dt;R.setAttribute("position",new vi(y,v)),R.setAttribute("uv",new vi(S,m)),R.setAttribute("faceIndex",new vi(_,f)),e.push(R),n>Jn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Dc(s,e,t){const i=new Sn(s,e,t);return i.texture.mapping=zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Gv(s,e,t){const i=new Float32Array(vn),n=new D(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:vn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function kc(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Uc(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function ol(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qv(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===io||l===no,d=l===as||l===os;if(c||d){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Ic(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||d&&p&&n(p)?(t===null&&(t=new Ic(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Wv(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Yn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function jv(s,e,t,i){const n={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete n[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const p in h)e.update(h[p],s.ARRAY_BUFFER)}function c(u){const h=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let S=0,_=y.length;S<_;S+=3){const R=y[S+0],E=y[S+1],T=y[S+2];h.push(R,E,E,T,T,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let S=0,_=y.length/3-1;S<_;S+=3){const R=S+0,E=S+1,T=S+2;h.push(R,E,E,T,T,R)}}else return;const m=new(zd(h)?qd:Gd)(h,1);m.version=v;const f=r.get(u);f&&e.remove(f),r.set(u,m)}function d(u){const h=r.get(u);if(h){const p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function Xv(s,e,t){let i;function n(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){s.drawElements(i,p,r,h*a),t.update(p,i,1)}function c(h,p,g){g!==0&&(s.drawElementsInstanced(i,p,r,h*a,g),t.update(p,i,g))}function d(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(h,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*v[y];t.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Yv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Kv(s,e,t){const i=new WeakMap,n=new st;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let M=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const E=new Float32Array(_*R*4*u),T=new Hd(E,_,R,u);T.type=Ui,T.needsUpdate=!0;const C=S*4;for(let x=0;x<u;x++){const L=m[x],H=f[x],B=y[x],k=_*R*4*x;for(let G=0;G<L.count;G++){const z=G*C;p===!0&&(n.fromBufferAttribute(L,G),E[k+z+0]=n.x,E[k+z+1]=n.y,E[k+z+2]=n.z,E[k+z+3]=0),g===!0&&(n.fromBufferAttribute(H,G),E[k+z+4]=n.x,E[k+z+5]=n.y,E[k+z+6]=n.z,E[k+z+7]=0),v===!0&&(n.fromBufferAttribute(B,G),E[k+z+8]=n.x,E[k+z+9]=n.y,E[k+z+10]=n.z,E[k+z+11]=B.itemSize===4?n.w:1)}}h={count:u,texture:T,size:new Ve(_,R)},i.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Jv(s,e,t,i){let n=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,u=e.get(l,d);if(n.get(u)!==c&&(e.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;n.get(h)!==c&&(h.update(),n.set(h,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const tu=new Bt,Nc=new Jd(1,1),iu=new Hd,nu=new Ap,su=new Xd,Oc=[],Fc=[],Bc=new Float32Array(16),zc=new Float32Array(9),$c=new Float32Array(4);function vs(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let r=Oc[n];if(r===void 0&&(r=new Float32Array(n),Oc[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function xt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function St(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Gr(s,e){let t=Fc[e];t===void 0&&(t=new Int32Array(e),Fc[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Zv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Qv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2fv(this.addr,e),St(t,e)}}function e_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;s.uniform3fv(this.addr,e),St(t,e)}}function t_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4fv(this.addr,e),St(t,e)}}function i_(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(xt(t,i))return;$c.set(i),s.uniformMatrix2fv(this.addr,!1,$c),St(t,i)}}function n_(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(xt(t,i))return;zc.set(i),s.uniformMatrix3fv(this.addr,!1,zc),St(t,i)}}function s_(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(xt(t,i))return;Bc.set(i),s.uniformMatrix4fv(this.addr,!1,Bc),St(t,i)}}function r_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function a_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2iv(this.addr,e),St(t,e)}}function o_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3iv(this.addr,e),St(t,e)}}function l_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4iv(this.addr,e),St(t,e)}}function c_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function d_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2uiv(this.addr,e),St(t,e)}}function u_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3uiv(this.addr,e),St(t,e)}}function h_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4uiv(this.addr,e),St(t,e)}}function f_(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Nc.compareFunction=Bd,r=Nc):r=tu,t.setTexture2D(e||r,n)}function p_(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||nu,n)}function m_(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||su,n)}function g_(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||iu,n)}function v_(s){switch(s){case 5126:return Zv;case 35664:return Qv;case 35665:return e_;case 35666:return t_;case 35674:return i_;case 35675:return n_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return d_;case 36295:return u_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function __(s,e){s.uniform1fv(this.addr,e)}function y_(s,e){const t=vs(e,this.size,2);s.uniform2fv(this.addr,t)}function b_(s,e){const t=vs(e,this.size,3);s.uniform3fv(this.addr,t)}function x_(s,e){const t=vs(e,this.size,4);s.uniform4fv(this.addr,t)}function S_(s,e){const t=vs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function w_(s,e){const t=vs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function M_(s,e){const t=vs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function E_(s,e){s.uniform1iv(this.addr,e)}function A_(s,e){s.uniform2iv(this.addr,e)}function T_(s,e){s.uniform3iv(this.addr,e)}function R_(s,e){s.uniform4iv(this.addr,e)}function C_(s,e){s.uniform1uiv(this.addr,e)}function P_(s,e){s.uniform2uiv(this.addr,e)}function L_(s,e){s.uniform3uiv(this.addr,e)}function I_(s,e){s.uniform4uiv(this.addr,e)}function D_(s,e,t){const i=this.cache,n=e.length,r=Gr(t,n);xt(i,r)||(s.uniform1iv(this.addr,r),St(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||tu,r[a])}function k_(s,e,t){const i=this.cache,n=e.length,r=Gr(t,n);xt(i,r)||(s.uniform1iv(this.addr,r),St(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||nu,r[a])}function U_(s,e,t){const i=this.cache,n=e.length,r=Gr(t,n);xt(i,r)||(s.uniform1iv(this.addr,r),St(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||su,r[a])}function N_(s,e,t){const i=this.cache,n=e.length,r=Gr(t,n);xt(i,r)||(s.uniform1iv(this.addr,r),St(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||iu,r[a])}function O_(s){switch(s){case 5126:return __;case 35664:return y_;case 35665:return b_;case 35666:return x_;case 35674:return S_;case 35675:return w_;case 35676:return M_;case 5124:case 35670:return E_;case 35667:case 35671:return A_;case 35668:case 35672:return T_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return L_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return N_}}class F_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=v_(t.type)}}class B_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O_(t.type)}}class z_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(e,t[o.id],i)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function Hc(s,e){s.seq.push(e),s.map[e.id]=e}function $_(s,e,t){const i=s.name,n=i.length;for(ka.lastIndex=0;;){const r=ka.exec(i),a=ka.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Hc(t,c===void 0?new F_(o,s,e):new B_(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new z_(o),Hc(t,u)),t=u}}}class Cr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=e.getActiveUniform(t,n),a=e.getUniformLocation(t,r.name);$_(r,a,this)}}setValue(e,t,i,n){const r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,r=e.length;n!==r;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Vc(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const H_=37297;let V_=0;function G_(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Gc=new Fe;function q_(s){Qe._getMatrix(Gc,Qe.workingColorSpace,s);const e=`mat3( ${Gc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case Ir:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qc(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+G_(s.getShaderSource(e),a)}else return n}function W_(s,e){const t=q_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j_(s,e){let t;switch(e){case Qf:t="Linear";break;case ep:t="Reinhard";break;case tp:t="Cineon";break;case Br:t="ACESFilmic";break;case np:t="AgX";break;case sp:t="Neutral";break;case ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wr=new D;function X_(){Qe.getLuminanceCoefficients(wr);const s=wr.x.toFixed(4),e=wr.y.toFixed(4),t=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function K_(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J_(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(e,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ps(s){return s!==""}function Wc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(s){return s.replace(Z_,ey)}const Q_=new Map;function ey(s,e){let t=ze[e];if(t===void 0){const i=Q_.get(e);if(i!==void 0)t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return No(t)}const ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xc(s){return s.replace(ty,iy)}function iy(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Yc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ny(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ed?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===If?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function sy(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case as:case os:e="ENVMAP_TYPE_CUBE";break;case zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ry(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case os:e="ENVMAP_MODE_REFRACTION";break}return e}function ay(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ad:e="ENVMAP_BLENDING_MULTIPLY";break;case Jf:e="ENVMAP_BLENDING_MIX";break;case Zf:e="ENVMAP_BLENDING_ADD";break}return e}function oy(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function ly(s,e,t,i){const n=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=ny(t),c=sy(t),d=ry(t),u=ay(t),h=oy(t),p=Y_(t),g=K_(r),v=n.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),f.length>0&&(f+=`
`)):(m=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),f=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?ze.tonemapping_pars_fragment:"",t.toneMapping!==Ji?j_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,W_("linearToOutputTexel",t.outputColorSpace),X_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),a=No(a),a=Wc(a,t),a=jc(a,t),o=No(o),o=Wc(o,t),o=jc(o,t),a=Xc(a),o=Xc(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=y+m+a,_=y+f+o,R=Vc(n,n.VERTEX_SHADER,S),E=Vc(n,n.FRAGMENT_SHADER,_);n.attachShader(v,R),n.attachShader(v,E),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function T(L){if(s.debug.checkShaderErrors){const H=n.getProgramInfoLog(v).trim(),B=n.getShaderInfoLog(R).trim(),k=n.getShaderInfoLog(E).trim();let G=!0,z=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,R,E);else{const Q=qc(n,R,"vertex"),j=qc(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+Q+`
`+j)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||k==="")&&(z=!1);z&&(L.diagnostics={runnable:G,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:k,prefix:f}})}n.deleteShader(R),n.deleteShader(E),C=new Cr(n,v),M=J_(n,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=n.getProgramParameter(v,H_)),x},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}let cy=0;class dy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new uy(e),t.set(e,i)),i}}class uy{constructor(e){this.id=cy++,this.code=e,this.usedTimes=0}}function hy(s,e,t,i,n,r,a){const o=new Zo,l=new dy,c=new Set,d=[],u=n.logarithmicDepthBuffer,h=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,x,L,H,B){const k=H.fog,G=B.geometry,z=M.isMeshStandardMaterial?H.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),j=Q&&Q.mapping===zr?Q.image.height:null,re=g[M.type];M.precision!==null&&(p=n.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=fe!==void 0?fe.length:0;let $e=0;G.morphAttributes.position!==void 0&&($e=1),G.morphAttributes.normal!==void 0&&($e=2),G.morphAttributes.color!==void 0&&($e=3);let rt,K,se,ye;if(re){const it=yi[re];rt=it.vertexShader,K=it.fragmentShader}else rt=M.vertexShader,K=M.fragmentShader,l.update(M),se=l.getVertexShaderID(M),ye=l.getFragmentShaderID(M);const ce=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),ke=B.isInstancedMesh===!0,He=B.isBatchedMesh===!0,ft=!!M.map,Ye=!!M.matcap,gt=!!Q,I=!!M.aoMap,Qt=!!M.lightMap,We=!!M.bumpMap,je=!!M.normalMap,we=!!M.displacementMap,ut=!!M.emissiveMap,Me=!!M.metalnessMap,A=!!M.roughnessMap,b=M.anisotropy>0,$=M.clearcoat>0,J=M.dispersion>0,ee=M.iridescence>0,Y=M.sheen>0,be=M.transmission>0,de=b&&!!M.anisotropyMap,me=$&&!!M.clearcoatMap,Ke=$&&!!M.clearcoatNormalMap,ne=$&&!!M.clearcoatRoughnessMap,ge=ee&&!!M.iridescenceMap,Re=ee&&!!M.iridescenceThicknessMap,Le=Y&&!!M.sheenColorMap,ve=Y&&!!M.sheenRoughnessMap,Xe=!!M.specularMap,Be=!!M.specularColorMap,ot=!!M.specularIntensityMap,U=be&&!!M.transmissionMap,oe=be&&!!M.thicknessMap,X=!!M.gradientMap,Z=!!M.alphaMap,he=M.alphaTest>0,ue=!!M.alphaHash,Ne=!!M.extensions;let pt=Ji;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(pt=s.toneMapping);const Pt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:rt,fragmentShader:K,defines:M.defines,customVertexShaderID:se,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:He,batchingColor:He&&B._colorsTexture!==null,instancing:ke,instancingColor:ke&&B.instanceColor!==null,instancingMorph:ke&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ds,alphaToCoverage:!!M.alphaToCoverage,map:ft,matcap:Ye,envMap:gt,envMapMode:gt&&Q.mapping,envMapCubeUVHeight:j,aoMap:I,lightMap:Qt,bumpMap:We,normalMap:je,displacementMap:h&&we,emissiveMap:ut,normalMapObjectSpace:je&&M.normalMapType===lp,normalMapTangentSpace:je&&M.normalMapType===Fd,metalnessMap:Me,roughnessMap:A,anisotropy:b,anisotropyMap:de,clearcoat:$,clearcoatMap:me,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ne,dispersion:J,iridescence:ee,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:Y,sheenColorMap:Le,sheenRoughnessMap:ve,specularMap:Xe,specularColorMap:Be,specularIntensityMap:ot,transmission:be,transmissionMap:U,thicknessMap:oe,gradientMap:X,opaque:M.transparent===!1&&M.blending===Qn&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:he,alphaHash:ue,combine:M.combine,mapUv:ft&&v(M.map.channel),aoMapUv:I&&v(M.aoMap.channel),lightMapUv:Qt&&v(M.lightMap.channel),bumpMapUv:We&&v(M.bumpMap.channel),normalMapUv:je&&v(M.normalMap.channel),displacementMapUv:we&&v(M.displacementMap.channel),emissiveMapUv:ut&&v(M.emissiveMap.channel),metalnessMapUv:Me&&v(M.metalnessMap.channel),roughnessMapUv:A&&v(M.roughnessMap.channel),anisotropyMapUv:de&&v(M.anisotropyMap.channel),clearcoatMapUv:me&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:ve&&v(M.sheenRoughnessMap.channel),specularMapUv:Xe&&v(M.specularMap.channel),specularColorMapUv:Be&&v(M.specularColorMap.channel),specularIntensityMapUv:ot&&v(M.specularIntensityMap.channel),transmissionMapUv:U&&v(M.transmissionMap.channel),thicknessMapUv:oe&&v(M.thicknessMap.channel),alphaMapUv:Z&&v(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(je||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(ft||Z),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:$e,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:ft&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===nt,decodeVideoTextureEmissive:ut&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Di,flipSided:M.side===qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function f(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)x.push(L),x.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(x,M),S(x,M),x.push(s.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function y(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const x=g[M.type];let L;if(x){const H=yi[x];L=Fp.clone(H.uniforms)}else L=M.uniforms;return L}function R(M,x){let L;for(let H=0,B=d.length;H<B;H++){const k=d[H];if(k.cacheKey===x){L=k,++L.usedTimes;break}}return L===void 0&&(L=new ly(s,x,M,r),d.push(L)),L}function E(M){if(--M.usedTimes===0){const x=d.indexOf(M);d[x]=d[d.length-1],d.pop(),M.destroy()}}function T(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:d,dispose:C}}function fy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function py(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Kc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Jc(){const s=[];let e=0;const t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(u,h,p,g,v,m){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function o(u,h,p,g,v,m){const f=a(u,h,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):t.push(f)}function l(u,h,p,g,v,m){const f=a(u,h,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):t.unshift(f)}function c(u,h){t.length>1&&t.sort(u||py),i.length>1&&i.sort(h||Kc),n.length>1&&n.sort(h||Kc)}function d(){for(let u=e,h=s.length;u<h;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:d,sort:c}}function my(){let s=new WeakMap;function e(i,n){const r=s.get(i);let a;return r===void 0?(a=new Jc,s.set(i,[a])):n>=r.length?(a=new Jc,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function gy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ae};break;case"SpotLight":t={position:new D,direction:new D,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function vy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let _y=0;function yy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function by(s){const e=new gy,t=vy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const n=new D,r=new ct,a=new ct;function o(c){let d=0,u=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,y=0,S=0,_=0,R=0,E=0,T=0;c.sort(yy);for(let M=0,x=c.length;M<x;M++){const L=c[M],H=L.color,B=L.intensity,k=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=H.r*B,u+=H.g*B,h+=H.b*B;else if(L.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(L.sh.coefficients[z],B);T++}else if(L.isDirectionalLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,j=t.get(L);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=L.shadow.matrix,y++}i.directional[p]=z,p++}else if(L.isSpotLight){const z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(H).multiplyScalar(B),z.distance=k,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,i.spot[v]=z;const Q=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,Q.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[v]=Q.matrix,L.castShadow){const j=t.get(L);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=G,_++}v++}else if(L.isRectAreaLight){const z=e.get(L);z.color.copy(H).multiplyScalar(B),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=z,m++}else if(L.isPointLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const Q=L.shadow,j=t.get(L);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=z,g++}else if(L.isHemisphereLight){const z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(B),z.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[f]=z,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==y||C.numPointShadows!==S||C.numSpotShadows!==_||C.numSpotMaps!==R||C.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=y,C.numPointShadows=S,C.numSpotShadows=_,C.numSpotMaps=R,C.numLightProbes=T,i.version=_y++)}function l(c,d){let u=0,h=0,p=0,g=0,v=0;const m=d.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const S=c[f];if(S.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(S.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const _=i.point[h];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Zc(s){const e=new by(s),t=[],i=[];function n(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function xy(s){let e=new WeakMap;function t(n,r=0){const a=e.get(n);let o;return a===void 0?(o=new Zc(s),e.set(n,[o])):r>=a.length?(o=new Zc(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function My(s,e,t){let i=new tl;const n=new Ve,r=new Ve,a=new st,o=new Yp({depthPacking:op}),l=new Kp,c={},d=t.maxTextureSize,u={[Zi]:qt,[qt]:Zi,[Di]:Di},h=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Sy,fragmentShader:wy}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Dt;g.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new xe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let f=this.type;this.render=function(E,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=s.getRenderTarget(),x=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Ki),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=f!==Pi&&this.type===Pi,k=f===Pi&&this.type!==Pi;for(let G=0,z=E.length;G<z;G++){const Q=E[G],j=Q.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;n.copy(j.mapSize);const re=j.getFrameExtents();if(n.multiply(re),r.copy(j.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/re.x),n.x=r.x*re.x,j.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/re.y),n.y=r.y*re.y,j.mapSize.y=r.y)),j.map===null||B===!0||k===!0){const Se=this.type!==Pi?{minFilter:gi,magFilter:gi}:{};j.map!==null&&j.map.dispose(),j.map=new Sn(n.x,n.y,Se),j.map.texture.name=Q.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const fe=j.getViewportCount();for(let Se=0;Se<fe;Se++){const $e=j.getViewport(Se);a.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),H.viewport(a),j.updateMatrices(Q,Se),i=j.getFrustum(),_(T,C,j.camera,Q,this.type)}j.isPointLightShadow!==!0&&this.type===Pi&&y(j,C),j.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(M,x,L)};function y(E,T){const C=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Sn(n.x,n.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,C,h,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,C,p,v,null)}function S(E,T,C,M){let x=null;const L=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)x=L;else if(x=C.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const H=x.uuid,B=T.uuid;let k=c[H];k===void 0&&(k={},c[H]=k);let G=k[B];G===void 0&&(G=x.clone(),k[B]=G,T.addEventListener("dispose",R)),x=G}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Pi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const H=s.properties.get(x);H.light=C}return x}function _(E,T,C,M,x){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Pi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const B=e.update(E),k=E.material;if(Array.isArray(k)){const G=B.groups;for(let z=0,Q=G.length;z<Q;z++){const j=G[z],re=k[j.materialIndex];if(re&&re.visible){const fe=S(E,re,M,x);E.onBeforeShadow(s,E,T,C,B,fe,j),s.renderBufferDirect(C,null,B,fe,E,j),E.onAfterShadow(s,E,T,C,B,fe,j)}}}else if(k.visible){const G=S(E,k,M,x);E.onBeforeShadow(s,E,T,C,B,G,null),s.renderBufferDirect(C,null,B,G,E,null),E.onAfterShadow(s,E,T,C,B,G,null)}}const H=E.children;for(let B=0,k=H.length;B<k;B++)_(H[B],T,C,M,x)}function R(E){E.target.removeEventListener("dispose",R);for(const C in c){const M=c[C],x=E.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const Ey={[Ya]:Ka,[Ja]:eo,[Za]:to,[rs]:Qa,[Ka]:Ya,[eo]:Ja,[to]:Za,[Qa]:rs};function Ay(s,e){function t(){let U=!1;const oe=new st;let X=null;const Z=new st(0,0,0,0);return{setMask:function(he){X!==he&&!U&&(s.colorMask(he,he,he,he),X=he)},setLocked:function(he){U=he},setClear:function(he,ue,Ne,pt,Pt){Pt===!0&&(he*=pt,ue*=pt,Ne*=pt),oe.set(he,ue,Ne,pt),Z.equals(oe)===!1&&(s.clearColor(he,ue,Ne,pt),Z.copy(oe))},reset:function(){U=!1,X=null,Z.set(-1,0,0,0)}}}function i(){let U=!1,oe=!1,X=null,Z=null,he=null;return{setReversed:function(ue){if(oe!==ue){const Ne=e.get("EXT_clip_control");oe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const pt=he;he=null,this.setClear(pt)}oe=ue},getReversed:function(){return oe},setTest:function(ue){ue?ce(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(ue){X!==ue&&!U&&(s.depthMask(ue),X=ue)},setFunc:function(ue){if(oe&&(ue=Ey[ue]),Z!==ue){switch(ue){case Ya:s.depthFunc(s.NEVER);break;case Ka:s.depthFunc(s.ALWAYS);break;case Ja:s.depthFunc(s.LESS);break;case rs:s.depthFunc(s.LEQUAL);break;case Za:s.depthFunc(s.EQUAL);break;case Qa:s.depthFunc(s.GEQUAL);break;case eo:s.depthFunc(s.GREATER);break;case to:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=ue}},setLocked:function(ue){U=ue},setClear:function(ue){he!==ue&&(oe&&(ue=1-ue),s.clearDepth(ue),he=ue)},reset:function(){U=!1,X=null,Z=null,he=null,oe=!1}}}function n(){let U=!1,oe=null,X=null,Z=null,he=null,ue=null,Ne=null,pt=null,Pt=null;return{setTest:function(it){U||(it?ce(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(it){oe!==it&&!U&&(s.stencilMask(it),oe=it)},setFunc:function(it,oi,wi){(X!==it||Z!==oi||he!==wi)&&(s.stencilFunc(it,oi,wi),X=it,Z=oi,he=wi)},setOp:function(it,oi,wi){(ue!==it||Ne!==oi||pt!==wi)&&(s.stencilOp(it,oi,wi),ue=it,Ne=oi,pt=wi)},setLocked:function(it){U=it},setClear:function(it){Pt!==it&&(s.clearStencil(it),Pt=it)},reset:function(){U=!1,oe=null,X=null,Z=null,he=null,ue=null,Ne=null,pt=null,Pt=null}}}const r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,S=null,_=null,R=null,E=null,T=new Ae(0,0,0),C=0,M=!1,x=null,L=null,H=null,B=null,k=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Q=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=Q>=2);let re=null,fe={};const Se=s.getParameter(s.SCISSOR_BOX),$e=s.getParameter(s.VIEWPORT),rt=new st().fromArray(Se),K=new st().fromArray($e);function se(U,oe,X,Z){const he=new Uint8Array(4),ue=s.createTexture();s.bindTexture(U,ue),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<X;Ne++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(oe+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return ue}const ye={};ye[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),ye[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ye[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(s.DEPTH_TEST),a.setFunc(rs),We(!1),je(jl),ce(s.CULL_FACE),I(Ki);function ce(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function Ce(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function ke(U,oe){return u[U]!==oe?(s.bindFramebuffer(U,oe),u[U]=oe,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=oe),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function He(U,oe){let X=p,Z=!1;if(U){X=h.get(oe),X===void 0&&(X=[],h.set(oe,X));const he=U.textures;if(X.length!==he.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,Ne=he.length;ue<Ne;ue++)X[ue]=s.COLOR_ATTACHMENT0+ue;X.length=he.length,Z=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,Z=!0);Z&&s.drawBuffers(X)}function ft(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Ye={[gn]:s.FUNC_ADD,[kf]:s.FUNC_SUBTRACT,[Uf]:s.FUNC_REVERSE_SUBTRACT};Ye[Nf]=s.MIN,Ye[Of]=s.MAX;const gt={[Ff]:s.ZERO,[Bf]:s.ONE,[zf]:s.SRC_COLOR,[ja]:s.SRC_ALPHA,[Wf]:s.SRC_ALPHA_SATURATE,[Gf]:s.DST_COLOR,[Hf]:s.DST_ALPHA,[$f]:s.ONE_MINUS_SRC_COLOR,[Xa]:s.ONE_MINUS_SRC_ALPHA,[qf]:s.ONE_MINUS_DST_COLOR,[Vf]:s.ONE_MINUS_DST_ALPHA,[jf]:s.CONSTANT_COLOR,[Xf]:s.ONE_MINUS_CONSTANT_COLOR,[Yf]:s.CONSTANT_ALPHA,[Kf]:s.ONE_MINUS_CONSTANT_ALPHA};function I(U,oe,X,Z,he,ue,Ne,pt,Pt,it){if(U===Ki){v===!0&&(Ce(s.BLEND),v=!1);return}if(v===!1&&(ce(s.BLEND),v=!0),U!==Df){if(U!==m||it!==M){if((f!==gn||_!==gn)&&(s.blendEquation(s.FUNC_ADD),f=gn,_=gn),it)switch(U){case Qn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xl:s.blendFunc(s.ONE,s.ONE);break;case Yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Qn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,S=null,R=null,E=null,T.set(0,0,0),C=0,m=U,M=it}return}he=he||oe,ue=ue||X,Ne=Ne||Z,(oe!==f||he!==_)&&(s.blendEquationSeparate(Ye[oe],Ye[he]),f=oe,_=he),(X!==y||Z!==S||ue!==R||Ne!==E)&&(s.blendFuncSeparate(gt[X],gt[Z],gt[ue],gt[Ne]),y=X,S=Z,R=ue,E=Ne),(pt.equals(T)===!1||Pt!==C)&&(s.blendColor(pt.r,pt.g,pt.b,Pt),T.copy(pt),C=Pt),m=U,M=!1}function Qt(U,oe){U.side===Di?Ce(s.CULL_FACE):ce(s.CULL_FACE);let X=U.side===qt;oe&&(X=!X),We(X),U.blending===Qn&&U.transparent===!1?I(Ki):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Z=U.stencilWrite;o.setTest(Z),Z&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ut(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function We(U){x!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),x=U)}function je(U){U!==Pf?(ce(s.CULL_FACE),U!==L&&(U===jl?s.cullFace(s.BACK):U===Lf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),L=U}function we(U){U!==H&&(z&&s.lineWidth(U),H=U)}function ut(U,oe,X){U?(ce(s.POLYGON_OFFSET_FILL),(B!==oe||k!==X)&&(s.polygonOffset(oe,X),B=oe,k=X)):Ce(s.POLYGON_OFFSET_FILL)}function Me(U){U?ce(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function A(U){U===void 0&&(U=s.TEXTURE0+G-1),re!==U&&(s.activeTexture(U),re=U)}function b(U,oe,X){X===void 0&&(re===null?X=s.TEXTURE0+G-1:X=re);let Z=fe[X];Z===void 0&&(Z={type:void 0,texture:void 0},fe[X]=Z),(Z.type!==U||Z.texture!==oe)&&(re!==X&&(s.activeTexture(X),re=X),s.bindTexture(U,oe||ye[U]),Z.type=U,Z.texture=oe)}function $(){const U=fe[re];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(U){rt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),rt.copy(U))}function ve(U){K.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function Xe(U,oe){let X=c.get(oe);X===void 0&&(X=new WeakMap,c.set(oe,X));let Z=X.get(U);Z===void 0&&(Z=s.getUniformBlockIndex(oe,U.name),X.set(U,Z))}function Be(U,oe){const Z=c.get(oe).get(U);l.get(oe)!==Z&&(s.uniformBlockBinding(oe,Z,U.__bindingPointIndex),l.set(oe,Z))}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},re=null,fe={},u={},h=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,S=null,_=null,R=null,E=null,T=new Ae(0,0,0),C=0,M=!1,x=null,L=null,H=null,B=null,k=null,rt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ce,bindFramebuffer:ke,drawBuffers:He,useProgram:ft,setBlending:I,setMaterial:Qt,setFlipSided:We,setCullFace:je,setLineWidth:we,setPolygonOffset:ut,setScissorTest:Me,activeTexture:A,bindTexture:b,unbindTexture:$,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:ge,texImage3D:Re,updateUBOMapping:Xe,uniformBlockBinding:Be,texStorage2D:Ke,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:be,compressedTexSubImage2D:de,compressedTexSubImage3D:me,scissor:Le,viewport:ve,reset:ot}}function Ty(s,e,t,i,n,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,d=new WeakMap;let u;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):kr("canvas")}function v(A,b,$){let J=1;const ee=Me(A);if((ee.width>$||ee.height>$)&&(J=$/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(J*ee.width),be=Math.floor(J*ee.height);u===void 0&&(u=g(Y,be));const de=b?g(Y,be):u;return de.width=Y,de.height=be,de.getContext("2d").drawImage(A,0,0,Y,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+be+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){s.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(A,b,$,J,ee=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=b;if(b===s.RED&&($===s.FLOAT&&(Y=s.R32F),$===s.HALF_FLOAT&&(Y=s.R16F),$===s.UNSIGNED_BYTE&&(Y=s.R8)),b===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(Y=s.R8UI),$===s.UNSIGNED_SHORT&&(Y=s.R16UI),$===s.UNSIGNED_INT&&(Y=s.R32UI),$===s.BYTE&&(Y=s.R8I),$===s.SHORT&&(Y=s.R16I),$===s.INT&&(Y=s.R32I)),b===s.RG&&($===s.FLOAT&&(Y=s.RG32F),$===s.HALF_FLOAT&&(Y=s.RG16F),$===s.UNSIGNED_BYTE&&(Y=s.RG8)),b===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(Y=s.RG8UI),$===s.UNSIGNED_SHORT&&(Y=s.RG16UI),$===s.UNSIGNED_INT&&(Y=s.RG32UI),$===s.BYTE&&(Y=s.RG8I),$===s.SHORT&&(Y=s.RG16I),$===s.INT&&(Y=s.RG32I)),b===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),$===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),$===s.UNSIGNED_INT&&(Y=s.RGB32UI),$===s.BYTE&&(Y=s.RGB8I),$===s.SHORT&&(Y=s.RGB16I),$===s.INT&&(Y=s.RGB32I)),b===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),$===s.UNSIGNED_INT&&(Y=s.RGBA32UI),$===s.BYTE&&(Y=s.RGBA8I),$===s.SHORT&&(Y=s.RGBA16I),$===s.INT&&(Y=s.RGBA32I)),b===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),b===s.RGBA){const be=ee?Ir:Qe.getTransfer(J);$===s.FLOAT&&(Y=s.RGBA32F),$===s.HALF_FLOAT&&(Y=s.RGBA16F),$===s.UNSIGNED_BYTE&&(Y=be===nt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(A,b){let $;return A?b===null||b===xn||b===ls?$=s.DEPTH24_STENCIL8:b===Ui?$=s.DEPTH32F_STENCIL8:b===Bs&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xn||b===ls?$=s.DEPTH_COMPONENT24:b===Ui?$=s.DEPTH_COMPONENT32F:b===Bs&&($=s.DEPTH_COMPONENT16),$}function R(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==gi&&A.minFilter!==bi?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){const b=A.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&d.delete(b)}function T(A){const b=A.target;b.removeEventListener("dispose",T),x(b)}function C(A){const b=i.get(A);if(b.__webglInit===void 0)return;const $=A.source,J=h.get($);if(J){const ee=J[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(A),Object.keys(J).length===0&&h.delete($)}i.remove(A)}function M(A){const b=i.get(A);s.deleteTexture(b.__webglTexture);const $=A.source,J=h.get($);delete J[b.__cacheKey],a.memory.textures--}function x(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ee=0;ee<b.__webglFramebuffer[J].length;ee++)s.deleteFramebuffer(b.__webglFramebuffer[J][ee]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const $=A.textures;for(let J=0,ee=$.length;J<ee;J++){const Y=i.get($[J]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove($[J])}i.remove(A)}let L=0;function H(){L=0}function B(){const A=L;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),L+=1,A}function k(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function G(A,b){const $=i.get(A);if(A.isVideoTexture&&we(A),A.isRenderTargetTexture===!1&&A.version>0&&$.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K($,A,b);return}}t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+b)}function z(A,b){const $=i.get(A);if(A.version>0&&$.__version!==A.version){K($,A,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+b)}function Q(A,b){const $=i.get(A);if(A.version>0&&$.__version!==A.version){K($,A,b);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+b)}function j(A,b){const $=i.get(A);if(A.version>0&&$.__version!==A.version){se($,A,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+b)}const re={[Fs]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[so]:s.MIRRORED_REPEAT},fe={[gi]:s.NEAREST,[rp]:s.NEAREST_MIPMAP_NEAREST,[Qs]:s.NEAREST_MIPMAP_LINEAR,[bi]:s.LINEAR,[na]:s.LINEAR_MIPMAP_NEAREST,[yn]:s.LINEAR_MIPMAP_LINEAR},Se={[cp]:s.NEVER,[mp]:s.ALWAYS,[dp]:s.LESS,[Bd]:s.LEQUAL,[up]:s.EQUAL,[pp]:s.GEQUAL,[hp]:s.GREATER,[fp]:s.NOTEQUAL};function $e(A,b){if(b.type===Ui&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===bi||b.magFilter===na||b.magFilter===Qs||b.magFilter===yn||b.minFilter===bi||b.minFilter===na||b.minFilter===Qs||b.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,re[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,re[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,re[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,fe[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,fe[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gi||b.minFilter!==Qs&&b.minFilter!==yn||b.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function rt(A,b){let $=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));const J=b.source;let ee=h.get(J);ee===void 0&&(ee={},h.set(J,ee));const Y=k(b);if(Y!==A.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ee[Y].usedTimes++;const be=ee[A.__cacheKey];be!==void 0&&(ee[A.__cacheKey].usedTimes--,be.usedTimes===0&&M(b)),A.__cacheKey=Y,A.__webglTexture=ee[Y].texture}return $}function K(A,b,$){let J=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=s.TEXTURE_3D);const ee=rt(A,b),Y=b.source;t.bindTexture(J,A.__webglTexture,s.TEXTURE0+$);const be=i.get(Y);if(Y.version!==be.__version||ee===!0){t.activeTexture(s.TEXTURE0+$);const de=Qe.getPrimaries(Qe.workingColorSpace),me=b.colorSpace===Yi?null:Qe.getPrimaries(b.colorSpace),Ke=b.colorSpace===Yi||de===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ne=v(b.image,!1,n.maxTextureSize);ne=ut(b,ne);const ge=r.convert(b.format,b.colorSpace),Re=r.convert(b.type);let Le=S(b.internalFormat,ge,Re,b.colorSpace,b.isVideoTexture);$e(J,b);let ve;const Xe=b.mipmaps,Be=b.isVideoTexture!==!0,ot=be.__version===void 0||ee===!0,U=Y.dataReady,oe=R(b,ne);if(b.isDepthTexture)Le=_(b.format===cs,b.type),ot&&(Be?t.texStorage2D(s.TEXTURE_2D,1,Le,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Le,ne.width,ne.height,0,ge,Re,null));else if(b.isDataTexture)if(Xe.length>0){Be&&ot&&t.texStorage2D(s.TEXTURE_2D,oe,Le,Xe[0].width,Xe[0].height);for(let X=0,Z=Xe.length;X<Z;X++)ve=Xe[X],Be?U&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ve.width,ve.height,ge,Re,ve.data):t.texImage2D(s.TEXTURE_2D,X,Le,ve.width,ve.height,0,ge,Re,ve.data);b.generateMipmaps=!1}else Be?(ot&&t.texStorage2D(s.TEXTURE_2D,oe,Le,ne.width,ne.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,ge,Re,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Le,ne.width,ne.height,0,ge,Re,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Be&&ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Le,Xe[0].width,Xe[0].height,ne.depth);for(let X=0,Z=Xe.length;X<Z;X++)if(ve=Xe[X],b.format!==mi)if(ge!==null)if(Be){if(U)if(b.layerUpdates.size>0){const he=Rc(ve.width,ve.height,b.format,b.type);for(const ue of b.layerUpdates){const Ne=ve.data.subarray(ue*he/ve.data.BYTES_PER_ELEMENT,(ue+1)*he/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ue,ve.width,ve.height,1,ge,Ne)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ne.depth,ge,ve.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Le,ve.width,ve.height,ne.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ne.depth,ge,Re,ve.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Le,ve.width,ve.height,ne.depth,0,ge,Re,ve.data)}else{Be&&ot&&t.texStorage2D(s.TEXTURE_2D,oe,Le,Xe[0].width,Xe[0].height);for(let X=0,Z=Xe.length;X<Z;X++)ve=Xe[X],b.format!==mi?ge!==null?Be?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,ve.width,ve.height,ge,ve.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Le,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?U&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ve.width,ve.height,ge,Re,ve.data):t.texImage2D(s.TEXTURE_2D,X,Le,ve.width,ve.height,0,ge,Re,ve.data)}else if(b.isDataArrayTexture)if(Be){if(ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Le,ne.width,ne.height,ne.depth),U)if(b.layerUpdates.size>0){const X=Rc(ne.width,ne.height,b.format,b.type);for(const Z of b.layerUpdates){const he=ne.data.subarray(Z*X/ne.data.BYTES_PER_ELEMENT,(Z+1)*X/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,ge,Re,he)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Re,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,ne.width,ne.height,ne.depth,0,ge,Re,ne.data);else if(b.isData3DTexture)Be?(ot&&t.texStorage3D(s.TEXTURE_3D,oe,Le,ne.width,ne.height,ne.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Re,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Le,ne.width,ne.height,ne.depth,0,ge,Re,ne.data);else if(b.isFramebufferTexture){if(ot)if(Be)t.texStorage2D(s.TEXTURE_2D,oe,Le,ne.width,ne.height);else{let X=ne.width,Z=ne.height;for(let he=0;he<oe;he++)t.texImage2D(s.TEXTURE_2D,he,Le,X,Z,0,ge,Re,null),X>>=1,Z>>=1}}else if(Xe.length>0){if(Be&&ot){const X=Me(Xe[0]);t.texStorage2D(s.TEXTURE_2D,oe,Le,X.width,X.height)}for(let X=0,Z=Xe.length;X<Z;X++)ve=Xe[X],Be?U&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ge,Re,ve):t.texImage2D(s.TEXTURE_2D,X,Le,ge,Re,ve);b.generateMipmaps=!1}else if(Be){if(ot){const X=Me(ne);t.texStorage2D(s.TEXTURE_2D,oe,Le,X.width,X.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,Re,ne)}else t.texImage2D(s.TEXTURE_2D,0,Le,ge,Re,ne);m(b)&&f(J),be.__version=Y.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function se(A,b,$){if(b.image.length!==6)return;const J=rt(A,b),ee=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+$);const Y=i.get(ee);if(ee.version!==Y.__version||J===!0){t.activeTexture(s.TEXTURE0+$);const be=Qe.getPrimaries(Qe.workingColorSpace),de=b.colorSpace===Yi?null:Qe.getPrimaries(b.colorSpace),me=b.colorSpace===Yi||be===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,ge=[];for(let Z=0;Z<6;Z++)!Ke&&!ne?ge[Z]=v(b.image[Z],!0,n.maxCubemapSize):ge[Z]=ne?b.image[Z].image:b.image[Z],ge[Z]=ut(b,ge[Z]);const Re=ge[0],Le=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Xe=S(b.internalFormat,Le,ve,b.colorSpace),Be=b.isVideoTexture!==!0,ot=Y.__version===void 0||J===!0,U=ee.dataReady;let oe=R(b,Re);$e(s.TEXTURE_CUBE_MAP,b);let X;if(Ke){Be&&ot&&t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Xe,Re.width,Re.height);for(let Z=0;Z<6;Z++){X=ge[Z].mipmaps;for(let he=0;he<X.length;he++){const ue=X[he];b.format!==mi?Le!==null?Be?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,ue.width,ue.height,Le,ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,Xe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,0,0,ue.width,ue.height,Le,ve,ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he,Xe,ue.width,ue.height,0,Le,ve,ue.data)}}}else{if(X=b.mipmaps,Be&&ot){X.length>0&&oe++;const Z=Me(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Xe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ge[Z].width,ge[Z].height,Le,ve,ge[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,ge[Z].width,ge[Z].height,0,Le,ve,ge[Z].data);for(let he=0;he<X.length;he++){const Ne=X[he].image[Z].image;Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,Ne.width,Ne.height,Le,ve,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,Xe,Ne.width,Ne.height,0,Le,ve,Ne.data)}}else{Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Le,ve,ge[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,Le,ve,ge[Z]);for(let he=0;he<X.length;he++){const ue=X[he];Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,0,0,Le,ve,ue.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he+1,Xe,Le,ve,ue.image[Z])}}}m(b)&&f(s.TEXTURE_CUBE_MAP),Y.__version=ee.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ye(A,b,$,J,ee,Y){const be=r.convert($.format,$.colorSpace),de=r.convert($.type),me=S($.internalFormat,be,de,$.colorSpace),Ke=i.get(b),ne=i.get($);if(ne.__renderTarget=b,!Ke.__hasExternalTextures){const ge=Math.max(1,b.width>>Y),Re=Math.max(1,b.height>>Y);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,me,ge,Re,b.depth,0,be,de,null):t.texImage2D(ee,Y,me,ge,Re,0,be,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),je(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ee,ne.__webglTexture,0,We(b)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ee,ne.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(A,b,$){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){const J=b.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Y=_(b.stencilBuffer,ee),be=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=We(b);je(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,Y,b.width,b.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,Y,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Y,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,A)}else{const J=b.textures;for(let ee=0;ee<J.length;ee++){const Y=J[ee],be=r.convert(Y.format,Y.colorSpace),de=r.convert(Y.type),me=S(Y.internalFormat,be,de,Y.colorSpace),Ke=We(b);$&&je(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,me,b.width,b.height):je(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke,me,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,me,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const ee=J.__webglTexture,Y=We(b);if(b.depthTexture.format===es)je(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(b.depthTexture.format===cs)je(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ke(A){const b=i.get(A),$=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Ce(b.__webglFramebuffer,A)}else if($){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=s.createRenderbuffer(),ce(b.__webglDepthbuffer[J],A,!1);else{const ee=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ce(b.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(A,b,$){const J=i.get(A);b!==void 0&&ye(J.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&ke(A)}function ft(A){const b=A.texture,$=i.get(A),J=i.get(b);A.addEventListener("dispose",T);const ee=A.textures,Y=A.isWebGLCubeRenderTarget===!0,be=ee.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=b.version,a.memory.textures++),Y){$.__webglFramebuffer=[];for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer[de]=[];for(let me=0;me<b.mipmaps.length;me++)$.__webglFramebuffer[de][me]=s.createFramebuffer()}else $.__webglFramebuffer[de]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer=[];for(let de=0;de<b.mipmaps.length;de++)$.__webglFramebuffer[de]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(be)for(let de=0,me=ee.length;de<me;de++){const Ke=i.get(ee[de]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&je(A)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let de=0;de<ee.length;de++){const me=ee[de];$.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[de]);const Ke=r.convert(me.format,me.colorSpace),ne=r.convert(me.type),ge=S(me.internalFormat,Ke,ne,me.colorSpace,A.isXRRenderTarget===!0),Re=We(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,ge,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,$.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),ce($.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),$e(s.TEXTURE_CUBE_MAP,b);for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)ye($.__webglFramebuffer[de][me],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,me);else ye($.__webglFramebuffer[de],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(b)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let de=0,me=ee.length;de<me;de++){const Ke=ee[de],ne=i.get(Ke);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),$e(s.TEXTURE_2D,Ke),ye($.__webglFramebuffer,A,Ke,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),m(Ke)&&f(s.TEXTURE_2D)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,J.__webglTexture),$e(de,b),b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)ye($.__webglFramebuffer[me],A,b,s.COLOR_ATTACHMENT0,de,me);else ye($.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,de,0);m(b)&&f(de),t.unbindTexture()}A.depthBuffer&&ke(A)}function Ye(A){const b=A.textures;for(let $=0,J=b.length;$<J;$++){const ee=b[$];if(m(ee)){const Y=y(A),be=i.get(ee).__webglTexture;t.bindTexture(Y,be),f(Y),t.unbindTexture()}}}const gt=[],I=[];function Qt(A){if(A.samples>0){if(je(A)===!1){const b=A.textures,$=A.width,J=A.height;let ee=s.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=i.get(A),de=b.length>1;if(de)for(let me=0;me<b.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let me=0;me<b.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[me]);const Ke=i.get(b[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,$,J,0,0,$,J,ee,s.NEAREST),l===!0&&(gt.length=0,I.length=0,gt.push(s.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(gt.push(Y),I.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let me=0;me<b.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,be.__webglColorRenderbuffer[me]);const Ke=i.get(b[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,Ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function We(A){return Math.min(n.maxSamples,A.samples)}function je(A){const b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(A){const b=a.render.frame;d.get(A)!==b&&(d.set(A,b),A.update())}function ut(A,b){const $=A.colorSpace,J=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||$!==ds&&$!==Yi&&(Qe.getTransfer($)===nt?(J!==mi||ee!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),b}function Me(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=He,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=je}function Ry(s,e){function t(i,n=Yi){let r;const a=Qe.getTransfer(n);if(i===Fi)return s.UNSIGNED_BYTE;if(i===jo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Xo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Pd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Rd)return s.BYTE;if(i===Cd)return s.SHORT;if(i===Bs)return s.UNSIGNED_SHORT;if(i===Wo)return s.INT;if(i===xn)return s.UNSIGNED_INT;if(i===Ui)return s.FLOAT;if(i===$s)return s.HALF_FLOAT;if(i===Ld)return s.ALPHA;if(i===Id)return s.RGB;if(i===mi)return s.RGBA;if(i===Dd)return s.LUMINANCE;if(i===kd)return s.LUMINANCE_ALPHA;if(i===es)return s.DEPTH_COMPONENT;if(i===cs)return s.DEPTH_STENCIL;if(i===Ud)return s.RED;if(i===Yo)return s.RED_INTEGER;if(i===Nd)return s.RG;if(i===Ko)return s.RG_INTEGER;if(i===Jo)return s.RGBA_INTEGER;if(i===Mr||i===Er||i===Ar||i===Tr)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ro||i===ao||i===oo||i===lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===co||i===uo||i===ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===co||i===uo)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ho)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fo||i===po||i===mo||i===go||i===vo||i===_o||i===yo||i===bo||i===xo||i===So||i===wo||i===Mo||i===Eo||i===Ao)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===po)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===go)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_o)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===So)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ao)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rr||i===To||i===Ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rr)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Od||i===Co||i===Po||i===Lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const Cy={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cy)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Iy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Bt,r=e.properties.get(n);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Qi({vertexShader:Py,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new Vr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dy extends gs{constructor(e,t){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,g=null;const v=new Iy,m=t.getContextAttributes();let f=null,y=null;const S=[],_=[],R=new Ve;let E=null;const T=new Ot;T.viewport=new st;const C=new Ot;C.viewport=new st;const M=[T,C],x=new Qp;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=S[K];return se===void 0&&(se=new Ua,S[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=S[K];return se===void 0&&(se=new Ua,S[K]=se),se.getGripSpace()},this.getHand=function(K){let se=S[K];return se===void 0&&(se=new Ua,S[K]=se),se.getHandSpace()};function B(K){const se=_.indexOf(K.inputSource);if(se===-1)return;const ye=S[se];ye!==void 0&&(ye.update(K.inputSource,K.frame,c||a),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",G);for(let K=0;K<S.length;K++){const se=_[K];se!==null&&(_[K]=null,S[K].disconnect(se))}L=null,H=null,v.reset(),e.setRenderTarget(f),p=null,h=null,u=null,n=null,y=null,rt.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",k),n.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),n.renderState.layers===void 0){const se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Sn(p.framebufferWidth,p.framebufferHeight,{format:mi,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,ye=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?cs:es,ye=m.stencil?ls:xn);const Ce={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(n,t),h=u.createProjectionLayer(Ce),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Sn(h.textureWidth,h.textureHeight,{format:mi,type:Fi,depthTexture:new Jd(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),rt.setContext(n),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(K){for(let se=0;se<K.removed.length;se++){const ye=K.removed[se],ce=_.indexOf(ye);ce>=0&&(_[ce]=null,S[ce].disconnect(ye))}for(let se=0;se<K.added.length;se++){const ye=K.added[se];let ce=_.indexOf(ye);if(ce===-1){for(let ke=0;ke<S.length;ke++)if(ke>=_.length){_.push(ye),ce=ke;break}else if(_[ke]===null){_[ke]=ye,ce=ke;break}if(ce===-1)break}const Ce=S[ce];Ce&&Ce.connect(ye)}}const z=new D,Q=new D;function j(K,se,ye){z.setFromMatrixPosition(se.matrixWorld),Q.setFromMatrixPosition(ye.matrixWorld);const ce=z.distanceTo(Q),Ce=se.projectionMatrix.elements,ke=ye.projectionMatrix.elements,He=Ce[14]/(Ce[10]-1),ft=Ce[14]/(Ce[10]+1),Ye=(Ce[9]+1)/Ce[5],gt=(Ce[9]-1)/Ce[5],I=(Ce[8]-1)/Ce[0],Qt=(ke[8]+1)/ke[0],We=He*I,je=He*Qt,we=ce/(-I+Qt),ut=we*-I;if(se.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ut),K.translateZ(we),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ce[10]===-1)K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Me=He+we,A=ft+we,b=We-ut,$=je+(ce-ut),J=Ye*ft/A*Me,ee=gt*ft/A*Me;K.projectionMatrix.makePerspective(b,$,J,ee,Me,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function re(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let se=K.near,ye=K.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),x.near=C.near=T.near=se,x.far=C.far=T.far=ye,(L!==x.near||H!==x.far)&&(n.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,H=x.far),T.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,x.layers.mask=T.layers.mask|C.layers.mask;const ce=K.parent,Ce=x.cameras;re(x,ce);for(let ke=0;ke<Ce.length;ke++)re(Ce[ke],ce);Ce.length===2?j(x,T,C):x.projectionMatrix.copy(T.projectionMatrix),fe(K,x,ce)};function fe(K,se,ye){ye===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Io*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Se=null;function $e(K,se){if(d=se.getViewerPose(c||a),g=se,d!==null){const ye=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ce=!1;ye.length!==x.cameras.length&&(x.cameras.length=0,ce=!0);for(let ke=0;ke<ye.length;ke++){const He=ye[ke];let ft=null;if(p!==null)ft=p.getViewport(He);else{const gt=u.getViewSubImage(h,He);ft=gt.viewport,ke===0&&(e.setRenderTargetTextures(y,gt.colorTexture,h.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(y))}let Ye=M[ke];Ye===void 0&&(Ye=new Ot,Ye.layers.enable(ke),Ye.viewport=new st,M[ke]=Ye),Ye.matrix.fromArray(He.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(He.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(ft.x,ft.y,ft.width,ft.height),ke===0&&(x.matrix.copy(Ye.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ce===!0&&x.cameras.push(Ye)}const Ce=n.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const ke=u.getDepthInformation(ye[0]);ke&&ke.isValid&&ke.texture&&v.init(e,ke,n.renderState)}}for(let ye=0;ye<S.length;ye++){const ce=_[ye],Ce=S[ye];ce!==null&&Ce!==void 0&&Ce.update(ce,se,c||a)}Se&&Se(K,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const rt=new eu;rt.setAnimationLoop($e),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}}const un=new Si,ky=new ct;function Uy(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Wd(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,y,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===qt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===qt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),S=y.envMap,_=y.envMapRotation;S&&(m.envMap.value=S,un.copy(_),un.x*=-1,un.y*=-1,un.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(un.y*=-1,un.z*=-1),m.envMapRotation.value.setFromMatrix4(ky.makeRotationFromEuler(un)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ny(s,e,t,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const _=S.program;i.uniformBlockBinding(y,_)}function c(y,S){let _=n[y.id];_===void 0&&(g(y),_=d(y),n[y.id]=_,y.addEventListener("dispose",m));const R=S.program;i.updateUBOMapping(y,R);const E=e.render.frame;r[y.id]!==E&&(h(y),r[y.id]=E)}function d(y){const S=u();y.__bindingPointIndex=S;const _=s.createBuffer(),R=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,R,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const S=n[y.id],_=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,T=_.length;E<T;E++){const C=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,x=C.length;M<x;M++){const L=C[M];if(p(L,E,M,R)===!0){const H=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let G=0;G<B.length;G++){const z=B[G],Q=v(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,H+k,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,S,_,R){const E=y.value,T=S+"_"+_;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{const C=R[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return R[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(y){const S=y.uniforms;let _=0;const R=16;for(let T=0,C=S.length;T<C;T++){const M=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,L=M.length;x<L;x++){const H=M[x],B=Array.isArray(H.value)?H.value:[H.value];for(let k=0,G=B.length;k<G;k++){const z=B[k],Q=v(z),j=_%R,re=j%Q.boundary,fe=j+re;_+=re,fe!==0&&R-fe<Q.storage&&(_+=R-fe),H.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=Q.storage}}}const E=_%R;return E>0&&(_+=R-E),y.__size=_,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function f(){for(const y in n)s.deleteBuffer(n[y]);a=[],n={},r={}}return{bind:l,update:c,dispose:f}}class ll{constructor(e={}){const{canvas:t=vp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ni,this.toneMapping=Ji,this.toneMappingExposure=1;const _=this;let R=!1,E=0,T=0,C=null,M=-1,x=null;const L=new st,H=new st;let B=null;const k=new Ae(0);let G=0,z=t.width,Q=t.height,j=1,re=null,fe=null;const Se=new st(0,0,z,Q),$e=new st(0,0,z,Q);let rt=!1;const K=new tl;let se=!1,ye=!1;const ce=new ct,Ce=new ct,ke=new D,He=new st,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function gt(){return C===null?j:1}let I=i;function Qt(w,N){return t.getContext(w,N)}try{const w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qo}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ue,!1),I===null){const N="webgl2";if(I=Qt(N,w),I===null)throw Qt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let We,je,we,ut,Me,A,b,$,J,ee,Y,be,de,me,Ke,ne,ge,Re,Le,ve,Xe,Be,ot,U;function oe(){We=new Wv(I),We.init(),Be=new Ry(I,We),je=new zv(I,We,e,Be),we=new Ay(I,We),je.reverseDepthBuffer&&h&&we.buffers.depth.setReversed(!0),ut=new Yv(I),Me=new fy,A=new Ty(I,We,we,Me,je,Be,ut),b=new Hv(_),$=new qv(_),J=new im(I),ot=new Fv(I,J),ee=new jv(I,J,ut,ot),Y=new Jv(I,ee,J,ut),Le=new Kv(I,je,A),ne=new $v(Me),be=new hy(_,b,$,We,je,ot,ne),de=new Uy(_,Me),me=new my,Ke=new xy(We),Re=new Ov(_,b,$,we,Y,p,l),ge=new My(_,Y,je),U=new Ny(I,ut,je,we),ve=new Bv(I,We,ut),Xe=new Xv(I,We,ut),ut.programs=be.programs,_.capabilities=je,_.extensions=We,_.properties=Me,_.renderLists=me,_.shadowMap=ge,_.state=we,_.info=ut}oe();const X=new Dy(_,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=We.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=We.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(z,Q,!1))},this.getSize=function(w){return w.set(z,Q)},this.setSize=function(w,N,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,Q=N,t.width=Math.floor(w*j),t.height=Math.floor(N*j),V===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(z*j,Q*j).floor()},this.setDrawingBufferSize=function(w,N,V){z=w,Q=N,j=V,t.width=Math.floor(w*V),t.height=Math.floor(N*V),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Se)},this.setViewport=function(w,N,V,q){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,N,V,q),we.viewport(L.copy(Se).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy($e)},this.setScissor=function(w,N,V,q){w.isVector4?$e.set(w.x,w.y,w.z,w.w):$e.set(w,N,V,q),we.scissor(H.copy($e).multiplyScalar(j).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){we.setScissorTest(rt=w)},this.setOpaqueSort=function(w){re=w},this.setTransparentSort=function(w){fe=w},this.getClearColor=function(w){return w.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(w=!0,N=!0,V=!0){let q=0;if(w){let O=!1;if(C!==null){const te=C.texture.format;O=te===Jo||te===Ko||te===Yo}if(O){const te=C.texture.type,le=te===Fi||te===xn||te===Bs||te===ls||te===jo||te===Xo,pe=Re.getClearColor(),_e=Re.getClearAlpha(),Ie=pe.r,De=pe.g,Ee=pe.b;le?(g[0]=Ie,g[1]=De,g[2]=Ee,g[3]=_e,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ie,v[1]=De,v[2]=Ee,v[3]=_e,I.clearBufferiv(I.COLOR,0,v))}else q|=I.COLOR_BUFFER_BIT}N&&(q|=I.DEPTH_BUFFER_BIT),V&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Re.dispose(),me.dispose(),Ke.dispose(),Me.dispose(),b.dispose(),$.dispose(),Y.dispose(),ot.dispose(),U.dispose(),be.dispose(),X.dispose(),X.removeEventListener("sessionstart",dl),X.removeEventListener("sessionend",ul),nn.stop()};function Z(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=ut.autoReset,N=ge.enabled,V=ge.autoUpdate,q=ge.needsUpdate,O=ge.type;oe(),ut.autoReset=w,ge.enabled=N,ge.autoUpdate=V,ge.needsUpdate=q,ge.type=O}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ne(w){const N=w.target;N.removeEventListener("dispose",Ne),pt(N)}function pt(w){Pt(w),Me.remove(w)}function Pt(w){const N=Me.get(w).programs;N!==void 0&&(N.forEach(function(V){be.releaseProgram(V)}),w.isShaderMaterial&&be.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,V,q,O,te){N===null&&(N=ft);const le=O.isMesh&&O.matrixWorld.determinant()<0,pe=cu(w,N,V,q,O);we.setMaterial(q,le);let _e=V.index,Ie=1;if(q.wireframe===!0){if(_e=ee.getWireframeAttribute(V),_e===void 0)return;Ie=2}const De=V.drawRange,Ee=V.attributes.position;let Je=De.start*Ie,et=(De.start+De.count)*Ie;te!==null&&(Je=Math.max(Je,te.start*Ie),et=Math.min(et,(te.start+te.count)*Ie)),_e!==null?(Je=Math.max(Je,0),et=Math.min(et,_e.count)):Ee!=null&&(Je=Math.max(Je,0),et=Math.min(et,Ee.count));const vt=et-Je;if(vt<0||vt===1/0)return;ot.setup(O,q,pe,V,_e);let mt,Ze=ve;if(_e!==null&&(mt=J.get(_e),Ze=Xe,Ze.setIndex(mt)),O.isMesh)q.wireframe===!0?(we.setLineWidth(q.wireframeLinewidth*gt()),Ze.setMode(I.LINES)):Ze.setMode(I.TRIANGLES);else if(O.isLine){let Te=q.linewidth;Te===void 0&&(Te=1),we.setLineWidth(Te*gt()),O.isLineSegments?Ze.setMode(I.LINES):O.isLineLoop?Ze.setMode(I.LINE_LOOP):Ze.setMode(I.LINE_STRIP)}else O.isPoints?Ze.setMode(I.POINTS):O.isSprite&&Ze.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ze.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Ze.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Te=O._multiDrawStarts,Tt=O._multiDrawCounts,tt=O._multiDrawCount,li=_e?J.get(_e).bytesPerElement:1,En=Me.get(q).currentProgram.getUniforms();for(let Yt=0;Yt<tt;Yt++)En.setValue(I,"_gl_DrawID",Yt),Ze.render(Te[Yt]/li,Tt[Yt])}else if(O.isInstancedMesh)Ze.renderInstances(Je,vt,O.count);else if(V.isInstancedBufferGeometry){const Te=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tt=Math.min(V.instanceCount,Te);Ze.renderInstances(Je,vt,Tt)}else Ze.render(Je,vt)};function it(w,N,V){w.transparent===!0&&w.side===Di&&w.forceSinglePass===!1?(w.side=qt,w.needsUpdate=!0,js(w,N,V),w.side=Zi,w.needsUpdate=!0,js(w,N,V),w.side=Di):js(w,N,V)}this.compile=function(w,N,V=null){V===null&&(V=w),f=Ke.get(V),f.init(N),S.push(f),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),w!==V&&w.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const q=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const te=O.material;if(te)if(Array.isArray(te))for(let le=0;le<te.length;le++){const pe=te[le];it(pe,V,O),q.add(pe)}else it(te,V,O),q.add(te)}),S.pop(),f=null,q},this.compileAsync=function(w,N,V=null){const q=this.compile(w,N,V);return new Promise(O=>{function te(){if(q.forEach(function(le){Me.get(le).currentProgram.isReady()&&q.delete(le)}),q.size===0){O(w);return}setTimeout(te,10)}We.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let oi=null;function wi(w){oi&&oi(w)}function dl(){nn.stop()}function ul(){nn.start()}const nn=new eu;nn.setAnimationLoop(wi),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(w){oi=w,X.setAnimationLoop(w),w===null?nn.stop():nn.start()},X.addEventListener("sessionstart",dl),X.addEventListener("sessionend",ul),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,C),f=Ke.get(w,S.length),f.init(N),S.push(f),Ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(Ce),ye=this.localClippingEnabled,se=ne.init(this.clippingPlanes,ye),m=me.get(w,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){const te=_.xr.getDepthSensingMesh();te!==null&&Wr(te,N,-1/0,_.sortObjects)}Wr(w,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(re,fe),Ye=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ye&&Re.addToRenderList(m,w),this.info.render.frame++,se===!0&&ne.beginShadows();const V=f.state.shadowsArray;ge.render(V,w,N),se===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,O=m.transmissive;if(f.setupLights(),N.isArrayCamera){const te=N.cameras;if(O.length>0)for(let le=0,pe=te.length;le<pe;le++){const _e=te[le];fl(q,O,w,_e)}Ye&&Re.render(w);for(let le=0,pe=te.length;le<pe;le++){const _e=te[le];hl(m,w,_e,_e.viewport)}}else O.length>0&&fl(q,O,w,N),Ye&&Re.render(w),hl(m,w,N);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(_,w,N),ot.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(f=S[S.length-1],se===!0&&ne.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Wr(w,N,V,q){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){q&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);const le=Y.update(w),pe=w.material;pe.visible&&m.push(w,le,pe,V,He.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const le=Y.update(w),pe=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),He.copy(le.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(pe)){const _e=le.groups;for(let Ie=0,De=_e.length;Ie<De;Ie++){const Ee=_e[Ie],Je=pe[Ee.materialIndex];Je&&Je.visible&&m.push(w,le,Je,V,He.z,Ee)}}else pe.visible&&m.push(w,le,pe,V,He.z,null)}}const te=w.children;for(let le=0,pe=te.length;le<pe;le++)Wr(te[le],N,V,q)}function hl(w,N,V,q){const O=w.opaque,te=w.transmissive,le=w.transparent;f.setupLightsView(V),se===!0&&ne.setGlobalState(_.clippingPlanes,V),q&&we.viewport(L.copy(q)),O.length>0&&Ws(O,N,V),te.length>0&&Ws(te,N,V),le.length>0&&Ws(le,N,V),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function fl(w,N,V,q){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Sn(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?$s:Fi,minFilter:yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const te=f.state.transmissionRenderTarget[q.id],le=q.viewport||L;te.setSize(le.z,le.w);const pe=_.getRenderTarget();_.setRenderTarget(te),_.getClearColor(k),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Ye&&Re.render(V);const _e=_.toneMapping;_.toneMapping=Ji;const Ie=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),se===!0&&ne.setGlobalState(_.clippingPlanes,q),Ws(w,V,q),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),We.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Ee=0,Je=N.length;Ee<Je;Ee++){const et=N[Ee],vt=et.object,mt=et.geometry,Ze=et.material,Te=et.group;if(Ze.side===Di&&vt.layers.test(q.layers)){const Tt=Ze.side;Ze.side=qt,Ze.needsUpdate=!0,pl(vt,V,q,mt,Ze,Te),Ze.side=Tt,Ze.needsUpdate=!0,De=!0}}De===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}_.setRenderTarget(pe),_.setClearColor(k,G),Ie!==void 0&&(q.viewport=Ie),_.toneMapping=_e}function Ws(w,N,V){const q=N.isScene===!0?N.overrideMaterial:null;for(let O=0,te=w.length;O<te;O++){const le=w[O],pe=le.object,_e=le.geometry,Ie=q===null?le.material:q,De=le.group;pe.layers.test(V.layers)&&pl(pe,N,V,_e,Ie,De)}}function pl(w,N,V,q,O,te){w.onBeforeRender(_,N,V,q,O,te),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,N,V,q,w,te),O.transparent===!0&&O.side===Di&&O.forceSinglePass===!1?(O.side=qt,O.needsUpdate=!0,_.renderBufferDirect(V,N,q,O,w,te),O.side=Zi,O.needsUpdate=!0,_.renderBufferDirect(V,N,q,O,w,te),O.side=Di):_.renderBufferDirect(V,N,q,O,w,te),w.onAfterRender(_,N,V,q,O,te)}function js(w,N,V){N.isScene!==!0&&(N=ft);const q=Me.get(w),O=f.state.lights,te=f.state.shadowsArray,le=O.state.version,pe=be.getParameters(w,O.state,te,N,V),_e=be.getProgramCacheKey(pe);let Ie=q.programs;q.environment=w.isMeshStandardMaterial?N.environment:null,q.fog=N.fog,q.envMap=(w.isMeshStandardMaterial?$:b).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ie===void 0&&(w.addEventListener("dispose",Ne),Ie=new Map,q.programs=Ie);let De=Ie.get(_e);if(De!==void 0){if(q.currentProgram===De&&q.lightsStateVersion===le)return gl(w,pe),De}else pe.uniforms=be.getUniforms(w),w.onBeforeCompile(pe,_),De=be.acquireProgram(pe,_e),Ie.set(_e,De),q.uniforms=pe.uniforms;const Ee=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=ne.uniform),gl(w,pe),q.needsLights=uu(w),q.lightsStateVersion=le,q.needsLights&&(Ee.ambientLightColor.value=O.state.ambient,Ee.lightProbe.value=O.state.probe,Ee.directionalLights.value=O.state.directional,Ee.directionalLightShadows.value=O.state.directionalShadow,Ee.spotLights.value=O.state.spot,Ee.spotLightShadows.value=O.state.spotShadow,Ee.rectAreaLights.value=O.state.rectArea,Ee.ltc_1.value=O.state.rectAreaLTC1,Ee.ltc_2.value=O.state.rectAreaLTC2,Ee.pointLights.value=O.state.point,Ee.pointLightShadows.value=O.state.pointShadow,Ee.hemisphereLights.value=O.state.hemi,Ee.directionalShadowMap.value=O.state.directionalShadowMap,Ee.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ee.spotShadowMap.value=O.state.spotShadowMap,Ee.spotLightMatrix.value=O.state.spotLightMatrix,Ee.spotLightMap.value=O.state.spotLightMap,Ee.pointShadowMap.value=O.state.pointShadowMap,Ee.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=De,q.uniformsList=null,De}function ml(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Cr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function gl(w,N){const V=Me.get(w);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function cu(w,N,V,q,O){N.isScene!==!0&&(N=ft),A.resetTextureUnits();const te=N.fog,le=q.isMeshStandardMaterial?N.environment:null,pe=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ds,_e=(q.isMeshStandardMaterial?$:b).get(q.envMap||le),Ie=q.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,De=!!V.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ee=!!V.morphAttributes.position,Je=!!V.morphAttributes.normal,et=!!V.morphAttributes.color;let vt=Ji;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(vt=_.toneMapping);const mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ze=mt!==void 0?mt.length:0,Te=Me.get(q),Tt=f.state.lights;if(se===!0&&(ye===!0||w!==x)){const kt=w===x&&q.id===M;ne.setState(q,w,kt)}let tt=!1;q.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Tt.state.version||Te.outputColorSpace!==pe||O.isBatchedMesh&&Te.batching===!1||!O.isBatchedMesh&&Te.batching===!0||O.isBatchedMesh&&Te.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Te.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Te.instancing===!1||!O.isInstancedMesh&&Te.instancing===!0||O.isSkinnedMesh&&Te.skinning===!1||!O.isSkinnedMesh&&Te.skinning===!0||O.isInstancedMesh&&Te.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Te.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Te.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Te.instancingMorph===!1&&O.morphTexture!==null||Te.envMap!==_e||q.fog===!0&&Te.fog!==te||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ne.numPlanes||Te.numIntersection!==ne.numIntersection)||Te.vertexAlphas!==Ie||Te.vertexTangents!==De||Te.morphTargets!==Ee||Te.morphNormals!==Je||Te.morphColors!==et||Te.toneMapping!==vt||Te.morphTargetsCount!==Ze)&&(tt=!0):(tt=!0,Te.__version=q.version);let li=Te.currentProgram;tt===!0&&(li=js(q,N,O));let En=!1,Yt=!1,_s=!1;const ht=li.getUniforms(),ei=Te.uniforms;if(we.useProgram(li.program)&&(En=!0,Yt=!0,_s=!0),q.id!==M&&(M=q.id,Yt=!0),En||x!==w){we.buffers.depth.getReversed()?(ce.copy(w.projectionMatrix),yp(ce),bp(ce),ht.setValue(I,"projectionMatrix",ce)):ht.setValue(I,"projectionMatrix",w.projectionMatrix),ht.setValue(I,"viewMatrix",w.matrixWorldInverse);const $t=ht.map.cameraPosition;$t!==void 0&&$t.setValue(I,ke.setFromMatrixPosition(w.matrixWorld)),je.logarithmicDepthBuffer&&ht.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ht.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Yt=!0,_s=!0)}if(O.isSkinnedMesh){ht.setOptional(I,O,"bindMatrix"),ht.setOptional(I,O,"bindMatrixInverse");const kt=O.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ht.setValue(I,"boneTexture",kt.boneTexture,A))}O.isBatchedMesh&&(ht.setOptional(I,O,"batchingTexture"),ht.setValue(I,"batchingTexture",O._matricesTexture,A),ht.setOptional(I,O,"batchingIdTexture"),ht.setValue(I,"batchingIdTexture",O._indirectTexture,A),ht.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ht.setValue(I,"batchingColorTexture",O._colorsTexture,A));const ti=V.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&Le.update(O,V,li),(Yt||Te.receiveShadow!==O.receiveShadow)&&(Te.receiveShadow=O.receiveShadow,ht.setValue(I,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ei.envMap.value=_e,ei.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&N.environment!==null&&(ei.envMapIntensity.value=N.environmentIntensity),Yt&&(ht.setValue(I,"toneMappingExposure",_.toneMappingExposure),Te.needsLights&&du(ei,_s),te&&q.fog===!0&&de.refreshFogUniforms(ei,te),de.refreshMaterialUniforms(ei,q,j,Q,f.state.transmissionRenderTarget[w.id]),Cr.upload(I,ml(Te),ei,A)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Cr.upload(I,ml(Te),ei,A),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ht.setValue(I,"center",O.center),ht.setValue(I,"modelViewMatrix",O.modelViewMatrix),ht.setValue(I,"normalMatrix",O.normalMatrix),ht.setValue(I,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const kt=q.uniformsGroups;for(let $t=0,jr=kt.length;$t<jr;$t++){const sn=kt[$t];U.update(sn,li),U.bind(sn,li)}}return li}function du(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function uu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,N,V){Me.get(w.texture).__webglTexture=N,Me.get(w.depthTexture).__webglTexture=V;const q=Me.get(w);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=V===void 0,q.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const V=Me.get(w);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,V=0){C=w,E=N,T=V;let q=!0,O=null,te=!1,le=!1;if(w){const _e=Me.get(w);if(_e.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(_e.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(_e.__hasExternalTextures)A.rebindTextures(w,Me.get(w.texture).__webglTexture,Me.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ee=w.depthTexture;if(_e.__boundDepthTexture!==Ee){if(Ee!==null&&Me.has(Ee)&&(w.width!==Ee.image.width||w.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Ie=w.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(le=!0);const De=Me.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[N])?O=De[N][V]:O=De[N],te=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?O=Me.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?O=De[V]:O=De,L.copy(w.viewport),H.copy(w.scissor),B=w.scissorTest}else L.copy(Se).multiplyScalar(j).floor(),H.copy($e).multiplyScalar(j).floor(),B=rt;if(we.bindFramebuffer(I.FRAMEBUFFER,O)&&q&&we.drawBuffers(w,O),we.viewport(L),we.scissor(H),we.setScissorTest(B),te){const _e=Me.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,V)}else if(le){const _e=Me.get(w.texture),Ie=N||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.__webglTexture,V||0,Ie)}M=-1},this.readRenderTargetPixels=function(w,N,V,q,O,te,le){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){we.bindFramebuffer(I.FRAMEBUFFER,pe);try{const _e=w.texture,Ie=_e.format,De=_e.type;if(!je.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-q&&V>=0&&V<=w.height-O&&I.readPixels(N,V,q,O,Be.convert(Ie),Be.convert(De),te)}finally{const _e=C!==null?Me.get(C).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(w,N,V,q,O,te,le){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){const _e=w.texture,Ie=_e.format,De=_e.type;if(!je.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-q&&V>=0&&V<=w.height-O){we.bindFramebuffer(I.FRAMEBUFFER,pe);const Ee=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ee),I.bufferData(I.PIXEL_PACK_BUFFER,te.byteLength,I.STREAM_READ),I.readPixels(N,V,q,O,Be.convert(Ie),Be.convert(De),0);const Je=C!==null?Me.get(C).__webglFramebuffer:null;we.bindFramebuffer(I.FRAMEBUFFER,Je);const et=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await _p(I,et,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ee),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,te),I.deleteBuffer(Ee),I.deleteSync(et),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,V=0){w.isTexture!==!0&&(Yn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const q=Math.pow(2,-V),O=Math.floor(w.image.width*q),te=Math.floor(w.image.height*q),le=N!==null?N.x:0,pe=N!==null?N.y:0;A.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,le,pe,O,te),we.unbindTexture()};const hu=I.createFramebuffer(),fu=I.createFramebuffer();this.copyTextureToTexture=function(w,N,V=null,q=null,O=0,te=null){w.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1],N=arguments[2],te=arguments[3]||0,V=null),te===null&&(O!==0?(Yn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=O,O=0):te=0);let le,pe,_e,Ie,De,Ee,Je,et,vt;const mt=w.isCompressedTexture?w.mipmaps[te]:w.image;if(V!==null)le=V.max.x-V.min.x,pe=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,De=V.min.y,Ee=V.isBox3?V.min.z:0;else{const ti=Math.pow(2,-O);le=Math.floor(mt.width*ti),pe=Math.floor(mt.height*ti),w.isDataArrayTexture?_e=mt.depth:w.isData3DTexture?_e=Math.floor(mt.depth*ti):_e=1,Ie=0,De=0,Ee=0}q!==null?(Je=q.x,et=q.y,vt=q.z):(Je=0,et=0,vt=0);const Ze=Be.convert(N.format),Te=Be.convert(N.type);let Tt;N.isData3DTexture?(A.setTexture3D(N,0),Tt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Tt=I.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Tt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const tt=I.getParameter(I.UNPACK_ROW_LENGTH),li=I.getParameter(I.UNPACK_IMAGE_HEIGHT),En=I.getParameter(I.UNPACK_SKIP_PIXELS),Yt=I.getParameter(I.UNPACK_SKIP_ROWS),_s=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ie),I.pixelStorei(I.UNPACK_SKIP_ROWS,De),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ee);const ht=w.isDataArrayTexture||w.isData3DTexture,ei=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const ti=Me.get(w),kt=Me.get(N),$t=Me.get(ti.__renderTarget),jr=Me.get(kt.__renderTarget);we.bindFramebuffer(I.READ_FRAMEBUFFER,$t.__webglFramebuffer),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,jr.__webglFramebuffer);for(let sn=0;sn<_e;sn++)ht&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(w).__webglTexture,O,Ee+sn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(N).__webglTexture,te,vt+sn)),I.blitFramebuffer(Ie,De,le,pe,Je,et,le,pe,I.DEPTH_BUFFER_BIT,I.NEAREST);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||Me.has(w)){const ti=Me.get(w),kt=Me.get(N);we.bindFramebuffer(I.READ_FRAMEBUFFER,hu),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,fu);for(let $t=0;$t<_e;$t++)ht?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ti.__webglTexture,O,Ee+$t):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ti.__webglTexture,O),ei?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.__webglTexture,te,vt+$t):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kt.__webglTexture,te),O!==0?I.blitFramebuffer(Ie,De,le,pe,Je,et,le,pe,I.COLOR_BUFFER_BIT,I.NEAREST):ei?I.copyTexSubImage3D(Tt,te,Je,et,vt+$t,Ie,De,le,pe):I.copyTexSubImage2D(Tt,te,Je,et,Ie,De,le,pe);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ei?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Tt,te,Je,et,vt,le,pe,_e,Ze,Te,mt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Tt,te,Je,et,vt,le,pe,_e,Ze,mt.data):I.texSubImage3D(Tt,te,Je,et,vt,le,pe,_e,Ze,Te,mt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,te,Je,et,le,pe,Ze,Te,mt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,te,Je,et,mt.width,mt.height,Ze,mt.data):I.texSubImage2D(I.TEXTURE_2D,te,Je,et,le,pe,Ze,Te,mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,tt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,li),I.pixelStorei(I.UNPACK_SKIP_PIXELS,En),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,_s),te===0&&N.generateMipmaps&&I.generateMipmap(Tt),we.unbindTexture()},this.copyTextureToTexture3D=function(w,N,V=null,q=null,O=0){return w.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,q=arguments[1]||null,w=arguments[2],N=arguments[3],O=arguments[4]||0),Yn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,V,q,O)},this.initRenderTarget=function(w){Me.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),we.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,we.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const Oy=["badword","hack","cheat","scam"];function Qc(s){let e=s.replace(/[<>]/g,"").trim().slice(0,180);for(const t of Oy)e=e.replace(new RegExp(t,"gi"),"***");return e}function Fy(){const s="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<6;t++)e+=s[Math.floor(Math.random()*s.length)];return e}function ed(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`match_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}class By{constructor(){F(this,"activeRoom",null);F(this,"pendingApproval",null);F(this,"channel",null);F(this,"chatMessages",[]);F(this,"pingMs",0);F(this,"pingTimer",null);F(this,"connectionState","idle");F(this,"listeners",new Set);F(this,"eventListeners",new Set);F(this,"unsubLan",null)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onCombatEvent(e){return this.eventListeners.add(e),()=>this.eventListeners.delete(e)}emit(){this.listeners.forEach(e=>e())}emitEvent(e){this.eventListeners.forEach(t=>t(e))}getRoom(){return this.activeRoom}getPendingApproval(){return this.pendingApproval}clearPendingApproval(){this.pendingApproval=null,this.emit()}getChat(){return this.chatMessages}getPingMs(){return this.pingMs}getConnectionState(){return this.connectionState}async createRoom(e){const t=P.getProfile();if(!t)return{ok:!1,error:"Sign in required"};await this.leaveRoom(),this.pendingApproval=null;const i=Math.max(2,Math.min(24,Math.round(e.maxPlayers||4))),n=Fy(),r=e.gameMode==="ffa",a={user_id:t.id,username:t.username,player_code:t.player_code,avatar_id:t.avatar_id||"cyber_striker",online_status:"online",team:r?"ffa":"alpha",is_ready:!0,is_connected:!0,ping_ms:0,is_bot:!1};let o=`room_${Date.now()}`,l,c;const d=new Date(Date.now()+2*60*60*1e3).toISOString();if(e.transport==="lan_wifi"){const h=Pe.startLanHost(n,t.username,e.gameMode);if(!h.ok)return{ok:!1,error:h.error||"LAN Wi-Fi host unavailable"};l=h.ip,c=h.port}else if(e.transport==="supabase_realtime"){if(!P.isSignedInCloud||!P.client)return{ok:!1,error:"Sign in with Google or Email for Online Free Rooms (or choose Local Wi-Fi LAN / Practice Bots)."};let h=null;if(e.password?.trim()){const v=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(`${n}:${e.password.trim()}`));h=Array.from(new Uint8Array(v)).map(m=>m.toString(16).padStart(2,"0")).join("")}const{data:p,error:g}=await P.client.from("msar_rooms").insert({room_code:n,host_id:t.id,room_name:e.roomName.trim()||`${t.username}'s Arena`,game_mode:e.gameMode,is_private:e.isPrivate,require_host_approval:!!e.requireHostApproval,expires_at:d,password_hash:h,max_players:i,allow_spectators:e.allowSpectators,custom_rules:e.customRules,status:"waiting"}).select("id").single();if(g||!p)return{ok:!1,error:g?.message||"Could not create online room"};o=p.id,await P.client.from("msar_room_participants").upsert({room_id:o,user_id:t.id,team:a.team,is_ready:!0,is_connected:!0},{onConflict:"room_id,user_id"})}const u=e.transport==="local_bots"?!0:!!e.botsEnabled;return this.activeRoom={id:o,room_code:n,host_id:t.id,room_name:e.roomName.trim()||`${t.username}'s Arena`,game_mode:e.gameMode,is_private:e.isPrivate,has_password:!!e.password?.trim(),require_host_approval:!!e.requireHostApproval,bots_enabled:u,expires_at:d,max_players:i,allow_spectators:e.allowSpectators,custom_rules:e.customRules,status:"waiting",transport:e.transport,lan_ip:l,lan_port:c,participants:[a],pending_requests:[],rematch_votes:[]},this.chatMessages=[{id:`sys_${Date.now()}`,sender_id:"system",sender_name:"COMMAND",body:`FREE Room ${n} created (${r?"Free-for-All Individual":e.gameMode.toUpperCase()} • Max ${i} Players • ${e.requireHostApproval?"Host Approval ON":"Open Code Join"}).`,created_at:new Date().toISOString()}],u&&this.populateOptionalBots(),e.transport==="supabase_realtime"?this.connectRealtimeChannel(n):e.transport==="lan_wifi"&&this.bindLanListener(),this.emit(),{ok:!0,room:this.activeRoom}}setBotsEnabled(e){this.activeRoom&&(this.activeRoom.bots_enabled=e,this.activeRoom.participants=this.activeRoom.participants.filter(t=>!t.is_bot),e&&this.populateOptionalBots(),this.emit())}buildWhatsAppInviteMessage(){if(!this.activeRoom)return"";const e=this.activeRoom,t=`https://mobeen-strike-ar.vercel.app/?join=${e.room_code}`,i=`com.sardarmobeen.mobeenstrikear://room/${e.room_code}`;return["⚡ MOBEEN STRIKE AR — FREE PRIVATE ROOM INVITE",`Mode: ${e.game_mode==="ffa"?`FREE-FOR-ALL (Up to ${e.max_players} Players)`:`${e.game_mode.toUpperCase()} TEAM BATTLE`}`,`Room: ${e.room_name}`,`Room Code: ${e.room_code}`,e.lan_ip?`Wi-Fi LAN Host: ${e.lan_ip}:${e.lan_port}`:`Tap to Join: ${t}`,`Open in Android App: ${i}`].join(`
`)}async syncRoomStateFromServer(){if(!this.activeRoom||!P.isSignedInCloud||!P.client||this.activeRoom.transport!=="supabase_realtime")return;const{data:e,error:t}=await P.client.functions.invoke("msar-room-action",{body:{action:"get_room_state",room_id:this.activeRoom.id}});if(!(t||!e?.room)){if(this.activeRoom.host_id=e.room.host_id,this.activeRoom.status=e.room.status,this.activeRoom.rematch_votes=e.room.rematch_votes||[],Array.isArray(e.pending_requests)&&(this.activeRoom.pending_requests=e.pending_requests),Array.isArray(e.participants)&&e.participants.length>0){const i=this.activeRoom.participants.filter(r=>r.is_bot),n=e.participants.map(r=>{const a=this.activeRoom?.participants.find(o=>o.user_id===r.user_id);return{...r,ping_ms:a?.ping_ms??r.ping_ms??this.pingMs,is_connected:a?.is_connected??r.is_connected??!0}});this.activeRoom.participants=[...n,...i]}this.emit()}}async refreshPendingJoinRequests(){await this.syncRoomStateFromServer()}async respondJoinRequest(e,t){if(!P.isSignedInCloud||!P.client)return{ok:!1,error:"Cloud required"};const{data:i,error:n}=await P.client.functions.invoke("msar-room-action",{body:{action:"respond_join_request",request_id:e,approve:t}});if(n||i?.error)return{ok:!1,error:n?.message||i?.error};if(this.activeRoom&&Array.isArray(i?.participants)){const r=this.activeRoom.participants.filter(a=>a.is_bot);this.activeRoom.participants=[...i.participants,...r]}return await this.syncRoomStateFromServer(),{ok:!0}}async joinRoomByCode(e,t="",i=!1){const n=P.getProfile();if(!n||!P.isSignedInCloud||!P.client)return{ok:!1,error:"Sign in with Google or Email to join Online Free Room Codes."};const r=e.trim().toUpperCase();if(!r||r.length<4)return{ok:!1,error:"Invalid room code. Enter a 6-character code."};const{data:a,error:o}=await P.client.functions.invoke("msar-room-action",{body:{action:"request_join",room_code:r,password:t,as_spectator:i}});if(o){let u=o.message||"Unable to join room.";const h=o.context;if(h&&typeof h.json=="function")try{const p=await h.json();if(p?.error&&(u=String(p.error)),p?.rejected)return this.pendingApproval=null,this.emit(),{ok:!1,rejected:!0,error:u}}catch{}return{ok:!1,error:u}}if(a?.pending_approval){const u=a.message||"Join request sent — waiting for host approval.";return this.pendingApproval={roomCode:r,password:t,message:u},this.emit(),{ok:!0,pendingApproval:!0,message:u}}if(!a?.room)return{ok:!1,error:a?.error||"Room code not found, full, or expired."};this.pendingApproval=null,await this.leaveRoom();const l=a.room,c=l.game_mode==="ffa",d=Array.isArray(a.participants)&&a.participants.length>0?a.participants:[{user_id:n.id,username:n.username,player_code:n.player_code,avatar_id:n.avatar_id||"cyber_striker",online_status:"online",team:i?"spectator":c?"ffa":"omega",is_ready:!1,is_connected:!0,ping_ms:0}];return this.activeRoom={id:l.id,room_code:l.room_code,host_id:l.host_id,room_name:l.room_name,game_mode:l.game_mode,is_private:l.is_private,has_password:!!l.password_hash,require_host_approval:!!l.require_host_approval,bots_enabled:!1,expires_at:l.expires_at,max_players:l.max_players,allow_spectators:l.allow_spectators,custom_rules:l.custom_rules,status:l.status,transport:"supabase_realtime",participants:d,pending_requests:[],rematch_votes:l.rematch_votes||[]},this.chatMessages=[{id:`sys_${Date.now()}`,sender_id:"system",sender_name:"COMMAND",body:`Joined FREE Room ${l.room_code} (${c?"Free-for-All":l.game_mode.toUpperCase()}).`,created_at:new Date().toISOString()}],this.connectRealtimeChannel(l.room_code),this.emit(),{ok:!0}}async checkPendingApprovalAndJoin(){return this.pendingApproval?this.joinRoomByCode(this.pendingApproval.roomCode,this.pendingApproval.password):{ok:!1,error:"No pending join request"}}joinLanRoom(e,t,i){const n=P.getProfile();if(!n)return{ok:!1,error:"Sign in required"};const r=Pe.connectLanHost(e,t);return r.ok?(this.activeRoom={id:`lan_${Date.now()}`,room_code:i||"LAN",host_id:"lan_host",room_name:`Wi-Fi Arena (${e})`,game_mode:"tdm",is_private:!0,has_password:!1,bots_enabled:!1,max_players:12,allow_spectators:!0,custom_rules:{scoreLimit:15,timeLimitSec:180,friendlyFire:!1,abilitiesEnabled:!0},status:"waiting",transport:"lan_wifi",lan_ip:e,lan_port:t,participants:[{user_id:n.id,username:n.username,player_code:n.player_code,avatar_id:n.avatar_id||"cyber_striker",online_status:"online",team:"omega",is_ready:!1,is_connected:!0,ping_ms:6}],rematch_votes:[]},this.bindLanListener(),this.broadcast({type:"ready",senderId:n.id,senderName:n.username,payload:{player_code:n.player_code,avatar_id:n.avatar_id||"cyber_striker",team:"omega",is_ready:!1},ts:Date.now()}),this.emit(),{ok:!0}):{ok:!1,error:r.error||"Unable to connect to LAN host"}}populateOptionalBots(){if(!this.activeRoom)return;const e=this.activeRoom.game_mode,t=this.activeRoom.participants.filter(r=>!r.is_bot),i=Math.max(0,this.activeRoom.max_players-t.length),n=["[BOT] Viper","[BOT] Onyx","[BOT] Valkyrie","[BOT] Nova","[BOT] Titan","[BOT] Apex","[BOT] Pulse","[BOT] Spectre","[BOT] Helios","[BOT] Gaper","[BOT] Cipher","[BOT] Recon"];for(let r=0;r<i;r++){const a=this.activeRoom.participants.filter(c=>c.team==="alpha").length,o=this.activeRoom.participants.filter(c=>c.team==="omega").length,l=e==="ffa"?"ffa":a<=o?"alpha":"omega";this.activeRoom.participants.push({user_id:`bot_${r+1}`,username:`${n[r%n.length]}${r>=n.length?` #${r+1}`:""}`,player_code:`BOT-${r+1}`,avatar_id:"drone_ace",online_status:"online",team:l,is_ready:!0,is_connected:!0,ping_ms:8,is_bot:!0})}}async trackPresence(){const e=P.getProfile();if(!this.channel||!e||!this.activeRoom)return;const t=this.activeRoom.participants.find(i=>i.user_id===e.id);try{await this.channel.track({username:e.username,player_code:e.player_code,avatar_id:e.avatar_id||"cyber_striker",online_status:"online",team:t?.team||(this.activeRoom.game_mode==="ffa"?"ffa":"alpha"),is_ready:!!t?.is_ready,ping_ms:this.pingMs})}catch{}}connectRealtimeChannel(e){const t=P.client,i=P.getProfile();if(!t||!i)return;this.connectionState="connecting";const n=t.channel(`msar_room_${e}`,{config:{presence:{key:i.id},broadcast:{self:!1}}});n.on("broadcast",{event:"combat"},({payload:r})=>this.handleIncomingEvent(r)).on("presence",{event:"sync"},()=>{if(!this.activeRoom)return;const r=n.presenceState(),a=[];for(const[o,l]of Object.entries(r)){const c=l[0]||{};a.push({user_id:o,username:String(c.username||"Player"),player_code:String(c.player_code||"MS-000000"),avatar_id:String(c.avatar_id||"cyber_striker"),online_status:"online",team:c.team||(this.activeRoom.game_mode==="ffa"?"ffa":"alpha"),is_ready:!!c.is_ready,is_connected:!0,ping_ms:Number(c.ping_ms||this.pingMs),is_bot:!1})}if(a.length>0){const o=this.activeRoom.participants.filter(l=>l.is_bot);this.activeRoom.participants=[...a,...o],this.emit()}}).subscribe(async r=>{r==="SUBSCRIBED"?(this.connectionState="connected",await this.trackPresence(),this.startPingLoop(),this.emit()):(r==="CHANNEL_ERROR"||r==="TIMED_OUT")&&(this.connectionState="reconnecting",this.emit())}),this.channel=n}bindLanListener(){this.unsubLan?.(),this.connectionState="connected",this.pingMs=6,this.unsubLan=Pe.onLanMessage(e=>this.handleIncomingEvent(e))}startPingLoop(){this.pingTimer&&clearInterval(this.pingTimer),this.pingTimer=window.setInterval(()=>{const e=P.getProfile();!e||!this.activeRoom||this.broadcast({type:"ping",senderId:e.id,senderName:e.username,payload:{sentAt:Date.now()},ts:Date.now()})},3500)}handleIncomingEvent(e){if(!this.activeRoom)return;const t=P.getProfile();if(e.type==="ping"&&t&&e.senderId!==t.id){this.broadcast({type:"pong",senderId:t.id,senderName:t.username,payload:{sentAt:e.payload.sentAt,targetId:e.senderId},ts:Date.now()});return}if(e.type==="pong"&&t&&e.payload.targetId===t.id){const i=Number(e.payload.sentAt||0);i>0&&(this.pingMs=Math.max(4,Math.min(999,Math.round((Date.now()-i)/2))),this.emit());return}if(e.type==="chat"){this.chatMessages=[...this.chatMessages,{id:`m_${e.ts}`,sender_id:e.senderId,sender_name:e.senderName,body:Qc(String(e.payload.body||"")),created_at:new Date(e.ts).toISOString()}].slice(-40),this.emit();return}if(e.type==="ready"||e.type==="team"){const i=this.activeRoom.participants.find(n=>n.user_id===e.senderId);i?(typeof e.payload.is_ready=="boolean"&&(i.is_ready=e.payload.is_ready),typeof e.payload.team=="string"&&(i.team=e.payload.team),typeof e.payload.avatar_id=="string"&&(i.avatar_id=e.payload.avatar_id)):this.activeRoom.participants.push({user_id:e.senderId,username:e.senderName,player_code:String(e.payload.player_code||"SYNC"),avatar_id:String(e.payload.avatar_id||"cyber_striker"),online_status:"online",team:e.payload.team||(this.activeRoom.game_mode==="ffa"?"ffa":"omega"),is_ready:!!e.payload.is_ready,is_connected:!0,ping_ms:this.pingMs||10}),this.emit();return}if(e.type==="rematch"){this.activeRoom.rematch_votes.includes(e.senderId)||(this.activeRoom.rematch_votes.push(e.senderId),this.chatMessages=[...this.chatMessages,{id:`rm_${e.ts}`,sender_id:"system",sender_name:"COMMAND",body:`${e.senderName} voted for a Rematch (${this.activeRoom.rematch_votes.length} votes).`,created_at:new Date(e.ts).toISOString()}].slice(-40),this.emit());return}if(e.type==="host_changed"&&typeof e.payload.newHostId=="string"){this.activeRoom.host_id=e.payload.newHostId,this.emit();return}if(e.type==="start"){this.activeRoom.status="in_progress",this.activeRoom.match_id=String(e.payload.matchId||ed()),this.activeRoom.match_started_at=Number(e.payload.matchStartedAt||Date.now()),typeof e.payload.botsEnabled=="boolean"&&(this.activeRoom.bots_enabled=e.payload.botsEnabled),Array.isArray(e.payload.participants)&&e.payload.participants.length>0&&(this.activeRoom.participants=e.payload.participants),this.emit(),this.emitEvent(e);return}this.emitEvent(e)}broadcast(e){this.activeRoom&&(this.activeRoom.transport==="supabase_realtime"&&this.channel?this.channel.send({type:"broadcast",event:"combat",payload:e}):this.activeRoom.transport==="lan_wifi"&&Pe.sendLanMessage(e))}async startMatchBroadcast(){const e=P.getProfile(),t=ed(),i=Date.now()+2100;return!this.activeRoom||!e?{matchId:t,matchStartedAt:i}:(this.activeRoom.status="in_progress",this.activeRoom.match_id=t,this.activeRoom.match_started_at=i,this.activeRoom.rematch_votes=[],this.activeRoom.transport==="supabase_realtime"&&P.isSignedInCloud&&P.client&&P.client.functions.invoke("msar-room-action",{body:{action:"start_match",room_id:this.activeRoom.id}}).catch(()=>{}),this.broadcast({type:"start",senderId:e.id,senderName:e.username,payload:{matchId:t,matchStartedAt:i,mode:this.activeRoom.game_mode,customRules:this.activeRoom.custom_rules,botsEnabled:!!this.activeRoom.bots_enabled,participants:this.activeRoom.participants},ts:Date.now()}),this.emit(),{matchId:t,matchStartedAt:i})}toggleReady(){const e=P.getProfile();if(!this.activeRoom||!e)return;const t=this.activeRoom.participants.find(i=>i.user_id===e.id);t&&(t.is_ready=!t.is_ready,this.trackPresence(),this.broadcast({type:"ready",senderId:e.id,senderName:e.username,payload:{is_ready:t.is_ready,team:t.team,player_code:e.player_code,avatar_id:e.avatar_id},ts:Date.now()}),this.activeRoom.transport==="supabase_realtime"&&P.isSignedInCloud&&P.client&&P.client.from("msar_room_participants").update({is_ready:t.is_ready}).eq("room_id",this.activeRoom.id).eq("user_id",e.id).then(()=>{}),this.emit())}switchTeam(e){const t=P.getProfile();if(!this.activeRoom||!t||this.activeRoom.game_mode==="ffa"&&(e==="alpha"||e==="omega"))return;const i=this.activeRoom.participants.find(n=>n.user_id===t.id);i&&(i.team=e,this.trackPresence(),this.broadcast({type:"team",senderId:t.id,senderName:t.username,payload:{team:e,is_ready:i.is_ready,player_code:t.player_code,avatar_id:t.avatar_id},ts:Date.now()}),this.activeRoom.transport==="supabase_realtime"&&P.isSignedInCloud&&P.client&&P.client.from("msar_room_participants").update({team:e}).eq("room_id",this.activeRoom.id).eq("user_id",t.id).then(()=>{}),this.emit())}sendChatMessage(e){const t=P.getProfile();if(!this.activeRoom||!t)return;const i=Qc(e);i&&(this.chatMessages.push({id:`m_${Date.now()}`,sender_id:t.id,sender_name:t.username,body:i,created_at:new Date().toISOString()}),this.broadcast({type:"chat",senderId:t.id,senderName:t.username,payload:{body:i},ts:Date.now()}),this.emit())}voteRematch(){const e=P.getProfile();!this.activeRoom||!e||(this.activeRoom.status="waiting",this.activeRoom.rematch_votes.includes(e.id)||this.activeRoom.rematch_votes.push(e.id),this.broadcast({type:"rematch",senderId:e.id,senderName:e.username,payload:{},ts:Date.now()}),P.isSignedInCloud&&P.client&&this.activeRoom.transport==="supabase_realtime"&&P.client.functions.invoke("msar-room-action",{body:{action:"vote_rematch",room_id:this.activeRoom.id}}),this.emit())}async leaveRoom(){if(this.activeRoom&&this.activeRoom.transport==="supabase_realtime"&&P.isSignedInCloud&&P.client){const e=P.getProfile();try{const{data:t}=await P.client.functions.invoke("msar-room-action",{body:{action:"transfer_host_or_close",room_id:this.activeRoom.id}});t?.new_host_id&&e&&this.broadcast({type:"host_changed",senderId:e.id,senderName:e.username,payload:{newHostId:t.new_host_id},ts:Date.now()})}catch{}}this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null),this.channel&&(await this.channel.unsubscribe(),this.channel=null),this.unsubLan?.(),this.unsubLan=null,Pe.stopLan(),this.activeRoom=null,this.chatMessages=[],this.connectionState="idle",this.emit()}}const Ue=new By;function zy(s){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.fillStyle="#0e172a",t.fillRect(0,0,128,128),t.strokeStyle="rgba(255,255,255,0.08)",t.lineWidth=2;for(let n=0;n<=128;n+=32)t.beginPath(),t.moveTo(n,0),t.lineTo(n,128),t.moveTo(0,n),t.lineTo(128,n),t.stroke();t.strokeStyle=s,t.globalAlpha=.35,t.strokeRect(4,4,120,120);const i=new Xp(e);return i.wrapS=Fs,i.wrapT=Fs,i}function cl(s,e,t=!1){const i=Gt(s),n=new ri,r=[],a=e?.primaryColor||i.bodyColor,o=e?.energyColor||i.beamColor,l=ss[i.rarity].color,c=new Ft({color:new Ae(a),metalness:.78,roughness:.28,map:e?.animatedFinish==="holo_grid"?zy(o):null}),d=new Ft({color:725280,metalness:.65,roughness:.45}),u=new Ft({color:new Ae(o),emissive:new Ae(o),emissiveIntensity:1.6,metalness:.2,roughness:.15});r.push(u);const h=new Ft({color:new Ae(l),emissive:new Ae(l),emissiveIntensity:.55,metalness:.85,roughness:.2}),p=(v=0)=>{const m=new ri;m.position.x=v;const f=i.modelShape,y=f==="pistol"||f==="heavy_pistol",S=f==="sniper"||f==="rifle"||f==="cannon",_=f==="sniper"?1.55:f==="cannon"?1.25:f==="rifle"?1.15:f==="shotgun"?.95:f==="smg"?.78:f==="heavy_pistol"?.68:.56,R=f==="cannon"?.3:f==="shotgun"?.22:y?.16:.2,E=f==="cannon"?.26:f==="heavy_pistol"?.13:y?.1:.16,T=new xe(new at(E,R,_),c);T.position.set(0,0,-_*.15),m.add(T);const C=new xe(new at(E*.65,.04,_*.82),d);C.position.set(0,R*.5+.02,-_*.12),m.add(C);const M=new at(E+.018,.035,_*.76),x=new xe(M,u);x.position.set(0,.015,-_*.2),m.add(x);const L=f==="cannon"?.095:f==="shotgun"?.065:y?.036:.048,H=new xe(new ai(L,L*1.1,_*.55,12),d);H.rotation.x=Math.PI/2,H.position.set(0,.02,-_*.68),m.add(H);const B=new xe(new en(L*1.15,.016,8,16),u);B.position.set(0,.02,-_*.96),m.add(B);const k=new xe(new at(E*.72,.28,.13),d);k.position.set(0,-R*.5-.11,_*.18),k.rotation.x=.28,m.add(k);const G=new xe(new at(E*.55,y?.14:.22,.11),h);if(G.position.set(0,-R*.5-.06,y?_*.18:-_*.06),m.add(G),S||f==="shotgun"){const z=new xe(new at(E*.7,R*.82,.42),d);z.position.set(0,-.02,_*.5),m.add(z)}if(e?.optics||f==="sniper"){const z=new xe(new ai(.042,.048,.34,12),d);z.rotation.x=Math.PI/2,z.position.set(0,R*.5+.09,-_*.08),m.add(z);const Q=new xe(new il(.038,12),u);Q.position.set(0,R*.5+.09,-_*.08-.172),Q.rotation.y=Math.PI,m.add(Q)}if(e?.energyCore||i.rarity==="legendary"||i.rarity==="mythic"){const z=new xe(new en(E*.55,.018,8,16),u);z.position.set(0,.01,-_*.35),m.add(z)}if(e?.coolingVent)for(let z=0;z<3;z++){const Q=new xe(new at(E+.05,.015,.04),h);Q.position.set(0,R*.35,-_*(.28+z*.12)),m.add(Q)}if(t){const z=new Ft({color:1450035,metalness:.4,roughness:.65}),Q=new Ft({color:988970,metalness:.75,roughness:.35}),j=new xe(new at(.14,.14,.18),z);j.position.set(0,-R*.5-.12,_*.22),m.add(j);const re=new xe(new ai(.075,.09,.52,10),Q);re.rotation.x=Math.PI*.42,re.position.set(.04,-R*.5-.24,_*.48),m.add(re);const fe=new xe(new at(.06,.02,.12),u);fe.position.set(.02,-R*.5-.12,_*.36),m.add(fe)}return{unit:m,barrelLen:_}};let g=-.7;if(i.modelShape==="dual"){const v=p(-.26),m=p(.26);n.add(v.unit,m.unit),g=-v.barrelLen}else{const v=p(0);n.add(v.unit),g=-v.barrelLen}return{group:n,energyMats:r,muzzlePos:new D(0,.02,g)}}function Ls(s,e,t=!1){const i=new ri,n=new Ft({color:t?1316904:1582138,metalness:.82,roughness:.26}),r=new Ae(e),a=new Ft({color:r,emissive:r,emissiveIntensity:1.25,metalness:.4,roughness:.2}),o=new Ft({color:16436245,emissive:16436245,emissiveIntensity:1.8}),l=t?1.85:s==="heavy_shield_drone"?1.25:1;let c,d,u;if(s==="virtual_opponent"){const h=new xe(new at(.62,.78,.34),n),p=new xe(new fs(.22,14,14),n);p.position.y=.56;const g=new xe(new at(.32,.1,.22),a);g.position.set(0,.58,.12),c=new xe(new hs(.14),o),c.position.set(0,.12,.2);const v=new xe(new at(.24,.22,.36),a);v.position.set(-.44,.28,0);const m=v.clone();m.position.x=.44,i.add(h,p,g,c,v,m)}else{const h=t?new hs(.62,1):s==="stealth_assassin"?new nl(.55,.9,4):new Or(.45,1),p=new xe(h,n);s==="stealth_assassin"&&(p.rotation.x=Math.PI/2),i.add(p);const g=new at(t?1.9:1.35,.09,.34),v=new xe(g,n);i.add(v);for(const m of[-1,1]){const f=new xe(new ai(.09,.12,.32,10),a);f.rotation.x=Math.PI/2,f.position.set(m*(t?.92:.66),0,.05),i.add(f)}if(u=new xe(new en(t?.95:.58,t?.045:.028,8,24),a),i.add(u),c=new xe(new fs(t?.24:.16,12,12),o),c.position.z=t?.48:.32,i.add(c),t||s==="heavy_shield_drone"||s==="emp_disruptor"){const m=new Ft({color:61695,emissive:61695,emissiveIntensity:.65,transparent:!0,opacity:.24,wireframe:!0});d=new xe(new Or(t?1.15:.72,1),m),i.add(d)}}return i.scale.setScalar(l),{group:i,coreMesh:c,shieldMesh:d,ringMesh:u}}function $y(s,e,t){const i=Lr.find(g=>g.id===s)||Lr[0],n=new ri,r=new Ft({color:new Ae(i.primaryColor),metalness:.78,roughness:.28}),a=new Ft({color:659487,metalness:.5,roughness:.55}),o=new Ft({color:new Ae(e||i.visorColor),emissive:new Ae(e||i.visorColor),emissiveIntensity:1.5});for(const g of[-.18,.18]){const v=new xe(new ai(.1,.085,.85,10),a);v.position.set(g,.42,0);const m=new xe(new at(.16,.18,.18),r);m.position.set(g,.46,.05);const f=new xe(new at(.18,.14,.28),r);f.position.set(g,.07,.05),n.add(v,m,f)}const l=new xe(new at(.56,.7,.32),r);l.position.set(0,1.18,0);const c=new xe(new hs(.11),o);c.position.set(0,1.24,.17);const d=new xe(new at(.58,.1,.34),a);d.position.set(0,.84,0),n.add(l,c,d);for(const g of[-1,1]){const v=new xe(new at(.24,.24,.34),r);v.position.set(g*.41,1.42,0);const m=new xe(new at(.26,.04,.36),o);m.position.set(g*.41,1.5,0);const f=new xe(new ai(.08,.07,.56,10),a);f.position.set(g*.42,1.1,g===1?.14:0),g===1&&(f.rotation.x=-.65),n.add(v,m,f)}const u=new xe(new fs(.21,16,16),r);u.position.set(0,1.72,0);const h=new xe(new at(.32,.095,.2),o);h.position.set(0,1.74,.12),n.add(u,h);const{group:p}=cl(t);return p.scale.setScalar(.75),p.position.set(.38,1.05,.42),p.rotation.set(.08,-.22,0),n.add(p),n}class Hy{constructor(e,t,i,n){F(this,"canvas");F(this,"renderer");F(this,"scene");F(this,"camera");F(this,"config");F(this,"settings");F(this,"onHudUpdate");F(this,"onMatchComplete");F(this,"weaponPivot",new ri);F(this,"weaponMuzzleLocal",new D(.28,-.22,-.95));F(this,"muzzleLight",new rl(61695,0,5));F(this,"companionMesh",new ri);F(this,"decoyMesh",null);F(this,"fallbackGrid",null);F(this,"running",!1);F(this,"rafId",0);F(this,"lastFrameMs",0);F(this,"startTimeMs",0);F(this,"lastHudPushMs",0);F(this,"fpsCounter",60);F(this,"cameraActive",!1);F(this,"arMode","estimated_vision");F(this,"coverFrame",null);F(this,"calibrated",!1);F(this,"baseYaw",null);F(this,"basePitch",null);F(this,"targetYaw",0);F(this,"targetPitch",0);F(this,"dragYaw",0);F(this,"dragPitch",0);F(this,"isDragging",!1);F(this,"lastTouchX",0);F(this,"lastTouchY",0);F(this,"hp",100);F(this,"maxHp",100);F(this,"shield",60);F(this,"maxShield",60);F(this,"lastDamagedAt",0);F(this,"damageFlashUntil",0);F(this,"hitMarkerUntil",0);F(this,"hitMarkerPrecision",!1);F(this,"flashbangUntil",0);F(this,"activeSlot","primary");F(this,"ammoMap",{primary:30,secondary:15,special:20});F(this,"paused",!1);F(this,"pausedAccumMs",0);F(this,"pauseStartedAt",0);F(this,"dynamicEventBanner","");F(this,"dynamicEventUntil",0);F(this,"nextDynamicEventAt",0);F(this,"overchargeEventUntil",0);F(this,"empHazardUntil",0);F(this,"extractionCores",0);F(this,"unsubOrient",null);F(this,"reloading",!1);F(this,"reloadStartMs",0);F(this,"reloadDurationMs",1400);F(this,"lastFireMs",0);F(this,"recoil",0);F(this,"isFiringHeld",!1);F(this,"abilityReadyAt",{});F(this,"abilityCharges",{});F(this,"tempShieldUntil",0);F(this,"scannerUntil",0);F(this,"decoyUntil",0);F(this,"companionNextShot",0);F(this,"kills",0);F(this,"deaths",0);F(this,"shotsFired",0);F(this,"shotsHit",0);F(this,"precisionHits",0);F(this,"damageDealt",0);F(this,"reloadsCompleted",0);F(this,"wave",1);F(this,"scoreAlpha",0);F(this,"scoreOmega",0);F(this,"defenseCoreHp",0);F(this,"defenseCoreMaxHp",0);F(this,"bossDefeated",!1);F(this,"timeLimitSec",180);F(this,"killFeed",[]);F(this,"myTeam","alpha");F(this,"playerScores",new Map);F(this,"entities",[]);F(this,"bolts",[]);F(this,"debris",[]);F(this,"nextNetSyncMs",0);F(this,"raycaster",new em);F(this,"unsubSensor",null);F(this,"unsubCover",null);F(this,"unsubNet",null);F(this,"onOrientationResize",()=>{window.setTimeout(()=>this.resize(),60),window.setTimeout(()=>this.resize(),220)});F(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(240,e.width),i=Math.max(240,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.fov=t>i?58:66,this.camera.updateProjectionMatrix()});F(this,"onDown",e=>{this.paused||(this.isDragging=!0,this.lastTouchX=e.clientX,this.lastTouchY=e.clientY)});F(this,"onMove",e=>{if(!this.isDragging||this.paused)return;const t=e.clientX-this.lastTouchX,i=e.clientY-this.lastTouchY;this.lastTouchX=e.clientX,this.lastTouchY=e.clientY;const n=.0042*this.settings.aimSensitivity;this.dragYaw=Math.max(-1.6,Math.min(1.6,this.dragYaw-t*n)),this.dragPitch=Math.max(-.7,Math.min(.7,this.dragPitch-i*n)),this.targetYaw=this.dragYaw,this.targetPitch=this.dragPitch});F(this,"onUp",()=>{this.isDragging=!1});F(this,"loop",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.loop);const t=this.settings.fpsLimit===30||this.settings.batterySaver?31:14,i=e-this.lastFrameMs;if(i<t)return;if(this.lastFrameMs=e,this.paused){this.renderer.render(this.scene,this.camera);return}const n=Math.min(.05,i/1e3);this.fpsCounter=Math.round(this.fpsCounter*.85+1e3/Math.max(1,i)*.15),this.update(n,e),this.renderer.render(this.scene,this.camera),e-this.lastHudPushMs>90&&(this.lastHudPushMs=e,this.pushHud(e))});this.canvas=e,this.config=t,this.settings=P.getSettings(),this.onHudUpdate=i,this.onMatchComplete=n,this.renderer=new ll({canvas:e,alpha:!0,antialias:this.settings.graphics!=="low",powerPreference:"high-performance"}),this.renderer.setClearColor(0,0);const r=this.settings.graphics==="ultra"?2:this.settings.graphics==="high"?1.75:this.settings.graphics==="medium"?1.35:1,a=Math.max(.6,Math.min(1,this.settings.resolutionScale||1));this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,r)*a),this.renderer.toneMapping=Br,this.renderer.toneMappingExposure=1.2,this.scene=new el,this.camera=new Ot(62,1,.1,120),this.scene.add(this.camera),this.scene.add(new al(12113141,1.1));const o=new ps(16777215,2);o.position.set(4,8,5),this.scene.add(o);const l=new ps(61695,1.35);l.position.set(-5,-2,-4),this.scene.add(l),this.camera.add(this.weaponPivot),this.muzzleLight.position.set(.25,-.18,-1.1),this.camera.add(this.muzzleLight);const c=P.getProfile();this.maxHp=100+((c?.armor_level||1)-1)*14,this.maxShield=60+((c?.shield_level||1)-1)*12+(c?.character_id==="aegis_titan"?15:0),this.hp=this.maxHp,this.shield=this.maxShield;const d=P.getActiveLoadout();this.ammoMap.primary=P.getWeaponStats(d.primary).ammoCapacity,this.ammoMap.secondary=P.getWeaponStats(d.secondary).ammoCapacity,this.ammoMap.special=P.getWeaponStats(d.special||d.primary).ammoCapacity;for(const u of si)this.abilityCharges[u.id]=u.maxChargesPerMatch;t.mission?(this.timeLimitSec=t.mission.timeLimitSec,t.mission.defenseCoreHp&&(this.defenseCoreHp=t.mission.defenseCoreHp,this.defenseCoreMaxHp=t.mission.defenseCoreHp)):t.customRules?this.timeLimitSec=t.customRules.timeLimitSec:t.mode==="drone_survival"||t.mode==="solo"||t.mode==="alien_invasion"||t.mode==="cyber_war"?this.timeLimitSec=600:t.mode==="capture_core"?(this.defenseCoreHp=350,this.defenseCoreMaxHp=350,this.timeLimitSec=240):t.mode==="training_ground"&&(this.timeLimitSec=300),this.rebuildFirstPersonWeapon(),this.buildCompanionDrone()}getActiveWeaponId(){const e=P.getActiveLoadout();return this.activeSlot==="primary"?e.primary:this.activeSlot==="secondary"?e.secondary:e.special||e.primary}rebuildFirstPersonWeapon(){for(;this.weaponPivot.children.length>0;)this.weaponPivot.remove(this.weaponPivot.children[0]);if(this.config.spectator)return;const e=this.getActiveWeaponId(),t=P.getWeaponCustomization(e),{group:i,muzzlePos:n}=cl(e,t,!0),r=this.settings.leftHanded?-1:1;i.scale.setScalar(.55),i.position.set(r*.27,-.27,-.58),i.rotation.set(.04,r*.08,0),this.weaponPivot.add(i),this.weaponMuzzleLocal.set(r*.24,-.2,-.85+n.z*.35),this.muzzleLight.color=new Ae(t.energyColor||Gt(e).beamColor)}buildCompanionDrone(){const e=P.getProfile(),t=Kn.find(n=>n.id===(e?.active_companion||"scout_orb"))||Kn[0],{group:i}=Ls("scout_drone",t.color,!1);i.scale.setScalar(.24),this.companionMesh=i,this.scene.add(this.companionMesh)}buildNonArFallbackRoom(){if(this.fallbackGrid)return;const e=new ri,t=new Uo(40,40,61695,1058114);t.position.y=-2.2,e.add(t);const i=new Uo(40,24,11032055,924214);i.position.y=6.5,e.add(i),this.fallbackGrid=e,this.scene.add(e),this.renderer.setClearColor(330264,1)}isFriendly(e){return this.config.mode==="ffa"?!1:this.myTeam==="alpha"||this.myTeam==="omega"?e.team===this.myTeam:!1}removeNonArFallbackRoom(){this.fallbackGrid&&(this.scene.remove(this.fallbackGrid),this.fallbackGrid=null),this.renderer.setClearColor(0,0)}async retryCamera(){if(!await Pe.requestCameraPermission())return!1;const t=await Pe.startCamera(this.settings.cameraQuality);if(t){const i=Pe.getDeviceCapabilities();this.cameraActive=!0,this.arMode=i.recommendedArMode==="practice_fallback"?"estimated_vision":i.recommendedArMode,this.removeNonArFallbackRoom(),this.pushHud(performance.now())}return t}async start(){this.running=!0;const e=performance.now();if(this.config.matchStartedAt){const r=Date.now()-this.config.matchStartedAt,a=Math.max(0,Math.min(15e3,r));this.startTimeMs=e-a}else this.startTimeMs=e;this.lastFrameMs=e,this.nextDynamicEventAt=e+24e3;const t=P.getProfile();if(this.config.room&&t){const r=this.config.room.participants.find(a=>a.user_id===t.id);this.myTeam=r?.team||(this.config.mode==="ffa"?"ffa":"alpha"),this.playerScores.clear();for(const a of this.config.room.participants)a.team!=="spectator"&&this.playerScores.set(a.user_id,{id:a.user_id,username:a.username,kills:0,deaths:0,team:a.team})}else this.myTeam="alpha";this.settings.orientationMode!=="portrait_menu"&&Pe.setOrientationMode("gameplay_landscape"),this.resize(),window.addEventListener("resize",this.resize),window.addEventListener("orientationchange",this.onOrientationResize),this.unsubOrient=Pe.onOrientationChanged(()=>this.onOrientationResize()),this.bindTouchAiming();const i=Pe.getDeviceCapabilities(),n=await Pe.startCamera(this.settings.cameraQuality);this.cameraActive=n,this.arMode=n?i.recommendedArMode==="practice_fallback"?"estimated_vision":i.recommendedArMode:"practice_fallback",n?this.removeNonArFallbackRoom():this.buildNonArFallbackRoom(),this.unsubSensor=Pe.onSensor(r=>{if(!this.settings.gyroEnabled||this.paused)return;this.baseYaw===null&&(this.baseYaw=r.yaw,this.basePitch=r.pitch,this.calibrated=!0);const a=this.settings.cameraSensitivity,o=-this.normalizeDeg(r.yaw-this.baseYaw)*(Math.PI/180)*a,l=(r.pitch-(this.basePitch||0))*(Math.PI/180)*.75*a;this.targetYaw=Math.max(-1.65,Math.min(1.65,o+this.dragYaw)),this.targetPitch=Math.max(-.75,Math.min(.75,l+this.dragPitch))}),this.unsubCover=Pe.onCoverFrame(r=>{this.coverFrame=r}),this.unsubNet=Ue.onCombatEvent(r=>this.handleNetEvent(r)),this.initializeEntities(),Ct.startAmbientPulse(),this.pushHud(performance.now()),this.rafId=requestAnimationFrame(this.loop)}setPaused(e){if(this.paused===e)return;this.paused=e;const t=performance.now();e?(this.pauseStartedAt=t,this.isFiringHeld=!1):this.pauseStartedAt>0&&(this.pausedAccumMs+=t-this.pauseStartedAt,this.pauseStartedAt=0,this.lastFrameMs=t),this.pushHud(t)}selectWeaponSlot(e){this.config.spectator||this.paused||this.activeSlot===e||(this.reloading=!1,this.activeSlot=e,this.rebuildFirstPersonWeapon(),Ct.playUiClick(),Pe.triggerHaptic("ui",this.settings.hapticsEnabled),this.pushHud(performance.now()))}stop(e=!1){this.running&&(this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),window.removeEventListener("orientationchange",this.onOrientationResize),this.unsubOrient?.(),this.unbindTouchAiming(),this.unsubSensor?.(),this.unsubCover?.(),this.unsubNet?.(),Ct.stopAmbientPulse(),Pe.stopCamera(),Pe.setOrientationMode(this.settings.orientationMode||"auto_rotate"),this.renderer.dispose())}calibrateRoom(){this.baseYaw=null,this.basePitch=null,this.dragYaw=0,this.dragPitch=0,this.targetYaw=0,this.targetPitch=0,this.calibrated=!0,Ct.playUiClick(),Pe.triggerHaptic("ui",this.settings.hapticsEnabled)}bindTouchAiming(){this.canvas.addEventListener("pointerdown",this.onDown),this.canvas.addEventListener("pointermove",this.onMove),this.canvas.addEventListener("pointerup",this.onUp),this.canvas.addEventListener("pointercancel",this.onUp)}unbindTouchAiming(){this.canvas.removeEventListener("pointerdown",this.onDown),this.canvas.removeEventListener("pointermove",this.onMove),this.canvas.removeEventListener("pointerup",this.onUp),this.canvas.removeEventListener("pointercancel",this.onUp)}normalizeDeg(e){let t=e;for(;t>180;)t-=360;for(;t<-180;)t+=360;return t}setFiringHeld(e){this.config.spectator||this.paused||(this.isFiringHeld=e,e&&this.tryFire(performance.now()))}triggerReload(){if(this.config.spectator||this.paused||this.reloading)return;const e=P.getWeaponStats(this.getActiveWeaponId());this.ammoMap[this.activeSlot]>=e.ammoCapacity||(this.reloading=!0,this.reloadStartMs=performance.now(),this.reloadDurationMs=e.reloadMs,Ct.playReload(),Pe.triggerHaptic("ui",this.settings.hapticsEnabled))}swapWeapon(){if(this.config.spectator||this.paused)return;const e=["primary","secondary","special"],t=e[(e.indexOf(this.activeSlot)+1)%e.length];this.selectWeaponSlot(t)}triggerAbility(e){if(this.config.spectator)return;const t=performance.now();if((this.abilityReadyAt[e]||0)>t||(this.abilityCharges[e]||0)<=0)return;const i=si.find(n=>n.id===e);if(i)switch(this.abilityReadyAt[e]=t+i.cooldownSec*1e3,this.abilityCharges[e]-=1,Ct.playAbility(),Pe.triggerHaptic("hit",this.settings.hapticsEnabled),e){case"energy_grenade":this.killFeed=["💥 Plasma Energy Grenade detonated!",...this.killFeed].slice(0,4);for(const n of[...this.entities])this.isFriendly(n)||(this.spawnExplosion3D(n.mesh.position,16739125,14),this.damageEntity(n,120,!1,t));break;case"flashbang":this.flashbangUntil=t+260,this.killFeed=["✨ Photon Flashbang blinded hostiles!",...this.killFeed].slice(0,4);for(const n of this.entities)this.isFriendly(n)||(n.stunUntil=t+i.durationSec*1e3);break;case"emp_pulse":this.killFeed=["⚡ EMP Pulse stripped all shields!",...this.killFeed].slice(0,4);for(const n of this.entities)this.isFriendly(n)||(n.shield=0,n.shieldMesh&&(n.shieldMesh.visible=!1),n.stunUntil=t+i.durationSec*1e3);break;case"shield_device":this.tempShieldUntil=t+i.durationSec*1e3,this.shield=Math.min(this.maxShield,this.shield+45),this.killFeed=["🛡️ Aegis Shield Device activated",...this.killFeed].slice(0,4);break;case"repair_module":this.hp=Math.min(this.maxHp,this.hp+48),this.shield=Math.min(this.maxShield,this.shield+30),this.killFeed=["💚 Repair Module restored +48 HP",...this.killFeed].slice(0,4);break;case"tactical_scanner":this.scannerUntil=t+i.durationSec*1e3,this.killFeed=["📡 Tactical AR Scanner active (+25% DMG)",...this.killFeed].slice(0,4);break;case"drone_disruptor":this.killFeed=["🧲 Drone Disruptor slowed targets by 65%",...this.killFeed].slice(0,4);for(const n of this.entities)this.isFriendly(n)||(n.slowUntil=t+i.durationSec*1e3);break;case"decoy_device":this.decoyUntil=t+i.durationSec*1e3,this.decoyMesh&&this.scene.remove(this.decoyMesh),this.decoyMesh=Ls("virtual_opponent","#ec4899",!1).group,this.decoyMesh.position.set(2.5,-.3,-7),this.scene.add(this.decoyMesh),this.killFeed=["👤 Hologram Decoy deployed",...this.killFeed].slice(0,4);break}}finishEarly(){const e=this.config.mode==="training_ground"||this.config.mode==="solo"||this.config.mode==="drone_survival"?this.kills>=5?"win":"draw":"loss";this.finishMatch(e)}initializeEntities(){if(this.config.mode==="boss_hunt"||this.config.mode==="coop_boss_raid"||this.config.mode==="mech_battles"||this.config.mission?.bossId){const n=this.config.bossId||this.config.mission?.bossId||(this.config.mode==="mech_battles"?"plasma_leviathan":"omega_sentinel");this.spawnBoss(n),this.spawnEnemy("heavy_shield_drone"),this.spawnEnemy("scout_drone");return}if(this.config.mode==="training_ground"){for(let n=0;n<4;n++)this.spawnEnemy("practice_target");this.config.practiceBots&&this.spawnEnemy("striker_drone");return}if(this.config.mode==="mission"&&this.config.mission){const n=Math.min(4,this.config.mission.targetKills);for(let r=0;r<n;r++)this.spawnEnemy(this.config.mission.enemyTypes[r%this.config.mission.enemyTypes.length]);return}if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="daily_challenge"||this.config.mode==="special_event"||this.config.mode==="capture_core"||this.config.mode==="domination"||this.config.mode==="extraction"||this.config.mode==="cyber_war"||this.config.mode==="alien_invasion"||this.config.mode==="squad_missions"){this.spawnWave(1);return}const e=this.config.room,t=P.getProfile()?.id,i=e?.participants.filter(n=>n.user_id!==t&&n.team!=="spectator")||[];if(i.length>0)for(const n of i){const r=this.config.mode==="ffa"?"enemy":n.team==="alpha"?"alpha":"omega";this.spawnEnemy("virtual_opponent",{id:n.user_id,name:n.is_bot&&!n.username.includes("[BOT]")?`[BOT] ${n.username}`:n.username,team:r,isRemote:!n.is_bot})}else if(!e||e.bots_enabled||e.transport==="local_bots")for(let n=0;n<3;n++)this.spawnEnemy("virtual_opponent",{id:`bot_${n+1}`,name:`[BOT] Striker ${n+1}`,team:this.myTeam==="alpha"?"omega":"alpha",isRemote:!1});else this.killFeed=["📡 Synced room active — waiting for friends to appear in arena...",...this.killFeed].slice(0,4)}spawnWave(e){if(this.wave=e,this.killFeed=[`🛸 WAVE ${e} — 3D DRONES DEPLOYED`,...this.killFeed].slice(0,4),e%4===0){const n=["omega_sentinel","plasma_leviathan","cyber_valkyrie"];this.spawnBoss(n[(e/4-1)%n.length])}const t=["scout_drone","striker_drone"];e>=2&&t.push("heavy_shield_drone"),e>=3&&t.push("emp_disruptor","stealth_assassin");const i=Math.min(6,2+e);for(let n=0;n<i;n++)this.spawnEnemy(t[Math.floor(Math.random()*t.length)])}spawnBoss(e){const t=Wa[e],i={omega_sentinel:"boss_omega",plasma_leviathan:"boss_leviathan",cyber_valkyrie:"boss_valkyrie"},n=Ls(i[e],t.color,!0),r=new D(0,.5,-13);n.group.position.copy(r),this.scene.add(n.group),this.entities.push({id:`boss_${e}_${Date.now()}`,name:t.name,type:i[e],team:"enemy",mesh:n.group,coreMesh:n.coreMesh,shieldMesh:n.shieldMesh,ringMesh:n.ringMesh,anchorPos:r.clone(),velocity:new D(e==="cyber_valkyrie"?2.4:1.3,.45,0),hp:t.maxHp,maxHp:t.maxHp,shield:t.maxShield,maxShield:t.maxShield,hitRadius:2.1,color:t.color,isBoss:!0,bossPhase:1,stunUntil:0,slowUntil:0,nextShotAt:performance.now()+1800,hitFlashUntil:0})}spawnEnemy(e,t){const i=Ef[this.settings.colorblindMode],r={practice_target:{name:"Holo Target 3D",hp:55,shield:0,speed:1,color:"#00f0ff",radius:1.05},scout_drone:{name:"Scout Drone",hp:70,shield:20,speed:1.7,color:"#38bdf8",radius:1},striker_drone:{name:"Striker Drone",hp:100,shield:40,speed:2,color:i.enemy,radius:1.1},heavy_shield_drone:{name:"Heavy Shield Drone",hp:165,shield:120,speed:.95,color:"#f97316",radius:1.35},emp_disruptor:{name:"EMP Disruptor",hp:115,shield:65,speed:1.85,color:"#a855f7",radius:1.1},stealth_assassin:{name:"Stealth Assassin",hp:95,shield:30,speed:2.5,color:"#ec4899",radius:1},virtual_opponent:{name:`Unit-${Math.floor(10+Math.random()*89)}`,hp:115,shield:55,speed:1.65,color:t?.team==="alpha"?i.friendly:i.enemy,radius:1.15},boss_omega:{name:"Omega Sentinel",hp:950,shield:380,speed:1.4,color:"#ff2e63",radius:2.1},boss_leviathan:{name:"Plasma Leviathan",hp:1300,shield:520,speed:1.1,color:"#f97316",radius:2.2},boss_valkyrie:{name:"Cyber Valkyrie",hp:1100,shield:450,speed:2.2,color:"#a855f7",radius:2}}[e],a=Ls(e,r.color,!1),o=(Math.random()-.5)*1.45,l=8.5+Math.random()*6.5,c=new D(Math.sin(o)*l,(Math.random()-.5)*3+.3,-Math.cos(o)*l);a.group.position.copy(c),this.scene.add(a.group),this.entities.push({id:t?.id||`e3d_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,name:t?.name||r.name,type:e,team:t?.team||"enemy",mesh:a.group,coreMesh:a.coreMesh,shieldMesh:a.shieldMesh,ringMesh:a.ringMesh,anchorPos:c.clone(),velocity:new D((Math.random()>.5?1:-1)*r.speed,(Math.random()-.5)*.7,0),hp:r.hp,maxHp:r.hp,shield:r.shield,maxShield:r.shield,hitRadius:r.radius,color:r.color,stunUntil:0,slowUntil:0,nextShotAt:performance.now()+1400+Math.random()*1800,hitFlashUntil:0,isRemotePlayer:t?.isRemote})}tryFire(e){if(this.reloading)return;const t=this.getActiveWeaponId(),i=Gt(t),n=P.getWeaponStats(t),r=P.getWeaponCustomization(t);if(e-this.lastFireMs<n.fireRateMs)return;if(this.ammoMap[this.activeSlot]<=0){this.triggerReload();return}this.lastFireMs=e,this.ammoMap[this.activeSlot]-=1,this.shotsFired+=1,this.recoil=1,this.muzzleLight.intensity=6,Ct.playWeaponFire(i.soundType),Pe.triggerHaptic(i.soundType==="cannon"||i.soundType==="shotgun"?"heavy_fire":"fire",this.settings.hapticsEnabled);const a=r.energyColor||i.beamColor,o=this.weaponMuzzleLocal.clone().applyMatrix4(this.camera.matrixWorld);let l=!1;for(let c=0;c<i.pellets;c++){const d=new Ve((Math.random()-.5)*i.spread*2,(Math.random()-.5)*i.spread*2);this.raycaster.setFromCamera(d,this.camera);const u=this.raycaster.ray.direction.clone().normalize(),h=new xi({color:new Ae(a)}),p=new ai(.025,.025,.9,6);p.rotateX(Math.PI/2);const g=new xe(p,h);g.position.copy(o),g.lookAt(o.clone().add(u)),this.scene.add(g),this.bolts.push({mesh:g,vel:u.clone().multiplyScalar(54),expiresAt:e+380});const v=P.getProfile();this.config.room&&v&&c===0&&Ue.broadcast({type:"shot",senderId:v.id,senderName:v.username,payload:{origin:[o.x,o.y,o.z],dir:[u.x,u.y,u.z],color:a},ts:Date.now()});const m=this.entities.filter(f=>!this.isFriendly(f)).sort((f,y)=>f.mesh.position.distanceTo(this.camera.position)-y.mesh.position.distanceTo(this.camera.position));for(const f of m)if(this.raycaster.ray.distanceToPoint(f.mesh.position)<=f.hitRadius){const S=new D;f.coreMesh.getWorldPosition(S);const _=this.raycaster.ray.distanceToPoint(S)<=f.hitRadius*.42,R=e<this.scannerUntil?1.25:1,E=Math.round(n.damage*(_?n.precisionMultiplier:1)*R);l=!0,this.damageEntity(f,E,_,e),this.spawnExplosion3D(f.mesh.position,_?16436245:new Ae(a).getHex(),8);break}}l&&(this.shotsHit+=1),this.ammoMap[this.activeSlot]<=0&&this.triggerReload()}damageEntity(e,t,i,n){this.damageDealt+=t,e.hitFlashUntil=n+130,this.hitMarkerUntil=n+180,this.hitMarkerPrecision=i,i&&(this.precisionHits+=1),Ct.playHit(i),Pe.triggerHaptic("hit",this.settings.hapticsEnabled);let r=t;if(e.shield>0){const o=Math.min(e.shield,r);e.shield-=o,r-=o,e.shield<=0&&e.shieldMesh&&(e.shieldMesh.visible=!1)}e.hp=Math.max(0,e.hp-r);const a=P.getProfile();if(this.config.room&&a&&Ue.broadcast({type:"hit",senderId:a.id,senderName:a.username,payload:{targetId:e.id,damage:t,hpAfter:e.hp,shieldAfter:e.shield},ts:Date.now()}),e.isBoss&&e.hp>0){const o=e.hp/e.maxHp;o<=.66&&(e.bossPhase||1)===1?(e.bossPhase=2,e.shield=Math.round(e.maxShield*.65),e.shieldMesh&&(e.shieldMesh.visible=!0),this.killFeed=[`👑 ${e.name} entered PHASE 2!`,...this.killFeed].slice(0,4),this.spawnEnemy("striker_drone")):o<=.33&&(e.bossPhase||1)===2&&(e.bossPhase=3,e.shield=Math.round(e.maxShield*.85),e.shieldMesh&&(e.shieldMesh.visible=!0),e.velocity.multiplyScalar(1.35),this.killFeed=[`🔥 ${e.name} entered FINAL PHASE 3!`,...this.killFeed].slice(0,4),this.spawnEnemy("emp_disruptor"))}e.hp<=0&&this.handleEliminated(e,!0)}resolveMultiplayerOutcome(){const e=P.getProfile()?.id;if(this.config.mode==="ffa"){const n=Array.from(this.playerScores.values()).sort((l,c)=>c.kills-l.kills);if(n.length===0)return this.kills>this.deaths?"win":"draw";const r=n[0].kills;return(e?this.playerScores.get(e)?.kills??this.kills:this.kills)<r?"loss":n.filter(l=>l.kills===r).length>1?"draw":"win"}const t=this.myTeam==="omega"?this.scoreOmega:this.scoreAlpha,i=this.myTeam==="omega"?this.scoreAlpha:this.scoreOmega;return t>i?"win":t===i?"draw":"loss"}broadcastMatchEnd(){const e=P.getProfile();!this.config.room||!e||Ue.broadcast({type:"match_end",senderId:e.id,senderName:e.username,payload:{scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega,scores:Array.from(this.playerScores.values())},ts:Date.now()})}handleEliminated(e,t=!0){const i=P.getProfile();if(t){if(this.kills+=1,this.myTeam==="omega"?this.scoreOmega+=1:this.scoreAlpha+=1,i){const d=this.playerScores.get(i.id);d&&(d.kills=this.kills);const u=this.playerScores.get(e.id);u&&(u.deaths+=1)}Ct.playKill(),Pe.triggerHaptic("kill",this.settings.hapticsEnabled)}this.spawnExplosion3D(e.mesh.position,new Ae(e.color).getHex(),this.settings.graphics==="low"?12:24),this.killFeed=[`⚡ Neutralized ${e.name}`,...this.killFeed].slice(0,4),this.config.room&&i&&t&&Ue.broadcast({type:"kill",senderId:i.id,senderName:i.username,payload:{victimId:e.id,victimName:e.name,killerTeam:this.myTeam,killerKills:this.kills,scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega},ts:Date.now()}),e.isBoss&&(this.bossDefeated=!0);const n=!!e.isRemotePlayer,r=e.id,a=e.name,o=e.team;if(this.scene.remove(e.mesh),this.entities=this.entities.filter(d=>d.id!==e.id),(this.config.mode==="boss_hunt"||this.config.mode==="coop_boss_raid"||this.config.mode==="mech_battles")&&e.isBoss){setTimeout(()=>this.finishMatch("win"),750);return}if(this.config.mode==="extraction"){if(this.extractionCores+=1,this.killFeed=[`💾 Data Core Extracted (${this.extractionCores}/6)`,...this.killFeed].slice(0,4),this.extractionCores>=6){setTimeout(()=>this.finishMatch("win"),650);return}this.entities.length===0&&this.spawnWave(this.wave+1);return}if(this.config.mode==="capture_core"||this.config.mode==="domination"){if(this.kills>=12){setTimeout(()=>this.finishMatch("win"),650);return}this.entities.length===0&&this.spawnWave(this.wave+1);return}if(this.config.mode==="mission"&&this.config.mission){const d=this.config.mission,u=this.shotsFired>0?this.shotsHit/this.shotsFired*100:100,h=d.bossId?this.bossDefeated:this.kills>=d.targetKills,p=!d.requiredReloads||this.reloadsCompleted>=d.requiredReloads;if(h&&p){setTimeout(()=>this.finishMatch(!d.minAccuracy||u>=d.minAccuracy?"win":"loss"),700);return}d.bossId||this.spawnEnemy(d.enemyTypes[Math.floor(Math.random()*d.enemyTypes.length)]);return}if(this.config.mode==="training_ground"){this.spawnEnemy(e.type);return}if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="daily_challenge"||this.config.mode==="special_event"||this.config.mode==="cyber_war"||this.config.mode==="alien_invasion"||this.config.mode==="squad_missions"){this.entities.length===0&&this.spawnWave(this.wave+1);return}const l=this.config.customRules?.scoreLimit||15;if(this.config.mode==="ffa"?this.kills>=l:this.scoreAlpha>=l||this.scoreOmega>=l){this.broadcastMatchEnd(),setTimeout(()=>this.finishMatch(this.resolveMultiplayerOutcome()),600);return}setTimeout(()=>{this.running&&(this.entities.some(d=>d.id===r)||this.spawnEnemy("virtual_opponent",{id:r,name:a,team:o,isRemote:n}))},2200)}spawnExplosion3D(e,t,i){const n=new xi({color:t}),r=new hs(.11),a=performance.now();for(let o=0;o<i;o++){const l=new xe(r,n);l.position.copy(e),this.scene.add(l),this.debris.push({mesh:l,vel:new D((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),expiresAt:a+480+Math.random()*220})}}applyPlayerDamage(e,t){if(this.config.spectator||this.paused)return;const i=performance.now();if(i<this.decoyUntil&&Math.random()<.72)return;const n=i<this.tempShieldUntil?Math.round(e*.3):e;this.lastDamagedAt=i,this.damageFlashUntil=i+220,Ct.playDamage(),Pe.triggerHaptic("damage",this.settings.hapticsEnabled);let r=n;if(this.shield>0){const a=Math.min(this.shield,r);this.shield-=a,r-=a}if(this.hp=Math.max(0,this.hp-r),this.hp<=0){this.deaths+=1,this.myTeam==="omega"?this.scoreAlpha+=1:this.scoreOmega+=1;const a=P.getProfile();if(a){const o=this.playerScores.get(a.id);o&&(o.deaths=this.deaths)}if(this.killFeed=[`💥 ${t} downed you`,...this.killFeed].slice(0,4),this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="boss_hunt"||this.config.mode==="mech_battles"||this.config.mode==="extraction"||this.config.mode==="mission")this.finishMatch("loss");else{this.hp=this.maxHp,this.shield=this.maxShield;const o=this.config.customRules?.scoreLimit||15;this.config.mode!=="ffa"&&(this.scoreAlpha>=o||this.scoreOmega>=o)&&(this.broadcastMatchEnd(),this.finishMatch(this.resolveMultiplayerOutcome()))}}}handleNetEvent(e){const t=P.getProfile()?.id;if(!(!t||e.senderId===t)){if(e.type==="state"){let i=this.entities.find(a=>a.id===e.senderId);const n=this.config.mode==="ffa"?"enemy":e.payload.team==="alpha"?"alpha":"omega";if(!i&&this.config.room&&(this.spawnEnemy("virtual_opponent",{id:e.senderId,name:e.senderName,team:n,isRemote:!0}),i=this.entities.find(a=>a.id===e.senderId)),i){const a=Number(e.payload.x),o=Number(e.payload.y),l=Number(e.payload.z);Number.isFinite(a)&&Number.isFinite(o)&&Number.isFinite(l)&&(i.targetPos||(i.targetPos=new D),i.targetPos.set(a,o,l)),typeof e.payload.hp=="number"&&(i.hp=Math.max(0,e.payload.hp)),typeof e.payload.shield=="number"&&(i.shield=Math.max(0,e.payload.shield))}const r=this.playerScores.get(e.senderId)||{id:e.senderId,username:e.senderName,kills:0,deaths:0,team:String(e.payload.team||n)};typeof e.payload.kills=="number"&&(r.kills=Math.max(r.kills,e.payload.kills)),typeof e.payload.deaths=="number"&&(r.deaths=Math.max(r.deaths,e.payload.deaths)),this.playerScores.set(e.senderId,r);return}if(e.type==="shot"){const i=this.entities.find(c=>c.id===e.senderId),n=i?i.mesh.position.clone():new D(0,.5,-8),r=this.camera.position.clone().sub(n).normalize(),a=new xi({color:new Ae(String(e.payload.color||"#ff2e63"))}),o=new ai(.03,.03,.9,6);o.rotateX(Math.PI/2);const l=new xe(o,a);l.position.copy(n),l.lookAt(n.clone().add(r)),this.scene.add(l),this.bolts.push({mesh:l,vel:r.multiplyScalar(32),expiresAt:performance.now()+520});return}if(e.type==="hit"&&e.payload.targetId===t){this.applyPlayerDamage(Number(e.payload.damage||15),e.senderName);return}if(e.type==="hit"){const i=this.entities.find(n=>n.id===e.payload.targetId);i&&(i.hp=Math.max(0,Number(e.payload.hpAfter??i.hp)),i.shield=Math.max(0,Number(e.payload.shieldAfter??i.shield)),i.hp<=0&&this.handleEliminated(i,!1));return}if(e.type==="kill"){const i=this.playerScores.get(e.senderId)||{id:e.senderId,username:e.senderName,kills:0,deaths:0,team:String(e.payload.killerTeam||"ffa")};i.kills=Math.max(i.kills+1,Number(e.payload.killerKills||i.kills+1)),this.playerScores.set(e.senderId,i);const n=String(e.payload.victimId||""),r=this.playerScores.get(n);r&&(r.deaths+=1),typeof e.payload.scoreAlpha=="number"&&(this.scoreAlpha=Math.max(this.scoreAlpha,e.payload.scoreAlpha)),typeof e.payload.scoreOmega=="number"&&(this.scoreOmega=Math.max(this.scoreOmega,e.payload.scoreOmega)),this.killFeed=[`⚡ ${e.senderName} eliminated ${String(e.payload.victimName||"Target")}`,...this.killFeed].slice(0,4);return}if(e.type==="match_end"){if(typeof e.payload.scoreAlpha=="number"&&(this.scoreAlpha=Math.max(this.scoreAlpha,e.payload.scoreAlpha)),typeof e.payload.scoreOmega=="number"&&(this.scoreOmega=Math.max(this.scoreOmega,e.payload.scoreOmega)),Array.isArray(e.payload.scores))for(const i of e.payload.scores)i.id&&i.id!==t&&this.playerScores.set(i.id,i);this.finishMatch(this.resolveMultiplayerOutcome())}}}triggerRandomCombatEvent(e){const t=Math.floor(Math.random()*3);t===0?(this.overchargeEventUntil=e+12e3,this.dynamicEventBanner="⚡ DYNAMIC EVENT: OVERCHARGE SURGE (+35% Weapon Damage)"):t===1?(this.empHazardUntil=e+1e4,this.dynamicEventBanner="🌪️ HAZARD ALERT: ION STORM (Shield Recharge Halved)"):(this.dynamicEventBanner="🛸 DYNAMIC EVENT: TACTICAL SCOUT DROP INCOMING!",this.spawnEnemy("scout_drone")),this.dynamicEventUntil=e+8e3,this.nextDynamicEventAt=e+28e3,this.killFeed=[this.dynamicEventBanner,...this.killFeed].slice(0,4)}update(e,t){if((t-this.startTimeMs-this.pausedAccumMs)/1e3>=this.timeLimitSec){this.config.room?(this.broadcastMatchEnd(),this.finishMatch(this.resolveMultiplayerOutcome())):this.finishMatch(this.scoreAlpha>this.scoreOmega?"win":this.scoreAlpha===this.scoreOmega?"draw":"loss");return}if(this.config.mode!=="training_ground"&&!this.config.room&&t>=this.nextDynamicEventAt&&this.triggerRandomCombatEvent(t),this.camera.rotation.order="YXZ",this.camera.rotation.y+=(this.targetYaw-this.camera.rotation.y)*Math.min(1,e*14),this.camera.rotation.x+=(this.targetPitch-this.camera.rotation.x)*Math.min(1,e*14),this.isFiringHeld&&this.tryFire(t),this.reloading){const a=Math.min(1,(t-this.reloadStartMs)/Math.max(1,this.reloadDurationMs));this.weaponPivot.rotation.x=-Math.sin(a*Math.PI)*.65,a>=1&&(this.ammoMap[this.activeSlot]=P.getWeaponStats(this.getActiveWeaponId()).ammoCapacity,this.reloading=!1,this.reloadsCompleted+=1,this.weaponPivot.rotation.x=0)}else this.recoil=Math.max(0,this.recoil-e*7),this.muzzleLight.intensity=Math.max(0,this.muzzleLight.intensity-e*45),this.weaponPivot.position.z=this.recoil*.08,this.weaponPivot.rotation.x=this.recoil*.12+Math.sin(t*.003)*.01;this.decoyMesh&&t>this.decoyUntil&&(this.scene.remove(this.decoyMesh),this.decoyMesh=null);const n=P.getProfile(),r=Kn.find(a=>a.id===(n?.active_companion||"scout_orb"))||Kn[0];if(t-this.lastDamagedAt>3500&&this.shield<this.maxShield){const a=t<this.empHazardUntil?.5:1;this.shield=Math.min(this.maxShield,this.shield+(7+r.shieldRegenBonus*2)*a*e)}if(this.companionMesh.position.set(Math.cos(t*.002)*2.2-1.4,.85+Math.sin(t*.003)*.25,-4.5),this.companionMesh.rotation.y=t*.002,!this.config.spectator&&t>=this.companionNextShot&&this.entities.length>0){const a=this.entities.find(o=>!this.isFriendly(o));if(a){this.companionNextShot=t+r.fireIntervalMs;const o=t<this.overchargeEventUntil?1.35:1;this.damageEntity(a,Math.round(r.damagePerShot*o),!1,t)}}for(const a of this.entities){if(a.ringMesh&&(a.ringMesh.rotation.z+=e*2.2),a.shieldMesh&&(a.shieldMesh.rotation.y+=e*1.1),a.hp<a.maxHp*.45&&(a.mesh.rotation.z=Math.sin(t*.025)*.18,Math.random()<.08&&this.spawnExplosion3D(a.mesh.position,16739125,1)),t<a.stunUntil)continue;const o=t<a.slowUntil?.35:1;if(a.isRemotePlayer&&a.targetPos?a.mesh.position.lerp(a.targetPos,Math.min(1,e*8)):(a.mesh.position.x+=a.velocity.x*e*o,a.mesh.position.y+=a.velocity.y*e*o,Math.abs(a.mesh.position.x)>7.5&&(a.velocity.x*=-1),(a.mesh.position.y>3.2||a.mesh.position.y<-1.5)&&(a.velocity.y*=-1)),a.mesh.lookAt(this.camera.position),a.type!=="practice_target"&&!a.isRemotePlayer&&!this.isFriendly(a)&&t>=a.nextShotAt){a.nextShotAt=t+(a.isBoss?1450:2100)+Math.random()*1400;const l=this.camera.position.clone().sub(a.mesh.position).normalize(),c=new xi({color:new Ae(a.color)}),d=new fs(a.isBoss?.16:.09,8,8),u=new xe(d,c);if(u.position.copy(a.mesh.position),this.scene.add(u),this.bolts.push({mesh:u,vel:l.multiplyScalar(22),expiresAt:t+750}),this.defenseCoreMaxHp>0&&Math.random()<.45){if(this.defenseCoreHp=Math.max(0,this.defenseCoreHp-(a.isBoss?24:14)),this.defenseCoreHp<=0){this.finishMatch("loss");return}}else this.applyPlayerDamage(a.isBoss?18:a.type==="heavy_shield_drone"?14:9,a.name)}}if(this.bolts=this.bolts.filter(a=>t>a.expiresAt?(this.scene.remove(a.mesh),!1):(a.mesh.position.addScaledVector(a.vel,e),!0)),this.debris=this.debris.filter(a=>t>a.expiresAt?(this.scene.remove(a.mesh),!1):(a.mesh.position.addScaledVector(a.vel,e),a.mesh.rotation.x+=e*6,a.mesh.rotation.y+=e*5,!0)),this.config.room&&n&&t>=this.nextNetSyncMs){this.nextNetSyncMs=t+110;const a=this.camera.rotation.y,o=Math.sin(a)*5.2,l=.2+this.camera.rotation.x*2,c=-Math.max(4.5,8.5+Math.cos(a)*2.4);Ue.broadcast({type:"state",senderId:n.id,senderName:n.username,payload:{x:Number(o.toFixed(2)),y:Number(l.toFixed(2)),z:Number(c.toFixed(2)),yaw:Number(this.camera.rotation.y.toFixed(3)),pitch:Number(this.camera.rotation.x.toFixed(3)),hp:Math.round(this.hp),shield:Math.round(this.shield),kills:this.kills,deaths:this.deaths,team:this.myTeam},ts:Date.now()})}}pushHud(e){const t=P.getActiveLoadout(),i=this.getActiveWeaponId(),n=Gt(i),r=P.getWeaponStats(i),a=Math.max(0,Math.ceil(this.timeLimitSec-(e-this.startTimeMs-this.pausedAccumMs)/1e3)),o=this.shotsFired>0?Math.round(this.shotsHit/this.shotsFired*100):100,l=this.entities.find(f=>f.isBoss),c={};for(const f of si)c[f.id]=Math.max(0,Math.ceil(((this.abilityReadyAt[f.id]||0)-e)/1e3));const d=[];e<this.tempShieldUntil&&d.push("🛡️ SHIELD"),e<this.scannerUntil&&d.push("📡 SCANNER"),e<this.decoyUntil&&d.push("👤 DECOY"),e<this.overchargeEventUntil&&d.push("⚡ OVERCHARGE +35%"),e<this.empHazardUntil&&d.push("🌪️ ION STORM");let u=this.config.title;if(this.config.mission){const f=this.config.mission;u=f.bossId?f.objectiveText:`${f.objectiveText} (${this.kills}/${f.targetKills})`}else if(this.config.mode==="extraction")u=`EXTRACTION • DATA CORES ${this.extractionCores}/6`;else if(this.config.mode==="capture_core")u=`CAPTURE CORE • INTEGRITY ${Math.round(this.defenseCoreHp)} • ELIMS ${this.kills}/12`;else if(this.config.mode==="domination")u=`DOMINATION • SECTORS HELD • ELIMS ${this.kills}/12`;else if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="cyber_war"||this.config.mode==="alien_invasion")u=`WAVE ${this.wave} • ${this.entities.length} 3D HOSTILES`;else if(this.config.room)if(this.config.mode==="ffa"){const f=Array.from(this.playerScores.values()).sort((y,S)=>S.kills-y.kills)[0];u=f?`FFA • #1 ${f.username} (${f.kills}) • YOU: ${this.kills}`:`FFA • YOUR ELIMS: ${this.kills}`}else u=`${this.config.room.game_mode.toUpperCase()} • ALPHA ${this.scoreAlpha} - ${this.scoreOmega} OMEGA`;const h=this.arMode==="arcore_depth"?"3D ARCore + Depth":this.arMode==="arcore_planes"?"3D ARCore Planes":this.arMode==="estimated_vision"?"3D CameraX AR":"NON-AR FALLBACK",p=this.arMode==="practice_fallback"?"Non-AR (No Camera)":this.coverFrame&&this.coverFrame.centerCoverType!=="clear"?`Est. Cover: ${this.coverFrame.centerCoverType.replace(/_/g," ")}`:"Live Rear Camera",g=Math.cos(-this.camera.rotation.y),v=Math.sin(-this.camera.rotation.y),m=this.entities.map(f=>{const y=f.mesh.position.x*g-f.mesh.position.z*v,S=f.mesh.position.x*v+f.mesh.position.z*g;return{x:Math.max(-1,Math.min(1,y/14)),z:Math.max(-1,Math.min(1,S/18)),color:this.isFriendly(f)?"#10b981":f.isBoss?"#facc15":"#ff2e63",isBoss:f.isBoss}});this.onHudUpdate({hp:Math.round(this.hp),maxHp:this.maxHp,shield:Math.round(this.shield),maxShield:this.maxShield,ammo:this.ammoMap[this.activeSlot],maxAmmo:r.ammoCapacity,reloading:this.reloading,reloadProgress:this.reloading?Math.min(1,(e-this.reloadStartMs)/Math.max(1,this.reloadDurationMs)):0,weaponName:n.name,weaponId:i,activeSlot:this.activeSlot,slotNames:{primary:Gt(t.primary).name.split(" ")[0],secondary:Gt(t.secondary).name.split(" ")[0],special:Gt(t.special||t.primary).name.split(" ")[0]},kills:this.kills,deaths:this.deaths,accuracy:o,timeRemainingSec:a,objectiveBanner:u,dynamicEventBanner:e<this.dynamicEventUntil?this.dynamicEventBanner:void 0,wave:this.wave,scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega,defenseCoreHp:this.defenseCoreMaxHp>0?Math.round(this.defenseCoreHp):void 0,defenseCoreMaxHp:this.defenseCoreMaxHp>0?this.defenseCoreMaxHp:void 0,bossName:l?.name,bossHpPct:l?Math.round(l.hp/l.maxHp*100):void 0,bossShieldPct:l&&l.maxShield>0?Math.round(l.shield/l.maxShield*100):void 0,bossPhase:l?.bossPhase,abilityCooldowns:c,abilityCharges:{...this.abilityCharges},activeEffects:d,killFeed:this.killFeed,radarBlips:m,arModeLabel:h,coverStatus:p,cameraFailed:!this.cameraActive,calibrated:this.calibrated,paused:this.paused,pingMs:Ue.getPingMs(),fps:this.fpsCounter,hitMarker:e<this.hitMarkerUntil?this.hitMarkerPrecision?"precision":"normal":"none",damageFlash:e<this.damageFlashUntil,flashbangActive:e<this.flashbangUntil,spectator:!!this.config.spectator})}finishMatch(e){if(!this.running)return;this.stop(!0);const t=Math.max(1,Math.round((performance.now()-this.startTimeMs-this.pausedAccumMs)/1e3)),i=this.shotsFired>0?this.shotsHit/this.shotsFired*100:0;let n=0;e==="win"&&(n=1,i>=45&&this.hp>=this.maxHp*.4&&(n=2),i>=62&&this.hp>=this.maxHp*.7&&(n=3));const r=P.getProfile()?.id,a=Array.from(this.playerScores.values()).filter(o=>o.id!==r).sort((o,l)=>l.kills-o.kills);this.onMatchComplete({config:this.config,outcome:e,duration_seconds:t,kills:this.kills,deaths:this.deaths,shots_fired:this.shotsFired,shots_hit:this.shotsHit,precision_hits:this.precisionHits,damage_dealt:this.damageDealt,reloads_completed:this.reloadsCompleted,waves_cleared:this.config.mode==="solo"||this.config.mode==="drone_survival"?Math.max(0,this.wave-1):0,boss_defeated:this.bossDefeated,mission_stars:n,ar_mode:this.arMode,opponents:a})}}class ru{constructor(e,t,i){F(this,"renderer");F(this,"scene");F(this,"camera");F(this,"pivot");F(this,"energyMats",[]);F(this,"muzzleFlash");F(this,"finishMode","none");F(this,"recoil",0);F(this,"rotY",.65);F(this,"rotX",.12);F(this,"dragging",!1);F(this,"lastX",0);F(this,"lastY",0);F(this,"rafId",0);F(this,"running",!1);F(this,"canvas");F(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(120,e.width),i=Math.max(120,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()});F(this,"onDown",e=>{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY});F(this,"onMove",e=>{this.dragging&&(this.rotY+=(e.clientX-this.lastX)*.014,this.rotX=Math.max(-.6,Math.min(.6,this.rotX+(e.clientY-this.lastY)*.01)),this.lastX=e.clientX,this.lastY=e.clientY)});F(this,"onUp",()=>{this.dragging=!1});F(this,"animate",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.animate);const t=e*.001;if(this.dragging||(this.rotY+=.006),this.recoil=Math.max(0,this.recoil-.08),this.muzzleFlash.intensity=Math.max(0,this.muzzleFlash.intensity-.45),this.pivot.rotation.set(this.rotX-this.recoil*.14,this.rotY,0),this.pivot.position.z=this.recoil*.14,this.pivot.position.y=Math.sin(t*2.2)*.03,this.finishMode==="plasma_pulse"){const i=1.1+Math.sin(t*5.5)*.9;this.energyMats.forEach(n=>n.emissiveIntensity=i)}else if(this.finishMode==="solar_flux"){const i=t*.12%1;this.energyMats.forEach(n=>n.emissive.setHSL(.08+i*.12,1,.55))}this.renderer.render(this.scene,this.camera)});this.canvas=e,this.renderer=new ll({canvas:e,alpha:!0,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.toneMapping=Br,this.renderer.toneMappingExposure=1.3,this.scene=new el,this.camera=new Ot(38,1,.1,30),this.camera.position.set(0,.25,2.35),this.scene.add(new al(6583435,1.1));const n=new ps(61695,2.2);n.position.set(2.5,3,3),this.scene.add(n);const r=new ps(16436245,1.4);r.position.set(-2.5,-1,-2.5),this.scene.add(r),this.muzzleFlash=new rl(61695,0,5),this.scene.add(this.muzzleFlash);const a=new xe(new en(.9,.012,8,48),new xi({color:61695,transparent:!0,opacity:.35}));a.rotation.x=Math.PI/2,a.position.y=-.45,this.scene.add(a),this.pivot=new ri,this.scene.add(this.pivot),this.setWeapon(t,i),this.resize(),window.addEventListener("resize",this.resize),this.canvas.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),this.running=!0,this.animate(0)}setWeapon(e,t){for(;this.pivot.children.length>0;)this.pivot.remove(this.pivot.children[0]);const i=cl(e,t,!1);i.group.scale.setScalar(1.25),this.pivot.add(i.group),this.energyMats=i.energyMats,this.finishMode=t?.animatedFinish||"none",this.muzzleFlash.position.copy(i.muzzlePos),t?.energyColor&&(this.muzzleFlash.color=new Ae(t.energyColor))}triggerTestFire(){this.recoil=1,this.muzzleFlash.intensity=6}dispose(){this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),this.canvas.removeEventListener("pointerdown",this.onDown),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose()}}function W(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ie(s,e=3e3){document.querySelectorAll(".toast").forEach(i=>i.remove());const t=document.createElement("div");t.className="toast",t.textContent=s,document.body.appendChild(t),window.setTimeout(()=>t.remove(),e)}function qr(s){return wd.find(e=>e.id===s)?.emoji||"🦾"}function fi(s){const e=ss[s]||ss.common;return`<span class="pill" style="color:${e.color};background:${e.bg};border-color:${e.color};">${e.label}</span>`}function Wt(s,e=!0){const t=P.getProfile();return`
    <div class="top-bar">
      <div class="row">
        ${e?'<button class="btn btn-sm btn-ghost" data-nav="lobby">←</button>':""}
        <span class="top-bar-title">${W(s)}</span>
      </div>
      <div class="row">
        ${t?`<span class="pill pill-gold">🪙 ${t.coins}</span><span class="pill">LV ${t.level}</span>`:""}
      </div>
    </div>
  `}function jt(s){return`
    <nav class="bottom-nav">
      ${[{id:"lobby",icon:"🏰",label:"LOBBY"},{id:"play",icon:"⚡",label:"PLAY"},{id:"army",icon:"🔫",label:"ARMY"},{id:"factory",icon:"🏭",label:"FACTORY"},{id:"store",icon:"🛒",label:"STORE"}].map(t=>`
          <button class="nav-item ${s===t.id?"active":""}" data-nav="${t.id}">
            <span class="nav-icon">${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `).join("")}
    </nav>
  `}function Xt(){return'<div class="brand-footer"><span class="aaa-credit-gold" style="font-size:10px;letter-spacing:1.4px;">CREATED &amp; DESIGNED BY SARDAR MOBEEN</span><div class="aaa-studio-sub" style="font-size:9px;margin-top:2px;">A MOBEEN DIGITAL STUDIOS PRODUCTION</div></div>'}function zt(s,e){s.querySelectorAll("[data-nav]").forEach(t=>{t.addEventListener("click",()=>{Ct.playUiClick();const i=t.getAttribute("data-nav");i&&e(i)})})}function Vy(s,e){let t="secondary",i="viper_pistol",n=null;const r=()=>{n?.dispose(),n=null},a=()=>{r();const o=P.getProfile(),l=P.getState(),c=P.getActiveLoadout(),d=Gt(i),u=P.getWeaponStats(i),h=l.inventory.filter(g=>g.item_type==="primary"||g.item_type==="secondary").length,p=t==="primary"||t==="secondary";if(s.innerHTML=`
      <div class="screen">
        ${Wt("ARMY • 3D Arsenal")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="primary"?"active":""}" data-atab="primary">Primary</button>
            <button class="tab ${t==="secondary"?"active":""}" data-atab="secondary">Secondary</button>
            <button class="tab ${t==="tactical"?"active":""}" data-atab="tactical">Tactical</button>
            <button class="tab ${t==="grenade"?"active":""}" data-atab="grenade">Grenades</button>
            <button class="tab ${t==="character"?"active":""}" data-atab="character">Character</button>
            <button class="tab ${t==="loadouts"?"active":""}" data-atab="loadouts">Loadouts</button>
          </div>

          ${p?`
              <div class="card card-neon" style="padding:10px;">
                <div class="row-between" style="margin-bottom:4px;">
                  <div>
                    <b style="font-size:15px;color:${ss[d.rarity].color};">${W(d.name)}</b>
                    <span style="margin-left:6px;">${fi(d.rarity)}</span>
                  </div>
                  <button id="btn-test-fire-3d" class="btn btn-sm btn-danger" style="min-height:30px;">🔥 Test Fire 3D</button>
                </div>
                <div style="position:relative;height:185px;border-radius:12px;background:radial-gradient(circle,#122444 0%,#060b18 80%);overflow:hidden;border:1px solid rgba(0,240,255,0.22);">
                  <canvas id="army-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
                  <div style="position:absolute;bottom:6px;left:8px;font-size:10px;color:#94a3b8;">↔ Drag to rotate 360° 3D model</div>
                  <div style="position:absolute;bottom:6px;right:8px;font-size:10px;color:#00f0ff;">Collection: ${h}/${Nt.length}</div>
                </div>
                <div class="grid-3" style="margin-top:8px;">
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${u.damage}</div><div class="stat-lbl">Damage</div></div>
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${u.accuracyStat}%</div><div class="stat-lbl">Accuracy</div></div>
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${u.ammoCapacity} • ${(u.reloadMs/1e3).toFixed(1)}s</div><div class="stat-lbl">Cap / Reload</div></div>
                </div>
              </div>
            `:""}

          ${t==="primary"||t==="secondary"?Nt.filter(g=>g.slot===t).map(g=>{const v=P.isItemUnlocked(g.slot,g.id),m=P.getInventoryItem(g.slot,g.id),f=m?.upgrade_level||1,y=(g.slot==="primary"?c.primary:c.secondary)===g.id,S=ss[g.rarity];return`
                      <div class="card" style="border-color:${i===g.id?S.color:"rgba(148,163,184,0.16)"};">
                        <div class="row-between" data-preview-w="${g.id}" style="cursor:pointer;">
                          <div>
                            <div style="font-weight:900;font-size:15px;color:${S.color};">${W(g.name)}</div>
                            <div style="font-size:11px;color:#94a3b8;">${W(g.category)} • ${v?`Upgrade LV ${f}/5 • Mastery ${m?.mastery_xp||0} XP`:`Unlock LV ${g.unlockLevel} • 🪙 ${g.unlockCost}`}</div>
                          </div>
                          ${fi(g.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:6px 0 8px;">${W(g.description)}</div>
                        <div class="row wrap">
                          <button class="btn btn-sm btn-ghost" data-preview-w="${g.id}">👁️ 3D Inspect</button>
                          ${v?`
                            <button class="btn btn-sm ${y?"btn-primary":"btn-emerald"}" data-eq-w="${g.slot}:${g.id}">${y?"✓ Equipped":"Equip"}</button>
                            <button class="btn btn-sm btn-gold" data-upg-w="${g.id}" ${f>=5?"disabled":""}>⬆ Upgrade (${f*220}🪙)</button>
                            <button class="btn btn-sm btn-ghost" data-nav="factory">🏭 Customize</button>
                          `:`
                            <button class="btn btn-sm btn-gold" data-buy-w="${g.id}">🔓 Unlock (${g.unlockCost}🪙 • LV ${g.unlockLevel})</button>
                          `}
                        </div>
                      </div>
                    `}).join(""):t==="tactical"||t==="grenade"?si.filter(g=>g.kind===t).map(g=>{const v=P.isItemUnlocked(g.kind,g.id),m=(g.kind==="tactical"?c.tactical:c.grenade)===g.id;return`
                      <div class="card ${m?"card-neon":""}">
                        <div class="row-between">
                          <div style="font-weight:800;font-size:15px;color:${g.color};">${g.icon} ${W(g.name)}</div>
                          ${fi(g.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${W(g.description)}</div>
                        <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">Cooldown: ${g.cooldownSec}s • Duration: ${g.durationSec}s • Charges/Match: ${g.maxChargesPerMatch}</div>
                        ${v?`<button class="btn btn-sm ${m?"btn-primary":"btn-emerald"} btn-block" data-eq-eq="${g.kind}:${g.id}">${m?"✓ Equipped in Loadout":"Equip to Loadout"}</button>`:`<button class="btn btn-sm btn-gold btn-block" data-buy-eq="${g.id}">🔓 Unlock (${g.unlockCost}🪙)</button>`}
                      </div>
                    `}).join(""):t==="character"?`
                <div class="card">
                  <div class="card-title">🪖 3D Military Operators</div>
                  ${Lr.map(g=>{const v=g.unlockCost===0||P.isItemUnlocked("character",g.id),m=o.character_id===g.id;return`
                      <div class="card" style="background:rgba(6,11,24,0.85);border-color:${m?g.visorColor:"rgba(148,163,184,0.16)"};">
                        <div class="row-between">
                          <div><b style="color:${g.visorColor};">${W(g.name)}</b> <span style="font-size:11px;color:#94a3b8;">(${W(g.callsign)})</span></div>
                          ${fi(g.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${W(g.description)}</div>
                        <div style="font-size:11px;color:#34d399;margin-bottom:8px;">Perk: ${W(g.bonusText)}</div>
                        ${v?`<button class="btn btn-sm ${m?"btn-primary":"btn-ghost"} btn-block" data-eq-char="${g.id}">${m?"✓ Active 3D Character":"Select Operator"}</button>`:`<button class="btn btn-sm btn-gold btn-block" data-buy-char="${g.id}">🔓 Unlock (${g.unlockCost}🪙)</button>`}
                      </div>
                    `}).join("")}
                </div>
                <div class="card">
                  <div class="card-title">🤖 Companion Drones & Exosuit Upgrades</div>
                  <div class="grid-2" style="margin-bottom:10px;">
                    <div class="stat-box"><div class="stat-val">LV ${o.armor_level}/10</div><div class="stat-lbl">Armor Plating</div><button id="btn-arm-upg" class="btn btn-emerald btn-sm btn-block" style="margin-top:6px;">+${o.armor_level*200}🪙</button></div>
                    <div class="stat-box"><div class="stat-val">LV ${o.shield_level}/10</div><div class="stat-lbl">Energy Shield</div><button id="btn-shd-upg" class="btn btn-primary btn-sm btn-block" style="margin-top:6px;">+${o.shield_level*200}🪙</button></div>
                  </div>
                  ${Kn.map(g=>{const v=g.unlockCost===0||P.isItemUnlocked("companion",g.id),m=o.active_companion===g.id;return`
                      <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                        <div><b style="color:${g.color};">${W(g.name)}</b><div style="font-size:11px;color:#94a3b8;">${W(g.role)} • DMG ${g.damagePerShot} • Shield +${g.shieldRegenBonus}/s</div></div>
                        ${v?`<button class="btn btn-sm ${m?"btn-primary":"btn-ghost"}" data-eq-comp="${g.id}">${m?"✓ Active":"Deploy"}</button>`:`<button class="btn btn-sm btn-gold" data-buy-comp="${g.id}">${g.unlockCost}🪙</button>`}
                      </div>
                    `}).join("")}
                </div>
              `:`
                <div class="card card-neon">
                  <div class="card-title">🎒 Custom Combat Loadouts (3 Presets • 3 Weapon Slots)</div>
                  ${l.loadouts.map((g,v)=>`
                    <div class="card ${l.activeLoadoutIndex===v?"card-neon":""}" style="background:rgba(6,11,24,0.85);">
                      <div class="row-between">
                        <b>#${v+1} ${W(g.name)}</b>
                        <button class="btn btn-sm ${l.activeLoadoutIndex===v?"btn-primary":"btn-ghost"}" data-sel-lo="${v}">${l.activeLoadoutIndex===v?"✓ Active":"Select"}</button>
                      </div>
                      <div style="font-size:11px;color:#cbd5e1;margin-top:6px;line-height:1.6;">
                        1. Primary: <b>${W(Gt(g.primary).name)}</b> &bull; 2. Secondary: <b>${W(Gt(g.secondary).name)}</b><br/>
                        3. Special Slot: <b>${W(Gt(g.special||g.primary).name)}</b><br/>
                        Tactical: <b>${W(si.find(m=>m.id===g.tactical)?.name)}</b> &bull; Grenade: <b>${W(si.find(m=>m.id===g.grenade)?.name)}</b>
                      </div>
                    </div>
                  `).join("")}
                  <div class="field" style="margin-top:8px;">
                    <label>3rd Weapon Slot (Special / Heavy Backup for Active Loadout)</label>
                    <select class="select" id="sel-special-weapon">
                      ${Nt.filter(g=>P.isItemUnlocked(g.slot,g.id)).map(g=>`<option value="${g.id}" ${(c.special||c.primary)===g.id?"selected":""}>${W(g.name)} (${g.slot.toUpperCase()})</option>`).join("")}
                    </select>
                  </div>
                </div>
              `}
          ${Xt()}
        </div>
        ${jt("army")}
      </div>
    `,zt(s,g=>{r(),e.navigate(g)}),p){const g=s.querySelector("#army-3d-canvas");if(g)try{n=new ru(g,i,P.getWeaponCustomization(i))}catch{}s.querySelector("#btn-test-fire-3d")?.addEventListener("click",()=>{Ct.playWeaponFire(d.soundType),n?.triggerTestFire()})}s.querySelectorAll("[data-atab]").forEach(g=>g.addEventListener("click",()=>{t=g.getAttribute("data-atab"),t==="primary"&&(i=c.primary),t==="secondary"&&(i=c.secondary),a()})),s.querySelectorAll("[data-preview-w]").forEach(g=>g.addEventListener("click",()=>{i=g.getAttribute("data-preview-w"),a()})),s.querySelectorAll("[data-eq-w]").forEach(g=>g.addEventListener("click",()=>{const[v,m]=(g.getAttribute("data-eq-w")||"").split(":");P.updateActiveLoadout(v==="primary"?{primary:m}:{secondary:m}),ie("Weapon equipped to active loadout!"),a()})),s.querySelectorAll("[data-upg-w]").forEach(g=>g.addEventListener("click",async()=>{const v=await P.upgradeWeapon(g.getAttribute("data-upg-w"));ie(v.ok?"Weapon upgraded!":v.error||"Upgrade failed"),a()})),s.querySelectorAll("[data-buy-w]").forEach(g=>g.addEventListener("click",async()=>{const v=Nt.find(f=>f.id===g.getAttribute("data-buy-w"));if(!v)return;const m=await P.purchaseItem({type:v.slot,id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost,requiredLevel:v.unlockLevel});ie(m.ok?`${v.name} unlocked!`:m.error||"Locked"),a()})),s.querySelectorAll("[data-eq-eq]").forEach(g=>g.addEventListener("click",()=>{const[v,m]=(g.getAttribute("data-eq-eq")||"").split(":");P.updateActiveLoadout(v==="tactical"?{tactical:m}:{grenade:m}),ie("Equipment equipped!"),a()})),s.querySelectorAll("[data-buy-eq]").forEach(g=>g.addEventListener("click",async()=>{const v=si.find(f=>f.id===g.getAttribute("data-buy-eq"));if(!v)return;const m=await P.purchaseItem({type:v.kind,id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost});ie(m.ok?`${v.name} unlocked!`:m.error||"Insufficient coins"),a()})),s.querySelectorAll("[data-eq-char]").forEach(g=>g.addEventListener("click",async()=>{const v=g.getAttribute("data-eq-char");P.updateActiveLoadout({character:v}),await P.updateProfile({character_id:v}),ie("3D Character equipped!"),a()})),s.querySelectorAll("[data-buy-char]").forEach(g=>g.addEventListener("click",async()=>{const v=Lr.find(f=>f.id===g.getAttribute("data-buy-char"));if(!v)return;const m=await P.purchaseItem({type:"character",id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost});ie(m.ok?`${v.name} unlocked!`:m.error||"Insufficient coins"),a()})),s.querySelectorAll("[data-eq-comp]").forEach(g=>g.addEventListener("click",async()=>{await P.updateProfile({active_companion:g.getAttribute("data-eq-comp")}),ie("Companion drone deployed!"),a()})),s.querySelectorAll("[data-buy-comp]").forEach(g=>g.addEventListener("click",async()=>{const v=Kn.find(f=>f.id===g.getAttribute("data-buy-comp"));if(!v)return;const m=await P.purchaseItem({type:"companion",id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost});ie(m.ok?`${v.name} unlocked!`:m.error||"Insufficient coins"),a()})),s.querySelector("#btn-arm-upg")?.addEventListener("click",async()=>{const g=await P.upgradeSuit("armor");ie(g.ok?"Armor upgraded!":g.error||""),a()}),s.querySelector("#btn-shd-upg")?.addEventListener("click",async()=>{const g=await P.upgradeSuit("shield");ie(g.ok?"Shield upgraded!":g.error||""),a()}),s.querySelectorAll("[data-sel-lo]").forEach(g=>g.addEventListener("click",()=>{P.selectLoadout(Number(g.getAttribute("data-sel-lo"))),ie("Active loadout switched!"),a()})),s.querySelector("#sel-special-weapon")?.addEventListener("change",g=>{P.updateActiveLoadout({special:g.target.value}),ie("3rd Special weapon slot updated!"),a()})};return a(),r}function Gy(s,e){const t=Nt.filter(o=>P.isItemUnlocked(o.slot,o.id));let i=t[0]?.id||"viper_pistol",n=null;const r=()=>{n?.dispose(),n=null},a=()=>{r();const o=P.getProfile(),l=P.getWeaponCustomization(i),c=Gt(i);s.innerHTML=`
      <div class="screen">
        ${Wt("FACTORY • 3D Skin Workshop")}
        <div class="scroll-body">
          <div class="card card-neon" style="padding:10px;">
            <div class="row-between" style="margin-bottom:6px;">
              <select class="select" id="fac-weapon" style="flex:1;min-height:36px;">
                ${t.map(u=>`<option value="${u.id}" ${u.id===i?"selected":""}>${W(u.name)} (${u.slot.toUpperCase()})</option>`).join("")}
              </select>
              <button id="fac-fire" class="btn btn-sm btn-danger">🔥 Test</button>
            </div>
            <div style="height:200px;border-radius:12px;background:radial-gradient(circle,#162a4d 0%,#050915 80%);border:1px solid rgba(0,240,255,0.28);overflow:hidden;">
              <canvas id="factory-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🎨 Weapon Skins & Animated Energy Finishes</div>
            <div class="row wrap" style="margin-bottom:10px;">
              ${Ga.map(u=>{const h=u.cost===0||P.isItemUnlocked("weapon_skin",u.id);return`<button class="btn btn-sm ${l.skinId===u.id?"btn-primary":"btn-ghost"}" style="border-color:${u.energy};" data-fskin="${u.id}">${h?"":"🔒 "}${W(u.name)} ${h?"":`(${u.cost}🪙)`}</button>`}).join("")}
            </div>

            <div class="grid-2" style="margin-bottom:10px;">
              <div class="field"><label>Custom Chassis Colour</label><input type="color" id="fac-body-col" value="${l.primaryColor}" style="width:100%;height:38px;border-radius:8px;border:none;" /></div>
              <div class="field"><label>Energy Beam Colour</label><input type="color" id="fac-en-col" value="${l.energyColor}" style="width:100%;height:38px;border-radius:8px;border:none;" /></div>
            </div>

            <div class="field">
              <label>Animated Cosmetic Finish</label>
              <select class="select" id="fac-finish">
                <option value="none" ${l.animatedFinish==="none"?"selected":""}>Matte Military Alloy</option>
                <option value="plasma_pulse" ${l.animatedFinish==="plasma_pulse"?"selected":""}>Animated Plasma Pulse</option>
                <option value="holo_grid" ${l.animatedFinish==="holo_grid"?"selected":""}>Holographic Cyber Grid</option>
                <option value="solar_flux" ${l.animatedFinish==="solar_flux"?"selected":""}>Solar Flux Thermal Shift</option>
              </select>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🔧 3D Visual Attachments (180🪙 unlock)</div>
            <div class="row wrap">
              <button class="btn btn-sm ${l.optics?"btn-primary":"btn-ghost"}" data-fatt="optics">🔭 Holo Optics Scope ${l.optics?"✓":""}</button>
              <button class="btn btn-sm ${l.energyCore?"btn-primary":"btn-ghost"}" data-fatt="energyCore">🔋 Plasma Core Coil ${l.energyCore?"✓":""}</button>
              <button class="btn btn-sm ${l.coolingVent?"btn-primary":"btn-ghost"}" data-fatt="coolingVent">❄️ Cryo Cooling Vents ${l.coolingVent?"✓":""}</button>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🤖 Drone &amp; Character Cosmetics</div>
            <div class="row wrap" style="margin-bottom:8px;">
              ${qa.map(u=>{const h=u.cost===0||P.isItemUnlocked("drone_skin",u.id);return`<button class="btn btn-sm ${o.drone_skin===u.id?"btn-primary":"btn-ghost"}" style="border-color:${u.color};" data-dskin="${u.id}">${h?"":"🔒 "}Drone: ${W(u.name)}</button>`}).join("")}
            </div>
            <div class="row wrap" style="margin-bottom:10px;">
              ${Os.map(u=>{const h=u.cost===0||P.isItemUnlocked("skin",u.id);return`<button class="btn btn-sm ${o.armor_skin===u.id?"btn-emerald":"btn-ghost"}" style="border-color:${u.color};" data-askin="${u.id}">${h?"":"🔒 "}Armor: ${W(u.name)}</button>`}).join("")}
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Tactical Helmet</label>
                <select class="select" id="fac-helmet">
                  <option value="vanguard_visor" ${(o.helmet_skin||"vanguard_visor")==="vanguard_visor"?"selected":""}>Vanguard Visor</option>
                  <option value="recon_optic" ${o.helmet_skin==="recon_optic"?"selected":""}>Recon Optic Hood</option>
                  <option value="titan_helm" ${o.helmet_skin==="titan_helm"?"selected":""}>Titan Assault Helm</option>
                  <option value="apex_gold_helm" ${o.helmet_skin==="apex_gold_helm"?"selected":""}>Apex Gold Crest</option>
                </select>
              </div>
              <div class="field">
                <label>Combat Gloves</label>
                <select class="select" id="fac-gloves">
                  <option value="carbon_grip" ${(o.gloves_skin||"carbon_grip")==="carbon_grip"?"selected":""}>Carbon Tactical Grip</option>
                  <option value="plasma_knuckle" ${o.gloves_skin==="plasma_knuckle"?"selected":""}>Plasma Knuckle</option>
                  <option value="stealth_weave" ${o.gloves_skin==="stealth_weave"?"selected":""}>Stealth Weave</option>
                  <option value="gold_command" ${o.gloves_skin==="gold_command"?"selected":""}>Gold Command</option>
                </select>
              </div>
              <div class="field">
                <label>Commander Emblem</label>
                <select class="select" id="fac-emblem">
                  <option value="strike_crest" ${(o.emblem||"strike_crest")==="strike_crest"?"selected":""}>⚡ Strike Crest</option>
                  <option value="cyber_falcon" ${o.emblem==="cyber_falcon"?"selected":""}>🦅 Cyber Falcon</option>
                  <option value="omega_skull" ${o.emblem==="omega_skull"?"selected":""}>👑 Omega Crown</option>
                  <option value="titan_shield" ${o.emblem==="titan_shield"?"selected":""}>🛡️ Titan Shield</option>
                </select>
              </div>
              <div class="field">
                <label>Lobby Banner</label>
                <select class="select" id="fac-banner">
                  <option value="neon_vanguard" ${(o.banner||"neon_vanguard")==="neon_vanguard"?"selected":""}>Neon Vanguard</option>
                  <option value="solar_citadel" ${o.banner==="solar_citadel"?"selected":""}>Solar Citadel</option>
                  <option value="obsidian_ops" ${o.banner==="obsidian_ops"?"selected":""}>Obsidian Ops</option>
                  <option value="gold_dynasty" ${o.banner==="gold_dynasty"?"selected":""}>Gold Dynasty</option>
                </select>
              </div>
            </div>
          </div>

          <div class="card" style="opacity:0.78;">
            <div class="card-title"><span>🧪 Future Workshop Modules</span><span class="pill pill-gold">UPCOMING</span></div>
            <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
              • <b>Custom Decal Layer Painter</b> — UPCOMING (Season 2)<br/>
              • <b>Physics Weapon Charms & Kill-Counter Holograms</b> — UPCOMING (Season 2)
            </div>
          </div>
          ${Xt()}
        </div>
        ${jt("factory")}
      </div>
    `,zt(s,u=>{r(),e.navigate(u)});const d=s.querySelector("#factory-3d-canvas");if(d)try{n=new ru(d,i,l)}catch{}s.querySelector("#fac-weapon")?.addEventListener("change",u=>{i=u.target.value,a()}),s.querySelector("#fac-fire")?.addEventListener("click",()=>{Ct.playWeaponFire(c.soundType),n?.triggerTestFire()}),s.querySelector("#fac-body-col")?.addEventListener("change",async u=>{await P.saveWeaponCustomization(i,{primaryColor:u.target.value}),a()}),s.querySelector("#fac-en-col")?.addEventListener("change",async u=>{await P.saveWeaponCustomization(i,{energyColor:u.target.value}),a()}),s.querySelector("#fac-finish")?.addEventListener("change",async u=>{await P.saveWeaponCustomization(i,{animatedFinish:u.target.value}),ie("Animated finish applied!"),a()}),s.querySelectorAll("[data-fskin]").forEach(u=>u.addEventListener("click",async()=>{const h=Ga.find(p=>p.id===u.getAttribute("data-fskin"));if(h){if(h.cost>0&&!P.isItemUnlocked("weapon_skin",h.id)){const p=await P.purchaseItem({type:"weapon_skin",id:h.id,name:h.name,rarity:h.rarity,cost:h.cost});if(!p.ok)return ie(p.error||"Insufficient coins")}await P.saveWeaponCustomization(i,{skinId:h.id,primaryColor:h.body,energyColor:h.energy,animatedFinish:h.finish}),ie(`${h.name} skin equipped!`),a()}})),s.querySelectorAll("[data-fatt]").forEach(u=>u.addEventListener("click",async()=>{const h=u.getAttribute("data-fatt"),p=!!l[h];if(!p){const g=P.getProfile();if(g.coins<180)return ie("Need 180 coins to install attachment");await P.updateProfile({coins:g.coins-180})}await P.saveWeaponCustomization(i,{[h]:!p}),ie(p?"Attachment removed":"3D Attachment installed!"),a()})),s.querySelectorAll("[data-dskin]").forEach(u=>u.addEventListener("click",async()=>{const h=qa.find(p=>p.id===u.getAttribute("data-dskin"));if(h){if(h.cost>0&&!P.isItemUnlocked("drone_skin",h.id)){const p=await P.purchaseItem({type:"drone_skin",id:h.id,name:h.name,rarity:h.rarity,cost:h.cost});if(!p.ok)return ie(p.error||"Need more coins")}await P.updateProfile({drone_skin:h.id}),ie(`Drone skin ${h.name} applied!`),a()}})),s.querySelectorAll("[data-askin]").forEach(u=>u.addEventListener("click",async()=>{const h=Os.find(p=>p.id===u.getAttribute("data-askin"));if(h){if(h.cost>0&&!P.isItemUnlocked("skin",h.id)){const p=await P.purchaseItem({type:"skin",id:h.id,name:h.name,rarity:h.rarity,cost:h.cost});if(!p.ok)return ie(p.error||"Need more coins")}await P.updateProfile({armor_skin:h.id}),ie(`Armor skin ${h.name} applied!`),a()}})),s.querySelectorAll("#fac-helmet,#fac-gloves,#fac-emblem,#fac-banner").forEach(u=>u.addEventListener("change",async()=>{await P.updateProfile({helmet_skin:s.querySelector("#fac-helmet").value,gloves_skin:s.querySelector("#fac-gloves").value,emblem:s.querySelector("#fac-emblem").value,banner:s.querySelector("#fac-banner").value}),ie("Operator gear customization saved!")}))};return a(),r}function qy(s,e){let t="featured";const i=()=>{const n=P.getProfile(),r=P.getState(),a=new Date().toISOString().slice(0,10),o=n.last_daily_claim_date===a;s.innerHTML=`
      <div class="screen">
        ${Wt("Armory Store & Economy")}
        <div class="scroll-body">
          <div class="hero-card" style="padding:12px 14px;">
            <div class="row-between">
              <div>
                <div style="font-weight:900;color:#facc15;">🎁 DAILY LOGIN REWARD (Day ${n.daily_login_streak})</div>
                <div style="font-size:11px;color:#cbd5e1;">Earn free Arena Coins daily + from every AR match & mission!</div>
              </div>
              <button id="btn-daily-claim" class="btn btn-gold btn-sm" ${o?"disabled":""}>${o?"✓ Claimed":`Claim +${150+Math.min(6,n.daily_login_streak)*50}🪙`}</button>
            </div>
          </div>

          <div class="tabs">
            <button class="tab ${t==="featured"?"active":""}" data-st="featured">Bundles</button>
            <button class="tab ${t==="weapons"?"active":""}" data-st="weapons">Pistols & Rifles</button>
            <button class="tab ${t==="tactical"?"active":""}" data-st="tactical">Tactical</button>
            <button class="tab ${t==="skins"?"active":""}" data-st="skins">Skins & Drones</button>
            <button class="tab ${t==="history"?"active":""}" data-st="history">History</button>
          </div>

          ${t==="featured"?`
                ${Sd.map(l=>`
                  <div class="card card-neon">
                    <div class="row-between"><b>${W(l.name)}</b>${fi(l.rarity)}</div>
                    <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${W(l.description)}</div>
                    <div class="row-between">
                      <div><s style="color:#64748b;font-size:11px;">${l.originalCost}🪙</s> <b style="color:#facc15;font-size:15px;">${l.cost} 🪙</b></div>
                      <button class="btn btn-gold btn-sm" data-buy-bundle="${l.id}">Buy Bundle</button>
                    </div>
                  </div>
                `).join("")}
                <div class="card">
                  <div class="card-title">💳 Premium Currency Notice</div>
                  <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
                    All core weapons (including Viper Pistol, Gaper, Onyx, and primaries), tactical devices, skins, and the Season 1 Battle Pass are 100% earnable using gameplay Coins. Real-money IAP is disabled until Google Play Billing is configured.
                  </div>
                </div>
              `:t==="weapons"?Nt.filter(l=>l.unlockCost>0).map(l=>{const c=P.isItemUnlocked(l.slot,l.id);return`
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;color:${ss[l.rarity].color};">${W(l.name)} ${fi(l.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${l.slot.toUpperCase()} • DMG ${l.damage} • ACC ${l.accuracyStat}% • Req LV ${l.unlockLevel}</div>
                        </div>
                        ${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="${l.slot}:${l.id}:${l.unlockCost}:${l.rarity}:${l.unlockLevel}:${W(l.name)}">${l.unlockCost}🪙</button>`}
                      </div>
                    `}).join(""):t==="tactical"?si.filter(l=>l.unlockCost>0).map(l=>{const c=P.isItemUnlocked(l.kind,l.id);return`
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;">${l.icon} ${W(l.name)} ${fi(l.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${W(l.description)}</div>
                        </div>
                        ${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="${l.kind}:${l.id}:${l.unlockCost}:${l.rarity}:1:${W(l.name)}">${l.unlockCost}🪙</button>`}
                      </div>
                    `}).join(""):t==="skins"?`
                ${Ga.filter(l=>l.cost>0).map(l=>{const c=P.isItemUnlocked("weapon_skin",l.id);return`<div class="card row-between"><div><b style="color:${l.energy};">${W(l.name)}</b> (Weapon Skin) ${fi(l.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="weapon_skin:${l.id}:${l.cost}:${l.rarity}:1:${W(l.name)}">${l.cost}🪙</button>`}</div>`}).join("")}
                ${Os.filter(l=>l.cost>0).map(l=>{const c=P.isItemUnlocked("skin",l.id);return`<div class="card row-between"><div><b style="color:${l.color};">${W(l.name)}</b> (Armor Skin) ${fi(l.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="skin:${l.id}:${l.cost}:${l.rarity}:1:${W(l.name)}">${l.cost}🪙</button>`}</div>`}).join("")}
                ${qa.filter(l=>l.cost>0).map(l=>{const c=P.isItemUnlocked("drone_skin",l.id);return`<div class="card row-between"><div><b style="color:${l.color};">${W(l.name)}</b> (Drone Cosmetic) ${fi(l.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="drone_skin:${l.id}:${l.cost}:${l.rarity}:1:${W(l.name)}">${l.cost}🪙</button>`}</div>`}).join("")}
              `:`
                <div class="card">
                  <div class="card-title">🧾 Transaction History</div>
                  ${r.transactions.length>0?r.transactions.map(l=>`<div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                              <div><b>${W(l.item_name)}</b><div style="font-size:10px;color:#94a3b8;">${new Date(l.created_at).toLocaleString()}</div></div>
                              <span style="color:${l.coins_earned>0?"#10b981":"#facc15"};font-weight:800;">${l.coins_earned>0?`+${l.coins_earned}`:`-${l.coins_spent}`}🪙</span>
                            </div>`).join(""):'<div class="empty-state">No store transactions yet.</div>'}
                </div>
              `}
          ${Xt()}
        </div>
        ${jt("store")}
      </div>
    `,zt(s,e.navigate),s.querySelectorAll("[data-st]").forEach(l=>l.addEventListener("click",()=>{t=l.getAttribute("data-st"),i()})),s.querySelector("#btn-daily-claim")?.addEventListener("click",async()=>{const l=await P.claimDailyLoginReward();ie(l.ok?`Claimed +${l.coins} Arena Coins!`:l.error||"Already claimed"),i()}),s.querySelectorAll("[data-buy-bundle]").forEach(l=>l.addEventListener("click",async()=>{if(!window.confirm("Confirm bundle purchase with your Arena Coins?"))return;const c=await P.purchaseBundle(l.getAttribute("data-buy-bundle")||"");ie(c.ok?"Bundle unlocked & added to your Army!":c.error||"Purchase failed"),i()})),s.querySelectorAll("[data-st-buy]").forEach(l=>l.addEventListener("click",async()=>{const[c,d,u,h,p,g]=(l.getAttribute("data-st-buy")||"").split(":");if(!window.confirm(`Purchase ${g} for ${u} Arena Coins?`))return;const v=await P.purchaseItem({type:c,id:d,name:g,rarity:h,cost:Number(u),requiredLevel:Number(p)});ie(v.ok?`Purchased ${g}!`:v.error||"Purchase failed"),i()}))};i()}function Wy(s,e){const t=()=>{const i=P.getProfile(),n=P.getState(),r=Math.round(i.battle_pass_xp%450/450*100);s.innerHTML=`
      <div class="screen">
        ${Wt("Season 1 Battle Pass (FREE)")}
        <div class="scroll-body">
          <div class="hero-card">
            <div class="row-between"><span class="pill pill-emerald">100% FREE TRACK</span><span class="pill pill-gold">Tier ${i.battle_pass_tier} / 15</span></div>
            <h3 style="margin:6px 0 4px;">SEASON 1: CYBER VANGUARD</h3>
            <div class="bar-track" style="margin:8px 0 4px;"><div class="bar-fill bar-fill-gold" style="width:${r}%"></div></div>
            <div style="font-size:11px;color:#cbd5e1;">Pass XP: ${i.battle_pass_xp} • Next Tier at ${i.battle_pass_tier*450} XP</div>
          </div>

          <div class="card">
            <div class="card-title">🎁 Milestone Rewards (Unlock Onyx Pistol at Tier 7!)</div>
            ${Md.map(a=>{const o=i.battle_pass_tier>=a.tier,l=n.claimedBattlePassTiers.includes(a.tier);return`
                <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                  <div>
                    <span class="pill" style="margin-right:6px;">T${a.tier}</span>
                    <b>${a.icon} ${W(a.title)}</b> ${fi(a.rarity)}
                  </div>
                  ${l?'<span class="pill pill-emerald">✓ Claimed</span>':o?`<button class="btn btn-gold btn-sm" data-bp-claim="${a.tier}">Claim</button>`:`<span style="font-size:11px;color:#64748b;">🔒 T${a.tier}</span>`}
                </div>
              `}).join("")}
          </div>

          <div class="card">
            <div class="card-title">📋 Daily, Weekly & Collection Missions</div>
            ${n.challenges.map(a=>{const o=a.progress>=a.target&&!a.claimed;return`
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <b>${W(a.title)}</b> <span style="font-size:10px;color:#94a3b8;">(${a.progress}/${a.target})</span>
                      <div style="font-size:11px;color:#94a3b8;">${W(a.description)}</div>
                    </div>
                    ${a.claimed?'<span class="pill pill-emerald">Done</span>':o?`<button class="btn btn-gold btn-sm" data-ch-claim="${a.id}">+${a.coinReward}🪙</button>`:`<span class="pill">+${a.xpReward} XP</span>`}
                  </div>
                `}).join("")}
          </div>
          ${Xt()}
        </div>
        ${jt("lobby")}
      </div>
    `,zt(s,e.navigate),s.querySelectorAll("[data-bp-claim]").forEach(a=>a.addEventListener("click",async()=>{const o=await P.claimBattlePassTier(Number(a.getAttribute("data-bp-claim")));ie(o.ok?o.message||"Claimed!":o.error||"Locked"),t()})),s.querySelectorAll("[data-ch-claim]").forEach(a=>a.addEventListener("click",()=>{const o=P.claimChallenge(a.getAttribute("data-ch-claim")||"");ie(o.ok?"Challenge reward claimed!":o.error||""),t()}))};t()}function jy(s,e,t){const i=P.getSettings(),n=P.getActiveLoadout(),r=si.find(m=>m.id===n.tactical)||si[3],a=si.find(m=>m.id===n.grenade)||si[0];s.innerHTML=`
    <div class="battle-root">
      <canvas id="ar-canvas"></canvas>

      <!-- Center Tactical Crosshair & Hitmarker -->
      <div id="hud-crosshair" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;z-index:4;">
        <svg width="48" height="48" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="11" fill="none" stroke="${i.crosshairColor}" stroke-width="1.8" opacity="0.85"/>
          <line x1="24" y1="6" x2="24" y2="15" stroke="${i.crosshairColor}" stroke-width="2"/>
          <line x1="24" y1="33" x2="24" y2="42" stroke="${i.crosshairColor}" stroke-width="2"/>
          <line x1="6" y1="24" x2="15" y2="24" stroke="${i.crosshairColor}" stroke-width="2"/>
          <line x1="33" y1="24" x2="42" y2="24" stroke="${i.crosshairColor}" stroke-width="2"/>
          <circle cx="24" cy="24" r="2.2" fill="${i.crosshairColor}"/>
          <g id="hud-hitx" opacity="0">
            <line x1="15" y1="15" x2="20" y2="20" stroke="#facc15" stroke-width="2.6"/>
            <line x1="33" y1="15" x2="28" y2="20" stroke="#facc15" stroke-width="2.6"/>
            <line x1="15" y1="33" x2="20" y2="28" stroke="#facc15" stroke-width="2.6"/>
            <line x1="33" y1="33" x2="28" y2="28" stroke="#facc15" stroke-width="2.6"/>
          </g>
        </svg>
      </div>

      <!-- Screen Damage / Flashbang Overlay -->
      <div id="hud-vignette" style="position:absolute;inset:0;pointer-events:none;z-index:3;transition:box-shadow 0.12s,background 0.12s;"></div>

      <div class="hud-layer" style="z-index:5;opacity:${i.hudOpacity};">
        <div class="hud-top">
          <div class="hud-pill-bar">
            <div style="font-size:11px;font-weight:900;color:#00f0ff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" id="hud-obj">${W(e.title)}</div>
            <div class="row" style="gap:5px;flex-shrink:0;">
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-cal" style="min-height:26px;padding:2px 7px;font-size:10px;">🧭 AR</button>
              <span class="pill" id="hud-timer">03:00</span>
              <button class="btn btn-sm btn-gold hud-interactive" id="hud-pause" style="min-height:26px;padding:2px 8px;font-size:10px;">⏸ PAUSE</button>
            </div>
          </div>

          <div class="row-between" style="font-size:10px;padding:0 4px;align-items:flex-start;">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div class="row" style="gap:4px;">
                <span class="pill" id="hud-ar-mode">3D AR Initializing...</span>
                <span class="pill pill-gold" id="hud-cover">Scanning...</span>
                <span class="pill" id="hud-net">60 FPS</span>
              </div>
              <div id="hud-cam-fallback" class="row hud-interactive" style="display:none;gap:6px;align-items:center;">
                <span class="pill pill-magenta" style="font-size:10px;">⚠️ NON-AR PRACTICE FALLBACK (CAMERA OFF)</span>
                <button id="btn-retry-cam" class="btn btn-sm btn-emerald" style="min-height:24px;padding:2px 8px;font-size:10px;">📷 Enable Camera</button>
              </div>
              <div id="hud-event-banner" class="pill pill-magenta" style="display:none;font-weight:900;width:fit-content;"></div>
              <div id="hud-killfeed" style="font-size:11px;color:#e2e8f0;text-shadow:0 1px 4px #000;padding:0 2px;"></div>
            </div>

            <!-- Live 2D Tactical Radar Mini-Map -->
            <div class="radar-box" id="hud-radar" aria-label="Tactical Radar">
              <div style="position:absolute;left:50%;top:50%;width:6px;height:6px;border-radius:50%;background:#00f0ff;transform:translate(-50%,-50%);box-shadow:0 0 8px #00f0ff;"></div>
              <div id="hud-radar-blips" style="position:absolute;inset:0;"></div>
            </div>
          </div>

          <div id="hud-boss-bar" style="display:none;" class="hud-pill-bar">
            <div style="width:100%;">
              <div class="row-between" style="font-size:11px;font-weight:900;color:#ff2e63;margin-bottom:3px;">
                <span id="hud-boss-name">BOSS</span><span id="hud-boss-phase">PHASE 1/3</span>
              </div>
              <div class="bar-track" style="height:7px;margin-bottom:3px;"><div class="bar-fill bar-fill-danger" id="hud-boss-hp" style="width:100%"></div></div>
              <div class="bar-track" style="height:4px;"><div class="bar-fill" id="hud-boss-shd" style="width:100%"></div></div>
            </div>
          </div>
        </div>

        <div class="hud-bottom">
          <div id="hud-effects" class="row wrap" style="justify-content:center;"></div>
          <div class="hud-pill-bar">
            <div style="flex:1;">
              <div class="row-between" style="font-size:11px;margin-bottom:3px;">
                <span>❤️ HP <b id="hud-hp">100</b></span>
                <span>🛡️ SHD <b id="hud-shd">60</b></span>
                <span id="hud-team-score" style="display:none;color:#facc15;font-weight:800;">A:0 - O:0</span>
                <span>🎯 <b id="hud-acc">100%</b> &bull; K:<b id="hud-kills">0</b></span>
              </div>
              <div class="bar-track" style="height:6px;margin-bottom:3px;"><div class="bar-fill bar-fill-hp" id="hud-hp-bar" style="width:100%"></div></div>
              <div class="bar-track" style="height:5px;"><div class="bar-fill" id="hud-shd-bar" style="width:100%"></div></div>
            </div>
          </div>

          <div class="hud-controls ${i.leftHanded?"left-handed":""}">
            <div class="hud-interactive" style="display:flex;flex-direction:column;gap:5px;">
              <!-- 3-Weapon-Slot Tactical Switcher -->
              <div class="row" style="gap:4px;">
                <button class="slot-pill active" id="slot-primary" data-wslot="primary">1: PRI</button>
                <button class="slot-pill" id="slot-secondary" data-wslot="secondary">2: SEC</button>
                <button class="slot-pill" id="slot-special" data-wslot="special">3: SPC</button>
              </div>
              <div class="row">
                <button class="ability-btn" data-ab="${r.id}" title="${W(r.name)}">
                  <span>${r.icon}</span>
                  <span style="font-size:9px;color:#00f0ff;" id="ab-ch-${r.id}">x${r.maxChargesPerMatch}</span>
                  <span class="ability-cd" id="ab-cd-${r.id}" style="display:none;">0</span>
                </button>
                <button class="ability-btn" data-ab="${a.id}" title="${W(a.name)}">
                  <span>${a.icon}</span>
                  <span style="font-size:9px;color:#facc15;" id="ab-ch-${a.id}">x${a.maxChargesPerMatch}</span>
                  <span class="ability-cd" id="ab-cd-${a.id}" style="display:none;">0</span>
                </button>
                <button class="btn btn-sm btn-ghost" id="hud-swap" style="min-height:42px;padding:4px 8px;">🔄</button>
                <button class="btn btn-sm btn-gold" id="hud-reload" style="min-height:42px;padding:4px 8px;">🔋</button>
              </div>
              <div style="font-size:11px;font-weight:800;color:#00f0ff;text-shadow:0 1px 4px #000;" id="hud-ammo">30 / 30</div>
            </div>

            ${e.spectator?'<div class="pill pill-gold hud-interactive" style="padding:10px 14px;">👁️ SPECTATOR</div>':'<button class="fire-btn hud-interactive" id="hud-fire">FIRE</button>'}
          </div>
        </div>
      </div>

      <!-- Fullscreen Pause Menu Overlay with Resume & Quit Confirmation -->
      <div id="hud-pause-modal" style="display:none;position:absolute;inset:0;z-index:20;background:rgba(4,8,20,0.86);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:18px;">
        <div class="card card-neon" style="width:100%;max-width:340px;text-align:center;">
          <div class="aaa-subtitle" style="font-size:10px;">COMBAT SUSPENDED</div>
          <h3 style="margin:4px 0 12px;color:#00f0ff;">MATCH PAUSED</h3>
          <div id="pause-main-actions" style="display:flex;flex-direction:column;gap:8px;">
            <button id="btn-pause-resume" class="btn btn-primary btn-block">▶ Resume Combat</button>
            <button id="btn-pause-cal" class="btn btn-ghost btn-block btn-sm">🧭 Re-Calibrate AR Horizon</button>
            <button id="btn-pause-mute" class="btn btn-ghost btn-block btn-sm">🔊 Toggle Audio Mute</button>
            <button id="btn-pause-quit-ask" class="btn btn-danger btn-block btn-sm">🚪 End &amp; Quit Match</button>
          </div>
          <div id="pause-quit-confirm" style="display:none;flex-direction:column;gap:8px;">
            <div style="font-size:12px;color:#fca5a5;margin-bottom:4px;">Confirm ending this match now? Progress &amp; stats earned so far will be recorded.</div>
            <div class="row">
              <button id="btn-quit-cancel" class="btn btn-ghost btn-sm" style="flex:1;">Cancel</button>
              <button id="btn-quit-confirm" class="btn btn-danger btn-sm" style="flex:1;">Confirm Quit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;const o=s.querySelector("#ar-canvas"),l=new Hy(o,e,m=>{const f=Math.floor(m.timeRemainingSec/60),y=String(m.timeRemainingSec%60).padStart(2,"0"),S=(G,z)=>{const Q=s.querySelector(`#${G}`);Q&&(Q.textContent=z)};S("hud-obj",m.objectiveBanner),S("hud-timer",`${f}:${y}`),S("hud-ar-mode",m.arModeLabel),S("hud-cover",m.coverStatus),S("hud-net",`${m.fps} FPS${m.pingMs>0?` • ${m.pingMs}ms`:""}`),S("hud-hp",`${m.hp}/${m.maxHp}`),S("hud-shd",`${m.shield}/${m.maxShield}`),S("hud-acc",`${m.accuracy}%`),S("hud-kills",String(m.kills)),S("hud-ammo",m.reloading?`${m.weaponName} • RELOAD ${Math.round(m.reloadProgress*100)}%`:`${m.weaponName} • ${m.ammo}/${m.maxAmmo}`);const _=s.querySelector("#hud-team-score");_&&(e.room||m.scoreAlpha>0||m.scoreOmega>0?(_.style.display="inline",_.textContent=`A:${m.scoreAlpha} - O:${m.scoreOmega}`):_.style.display="none"),["primary","secondary","special"].forEach((G,z)=>{const Q=s.querySelector(`#slot-${G}`);Q&&(Q.classList.toggle("active",m.activeSlot===G),Q.textContent=`${z+1}: ${m.slotNames[G].split(" ")[0]}`)});const R=s.querySelector("#hud-cam-fallback");R&&(R.style.display=m.cameraFailed?"flex":"none");const E=s.querySelector("#hud-event-banner");E&&(m.dynamicEventBanner?(E.style.display="inline-flex",E.textContent=`⚡ ${m.dynamicEventBanner}`):E.style.display="none");const T=s.querySelector("#hud-radar-blips");T&&(T.innerHTML=m.radarBlips.map(G=>{const z=Math.max(8,Math.min(92,50+G.x*42)),Q=Math.max(8,Math.min(92,50+G.z*42)),j=G.isBoss?8:5;return`<span style="position:absolute;left:${z.toFixed(1)}%;top:${Q.toFixed(1)}%;width:${j}px;height:${j}px;border-radius:50%;background:${G.color};transform:translate(-50%,-50%);box-shadow:0 0 6px ${G.color};"></span>`}).join(""));const C=s.querySelector("#hud-hp-bar");C&&(C.style.width=`${Math.round(m.hp/Math.max(1,m.maxHp)*100)}%`);const M=s.querySelector("#hud-shd-bar");M&&(M.style.width=`${Math.round(m.shield/Math.max(1,m.maxShield)*100)}%`);const x=s.querySelector("#hud-hitx");x&&x.setAttribute("opacity",m.hitMarker==="none"?"0":"1");const L=s.querySelector("#hud-vignette");L&&(L.style.boxShadow=m.damageFlash?"inset 0 0 65px rgba(255,46,99,0.75)":"none",L.style.background=m.flashbangActive?"rgba(255,255,255,0.45)":"transparent");const H=s.querySelector("#hud-boss-bar");if(H)if(m.bossName){H.style.display="flex",S("hud-boss-name",`👑 ${m.bossName}`),S("hud-boss-phase",`PHASE ${m.bossPhase||1}/3`);const G=s.querySelector("#hud-boss-hp");G&&(G.style.width=`${m.bossHpPct??0}%`);const z=s.querySelector("#hud-boss-shd");z&&(z.style.width=`${m.bossShieldPct??0}%`)}else H.style.display="none";const B=s.querySelector("#hud-killfeed");B&&(B.innerHTML=m.killFeed.map(G=>`<div>${W(G)}</div>`).join(""));const k=s.querySelector("#hud-effects");k&&(k.innerHTML=m.activeEffects.map(G=>`<span class="pill">${W(G)}</span>`).join(""));for(const G of[r.id,a.id]){const z=s.querySelector(`#ab-cd-${G}`),Q=m.abilityCooldowns[G]||0;z&&(z.style.display=Q>0?"flex":"none",z.textContent=`${Q}s`),S(`ab-ch-${G}`,`x${m.abilityCharges[G]??0}`)}},t);l.start();const c=s.querySelector("#hud-fire");c?.addEventListener("pointerdown",m=>{m.preventDefault(),l.setFiringHeld(!0)}),c?.addEventListener("pointerup",()=>l.setFiringHeld(!1)),c?.addEventListener("pointercancel",()=>l.setFiringHeld(!1)),c?.addEventListener("pointerleave",()=>l.setFiringHeld(!1)),s.querySelector("#hud-reload")?.addEventListener("click",()=>l.triggerReload()),s.querySelector("#hud-swap")?.addEventListener("click",()=>l.swapWeapon()),s.querySelectorAll("[data-wslot]").forEach(m=>m.addEventListener("click",()=>l.selectWeaponSlot(m.getAttribute("data-wslot")))),s.querySelector("#hud-cal")?.addEventListener("click",()=>{l.calibrateRoom(),ie("AR Horizon Calibrated!")}),s.querySelector("#btn-retry-cam")?.addEventListener("click",async()=>{const m=await l.retryCamera();ie(m?"Live Rear Camera AR Activated!":"Camera permission denied — staying in Non-AR Fallback.")}),s.querySelectorAll("[data-ab]").forEach(m=>m.addEventListener("click",()=>l.triggerAbility(m.getAttribute("data-ab"))));const d=s.querySelector("#hud-pause-modal"),u=s.querySelector("#pause-main-actions"),h=s.querySelector("#pause-quit-confirm");let p=i.masterVolume===0;const g=()=>{l.setPaused(!0),d&&(d.style.display="flex"),u&&(u.style.display="flex"),h&&(h.style.display="none")},v=()=>{d&&(d.style.display="none"),l.setPaused(!1)};return s.querySelector("#hud-pause")?.addEventListener("click",g),s.querySelector("#btn-pause-resume")?.addEventListener("click",v),s.querySelector("#btn-pause-cal")?.addEventListener("click",()=>{l.calibrateRoom(),ie("AR Horizon Calibrated!"),v()}),s.querySelector("#btn-pause-mute")?.addEventListener("click",()=>{p=!p,Ct.configure(p?0:i.masterVolume||.85,i.sfxVolume,i.musicVolume),ie(p?"Audio Muted":"Audio Unmuted")}),s.querySelector("#btn-pause-quit-ask")?.addEventListener("click",()=>{u&&(u.style.display="none"),h&&(h.style.display="flex")}),s.querySelector("#btn-quit-cancel")?.addEventListener("click",()=>{h&&(h.style.display="none"),u&&(u.style.display="flex")}),s.querySelector("#btn-quit-confirm")?.addEventListener("click",()=>{d&&(d.style.display="none"),l.setPaused(!1),l.finishEarly()}),l}class au{constructor(e,t){F(this,"renderer");F(this,"scene");F(this,"camera");F(this,"characterGroup");F(this,"patrolDrones",[]);F(this,"holoRing1");F(this,"holoRing2");F(this,"particles");F(this,"rafId",0);F(this,"running",!1);F(this,"userRotY",0);F(this,"dragging",!1);F(this,"lastX",0);F(this,"canvas");F(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(120,e.width),i=Math.max(120,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()});F(this,"onDown",e=>{this.dragging=!0,this.lastX=e.clientX});F(this,"onMove",e=>{this.dragging&&(this.userRotY+=(e.clientX-this.lastX)*.012,this.lastX=e.clientX)});F(this,"onUp",()=>{this.dragging=!1});F(this,"animate",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.animate);const t=e*.001;this.characterGroup.rotation.y=this.userRotY+Math.sin(t*.65)*.25,this.characterGroup.position.y=.02+Math.sin(t*2.1)*.02,this.holoRing1.rotation.z=t*.5,this.holoRing2.rotation.z=-t*.35,this.particles.rotation.y=t*.06;for(const i of this.patrolDrones)i.angle+=.008*i.speed,i.group.position.set(Math.cos(i.angle)*i.radius,i.height+Math.sin(t*2+i.angle)*.12,Math.sin(i.angle)*i.radius-1.2),i.group.lookAt(0,1.3,0);this.renderer.render(this.scene,this.camera)});this.canvas=e,this.renderer=new ll({canvas:e,alpha:!0,antialias:t.graphics!=="low",powerPreference:"high-performance"}),this.renderer.setPixelRatio(t.graphics==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),this.renderer.toneMapping=Br,this.renderer.toneMappingExposure=1.25,this.scene=new el,this.scene.fog=new Qo(330264,.085),this.camera=new Ot(44,1,.1,60),this.camera.position.set(0,1.55,4.15),this.camera.lookAt(0,1.05,0),this.scene.add(new al(5207208,.85));const i=new ps(61695,2.2);i.position.set(3,5,4),this.scene.add(i);const n=new ps(16723555,1.5);n.position.set(-4,3,-3),this.scene.add(n);const r=new rl(65493,2.2,8);r.position.set(0,.35,.5),this.scene.add(r);const a=new Uo(18,28,61695,1189445);a.position.y=0,this.scene.add(a);const o=new Ft({color:792622,metalness:.85,roughness:.25}),l=new xe(new ai(1.05,1.25,.12,24),o);l.position.y=-.05,this.scene.add(l);const c=new xi({color:61695,transparent:!0,opacity:.65});this.holoRing1=new xe(new en(1.18,.018,8,48),c),this.holoRing1.rotation.x=Math.PI/2,this.holoRing1.position.y=.04,this.scene.add(this.holoRing1);const d=new xi({color:16436245,transparent:!0,opacity:.35});this.holoRing2=new xe(new en(1.52,.012,8,48),d),this.holoRing2.rotation.x=Math.PI/2,this.holoRing2.position.y=.06,this.scene.add(this.holoRing2);const u=new Ft({color:791590,metalness:.75,roughness:.35}),h=new xi({color:61695});for(const y of[-3.4,-1.9,1.9,3.4]){const S=new xe(new at(.42,4.8,.5),u);S.position.set(y,2.2,-3.8);const _=new xe(new at(.06,3.6,.52),h);_.position.set(y,2.2,-3.79),this.scene.add(S,_)}this.characterGroup=$y(t.characterId,t.armorColor,t.weaponId),this.characterGroup.position.set(0,.02,0),this.scene.add(this.characterGroup);const p=[{type:"scout_drone",color:"#00f0ff",radius:2.6,height:2.15,speed:.55,angle:.4},{type:"striker_drone",color:"#ff2e63",radius:3.3,height:2.55,speed:-.4,angle:2.8}];for(const y of p){const{group:S}=Ls(y.type,y.color,!1);S.scale.setScalar(.45),this.scene.add(S),this.patrolDrones.push({group:S,angle:y.angle,radius:y.radius,height:y.height,speed:y.speed})}const g=t.graphics==="low"?60:140,v=new Float32Array(g*3);for(let y=0;y<g;y++)v[y*3]=(Math.random()-.5)*8,v[y*3+1]=Math.random()*4,v[y*3+2]=(Math.random()-.5)*6;const m=new Dt;m.setAttribute("position",new vi(v,3));const f=new Kd({color:61695,size:.035,transparent:!0,opacity:.6});this.particles=new jp(m,f),this.scene.add(this.particles),this.resize(),window.addEventListener("resize",this.resize),this.canvas.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),this.running=!0,this.animate(0)}dispose(){this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),this.canvas.removeEventListener("pointerdown",this.onDown),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose()}}function Xy(s,e){s.innerHTML=`
    <div class="aaa-splash-root">
      <canvas id="splash-3d-canvas" style="position:absolute;inset:0;width:100%;height:100%;z-index:0;opacity:0.62;"></canvas>
      <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, rgba(0,240,255,0.08) 0%, rgba(4,8,20,0.88) 78%);z-index:1;pointer-events:none;"></div>

      <div style="position:relative;z-index:2;width:100%;max-width:440px;display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div class="aaa-subtitle" style="opacity:0.95;">TACTICAL COMBAT &bull; NEXT GENERATION</div>

        <div style="padding:14px 20px;border-radius:18px;border:1px solid rgba(250,204,21,0.34);background:linear-gradient(160deg,rgba(10,18,38,0.86),rgba(6,11,24,0.92));box-shadow:0 0 42px rgba(0,240,255,0.16), inset 0 0 24px rgba(250,204,21,0.08);width:100%;">
          <div style="width:58px;height:58px;margin:0 auto 10px;border-radius:16px;border:1.5px solid #facc15;background:radial-gradient(circle,#1e293b 0%,#060b18 85%);display:flex;align-items:center;justify-content:center;font-size:28px;box-shadow:0 0 22px rgba(250,204,21,0.35);">
            &#9889;
          </div>
          <h1 class="aaa-title" style="margin:0;">MOBEEN STRIKE AR</h1>
          <div class="aaa-tagline" style="margin-top:8px;">Immersive 3D Combat. Real-World AR. Ultimate Multiplayer.</div>
        </div>

        <div style="width:100%;margin-top:4px;">
          <div class="bar-track" style="height:6px;background:rgba(15,23,42,0.85);border:1px solid rgba(250,204,21,0.28);">
            <div id="splash-progress" class="bar-fill bar-fill-gold" style="width:18%;transition:width 0.35s ease;"></div>
          </div>
          <div id="splash-status" style="font-size:10px;letter-spacing:1.6px;color:#94a3b8;margin-top:6px;text-transform:uppercase;">
            INITIALIZING 3D AR ENGINE &amp; TACTICAL SYSTEMS...
          </div>
        </div>

        <button id="btn-enter-battlefield" class="btn btn-gold btn-block" style="min-height:52px;font-size:15px;letter-spacing:2.2px;box-shadow:0 0 28px rgba(250,204,21,0.38);">
          ENTER THE BATTLEFIELD
        </button>

        <div style="margin-top:10px;display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div class="aaa-credit-gold" style="font-size:11px;letter-spacing:2px;">CREATED &amp; DESIGNED BY</div>
          <div class="aaa-credit-gold" style="font-size:13px;letter-spacing:2.8px;">SARDAR MOBEEN</div>
          <div class="aaa-studio-sub" style="margin-top:2px;">A MOBEEN DIGITAL STUDIOS PRODUCTION</div>
        </div>
      </div>
    </div>
  `;const t=s.querySelector("#splash-3d-canvas");let i=null;if(t)try{i=new au(t,{characterId:"vanguard_ops",armorColor:"#00f0ff",weaponId:"vanguard_plasma",graphics:P.getSettings().graphics==="ultra"?"high":P.getSettings().graphics})}catch{}let n=!1;const r=()=>{n||(n=!0,Ct.playStartupChord(),e())},a=s.querySelector("#splash-progress"),o=s.querySelector("#splash-status"),l=window.setTimeout(()=>{a&&(a.style.width="64%"),o&&(o.textContent="CALIBRATING AR SENSORS & MULTIPLAYER SYNC...")},420),c=window.setTimeout(()=>{a&&(a.style.width="100%"),o&&(o.textContent="SYSTEMS ONLINE — READY TO DEPLOY")},1050);return s.querySelector("#btn-enter-battlefield")?.addEventListener("click",r),()=>{window.clearTimeout(l),window.clearTimeout(c),i?.dispose()}}function Yy(s,e){let t="login",i="";const n=()=>{s.innerHTML=`
      <div class="screen">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="hero-card" style="text-align:center;border-color:rgba(250,204,21,0.34);">
            <div class="aaa-subtitle" style="font-size:10px;margin-bottom:4px;">TACTICAL COMBAT &bull; NEXT GENERATION</div>
            <h1 class="aaa-title" style="margin:0;font-size:26px;">MOBEEN STRIKE AR</h1>
            <div class="aaa-tagline" style="margin-top:4px;font-size:11px;">Immersive 3D Combat. Real-World AR. Ultimate Multiplayer.</div>
            <div style="margin-top:8px;">
              <span class="pill pill-emerald">☁️ Cloud Auth Live (Google + Email)</span>
            </div>
            <div style="margin-top:8px;">
              <div class="aaa-credit-gold" style="font-size:10px;letter-spacing:1.8px;">CREATED &amp; DESIGNED BY SARDAR MOBEEN</div>
              <div class="aaa-studio-sub" style="font-size:9px;margin-top:2px;">A MOBEEN DIGITAL STUDIOS PRODUCTION</div>
            </div>
          </div>

          <div class="card card-neon">
            <button id="btn-google" class="btn btn-google btn-block" style="margin-bottom:10px;">
              Continue with Google / Gmail
            </button>
            <button id="btn-guest" class="btn btn-emerald btn-block" style="margin-bottom:12px;">
              🕶️ Play Offline Guest Mode (Zero Internet Needed)
            </button>
            <div style="font-size:11px;color:#94a3b8;text-align:center;margin-bottom:12px;">
              Offline Guest progress (Coins, XP, Viper/Gaper/Onyx unlocks &amp; Missions) safely merges once when you link Google or Email later.
            </div>

            <div class="tabs">
              <button class="tab ${t==="login"?"active":""}" data-at="login">Email Login</button>
              <button class="tab ${t==="signup"?"active":""}" data-at="signup">Create Account</button>
              <button class="tab ${t==="forgot"?"active":""}" data-at="forgot">Forgot Password</button>
            </div>

            ${t==="login"?`<form id="form-login">
                    <div class="field"><label>Email</label><input class="input" type="email" id="l-email" required placeholder="commander@gmail.com" /></div>
                    <div class="field"><label>Password</label><input class="input" type="password" id="l-pass" required placeholder="••••••••" /></div>
                    <button type="submit" class="btn btn-primary btn-block">ENTER THE BATTLEFIELD</button>
                    <div style="text-align:right;margin-top:8px;">
                      <button type="button" id="btn-go-forgot" class="btn btn-sm btn-ghost" style="min-height:28px;font-size:11px;">Forgot Password?</button>
                    </div>
                  </form>`:t==="signup"?`<form id="form-signup">
                    <div class="field"><label>Callsign / Username (3-20 chars)</label><input class="input" id="s-user" required minlength="3" maxlength="20" placeholder="SardarMobeen" /></div>
                    <div class="field"><label>Email</label><input class="input" type="email" id="s-email" required placeholder="commander@gmail.com" /></div>
                    <div class="field"><label>Password (6+ chars)</label><input class="input" type="password" id="s-pass" required minlength="6" placeholder="••••••••" /></div>
                    <div class="field"><label>Confirm Password</label><input class="input" type="password" id="s-pass2" required minlength="6" placeholder="Re-enter password" /></div>
                    <button type="submit" class="btn btn-primary btn-block">Create Permanent Account</button>
                  </form>`:`<form id="form-forgot">
                    <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">
                      Enter your registered email to receive an official Supabase password-reset link. Opening the link opens the secure Password Reset screen inside the app or web portal.
                    </div>
                    <div class="field"><label>Registered Email</label><input class="input" type="email" id="f-email" required placeholder="commander@gmail.com" /></div>
                    ${i?`<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${W(i)}</div>`:""}
                    <button type="submit" class="btn btn-gold btn-block">Send Password Reset Email</button>
                  </form>`}
          </div>

          <div class="card">
            <div class="card-title">🛡️ Safe Play &amp; Privacy</div>
            <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
              Stand comfortably in a clear room. Your rear camera feed remains 100% on-device for 3D AR gameplay and is never recorded or uploaded.
            </div>
          </div>
        </div>
      </div>
    `,s.querySelectorAll("[data-at]").forEach(r=>{r.addEventListener("click",()=>{t=r.getAttribute("data-at"),n()})}),s.querySelector("#btn-go-forgot")?.addEventListener("click",()=>{t="forgot",n()}),s.querySelector("#btn-google")?.addEventListener("click",async()=>{const r=await P.signInWithGoogle();ie(r.ok?r.message||"Launching Google Sign-In...":r.error||"Google sign-in error")}),s.querySelector("#btn-guest")?.addEventListener("click",async()=>{const r=await P.signInGuest();ie(r.message||"Entered Offline Guest Mode!"),e.navigate("lobby")}),s.querySelector("#form-login")?.addEventListener("submit",async r=>{r.preventDefault();const a=await P.signInEmail(s.querySelector("#l-email").value,s.querySelector("#l-pass").value);a.ok?(ie("Signed in successfully!"),e.navigate("lobby")):ie(a.error||"Invalid email or password")}),s.querySelector("#form-signup")?.addEventListener("submit",async r=>{r.preventDefault();const a=s.querySelector("#s-pass").value,o=s.querySelector("#s-pass2").value;if(a!==o){ie("Passwords do not match. Please confirm your password.");return}const l=await P.signUpEmail(s.querySelector("#s-email").value,a,s.querySelector("#s-user").value);ie(l.ok?l.message||"Account created!":l.error||"Sign up failed"),l.ok&&P.getProfile()&&e.navigate("lobby")}),s.querySelector("#form-forgot")?.addEventListener("submit",async r=>{r.preventDefault();const a=await P.resetPassword(s.querySelector("#f-email").value);a.ok?(i="Reset link sent! You can resend again after 60 seconds if needed.",ie(a.message||"Reset email sent!")):(i=a.error||"Could not send reset email.",ie(a.error||"Reset failed")),n()})};n()}function Ky(s,e){let t="",i="";const n=()=>{const r=P.recoveryError;s.innerHTML=`
      <div class="screen">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="hero-card" style="text-align:center;border-color:rgba(250,204,21,0.4);">
            <div class="aaa-subtitle" style="font-size:10px;">ACCOUNT SECURITY &bull; RECOVERY</div>
            <h2 class="aaa-title" style="margin:4px 0;font-size:22px;">RESET PASSWORD</h2>
            <div class="aaa-studio-sub" style="font-size:9px;">MOBEEN STRIKE AR &bull; SUPABASE AUTH</div>
          </div>

          ${t?`<div class="card card-neon" style="text-align:center;">
                  <div style="font-size:32px;margin-bottom:6px;">✅</div>
                  <div style="font-weight:900;color:#10b981;font-size:16px;margin-bottom:6px;">Password Updated!</div>
                  <div style="font-size:12px;color:#cbd5e1;margin-bottom:14px;">${W(t)}</div>
                  <button id="btn-back-login" class="btn btn-primary btn-block">Return to Login</button>
                </div>`:r?`<div class="card" style="border-color:#ff2e63;">
                  <div class="card-title" style="color:#ff2e63;">⚠️ Expired or Invalid Reset Link</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:12px;">${W(r)}</div>
                  <form id="form-resend-rec">
                    <div class="field"><label>Request a Fresh Reset Link</label><input class="input" type="email" id="rr-email" required placeholder="commander@gmail.com" /></div>
                    ${i?`<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${W(i)}</div>`:""}
                    <button type="submit" class="btn btn-gold btn-block" style="margin-bottom:8px;">Resend Reset Email</button>
                  </form>
                  <button id="btn-back-login" class="btn btn-ghost btn-block btn-sm">Back to Login</button>
                </div>`:`<div class="card card-neon">
                  <div class="card-title">🔐 Set Your New Password</div>
                  <div style="font-size:12px;color:#cbd5e1;margin-bottom:10px;">
                    Your recovery session has been verified. Choose a new strong password (at least 6 characters).
                  </div>
                  <form id="form-new-pass">
                    <div class="field"><label>New Password</label><input class="input" type="password" id="np-1" required minlength="6" placeholder="••••••••" /></div>
                    <div class="field"><label>Confirm New Password</label><input class="input" type="password" id="np-2" required minlength="6" placeholder="Re-enter new password" /></div>
                    <button type="submit" class="btn btn-primary btn-block" style="margin-bottom:8px;">Save New Password</button>
                  </form>
                  <button id="btn-back-login" class="btn btn-ghost btn-block btn-sm">Cancel &amp; Return to Login</button>
                </div>`}
          ${Xt()}
        </div>
      </div>
    `,s.querySelector("#btn-back-login")?.addEventListener("click",()=>{P.clearPasswordRecovery(),e.navigate("auth")}),s.querySelector("#form-resend-rec")?.addEventListener("submit",async a=>{a.preventDefault();const o=await P.resetPassword(s.querySelector("#rr-email").value);i=o.ok?o.message||"New reset email sent!":o.error||"Could not resend.",ie(i),n()}),s.querySelector("#form-new-pass")?.addEventListener("submit",async a=>{a.preventDefault();const o=s.querySelector("#np-1").value,l=s.querySelector("#np-2").value;if(o!==l){ie("Passwords do not match.");return}const c=await P.updatePassword(o);c.ok?(t="Your password has been saved securely to Supabase. You can now sign in with your new password.",ie("Password updated successfully!"),n()):ie(c.error||"Failed to update password. Request a fresh link.")})};n()}function td(s,e){const t=P.getProfile(),i=P.getState(),n=P.getSettings(),r=P.getActiveLoadout(),a=Os.find(v=>v.id===t.armor_skin)||Os[0],o=Math.pow(t.level,2)*180,l=Math.min(100,Math.round(t.xp/Math.max(1,o)*100)),c=i.notifications.filter(v=>!v.is_read).length,d=i.friends.filter(v=>v.status==="accepted"&&v.online_status==="online").length,u=new Date().toISOString().slice(0,10),h=t.last_daily_claim_date!==u;s.innerHTML=`
    <div class="screen" style="position:relative;">
      <!-- Fullscreen Live Animated Three.js 3D Military Base + Drones + Character -->
      <canvas id="lobby-3d-canvas" style="position:absolute;inset:0;width:100%;height:100%;z-index:0;"></canvas>

      <div style="position:relative;z-index:2;display:flex;flex-direction:column;height:100%;pointer-events:none;">
        <!-- Top Military Command HUD Bar -->
        <div class="top-bar" style="pointer-events:auto;background:rgba(5,10,24,0.82);">
          <div class="row" data-nav="profile" style="cursor:pointer;">
            <div style="width:40px;height:40px;border-radius:10px;border:1.5px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:20px;">
              ${qr(t.avatar_id)}
            </div>
            <div>
              <div style="font-weight:900;font-size:13px;letter-spacing:0.4px;">
                ${t.squad_tag?`<span style="color:#facc15;">[${W(t.squad_tag)}]</span> `:""}${W(t.display_name)}
              </div>
              <div style="font-size:10px;color:#00f0ff;">${W(t.rank_tier)} • LV ${t.level} • ${W(t.player_code)}</div>
            </div>
          </div>

          <div class="row" style="gap:6px;">
            <span class="pill pill-gold" data-nav="store" style="cursor:pointer;">🪙 ${t.coins}</span>
            <button class="btn btn-sm btn-ghost" data-nav="notifications" style="position:relative;min-height:34px;padding:4px 8px;">
              🔔${c>0?`<span style="position:absolute;top:-4px;right:-4px;background:#ff2e63;color:#fff;font-size:9px;border-radius:99px;padding:1px 5px;">${c}</span>`:""}
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="settings" style="min-height:34px;padding:4px 8px;">⚙️</button>
          </div>
        </div>

        <!-- XP & AAA Studio Branding Strip -->
        <div style="padding:6px 12px;pointer-events:auto;background:linear-gradient(180deg,rgba(5,10,24,0.82),transparent);">
          <div class="bar-track" style="height:5px;margin-bottom:4px;"><div class="bar-fill" style="width:${l}%"></div></div>
          <div class="row-between" style="font-size:10px;color:#cbd5e1;">
            <span>XP ${t.xp}/${o} &bull; Pass T${t.battle_pass_tier}/15</span>
            <span class="aaa-credit-gold" style="font-size:9px;letter-spacing:1.2px;">MOBEEN STRIKE AR</span>
          </div>
          <div style="text-align:right;font-size:8px;letter-spacing:1.1px;color:#94a3b8;margin-top:1px;">
            CREATED &amp; DESIGNED BY SARDAR MOBEEN &bull; A MOBEEN DIGITAL STUDIOS PRODUCTION
          </div>
        </div>

        <!-- Center Interactive 3D Character Viewport (drag to spin 3D character!) -->
        <div style="flex:1;display:flex;justify-content:space-between;align-items:flex-start;padding:10px 12px;">
          <!-- Left Quick Action Rail -->
          <div style="display:flex;flex-direction:column;gap:8px;pointer-events:auto;">
            <button class="btn btn-sm btn-ghost" data-nav="battlepass" style="justify-content:flex-start;">
              🎖️ Pass T${t.battle_pass_tier}
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="standing" style="justify-content:flex-start;">
              🏆 Standing
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="squads" style="justify-content:flex-start;">
              🛡️ Squads
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="friends" style="justify-content:flex-start;">
              👥 Friends (${d})
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="compatibility" style="justify-content:flex-start;">
              📱 AR Check
            </button>
          </div>

          <!-- Right Status Pills -->
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;pointer-events:auto;">
            <span class="pill ${t.is_guest?"pill-gold":"pill-emerald"}">${t.is_guest?"🕶️ Offline Guest":"☁️ Cloud Linked"}</span>
            ${h?'<button id="btn-lobby-daily" class="btn btn-gold btn-sm">🎁 Daily Bonus</button>':""}
            <span class="pill" style="font-size:10px;">↔ Drag 3D Operator</span>
          </div>
        </div>

        <!-- Bottom Action Dock above Nav -->
        <div style="padding:0 12px 74px;pointer-events:auto;">
          <div class="row" style="gap:10px;margin-bottom:6px;">
            <button id="btn-instant-solo" class="btn btn-emerald" style="flex:1;min-height:50px;">📷 SOLO 3D AR</button>
            <button class="btn btn-primary" data-nav="play" style="flex:1.35;min-height:50px;font-size:15px;">⚡ ENTER PLAY</button>
          </div>
          <div class="grid-3">
            <button class="btn btn-sm btn-ghost" data-nav="army">🔫 Army</button>
            <button class="btn btn-sm btn-ghost" data-nav="factory">🏭 Factory</button>
            <button class="btn btn-sm btn-gold" data-nav="store">🛒 Store</button>
          </div>
        </div>
      </div>

      ${jt("lobby")}
    </div>
  `,zt(s,e.navigate);const p=s.querySelector("#lobby-3d-canvas");let g=null;try{g=new au(p,{characterId:t.character_id,armorColor:a.color,weaponId:r.primary,graphics:n.graphics==="ultra"?"high":n.graphics})}catch{}return s.querySelector("#btn-instant-solo")?.addEventListener("click",()=>{e.launchMatch({mode:"solo",title:"SOLO 3D AR DRONE BATTLE"})}),s.querySelector("#btn-lobby-daily")?.addEventListener("click",async()=>{const v=await P.claimDailyLoginReward();ie(v.ok?`Claimed +${v.coins} Daily Login Coins!`:v.error||"Already claimed"),e.refresh()}),()=>g?.dispose()}function Jy(s,e,t=""){let i=t||Ue.getPendingApproval()?"ffa":"solo",n=[],r=null,a=null,o=t.toUpperCase(),l=!1;const c=()=>{a!==null&&(window.clearInterval(a),a=null),r=null},d=(y,S)=>{const _=Ue.getRoom(),R=P.getProfile();!_||!R||l||(c(),r=3,f(),a=window.setInterval(()=>{if(l||r===null){c();return}if(r-=1,r<=0){c();const E=Ue.getRoom()||_,T=E.participants.find(C=>C.user_id===R.id);v(),e.launchMatch({mode:E.game_mode,title:`${E.room_name} (${E.room_code})`,isRanked:E.game_mode==="ranked",room:E,matchId:y||E.match_id,matchStartedAt:S||E.match_started_at||Date.now(),spectator:T?.team==="spectator",customRules:E.custom_rules})}else f()},700))},u=Pe.onLanRooms(y=>{n=y,l||f()}),h=Ue.subscribe(()=>{l||f()}),p=Ue.onCombatEvent(y=>{l||y.type==="start"&&(ie("Host started the match! Deploying squad..."),d(String(y.payload.matchId||""),Number(y.payload.matchStartedAt||Date.now())))}),g=window.setInterval(async()=>{if(l)return;const y=Ue.getRoom(),S=P.getProfile();if(y&&S&&y.transport==="supabase_realtime"&&y.host_id===S.id)await Ue.syncRoomStateFromServer();else if(!y&&Ue.getPendingApproval()){const _=await Ue.checkPendingApprovalAndJoin();_.ok&&!_.pendingApproval?(ie("Host approved your request! Entering room..."),f()):_.rejected&&(ie(_.error||"Join request declined by host."),f())}},3500),v=()=>{l||(l=!0,c(),window.clearInterval(g),u(),h(),p())},m=(y,S)=>{if(S&&S>=2&&S<=24)return S;switch(y){case"1v1":return 2;case"2v2":return 4;case"3v3":return 6;case"4v4":case"squad_missions":case"coop_boss_raid":return 8;case"5v5":return 10;case"6v6":return 12;case"8v8":return 16;case"10v10":return 20;case"12v12":return 24;default:return 8}},f=()=>{if(l)return;const y=Ue.getRoom(),S=Ue.getPendingApproval(),_=P.getProfile(),R=P.getState();if(y){const E=y.participants.find(k=>k.user_id===_.id),T=y.host_id===_.id||y.transport==="local_bots",C=y.game_mode==="ffa",M=Ue.getChat(),x=R.friends.filter(k=>k.status==="accepted"),L=y.pending_requests||[],H=y.participants.filter(k=>!k.is_bot).length,B=y.participants.filter(k=>k.is_bot).length;s.innerHTML=`
        <div class="screen">
          ${Wt(`FREE Room • ${y.room_code}`)}
          <div class="scroll-body">
            <div class="card card-neon">
              <div class="row-between">
                <div>
                  <div style="font-weight:900;font-size:16px;color:#00f0ff;">${W(y.room_name)}</div>
                  <div style="font-size:11px;color:#cbd5e1;">
                    <span style="color:#10b981;font-weight:800;">FREE ROOM</span> &bull;
                    <b>${C?"FREE-FOR-ALL (INDIVIDUAL)":W(y.game_mode.toUpperCase())}</b> &bull;
                    ${W(y.transport.replace(/_/g," "))}${y.require_host_approval?" &bull; Host Approval ON":""}
                  </div>
                </div>
                <div style="text-align:right;">
                  <div class="pill pill-gold">CODE: ${W(y.room_code)}</div>
                  <div style="font-size:10px;color:#34d399;margin-top:4px;">Ping ${Ue.getPingMs()}ms &bull; ${W(Ue.getConnectionState())}</div>
                </div>
              </div>
              ${y.lan_ip?`<div style="margin-top:8px;font-size:12px;color:#facc15;">📶 Wi-Fi/Hotspot IP: <b>${W(y.lan_ip)}:${y.lan_port}</b></div>`:""}
              ${y.expires_at?`<div style="margin-top:4px;font-size:10px;color:#94a3b8;">Active until ${new Date(y.expires_at).toLocaleTimeString()} &bull; Reconnect, Host Transfer &amp; Rematch supported</div>`:""}
              <div class="row wrap" style="margin-top:10px;">
                <button id="btn-share-wa" class="btn btn-sm btn-emerald">📲 Share via WhatsApp</button>
                <button id="btn-share-link" class="btn btn-sm btn-primary">🔗 Copy / Share Invite</button>
              </div>
              <div class="row wrap" style="margin-top:8px;">
                <button id="btn-ready" class="btn btn-sm ${E?.is_ready?"btn-emerald":"btn-gold"}">${E?.is_ready?"✓ READY":"Mark Ready"}</button>
                ${C?`<button class="btn btn-sm ${E?.team==="ffa"?"btn-primary":"btn-ghost"}" data-team="ffa">⚔️ Compete (FFA)</button>`:`<button class="btn btn-sm ${E?.team==="alpha"?"btn-emerald":"btn-ghost"}" data-team="alpha">Team Alpha</button>
                       <button class="btn btn-sm ${E?.team==="omega"?"btn-danger":"btn-ghost"}" data-team="omega">Team Omega</button>`}
                <button class="btn btn-sm ${E?.team==="spectator"?"btn-gold":"btn-ghost"}" data-team="spectator">👁️ Spectate</button>
                <button id="btn-leave-room" class="btn btn-sm btn-danger">Leave</button>
              </div>
              ${T&&y.transport!=="local_bots"?`<label class="row" style="font-size:11px;margin-top:8px;color:#cbd5e1;">
                      <input type="checkbox" id="chk-room-bots" ${y.bots_enabled?"checked":""} />
                      Optional: Fill empty slots with clearly labelled [BOT] AI opponents (${B} bots active)
                    </label>`:""}
            </div>

            ${T&&y.transport==="supabase_realtime"&&(y.require_host_approval||L.length>0)?`<div class="card" style="border-color:#facc15;">
                    <div class="card-title">
                      <span>🛡️ Host Join Requests (${L.length})</span>
                      <button id="btn-refresh-req" class="btn btn-sm btn-ghost">↻ Refresh</button>
                    </div>
                    ${L.length>0?L.map(k=>`
                            <div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                              <div><b>${W(k.requester_name)}</b> <span style="font-size:10px;color:#94a3b8;">(${W(k.requester_code)}) wants to join</span></div>
                              <div class="row">
                                <button class="btn btn-sm btn-emerald" data-req-ok="${k.id}">Accept</button>
                                <button class="btn btn-sm btn-danger" data-req-no="${k.id}">Reject</button>
                              </div>
                            </div>
                          `).join(""):'<div style="font-size:11px;color:#94a3b8;">Auto-checking every 3.5s. Share your WhatsApp invite and approve friends right here.</div>'}
                  </div>`:""}

            <div class="card">
              <div class="card-title">
                <span>Players (${y.participants.length} / ${y.max_players} • ${H} Friends${B>0?`, ${B} Bots`:""})</span>
                ${y.rematch_votes.length>0?`<span class="pill pill-gold">Rematch Votes: ${y.rematch_votes.length}</span>`:""}
              </div>
              ${y.participants.map(k=>`
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row" style="gap:7px;">
                      <span style="font-size:18px;">${qr(k.avatar_id||"cyber_striker")}</span>
                      <div>
                        <div>
                          <span class="status-dot ${k.is_connected?"dot-online":"dot-offline"}"></span>
                          <b style="margin-left:4px;">${W(k.username)}</b>
                          ${k.user_id===y.host_id?'<span class="pill pill-gold" style="font-size:9px;padding:1px 5px;margin-left:4px;">HOST</span>':""}
                          ${k.is_bot?'<span class="pill" style="font-size:9px;padding:1px 5px;margin-left:4px;">AI BOT</span>':""}
                        </div>
                        <div style="font-size:10px;color:#94a3b8;">${W(k.player_code)} &bull; ${k.is_connected?"Online":"Reconnecting"}</div>
                      </div>
                    </div>
                    <div class="row">
                      <span class="pill ${k.team==="alpha"?"pill-emerald":k.team==="omega"?"pill-magenta":k.team==="ffa"?"pill":"pill-gold"}">${k.team==="ffa"?"FFA":W(k.team.toUpperCase())}</span>
                      <span class="pill ${k.is_ready?"pill-emerald":""}">${k.is_ready?"READY":"NOT READY"}</span>
                    </div>
                  </div>
                `).join("")}
            </div>

            ${x.length>0?`<div class="card"><div class="card-title">Invite In-Game Friends</div><div class="row wrap">${x.map(k=>`<button class="btn btn-sm btn-ghost" data-inv="${k.user_id}">➕ ${W(k.username)}</button>`).join("")}</div></div>`:""}

            <div class="card">
              <div class="card-title">💬 Safe Match Lobby Chat</div>
              <div class="chat-box">${M.map(k=>`<div><b style="color:#00f0ff;">${W(k.sender_name)}:</b> ${W(k.body)}</div>`).join("")}</div>
              <form id="form-lchat" class="row">
                <input class="input" id="lchat-in" placeholder="Type message..." style="flex:1;min-height:36px;" maxlength="180" />
                <button type="submit" class="btn btn-primary btn-sm">Send</button>
              </form>
            </div>

            ${r!==null?`<div class="hero-card" style="text-align:center;font-size:26px;font-weight:900;color:#facc15;">SYNCED DEPLOY IN ${r}...</div>`:T?'<button id="btn-start-mp" class="btn btn-primary btn-block">⚡ START MATCH FOR ALL FRIENDS</button>':'<div class="card" style="text-align:center;color:#94a3b8;">Mark Ready — Waiting for Host to launch match (auto-syncs immediately)...</div>'}
          </div>
          ${jt("play")}
        </div>
      `,zt(s,k=>{v(),e.navigate(k)}),s.querySelector("#btn-share-wa")?.addEventListener("click",()=>{const k=Ue.buildWhatsAppInviteMessage();Pe.shareInvite(k,!0),ie("Opening WhatsApp invite composer...")}),s.querySelector("#btn-share-link")?.addEventListener("click",async()=>{const k=Ue.buildWhatsAppInviteMessage();if(navigator.clipboard?.writeText)try{await navigator.clipboard.writeText(k)}catch{}Pe.shareInvite(k,!1),ie(`Invite link copied for FREE Room ${y.room_code}!`)}),s.querySelector("#chk-room-bots")?.addEventListener("change",k=>{Ue.setBotsEnabled(k.target.checked)}),s.querySelector("#btn-refresh-req")?.addEventListener("click",async()=>{await Ue.refreshPendingJoinRequests(),f()}),s.querySelectorAll("[data-req-ok]").forEach(k=>k.addEventListener("click",async()=>{const G=await Ue.respondJoinRequest(Number(k.getAttribute("data-req-ok")),!0);ie(G.ok?"Friend approved & added to room!":G.error||"Error"),f()})),s.querySelectorAll("[data-req-no]").forEach(k=>k.addEventListener("click",async()=>{const G=await Ue.respondJoinRequest(Number(k.getAttribute("data-req-no")),!1);ie(G.ok?"Join request declined.":G.error||"Error"),f()})),s.querySelector("#btn-ready")?.addEventListener("click",()=>{Ue.toggleReady()}),s.querySelectorAll("[data-team]").forEach(k=>k.addEventListener("click",()=>{Ue.switchTeam(k.getAttribute("data-team"))})),s.querySelectorAll("[data-inv]").forEach(k=>k.addEventListener("click",async()=>{const G=await P.sendRoomInvite(y.id,k.getAttribute("data-inv")||"");ie(G.ok?"Friend invite sent!":G.error||"Error")})),s.querySelector("#form-lchat")?.addEventListener("submit",k=>{k.preventDefault();const G=s.querySelector("#lchat-in");G.value.trim()&&(Ue.sendChatMessage(G.value),G.value="")}),s.querySelector("#btn-leave-room")?.addEventListener("click",async()=>{await Ue.leaveRoom(),f()}),s.querySelector("#btn-start-mp")?.addEventListener("click",async()=>{const{matchId:k,matchStartedAt:G}=await Ue.startMatchBroadcast();d(k,G)});return}s.innerHTML=`
      <div class="screen">
        ${Wt("Play & Free Private Rooms")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${i==="solo"?"active":""}" data-pt="solo">SOLO &amp; OPS</button>
            <button class="tab ${i==="ffa"?"active":""}" data-pt="ffa">FREE ROOMS / FFA</button>
            <button class="tab ${i==="teams"?"active":""}" data-pt="teams">TEAMS (1v1–12v12)</button>
            <button class="tab ${i==="missions"?"active":""}" data-pt="missions">CAMPAIGN</button>
          </div>

          ${S?`<div class="card" style="border-color:#facc15;background:rgba(250,204,21,0.08);">
                  <div class="card-title" style="color:#facc15;">⏳ Waiting for Host Approval • Room ${W(S.roomCode)}</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:8px;">${W(S.message)} Auto-checking every 3.5 seconds...</div>
                  <div class="row">
                    <button id="btn-check-approval" class="btn btn-sm btn-emerald" style="flex:1;">Check Approval / Join Now</button>
                    <button id="btn-cancel-approval" class="btn btn-sm btn-ghost">Cancel</button>
                  </div>
                </div>`:""}

          ${i==="solo"?`
              <div class="hero-card">
                <div class="row-between"><span class="pill pill-emerald">📷 Real Camera 3D AR</span><span class="pill pill-gold">Auto-Landscape Ready</span></div>
                <h3 style="margin:8px 0 4px;">SOLO 3D AR OPERATION</h3>
                <div style="font-size:12px;color:#cbd5e1;margin-bottom:12px;">
                  Activate your rear phone camera immediately. Battle realistic 3D Scout, Striker, Heavy Shield, EMP, Stealth &amp; Boss drones right inside your real room.
                </div>
                <button id="btn-solo-go" class="btn btn-primary btn-block">⚡ LAUNCH SOLO 3D AR</button>
              </div>

              <div class="grid-2" style="margin-bottom:12px;">
                <button class="mode-tile" data-quick-mode="drone_survival" data-quick-title="3D DRONE SURVIVAL">
                  <span class="mode-tile-icon">🛸</span>
                  <span class="mode-tile-title">Drone Survival</span>
                  <span class="mode-tile-sub">Endless waves + Boss every 4th</span>
                </button>
                <button class="mode-tile" data-quick-mode="training_ground" data-quick-title="3D AR TRAINING GROUND">
                  <span class="mode-tile-icon">🎯</span>
                  <span class="mode-tile-title">Training Ground</span>
                  <span class="mode-tile-sub">3D targets, bots &amp; AR calibration</span>
                </button>
                <button class="mode-tile" data-quick-mode="capture_core" data-quick-title="CAPTURE THE CORE">
                  <span class="mode-tile-icon">💠</span>
                  <span class="mode-tile-title">Capture the Core</span>
                  <span class="mode-tile-sub">Secure energy cores under fire</span>
                </button>
                <button class="mode-tile" data-quick-mode="domination" data-quick-title="SECTOR DOMINATION">
                  <span class="mode-tile-icon">🚩</span>
                  <span class="mode-tile-title">Domination</span>
                  <span class="mode-tile-sub">Hold 3D AR zones to 100% control</span>
                </button>
                <button class="mode-tile" data-quick-mode="extraction" data-quick-title="TACTICAL EXTRACTION">
                  <span class="mode-tile-icon">🚁</span>
                  <span class="mode-tile-title">Extraction</span>
                  <span class="mode-tile-sub">Extract 6 data cores &amp; survive</span>
                </button>
                <button class="mode-tile" data-quick-mode="cyber_war" data-quick-title="CYBER WAR">
                  <span class="mode-tile-icon">⚡</span>
                  <span class="mode-tile-title">Cyber War</span>
                  <span class="mode-tile-sub">EMP &amp; Stealth drone tactical warfare</span>
                </button>
                <button class="mode-tile" data-quick-mode="alien_invasion" data-quick-title="ALIEN MACHINE INVASION">
                  <span class="mode-tile-icon">👾</span>
                  <span class="mode-tile-title">Alien Machine Invasion</span>
                  <span class="mode-tile-sub">Swarm assault + Leviathan core</span>
                </button>
                <button class="mode-tile" data-quick-mode="mech_battles" data-quick-title="HEAVY MECH BATTLES">
                  <span class="mode-tile-icon">🤖</span>
                  <span class="mode-tile-title">Mech Battles</span>
                  <span class="mode-tile-sub">Armored Titan mechs &amp; weakpoints</span>
                </button>
                <button class="mode-tile" data-quick-mode="coop_boss_raid" data-quick-title="CO-OP BOSS RAID">
                  <span class="mode-tile-icon">🔥</span>
                  <span class="mode-tile-title">Co-op Boss Raid</span>
                  <span class="mode-tile-sub">Multi-phase Titan boss raid</span>
                </button>
                <button class="mode-tile" data-quick-mode="squad_missions" data-quick-title="SQUAD OPERATIONS">
                  <span class="mode-tile-icon">🛡️</span>
                  <span class="mode-tile-title">Squad Missions</span>
                  <span class="mode-tile-sub">Objective-driven squad assault</span>
                </button>
                <button class="mode-tile" data-quick-mode="daily_challenge" data-quick-title="DAILY AR CHALLENGE">
                  <span class="mode-tile-icon">📅</span>
                  <span class="mode-tile-title">Daily Challenge</span>
                  <span class="mode-tile-sub">Bonus XP &amp; Coins objective</span>
                </button>
                <button class="mode-tile" data-quick-mode="special_event" data-quick-title="SEASON 1: CYBER VANGUARD EVENT">
                  <span class="mode-tile-icon">🌟</span>
                  <span class="mode-tile-title">Special Event</span>
                  <span class="mode-tile-sub">Season 1 Cyber Vanguard Raid</span>
                </button>
              </div>

              <div class="card">
                <div class="card-title">👑 BOSS HUNT — 3D Multi-Phase Encounters</div>
                ${Object.values(Wa).map(E=>`
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <div style="font-weight:800;color:${E.color};">${W(E.name)}</div>
                      <div style="font-size:11px;color:#94a3b8;">${W(E.subtitle)} &bull; +${E.xpReward} XP &bull; +${E.coinReward}🪙</div>
                    </div>
                    <button class="btn btn-danger btn-sm" data-boss="${E.id}">Hunt</button>
                  </div>
                `).join("")}
              </div>
            `:i==="ffa"?`
              <div class="card" style="border-color:#10b981;background:rgba(16,185,129,0.08);padding:10px 12px;">
                <div style="font-weight:900;color:#10b981;font-size:12px;">🆓 100% FREE PRIVATE ROOMS — NO COINS, PASS, OR SUBSCRIPTION NEEDED</div>
                <div style="font-size:11px;color:#cbd5e1;margin-top:3px;">Play 2, 3, 5, or up to 24 friends in Free-for-All (every player individually) or Team Battles. Share via WhatsApp!</div>
              </div>

              <div class="card card-neon">
                <div class="card-title">🔑 JOIN NOW — Enter Friend's Room Code</div>
                <form id="form-join-code" class="row">
                  <input class="input" id="j-code" value="${W(o)}" placeholder="Enter 6-char code" style="flex:1.4;text-transform:uppercase;" required />
                  <input class="input" id="j-pass" type="password" placeholder="Pass (opt)" style="flex:1;" />
                  <button type="submit" class="btn btn-emerald btn-sm">JOIN NOW</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title">⚔️ CREATE FREE PRIVATE ROOM (Free-for-All • 2–24 Friends)</div>
                <form id="form-ffa">
                  <div class="field"><label>Room Name</label><input class="input" id="ffa-name" value="${W(_.username)}'s Free-for-All" /></div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Connection</label>
                      <select class="select" id="ffa-net">
                        <option value="supabase_realtime">Online Cloud (FREE Room Code)</option>
                        <option value="lan_wifi">Local Wi-Fi / Hotspot LAN</option>
                        <option value="local_bots">Practice Skirmish ([BOT] AI)</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Max Players (2–24)</label>
                      <input class="input" type="number" id="ffa-max" min="2" max="24" value="5" />
                    </div>
                  </div>
                  <div class="row wrap" style="margin-bottom:8px;gap:5px;">
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="2">2P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="3">3P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="4">4P</button>
                    <button type="button" class="btn btn-sm btn-primary" data-ffamax="5">5 Friends</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="6">6P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="8">8P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="12">12P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="24">24P</button>
                  </div>
                  <div class="field"><label>Optional Password</label><input class="input" type="password" id="ffa-pass" placeholder="Leave empty for Room Code only" /></div>
                  <label class="row" style="font-size:12px;margin-bottom:6px;"><input type="checkbox" id="ffa-approve" checked /> Require Host Approval (Accept/Reject joining friends)</label>
                  <label class="row" style="font-size:12px;margin-bottom:10px;"><input type="checkbox" id="ffa-bots" /> Optional: Add clearly labelled [BOT] AI players</label>
                  <button type="submit" class="btn btn-primary btn-block">🚀 CREATE FREE FFA ROOM &amp; WHATSAPP LINK</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title"><span>📶 Wi-Fi / Hotspot LAN Discovery</span><button id="btn-lan-scan" class="btn btn-sm btn-ghost">Scan</button></div>
                <div style="font-size:11px;color:#94a3b8;margin-bottom:6px;">Your IP: <b>${W(Pe.getLocalIp())}</b></div>
                ${n.map(E=>`<div class="row-between" style="padding:5px 0;"><span>📡 ${W(E.serviceName)} (${W(E.ip)}:${E.port})</span><button class="btn btn-sm btn-emerald" data-jlan="${E.ip}:${E.port}:${E.serviceName}">Join</button></div>`).join("")}
                <form id="form-lan-join" class="row" style="margin-top:6px;">
                  <input class="input" id="lj-ip" placeholder="Host IP" style="flex:2;min-height:36px;" />
                  <input class="input" id="lj-port" type="number" placeholder="Port" style="flex:1;min-height:36px;" />
                  <button type="submit" class="btn btn-gold btn-sm">Connect</button>
                </form>
              </div>
            `:i==="teams"?`
              <div class="card card-neon">
                <div class="card-title">🛡️ CREATE FREE TEAM BATTLE (1v1, 2v2, 3v3, 4v4 &amp; Custom)</div>
                <form id="form-teams">
                  <div class="field"><label>Match Name</label><input class="input" id="tm-name" value="${W(_.squad_name||_.username+" Squad")} Battle" /></div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Team Size / Mode</label>
                      <select class="select" id="tm-mode">
                        <option value="1v1">1v1 Duel (2 Players)</option>
                        <option value="2v2" selected>2v2 Tactical (4 Players)</option>
                        <option value="3v3">3v3 Strike (6 Players)</option>
                        <option value="4v4">4v4 Squad War (8 Players)</option>
                        <option value="5v5">5v5 Tactical (10 Players)</option>
                        <option value="6v6">6v6 Full Arena (12 Players)</option>
                        <option value="8v8">8v8 Platoon (16 Players)</option>
                        <option value="10v10">10v10 Brigade (20 Players)</option>
                        <option value="12v12">12v12 Grand War (24 Players)</option>
                        <option value="tdm">Custom Team Deathmatch</option>
                        <option value="capture_core">Capture the Core (Team)</option>
                        <option value="domination">Domination (Team)</option>
                        <option value="coop_boss_raid">Co-op Boss Raid</option>
                        <option value="extraction">Extraction Squad</option>
                        <option value="ranked">Ranked Competitive</option>
                        <option value="casual">Casual Team Match</option>
                        <option value="private_friends">Private Friends Team Match</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Connection</label>
                      <select class="select" id="tm-net">
                        <option value="supabase_realtime">Online Cloud (FREE Room Code)</option>
                        <option value="lan_wifi">Local Wi-Fi / Hotspot LAN</option>
                        <option value="local_bots">Practice Team vs [BOT] AI</option>
                      </select>
                    </div>
                  </div>
                  <div class="grid-2">
                    <div class="field"><label>Custom Max Players (opt, 2–24)</label><input class="input" type="number" id="tm-custom-max" min="2" max="24" placeholder="Auto by mode" /></div>
                    <div class="field"><label>Optional Password</label><input class="input" type="password" id="tm-pass" placeholder="Leave empty for code only" /></div>
                  </div>
                  <label class="row" style="font-size:12px;margin-bottom:6px;"><input type="checkbox" id="tm-approve" checked /> Require Host Approval (Accept/Reject joiners)</label>
                  <label class="row" style="font-size:12px;margin-bottom:10px;"><input type="checkbox" id="tm-bots" /> Optional: Fill empty slots with clearly labelled [BOT] AI</label>
                  <button type="submit" class="btn btn-primary btn-block">⚔️ CREATE FREE TEAM ROOM &amp; WHATSAPP LINK</button>
                </form>
              </div>
              <div class="card">
                <div class="card-title">🤝 Manage Your Squad</div>
                <div class="row-between">
                  <div>Current Squad: <b>${W(_.squad_name||"None")}</b></div>
                  <button class="btn btn-sm btn-ghost" data-nav="squads">Open Squads</button>
                </div>
              </div>
            `:`
              ${$l.map(E=>{const T=R.missions[E.id],C=_.level>=E.requiredLevel,M=T?.stars||0;return`
                  <div class="card ${T?.completed?"card-neon":""}">
                    <div class="row-between">
                      <div style="font-weight:800;">${W(E.title)}</div>
                      <span class="pill ${E.difficulty==="Boss"?"pill-magenta":""}">${W(E.difficulty)}</span>
                    </div>
                    <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${W(E.description)}</div>
                    <div class="row-between" style="margin-top:6px;">
                      <span>${"⭐".repeat(M)}${"☆".repeat(3-M)} <span style="font-size:11px;color:#facc15;">+${E.xpReward} XP &bull; +${E.coinReward}🪙</span></span>
                      <button class="btn btn-sm ${C?"btn-primary":"btn-ghost"}" data-mis="${E.id}" ${C?"":"disabled"}>${C?"▶ Play":`🔒 LV ${E.requiredLevel}`}</button>
                    </div>
                  </div>
                `}).join("")}
            `}
          ${Xt()}
        </div>
        ${jt("play")}
      </div>
    `,zt(s,E=>{v(),e.navigate(E)}),s.querySelectorAll("[data-pt]").forEach(E=>E.addEventListener("click",()=>{i=E.getAttribute("data-pt"),f()})),s.querySelector("#btn-check-approval")?.addEventListener("click",async()=>{const E=await Ue.checkPendingApprovalAndJoin();E.ok&&!E.pendingApproval?ie("Approved! Joined room!"):ie(E.message||E.error||"Still waiting for host approval..."),f()}),s.querySelector("#btn-cancel-approval")?.addEventListener("click",()=>{Ue.clearPendingApproval(),f()}),s.querySelectorAll("[data-ffamax]").forEach(E=>E.addEventListener("click",()=>{const T=s.querySelector("#ffa-max");T&&(T.value=E.getAttribute("data-ffamax")||"5")})),s.querySelector("#btn-solo-go")?.addEventListener("click",()=>{v(),e.launchMatch({mode:"solo",title:"SOLO 3D AR DRONE BATTLE"})}),s.querySelectorAll("[data-quick-mode]").forEach(E=>E.addEventListener("click",()=>{const T=E.getAttribute("data-quick-mode"),C=E.getAttribute("data-quick-title")||T.toUpperCase();v(),e.launchMatch({mode:T,title:C,practiceBots:T==="training_ground",bossId:T==="coop_boss_raid"||T==="mech_battles"?"omega_sentinel":T==="alien_invasion"?"plasma_leviathan":T==="special_event"?"cyber_valkyrie":void 0})})),s.querySelectorAll("[data-boss]").forEach(E=>E.addEventListener("click",()=>{const T=E.getAttribute("data-boss");v(),e.launchMatch({mode:"boss_hunt",title:`BOSS HUNT: ${Wa[T].name}`,bossId:T})})),s.querySelectorAll("[data-mis]").forEach(E=>E.addEventListener("click",()=>{const T=$l.find(C=>C.id===E.getAttribute("data-mis"));T&&(v(),e.launchMatch({mode:"mission",title:T.title,mission:T,bossId:T.bossId}))})),s.querySelector("#form-ffa")?.addEventListener("submit",async E=>{E.preventDefault();const T=Math.max(2,Math.min(24,Number(s.querySelector("#ffa-max").value)||5)),C=await Ue.createRoom({roomName:s.querySelector("#ffa-name").value,gameMode:"ffa",isPrivate:!0,requireHostApproval:s.querySelector("#ffa-approve").checked,botsEnabled:s.querySelector("#ffa-bots").checked,password:s.querySelector("#ffa-pass").value,maxPlayers:T,allowSpectators:!0,transport:s.querySelector("#ffa-net").value,customRules:{scoreLimit:15,timeLimitSec:180,friendlyFire:!1,abilitiesEnabled:!0}});ie(C.ok?`FREE FFA Room ${C.room?.room_code} (Max ${T}P) created!`:C.error||"Error"),f()}),s.querySelector("#form-teams")?.addEventListener("submit",async E=>{E.preventDefault();const T=s.querySelector("#tm-mode").value,C=Number(s.querySelector("#tm-custom-max").value)||void 0,M=await Ue.createRoom({roomName:s.querySelector("#tm-name").value,gameMode:T,isPrivate:!0,requireHostApproval:s.querySelector("#tm-approve").checked,botsEnabled:s.querySelector("#tm-bots").checked,password:s.querySelector("#tm-pass").value,maxPlayers:m(T,C),allowSpectators:!0,transport:s.querySelector("#tm-net").value,customRules:{scoreLimit:20,timeLimitSec:210,friendlyFire:!1,abilitiesEnabled:!0}});ie(M.ok?`FREE Team Room ${M.room?.room_code} created!`:M.error||"Error"),f()}),s.querySelector("#form-join-code")?.addEventListener("submit",async E=>{E.preventDefault(),o=s.querySelector("#j-code").value.trim().toUpperCase();const T=await Ue.joinRoomByCode(o,s.querySelector("#j-pass").value);T.pendingApproval?ie(T.message||"Join request sent — waiting for host approval."):ie(T.ok?"Joined FREE room!":T.error||"Join failed"),f()}),s.querySelector("#btn-lan-scan")?.addEventListener("click",()=>{Pe.startLanDiscovery(),ie("Scanning Wi-Fi LAN...")}),s.querySelectorAll("[data-jlan]").forEach(E=>E.addEventListener("click",()=>{const[T,C,M]=(E.getAttribute("data-jlan")||"").split(":"),x=Ue.joinLanRoom(T,Number(C),M);ie(x.ok?"Connected to LAN!":x.error||"Failed"),f()})),s.querySelector("#form-lan-join")?.addEventListener("submit",E=>{E.preventDefault();const T=Ue.joinLanRoom(s.querySelector("#lj-ip").value,Number(s.querySelector("#lj-port").value),"LAN");ie(T.ok?"Connected to LAN!":T.error||"Failed"),f()})};return f(),v}function ou(s,e){const t=P.getState().notifications;s.innerHTML=`
    <div class="screen">
      ${Wt("Command Notifications")}
      <div class="scroll-body">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12px;color:#94a3b8;">${t.length} notifications</span>
          <button id="btn-mark-read" class="btn btn-sm btn-ghost">Mark All Read</button>
        </div>
        ${t.map(i=>`
          <div class="card ${i.is_read?"":"card-neon"}">
            <div class="row-between"><b>${W(i.title)}</b><span class="pill">${W(i.category.replace(/_/g," "))}</span></div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">${W(i.body)}</div>
          </div>
        `).join("")}
        ${Xt()}
      </div>
      ${jt("lobby")}
    </div>
  `,zt(s,e.navigate),s.querySelector("#btn-mark-read")?.addEventListener("click",()=>{P.markAllNotificationsRead(),ou(s,e)})}function lu(s,e){const t=Pe.getDeviceCapabilities(),i=Pe.hasCameraPermission();s.innerHTML=`
    <div class="screen">
      ${Wt("AR & Device Compatibility")}
      <div class="scroll-body">
        <div class="card card-neon">
          <div class="card-title"><span>📱 Hardware Diagnostic</span><span class="pill ${t.arCoreSupported?"pill-emerald":"pill-gold"}">${W(t.recommendedArMode.toUpperCase())}</span></div>
          <div style="font-size:13px;color:#e2e8f0;line-height:1.5;margin-bottom:10px;">${W(t.modeExplanation)}</div>
          <div class="row wrap">
            <button id="btn-cam-perm" class="btn btn-primary btn-sm">📷 ${i?"Camera Ready":"Grant Camera Permission"}</button>
            <button id="btn-apply-opt" class="btn btn-emerald btn-sm">Apply Optimal (${t.recommendedGraphics.toUpperCase()} / ${t.recommendedFps} FPS)</button>
          </div>
        </div>
        <div class="card">
          <div class="grid-2">
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${W(t.manufacturer)} ${W(t.model)}</div><div class="stat-lbl">Device</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">Android ${W(t.androidVersion)} (API ${t.sdkInt})</div><div class="stat-lbl">OS (12–16 Target)</div></div>
            <div class="stat-box"><div class="stat-val">${t.totalRamMb} MB</div><div class="stat-lbl">RAM</div></div>
            <div class="stat-box"><div class="stat-val">${t.cpuCores} Cores</div><div class="stat-lbl">CPU</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${t.arCoreSupported?"Supported":"Compat Mode"}</div><div class="stat-lbl">ARCore (${W(t.arCoreStatus)})</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${t.depthSupported?"Confirmed":"Unavailable"}</div><div class="stat-lbl">Depth API</div></div>
          </div>
        </div>
        ${Xt()}
      </div>
      ${jt("lobby")}
    </div>
  `,zt(s,e.navigate),s.querySelector("#btn-cam-perm")?.addEventListener("click",async()=>{const n=await Pe.requestCameraPermission();ie(n?"Camera granted!":"Camera declined — 3D Practice Arena fallback active."),lu(s,e)}),s.querySelector("#btn-apply-opt")?.addEventListener("click",()=>{P.updateSettings({graphics:t.recommendedGraphics,fpsLimit:t.recommendedFps,batterySaver:t.isLowRamDevice,cameraQuality:t.isLowRamDevice?"low":"medium"}),ie("Optimal hardware preset applied!")})}function Zy(s,e,t,i){const n=e.outcome==="win"?"#10b981":e.outcome==="draw"?"#facc15":"#ff2e63",r=Ue.getRoom();s.innerHTML=`
    <div class="screen">
      ${Wt("Match Debrief",!1)}
      <div class="scroll-body">
        <div class="hero-card" style="text-align:center;border-color:${n};">
          <div style="font-size:36px;">${e.outcome==="win"?"🏆":e.outcome==="draw"?"🤝":"💥"}</div>
          <h2 style="margin:6px 0 2px;font-size:26px;color:${n};">${e.outcome.toUpperCase()}</h2>
          <div style="font-size:13px;color:#cbd5e1;">${W(e.config.title)}</div>
          ${e.config.mission?`<div style="font-size:26px;margin-top:6px;">${"⭐".repeat(e.mission_stars)}${"☆".repeat(3-e.mission_stars)}</div>`:""}
          <div style="margin-top:8px;"><span class="pill ${t.server_validated?"pill-emerald":"pill-gold"}">${t.server_validated?"✅ Server-Validated & Anti-Cheat Verified":"💾 Saved Locally (Offline Mode)"}</span></div>
        </div>
        <div class="card">
          <div class="grid-3">
            <div class="stat-box"><div class="stat-val">${e.kills}</div><div class="stat-lbl">Elims</div></div>
            <div class="stat-box"><div class="stat-val">${e.deaths}</div><div class="stat-lbl">Deaths</div></div>
            <div class="stat-box"><div class="stat-val">${t.accuracy}%</div><div class="stat-lbl">Accuracy</div></div>
            <div class="stat-box"><div class="stat-val">+${t.xp_earned}</div><div class="stat-lbl">XP</div></div>
            <div class="stat-box"><div class="stat-val" style="color:#facc15;">+${t.coins_earned}</div><div class="stat-lbl">Coins</div></div>
            <div class="stat-box"><div class="stat-val">${t.rank_delta>=0?"+":""}${t.rank_delta}</div><div class="stat-lbl">Rank RP</div></div>
          </div>
        </div>
        ${e.opponents.length>0?`<div class="card">
                <div class="card-title">📊 Match Standings</div>
                ${e.opponents.map(a=>`<div class="row-between" style="padding:5px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                      <b>${W(a.username)}</b>
                      <span class="pill">${W(a.team.toUpperCase())} &bull; K:${a.kills} / D:${a.deaths}</span>
                    </div>`).join("")}
              </div>`:""}
        <div class="row" style="margin-bottom:10px;">
          ${r?`<button id="btn-room-rematch" class="btn btn-emerald" style="flex:1;">🔁 Vote Rematch (Room ${W(r.room_code)})</button>`:'<button id="btn-replay" class="btn btn-primary" style="flex:1;">🔁 Rematch</button>'}
          <button class="btn btn-ghost" data-nav="lobby" style="flex:1;">🏰 Return to Lobby</button>
        </div>
        ${Xt()}
      </div>
    </div>
  `,zt(s,i.navigate),s.querySelector("#btn-replay")?.addEventListener("click",()=>i.launchMatch(e.config)),s.querySelector("#btn-room-rematch")?.addEventListener("click",()=>{Ue.voteRematch(),ie("Rematch vote sent! Returning to Room Lobby..."),i.navigate("play")})}function Qy(s,e){let t="world",i=!1,n=[],r=[];const a=async()=>{const[l,c]=await Promise.all([P.fetchWorldLeaderboard(),P.fetchPublicSquads()]);i=l.live,n=l.rows,r=c,o()},o=()=>{const l=P.getProfile(),c=new Set(P.getState().friends.filter(u=>u.status==="accepted").map(u=>u.user_id)),d=t==="friends"?n.filter(u=>u.id===l.id||c.has(String(u.id))):t==="country"?n.filter(u=>String(u.country_code||"PK")===l.country_code):n;s.innerHTML=`
      <div class="screen">
        ${Wt("Standing & Leaderboards")}
        <div class="scroll-body">
          <div class="card" style="padding:10px 12px;">
            <div class="row-between">
              <span class="pill ${i?"pill-emerald":"pill-gold"}">${i?"☁️ Live Cloud Rankings":"📱 Local Player Data (Sign in for Live World Rankings)"}</span>
              <span class="pill">${W(l.rank_tier)} • ${l.rank_points} RP</span>
            </div>
          </div>

          <div class="tabs">
            <button class="tab ${t==="world"?"active":""}" data-lt="world">World</button>
            <button class="tab ${t==="friends"?"active":""}" data-lt="friends">Friends</button>
            <button class="tab ${t==="country"?"active":""}" data-lt="country">Country (${W(l.country_code)})</button>
            <button class="tab ${t==="squad"?"active":""}" data-lt="squad">Squads</button>
            <button class="tab ${t==="weekly"?"active":""}" data-lt="weekly">Weekly</button>
            <button class="tab ${t==="seasonal"?"active":""}" data-lt="seasonal">Season 1</button>
          </div>

          <div class="card">
            ${t==="squad"?r.length>0?r.map((u,h)=>`
                    <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                      <div><span class="pill pill-gold">#${h+1}</span> <b style="margin-left:6px;">[${W(u.tag)}] ${W(u.name)}</b><div style="font-size:10px;color:#94a3b8;">Members: ${u.member_count} • Wins: ${u.total_wins}</div></div>
                      <b style="color:#00f0ff;">${u.total_xp} XP</b>
                    </div>
                  `).join(""):'<div class="empty-state">No squads ranked yet. Create a Squad in the Squads hub!</div>':d.length>0?d.map((u,h)=>`
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row">
                      <span class="pill ${h===0?"pill-gold":""}">#${h+1}</span>
                      <span style="font-size:18px;">${qr(String(u.avatar_id||"cyber_striker"))}</span>
                      <div>
                        <div style="font-weight:800;">${W(u.display_name||u.username)} ${u.squad_tag?`<span style="color:#facc15;font-size:11px;">[${W(u.squad_tag)}]</span>`:""}</div>
                        <div style="font-size:10px;color:#94a3b8;">${W(u.rank_tier)} • LV ${u.level} • ${u.wins}W • ${u.accuracy}% ACC • ${W(u.country_code||"PK")}</div>
                      </div>
                    </div>
                    <b style="color:#00f0ff;">${u.rank_points} RP</b>
                  </div>
                `).join(""):'<div class="empty-state">No players in this ranking filter yet.</div>'}
          </div>
          ${Xt()}
        </div>
        ${jt("lobby")}
      </div>
    `,zt(s,e.navigate),s.querySelectorAll("[data-lt]").forEach(u=>u.addEventListener("click",()=>{t=u.getAttribute("data-lt"),o()}))};o(),a()}function e0(s,e){let t=[];const i=async()=>{t=await P.fetchPublicSquads(),n()},n=()=>{const r=P.getProfile(),a=P.getState().mySquad;s.innerHTML=`
      <div class="screen">
        ${Wt("Squads & Clans")}
        <div class="scroll-body">
          ${a?`
              <div class="card card-neon">
                <div class="row-between">
                  <div>
                    <div style="font-size:18px;font-weight:900;color:#00f0ff;">[${W(a.tag)}] ${W(a.name)}</div>
                    <div style="font-size:11px;color:#94a3b8;">${W(a.description)}</div>
                  </div>
                  <button id="btn-leave-sq" class="btn btn-danger btn-sm">Leave</button>
                </div>
                <div class="grid-3" style="margin-top:10px;">
                  <div class="stat-box"><div class="stat-val">${a.total_xp}</div><div class="stat-lbl">Squad XP</div></div>
                  <div class="stat-box"><div class="stat-val">${a.total_wins}</div><div class="stat-lbl">Wins</div></div>
                  <div class="stat-box"><div class="stat-val">${a.member_count}</div><div class="stat-lbl">Members</div></div>
                </div>
                <button class="btn btn-primary btn-block btn-sm" data-nav="play" style="margin-top:10px;">⚔️ Deploy Squad in 2v2 / 4v4 / 6v6</button>
              </div>
            `:`
              <div class="card card-neon">
                <div class="card-title">🛡️ Create New Squad</div>
                <form id="form-create-sq">
                  <div class="grid-2">
                    <div class="field"><label>Squad Name</label><input class="input" id="sq-name" required minlength="3" maxlength="24" placeholder="Cyber Falcons" /></div>
                    <div class="field"><label>Tag (2-5 chars)</label><input class="input" id="sq-tag" required minlength="2" maxlength="5" placeholder="FLCN" /></div>
                  </div>
                  <button type="submit" class="btn btn-primary btn-block">Create Squad</button>
                </form>
              </div>
            `}

          <div class="card">
            <div class="card-title">🌐 Active Squads</div>
            ${t.length>0?t.map(o=>`
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div><b>[${W(o.tag)}] ${W(o.name)}</b><div style="font-size:10px;color:#94a3b8;">${o.total_xp} XP • ${o.total_wins} Wins • ${o.member_count} Members</div></div>
                    ${r.squad_id===o.id?'<span class="pill pill-emerald">Joined</span>':`<button class="btn btn-sm btn-emerald" data-join-sq="${o.id}">Join</button>`}
                  </div>
                `).join(""):'<div class="empty-state">No public squads yet. Be the first to found one!</div>'}
          </div>
          ${Xt()}
        </div>
        ${jt("lobby")}
      </div>
    `,zt(s,e.navigate),s.querySelector("#form-create-sq")?.addEventListener("submit",async o=>{o.preventDefault();const l=await P.createSquad(s.querySelector("#sq-name").value,s.querySelector("#sq-tag").value,"shield_apex");ie(l.ok?"Squad created!":l.error||"Error"),i()}),s.querySelector("#btn-leave-sq")?.addEventListener("click",async()=>{await P.leaveSquad(),ie("Left squad"),i()}),s.querySelectorAll("[data-join-sq]").forEach(o=>o.addEventListener("click",async()=>{const l=t.find(d=>d.id===o.getAttribute("data-join-sq"));if(!l)return;const c=await P.joinSquad(l);ie(c.ok?`Joined [${l.tag}] ${l.name}!`:c.error||"Error"),i()}))};n(),i()}function t0(s,e){let t="friends",i=[];P.loadFriends().catch(()=>{});const n=()=>{const r=P.getState(),a=r.friends.filter(l=>l.status==="accepted"),o=r.friends.filter(l=>l.status==="pending_incoming");s.innerHTML=`
      <div class="screen">
        ${Wt("Friends & Invites")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="friends"?"active":""}" data-ft="friends">Friends (${a.length})</button>
            <button class="tab ${t==="requests"?"active":""}" data-ft="requests">Requests (${o.length})</button>
            <button class="tab ${t==="search"?"active":""}" data-ft="search">Find Player</button>
          </div>
          ${t==="friends"?a.length>0?a.map(l=>`<div class="card">
                    <div class="row-between">
                      <div><span class="status-dot ${l.online_status==="online"?"dot-online":"dot-offline"}"></span> <b>${W(l.username)}</b> <span style="font-size:11px;color:#94a3b8;">(${W(l.player_code)})</span></div>
                      <span class="pill">${W(l.online_status)}</span>
                    </div>
                    <div class="row wrap" style="margin-top:8px;">
                      <button class="btn btn-sm btn-primary" data-inv="${l.user_id}">⚔️ Invite Match</button>
                      <button class="btn btn-sm btn-ghost" data-rem="${l.friendship_id}">Remove</button>
                      <button class="btn btn-sm btn-danger" data-blk="${l.user_id}:${W(l.username)}">Block & Report</button>
                    </div>
                  </div>`).join(""):'<div class="card empty-state">No friends added yet. Search by username or Player ID (MS-XXXXXX).</div>':t==="requests"?o.length>0?o.map(l=>`<div class="card row-between"><div><b>${W(l.username)}</b> (${W(l.player_code)})</div><div class="row"><button class="btn btn-sm btn-emerald" data-acc="${l.friendship_id}">Accept</button><button class="btn btn-sm btn-danger" data-rej="${l.friendship_id}">Reject</button></div></div>`).join(""):'<div class="card empty-state">No incoming requests.</div>':`<div class="card card-neon">
                  <form id="form-fsearch" class="row">
                    <input class="input" id="fq" placeholder="Username or MS-XXXXXX" style="flex:1;" required />
                    <button type="submit" class="btn btn-primary">Search</button>
                  </form>
                  ${P.isSignedInCloud?"":'<div style="font-size:11px;color:#facc15;margin-top:8px;">Sign in with Google or Email to search & add online friends.</div>'}
                </div>
                ${i.map(l=>`<div class="card row-between"><div><b>${W(l.username)}</b> • ${W(l.player_code)} • LV ${l.level}</div><button class="btn btn-sm btn-emerald" data-add="${l.id}">➕ Add</button></div>`).join("")}`}
          ${Xt()}
        </div>
        ${jt("lobby")}
      </div>
    `,zt(s,e.navigate),s.querySelectorAll("[data-ft]").forEach(l=>l.addEventListener("click",()=>{t=l.getAttribute("data-ft"),n()})),s.querySelector("#form-fsearch")?.addEventListener("submit",async l=>{l.preventDefault(),i=await P.searchPlayers(s.querySelector("#fq").value),i.length===0&&ie("No players found."),n()}),s.querySelectorAll("[data-add]").forEach(l=>l.addEventListener("click",async()=>{const c=await P.sendFriendRequest(l.getAttribute("data-add")||"");ie(c.ok?"Request sent!":c.error||""),n()})),s.querySelectorAll("[data-acc]").forEach(l=>l.addEventListener("click",async()=>{await P.respondFriendRequest(l.getAttribute("data-acc")||"",!0),n()})),s.querySelectorAll("[data-rej]").forEach(l=>l.addEventListener("click",async()=>{await P.respondFriendRequest(l.getAttribute("data-rej")||"",!1),n()})),s.querySelectorAll("[data-rem]").forEach(l=>l.addEventListener("click",async()=>{await P.removeFriend(l.getAttribute("data-rem")||""),n()})),s.querySelectorAll("[data-inv]").forEach(l=>l.addEventListener("click",async()=>{const c=Ue.getRoom();if(!c){ie("Create a FFA or Team room in PLAY first!"),e.navigate("play");return}const d=await P.sendRoomInvite(c.id,l.getAttribute("data-inv")||"");ie(d.ok?"Match invite sent!":d.error||"")})),s.querySelectorAll("[data-blk]").forEach(l=>l.addEventListener("click",async()=>{const[c,d]=(l.getAttribute("data-blk")||"").split(":");await P.blockPlayer(c),await P.reportPlayer(c,"unsportsmanlike",`Reported ${d}`),ie(`${d} blocked & reported.`),n()}))};n()}function i0(s,e){let t="stats";const i=()=>{const n=P.getProfile(),r=P.getState(),a=P.getActiveLoadout(),o=n.shots_fired>0?(n.shots_hit/n.shots_fired*100).toFixed(1):"0.0",l=(n.kills/Math.max(1,n.deaths)).toFixed(2);s.innerHTML=`
      <div class="screen">
        ${Wt("Commander Profile")}
        <div class="scroll-body">
          <div class="card card-neon">
            <div class="row-between">
              <div class="row">
                <div style="width:52px;height:52px;border-radius:14px;border:2px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:26px;">${qr(n.avatar_id)}</div>
                <div>
                  <div style="font-weight:900;font-size:17px;">${W(n.display_name)}</div>
                  <div style="font-size:12px;color:#00f0ff;">${W(n.title)} • ${W(n.rank_tier)} (${n.rank_points} RP)</div>
                  <div style="font-size:11px;color:#94a3b8;">ID: <b>${W(n.player_code)}</b> • Squad: <b>${W(n.squad_name||"None")}</b></div>
                </div>
              </div>
              <span class="pill pill-gold">LV ${n.level}</span>
            </div>
          </div>

          ${n.is_guest?`<div class="card" style="border-color:#facc15;">
                  <div class="card-title">🔗 Link Guest Progress to Permanent Cloud Account</div>
                  <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">All your earned Coins (${n.coins}), XP (${n.xp}), Weapons, and Mission Stars will transfer automatically!</div>
                  <div class="row">
                    <button id="btn-link-google" class="btn btn-google btn-sm" style="flex:1;">🔵 Link Google</button>
                    <button class="btn btn-gold btn-sm" data-nav="settings" style="flex:1;">📧 Link Email</button>
                  </div>
                </div>`:""}

          <div class="tabs">
            <button class="tab ${t==="stats"?"active":""}" data-pt="stats">Stats & Gear</button>
            <button class="tab ${t==="history"?"active":""}" data-pt="history">Matches (${r.matches.length})</button>
            <button class="tab ${t==="edit"?"active":""}" data-pt="edit">Customize</button>
          </div>

          ${t==="stats"?`
                <div class="grid-3" style="margin-bottom:10px;">
                  <div class="stat-box"><div class="stat-val">${n.wins}</div><div class="stat-lbl">Wins</div></div>
                  <div class="stat-box"><div class="stat-val">${n.losses}</div><div class="stat-lbl">Losses</div></div>
                  <div class="stat-box"><div class="stat-val">${o}%</div><div class="stat-lbl">Accuracy</div></div>
                  <div class="stat-box"><div class="stat-val">${n.kills}</div><div class="stat-lbl">Kills</div></div>
                  <div class="stat-box"><div class="stat-val">${l}</div><div class="stat-lbl">K/D Ratio</div></div>
                  <div class="stat-box"><div class="stat-val">🔥 ${n.best_win_streak}</div><div class="stat-lbl">Best Streak</div></div>
                </div>
                <div class="card">
                  <div class="card-title">🔫 Favourite Active Weapons</div>
                  <div style="font-size:12px;color:#cbd5e1;">Primary: <b>${W(Gt(a.primary).name)}</b> • Secondary: <b>${W(Gt(a.secondary).name)}</b></div>
                </div>
              `:t==="history"?r.matches.length>0?r.matches.map(c=>`<div class="card">
                    <div class="row-between"><b style="color:${c.outcome==="win"?"#10b981":"#ff2e63"};">${c.outcome.toUpperCase()} • ${W(c.game_mode.toUpperCase())}</b><span class="pill">${c.server_validated?"Verified":"Local"}</span></div>
                    <div style="font-size:12px;color:#cbd5e1;margin:5px 0;">K/D: ${c.kills}/${c.deaths} • Acc: ${c.accuracy}% • +${c.xp_earned} XP • +${c.coins_earned}🪙</div>
                    <div class="row-between" style="font-size:10px;color:#94a3b8;"><span>${new Date(c.created_at).toLocaleString()}</span><button class="btn btn-sm btn-ghost" data-rep="${W(c.game_mode)}">🔁 Rematch</button></div>
                  </div>`).join(""):'<div class="card empty-state">No matches played yet.</div>':`<div class="card">
                  <form id="form-ep">
                    <div class="field"><label>Display Name</label><input class="input" id="ep-name" value="${W(n.display_name)}" maxlength="30" required /></div>
                    <div class="grid-2">
                      <div class="field"><label>Country Code</label><input class="input" id="ep-cc" value="${W(n.country_code)}" maxlength="3" /></div>
                      <div class="field"><label>Title</label><select class="select" id="ep-title">${wf.map(c=>`<option value="${W(c)}" ${n.title===c?"selected":""}>${W(c)}</option>`).join("")}</select></div>
                    </div>
                    <div class="field"><label>Badge</label><select class="select" id="ep-badge">${Mf.map(c=>`<option value="${c.id}" ${n.badge===c.id?"selected":""}>${c.icon} ${W(c.label)}</option>`).join("")}</select></div>
                    <div class="field"><label>Avatar</label><div class="grid-3">${wd.map(c=>`<button type="button" class="btn btn-sm ${n.avatar_id===c.id?"btn-primary":"btn-ghost"}" data-av="${c.id}">${c.emoji} ${W(c.label.split(" ")[0])}</button>`).join("")}</div></div>
                    <button type="submit" class="btn btn-primary btn-block">Save Profile</button>
                  </form>
                </div>`}
          ${Xt()}
        </div>
        ${jt("lobby")}
      </div>
    `,zt(s,e.navigate),s.querySelectorAll("[data-pt]").forEach(c=>c.addEventListener("click",()=>{t=c.getAttribute("data-pt"),i()})),s.querySelector("#btn-link-google")?.addEventListener("click",async()=>{const c=await P.signInWithGoogle();ie(c.ok?"Linking Google...":c.error||"")}),s.querySelectorAll("[data-av]").forEach(c=>c.addEventListener("click",async()=>{await P.updateProfile({avatar_id:c.getAttribute("data-av")||"cyber_striker"}),i()})),s.querySelector("#form-ep")?.addEventListener("submit",async c=>{c.preventDefault(),await P.updateProfile({display_name:s.querySelector("#ep-name").value.trim(),country_code:s.querySelector("#ep-cc").value.trim().toUpperCase()||"PK",title:s.querySelector("#ep-title").value,badge:s.querySelector("#ep-badge").value}),ie("Profile updated!"),i()}),s.querySelectorAll("[data-rep]").forEach(c=>c.addEventListener("click",()=>e.launchMatch({mode:c.getAttribute("data-rep")||"solo",title:"Rematch"})))};i()}function n0(s,e){let t="game",i=null;const n=()=>{const r=P.getSettings(),a=P.getProfile(),o=P.getState().blockedIds;s.innerHTML=`
      <div class="screen">
        ${Wt("Settings")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="account"?"active":""}" data-sc="account">Account</button>
            <button class="tab ${t==="safety"?"active":""}" data-sc="safety">Safety</button>
            <button class="tab ${t==="game"?"active":""}" data-sc="game">Game &amp; AR</button>
            <button class="tab ${t==="alerts"?"active":""}" data-sc="alerts">Alerts</button>
            <button class="tab ${t==="privacy"?"active":""}" data-sc="privacy">Privacy</button>
          </div>

          ${t==="account"?`
              <div class="card card-neon">
                <div class="card-title">👤 Account Identity &amp; Security</div>
                <div style="font-size:12px;color:#cbd5e1;line-height:1.7;margin-bottom:10px;">
                  Username: <b>@${W(a.username)}</b> &bull; Player ID: <b>${W(a.player_code)}</b><br/>
                  Email: <b>${W(a.email||"Not linked (Offline Guest)")}</b><br/>
                  Google Account: <b>${a.google_linked?"Linked ✓":"Not linked"}</b>
                </div>
                ${a.is_guest?`<form id="form-link-email" style="margin-bottom:10px;">
                        <div class="grid-2"><input class="input" type="email" id="le-email" required placeholder="Email to link" /><input class="input" type="password" id="le-pass" required minlength="6" placeholder="Password" /></div>
                        <button type="submit" class="btn btn-gold btn-sm btn-block" style="margin-top:6px;">Link Guest Progress to Email Account</button>
                      </form>
                      <button id="btn-set-google" class="btn btn-google btn-sm btn-block" style="margin-bottom:10px;">Link Google Account</button>`:`<form id="form-chpass" class="row" style="margin-bottom:8px;">
                        <input class="input" type="password" id="np-pass" minlength="6" placeholder="New password (6+ chars)" style="flex:1;" required />
                        <button type="submit" class="btn btn-primary btn-sm">Change Pass</button>
                      </form>
                      <form id="form-chemail" class="row" style="margin-bottom:10px;">
                        <input class="input" type="email" id="ne-email" placeholder="New email address" style="flex:1;" required />
                        <button type="submit" class="btn btn-ghost btn-sm">Change Email</button>
                      </form>
                      <button id="btn-revoke-all" class="btn btn-ghost btn-sm btn-block" style="margin-bottom:10px;">🔒 Revoke All Active Sessions</button>`}
                <div class="grid-2">
                  <button id="btn-s-logout" class="btn btn-gold btn-sm">🚪 Secure Logout</button>
                  <button id="btn-s-delete" class="btn btn-danger btn-sm">🗑️ Delete Account</button>
                </div>
              </div>
            `:t==="safety"?`
              <div class="card">
                <div class="card-title">🛡️ Safety &amp; Parental Controls</div>
                <label class="row" style="font-size:12px;margin-bottom:10px;"><input type="checkbox" id="saf-parent" ${a.privacy_settings.safePlayParentalLock?"checked":""} /> Safe Play Mode (restrict public invites &amp; chat)</label>
                <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;">Blocked Players: <b>${o.length}</b></div>
                <div style="font-size:11px;color:#cbd5e1;line-height:1.5;">No physical home address is collected or exposed. All weapons are 100% fictional energy laser-tag equipment.</div>
              </div>
            `:t==="game"?`
              <div class="card card-neon">
                <div class="card-title">🎮 Graphics, Orientation, Controls &amp; Audio</div>
                <div class="grid-2">
                  <div class="field"><label>Graphics Preset</label><select class="select" id="g-gfx"><option value="low" ${r.graphics==="low"?"selected":""}>Low (Infinix Smart 9)</option><option value="medium" ${r.graphics==="medium"?"selected":""}>Medium</option><option value="high" ${r.graphics==="high"?"selected":""}>High</option><option value="ultra" ${r.graphics==="ultra"?"selected":""}>Ultra (3D Max)</option></select></div>
                  <div class="field"><label>Frame Rate</label><select class="select" id="g-fps"><option value="30" ${r.fpsLimit===30?"selected":""}>30 FPS</option><option value="60" ${r.fpsLimit===60?"selected":""}>60 FPS</option></select></div>
                  <div class="field"><label>Texture Quality</label><select class="select" id="g-tex"><option value="low" ${r.textureQuality==="low"?"selected":""}>Low</option><option value="medium" ${r.textureQuality==="medium"?"selected":""}>Medium</option><option value="high" ${r.textureQuality==="high"?"selected":""}>High</option></select></div>
                  <div class="field"><label>Shadow Quality</label><select class="select" id="g-shd"><option value="off" ${r.shadowQuality==="off"?"selected":""}>Off</option><option value="low" ${r.shadowQuality==="low"?"selected":""}>Low</option><option value="high" ${r.shadowQuality==="high"?"selected":""}>High</option></select></div>
                  <div class="field"><label>Effects Quality</label><select class="select" id="g-fx"><option value="low" ${r.effectsQuality==="low"?"selected":""}>Low</option><option value="medium" ${r.effectsQuality==="medium"?"selected":""}>Medium</option><option value="high" ${r.effectsQuality==="high"?"selected":""}>High</option></select></div>
                  <div class="field"><label>Camera Quality</label><select class="select" id="g-cam"><option value="low" ${r.cameraQuality==="low"?"selected":""}>Low (480p)</option><option value="medium" ${r.cameraQuality==="medium"?"selected":""}>Medium (540p)</option><option value="high" ${r.cameraQuality==="high"?"selected":""}>High (720p)</option></select></div>
                  <div class="field"><label>Orientation Mode</label><select class="select" id="g-orient"><option value="auto_rotate" ${r.orientationMode==="auto_rotate"?"selected":""}>Auto Rotate</option><option value="landscape_lock" ${r.orientationMode==="landscape_lock"?"selected":""}>Landscape Lock</option><option value="portrait_menu" ${r.orientationMode==="portrait_menu"?"selected":""}>Portrait Menu</option></select></div>
                  <div class="field"><label>HUD Layout</label><select class="select" id="g-hudl"><option value="standard" ${r.hudLayout==="standard"?"selected":""}>Standard</option><option value="compact" ${r.hudLayout==="compact"?"selected":""}>Compact</option><option value="claw" ${r.hudLayout==="claw"?"selected":""}>4-Finger Claw</option></select></div>
                  <div class="field"><label>Crosshair</label><select class="select" id="g-xh"><option value="tactical_cross" ${r.crosshairStyle==="tactical_cross"?"selected":""}>Tactical Cross</option><option value="cyber_dot" ${r.crosshairStyle==="cyber_dot"?"selected":""}>Cyber Dot</option><option value="ring_pulse" ${r.crosshairStyle==="ring_pulse"?"selected":""}>Ring Pulse</option><option value="chevron" ${r.crosshairStyle==="chevron"?"selected":""}>Chevron</option></select></div>
                  <div class="field"><label>Colorblind Mode</label><select class="select" id="g-cb"><option value="default" ${r.colorblindMode==="default"?"selected":""}>Default</option><option value="protanopia" ${r.colorblindMode==="protanopia"?"selected":""}>Protanopia</option><option value="deuteranopia" ${r.colorblindMode==="deuteranopia"?"selected":""}>Deuteranopia</option><option value="tritanopia" ${r.colorblindMode==="tritanopia"?"selected":""}>Tritanopia</option></select></div>
                  <div class="field"><label>Voice Chat</label><select class="select" id="g-vc"><option value="muted" ${r.voiceChatMode==="muted"?"selected":""}>Muted (No Mic Needed)</option><option value="ptt" ${r.voiceChatMode==="ptt"?"selected":""}>Push-to-Talk Ready</option><option value="open" ${r.voiceChatMode==="open"?"selected":""}>Squad Open Ready</option></select></div>
                  <div class="field"><label>Language</label><select class="select" id="g-lang"><option value="en" ${r.language==="en"?"selected":""}>English</option><option value="ur" ${r.language==="ur"?"selected":""}>اردو</option><option value="ar" ${r.language==="ar"?"selected":""}>العربية</option><option value="es" ${r.language==="es"?"selected":""}>Español</option></select></div>
                </div>
                <div class="field"><label>Resolution Scale (${Math.round(r.resolutionScale*100)}%)</label><input type="range" id="g-res" min="0.6" max="1" step="0.05" value="${r.resolutionScale}" style="width:100%;" /></div>
                <div class="field"><label>Camera Sensitivity (${r.cameraSensitivity.toFixed(1)}x)</label><input type="range" id="g-csens" min="0.4" max="2.5" step="0.1" value="${r.cameraSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>Aim Sensitivity (${r.aimSensitivity.toFixed(1)}x)</label><input type="range" id="g-asens" min="0.4" max="2.5" step="0.1" value="${r.aimSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>ADS Sensitivity (${r.adsSensitivity.toFixed(1)}x)</label><input type="range" id="g-adssens" min="0.3" max="2.0" step="0.1" value="${r.adsSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>HUD Opacity (${Math.round(r.hudOpacity*100)}%)</label><input type="range" id="g-hud" min="0.4" max="1" step="0.05" value="${r.hudOpacity}" style="width:100%;" /></div>
                <div class="field"><label>Master Volume (${Math.round(r.masterVolume*100)}%)</label><input type="range" id="g-vol" min="0" max="1" step="0.05" value="${r.masterVolume}" style="width:100%;" /></div>
                <div class="row wrap" style="font-size:12px;">
                  <label class="row"><input type="checkbox" id="g-gyro" ${r.gyroEnabled?"checked":""} /> Gyroscope Aim</label>
                  <label class="row"><input type="checkbox" id="g-dynres" ${r.dynamicResolution?"checked":""} /> Dynamic Res</label>
                  <label class="row"><input type="checkbox" id="g-vib" ${r.hapticsEnabled?"checked":""} /> Vibration</label>
                  <label class="row"><input type="checkbox" id="g-rot" ${r.autoRotation?"checked":""} /> Auto-Rotation</label>
                  <label class="row"><input type="checkbox" id="g-lh" ${r.leftHanded?"checked":""} /> Left-Handed</label>
                  <label class="row"><input type="checkbox" id="g-batt" ${r.batterySaver?"checked":""} /> Battery Saver</label>
                </div>
                <div class="grid-2" style="margin-top:10px;">
                  <button class="btn btn-ghost btn-sm" data-nav="compatibility">📱 AR Calibration</button>
                  <button id="btn-net-diag" class="btn btn-primary btn-sm">📡 Network Test</button>
                </div>
                ${i?`<div class="card" style="margin-top:10px;background:rgba(6,11,24,0.85);font-size:11px;">
                        <b>Live Network Diagnostics:</b><br/>
                        Cloud Server: <b style="color:${i.cloudReachable?"#10b981":"#ff2e63"};">${i.cloudReachable?"REACHABLE ✓":"OFFLINE / UNREACHABLE"}</b> &bull; RTT: <b>${i.latencyMs} ms</b><br/>
                        Local Wi-Fi IP: <b>${W(i.localIp)}</b> &bull; Device Online: <b>${i.online?"Yes":"No"}</b>
                      </div>`:""}
              </div>
            `:t==="alerts"?`
              <div class="card">
                <div class="card-title">🔔 Notification Alerts</div>
                <div style="display:flex;flex-direction:column;gap:10px;font-size:13px;">
                  <label class="row"><input type="checkbox" id="al-inv" ${a.alert_settings.matchInvites?"checked":""} /> Match Invitations</label>
                  <label class="row"><input type="checkbox" id="al-fr" ${a.alert_settings.friendRequests?"checked":""} /> Friend Requests</label>
                  <label class="row"><input type="checkbox" id="al-day" ${a.alert_settings.dailyRewards?"checked":""} /> Daily Rewards</label>
                  <label class="row"><input type="checkbox" id="al-mis" ${a.alert_settings.missionReminders?"checked":""} /> Mission Reminders</label>
                  <label class="row"><input type="checkbox" id="al-sq" ${a.alert_settings.squadAlerts?"checked":""} /> Squad Notifications</label>
                  <label class="row"><input type="checkbox" id="al-ev" ${a.alert_settings.events?"checked":""} /> Special Events</label>
                </div>
              </div>
            `:`
              <div class="card">
                <div class="card-title">🔒 Privacy &amp; Data Controls</div>
                <div class="field">
                  <label>Profile Visibility</label>
                  <select class="select" id="pr-vis">
                    <option value="public" ${a.privacy_settings.profileVisibility==="public"?"selected":""}>Public</option>
                    <option value="friends" ${a.privacy_settings.profileVisibility==="friends"?"selected":""}>Friends Only</option>
                    <option value="private" ${a.privacy_settings.profileVisibility==="private"?"selected":""}>Private</option>
                  </select>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;margin-bottom:12px;">
                  <label class="row"><input type="checkbox" id="pr-onl" ${a.privacy_settings.showOnline?"checked":""} /> Show Online Status</label>
                  <label class="row"><input type="checkbox" id="pr-fr" ${a.privacy_settings.allowFriendRequests?"checked":""} /> Allow Friend Requests</label>
                  <label class="row"><input type="checkbox" id="pr-mh" ${a.privacy_settings.showMatchHistory?"checked":""} /> Show Match History</label>
                </div>
                <button id="btn-clr-cache" class="btn btn-ghost btn-sm btn-block">🧹 Clear Local Cache</button>
              </div>
            `}
          ${Xt()}
        </div>
        ${jt("lobby")}
      </div>
    `,zt(s,e.navigate),s.querySelectorAll("[data-sc]").forEach(l=>l.addEventListener("click",()=>{t=l.getAttribute("data-sc"),n()})),s.querySelector("#form-link-email")?.addEventListener("submit",async l=>{l.preventDefault();const c=await P.linkGuestWithEmail(s.querySelector("#le-email").value,s.querySelector("#le-pass").value);ie(c.ok?c.message||"Account linked!":c.error||"Error")}),s.querySelector("#btn-set-google")?.addEventListener("click",async()=>{const l=await P.signInWithGoogle();ie(l.ok?"Opening Google...":l.error||"")}),s.querySelector("#form-chpass")?.addEventListener("submit",async l=>{l.preventDefault();const c=await P.updatePassword(s.querySelector("#np-pass").value);ie(c.ok?"Password updated!":c.error||"Error")}),s.querySelector("#form-chemail")?.addEventListener("submit",async l=>{l.preventDefault();const c=await P.updateEmail(s.querySelector("#ne-email").value);ie(c.ok?c.message||"Verification sent!":c.error||"Error")}),s.querySelector("#btn-revoke-all")?.addEventListener("click",async()=>{if(!window.confirm("Sign out of all active devices and revoke all cloud sessions?"))return;const l=await P.revokeAllSessions();ie(l.ok?"All sessions revoked.":l.error||"Error"),e.navigate("auth")}),s.querySelector("#btn-s-logout")?.addEventListener("click",async()=>{await P.signOut(),ie("Logged out."),e.navigate("auth")}),s.querySelector("#btn-s-delete")?.addEventListener("click",async()=>{if(!window.confirm("Delete your Mobeen Strike AR profile & game data permanently?"))return;const l=await P.deleteAccount();ie(l.ok?"Profile deleted.":l.error||"Error"),l.ok&&e.navigate("auth")}),s.querySelectorAll("#g-gfx,#g-fps,#g-tex,#g-shd,#g-fx,#g-cam,#g-orient,#g-hudl,#g-xh,#g-cb,#g-vc,#g-lang,#g-res,#g-csens,#g-asens,#g-adssens,#g-hud,#g-vol,#g-gyro,#g-dynres,#g-vib,#g-rot,#g-lh,#g-batt").forEach(l=>l.addEventListener("change",()=>{const c=P.updateSettings({graphics:s.querySelector("#g-gfx").value,fpsLimit:Number(s.querySelector("#g-fps").value),textureQuality:s.querySelector("#g-tex").value,shadowQuality:s.querySelector("#g-shd").value,effectsQuality:s.querySelector("#g-fx").value,cameraQuality:s.querySelector("#g-cam").value,orientationMode:s.querySelector("#g-orient").value,hudLayout:s.querySelector("#g-hudl").value,crosshairStyle:s.querySelector("#g-xh").value,colorblindMode:s.querySelector("#g-cb").value,voiceChatMode:s.querySelector("#g-vc").value,language:s.querySelector("#g-lang").value,resolutionScale:Number(s.querySelector("#g-res").value),cameraSensitivity:Number(s.querySelector("#g-csens").value),aimSensitivity:Number(s.querySelector("#g-asens").value),adsSensitivity:Number(s.querySelector("#g-adssens").value),hudOpacity:Number(s.querySelector("#g-hud").value),masterVolume:Number(s.querySelector("#g-vol").value),gyroEnabled:s.querySelector("#g-gyro").checked,dynamicResolution:s.querySelector("#g-dynres").checked,hapticsEnabled:s.querySelector("#g-vib").checked,autoRotation:s.querySelector("#g-rot").checked,leftHanded:s.querySelector("#g-lh").checked,batterySaver:s.querySelector("#g-batt").checked});Ct.configure(c.masterVolume,c.sfxVolume,c.musicVolume),Pe.setCameraQuality(c.cameraQuality),Pe.setOrientationMode(c.orientationMode),ie("Game settings saved!"),n()})),s.querySelector("#btn-net-diag")?.addEventListener("click",async()=>{ie("Testing cloud & LAN connectivity..."),i=await P.runNetworkDiagnostics(),n()}),s.querySelectorAll("#al-inv,#al-fr,#al-day,#al-mis,#al-sq,#al-ev").forEach(l=>l.addEventListener("change",async()=>{await P.updateProfile({alert_settings:{matchInvites:s.querySelector("#al-inv").checked,friendRequests:s.querySelector("#al-fr").checked,dailyRewards:s.querySelector("#al-day").checked,missionReminders:s.querySelector("#al-mis").checked,squadAlerts:s.querySelector("#al-sq").checked,events:s.querySelector("#al-ev").checked}}),ie("Alert preferences saved!")})),s.querySelector("#saf-parent")?.addEventListener("change",async l=>{await P.updateProfile({privacy_settings:{...a.privacy_settings,safePlayParentalLock:l.target.checked}}),ie("Safety control updated!")}),s.querySelectorAll("#pr-vis,#pr-onl,#pr-fr,#pr-mh").forEach(l=>l.addEventListener("change",async()=>{await P.updateProfile({privacy_settings:{...a.privacy_settings,profileVisibility:s.querySelector("#pr-vis").value,showOnline:s.querySelector("#pr-onl").checked,allowFriendRequests:s.querySelector("#pr-fr").checked,showMatchHistory:s.querySelector("#pr-mh").checked}}),ie("Privacy settings saved!")})),s.querySelector("#btn-clr-cache")?.addEventListener("click",()=>{P.clearAllCache(),ie("Cache cleared."),n()})};n()}const bt=document.getElementById("app");let yt="splash",Us=null,Ii=null,Oo=null,Fo=null,bn="",id=!1;function Bo(){Us&&(Us.stop(!0),Us=null),Ii&&(Ii(),Ii=null)}const Rt={navigate(s){Bo(),yt=s,ki()},launchMatch(s){Bo(),yt="battle",Us=jy(bt,s,async e=>{Us=null,Oo=e,Fo=await P.submitMatchResult({room_id:e.config.room?.id||null,game_mode:e.config.mode,is_multiplayer:!!e.config.room,is_ranked:!!e.config.isRanked,ar_mode:e.ar_mode,duration_seconds:e.duration_seconds,outcome:e.outcome,kills:e.kills,deaths:e.deaths,shots_fired:e.shots_fired,shots_hit:e.shots_hit,precision_hits:e.precision_hits,damage_dealt:e.damage_dealt,mission_id:e.config.mission?.id||null,mission_stars:e.mission_stars,waves_cleared:e.waves_cleared,boss_defeated:e.boss_defeated,opponents:e.opponents}),yt="results",ki()})},refresh(){ki()}};function s0(){P.isPasswordRecoveryActive?yt="reset_password":P.getProfile()?yt=bn?"play":"lobby":yt="auth",ki()}function ki(){switch(Bo(),yt!=="splash"&&yt!=="auth"&&yt!=="reset_password"&&!P.getProfile()&&(yt="auth"),yt){case"splash":Ii=Xy(bt,()=>s0());break;case"auth":Yy(bt,Rt);break;case"reset_password":Ky(bt,Rt);break;case"lobby":Ii=td(bt,Rt);break;case"play":{const s=bn;bn="",Ii=Jy(bt,Rt,s);break}case"army":Ii=Vy(bt,Rt);break;case"factory":Ii=Gy(bt,Rt);break;case"store":qy(bt,Rt);break;case"battlepass":Wy(bt,Rt);break;case"standing":Qy(bt,Rt);break;case"squads":e0(bt,Rt);break;case"friends":t0(bt,Rt);break;case"profile":i0(bt,Rt);break;case"settings":n0(bt,Rt);break;case"compatibility":lu(bt,Rt);break;case"notifications":ou(bt,Rt);break;case"results":Oo&&Fo?Zy(bt,Oo,Fo,Rt):(yt="lobby",Ii=td(bt,Rt));break}}async function r0(){const s=P.getSettings();Ct.configure(s.masterVolume,s.sfxVolume,s.musicVolume),Pe.setOrientationMode(s.orientationMode||"auto_rotate");try{const e=new URLSearchParams(window.location.search),t=e.get("join");t&&t.trim().length>=4&&(bn=t.trim().toUpperCase()),(e.get("type")==="recovery"||window.location.hash.includes("type=recovery")||e.get("error_description"))&&await P.handleOAuthCallbackUrl(window.location.href)}catch{}Pe.onRoomInvite(e=>{bn=e.trim().toUpperCase(),ie(`Room Invite received: ${bn}`),P.getProfile()&&(yt="play",ki())}),yt=P.isPasswordRecoveryActive?"reset_password":"splash",ki(),await P.restoreSession(),id=!0,P.isPasswordRecoveryActive&&yt!=="reset_password"&&(yt="reset_password",ki()),P.subscribe(()=>{if(P.isPasswordRecoveryActive&&yt!=="reset_password"){yt="reset_password",ki();return}id&&yt==="auth"&&P.getProfile()&&(ie("Signed in successfully!"),yt=bn?"play":"lobby",ki())})}r0();export{Eu as g};
