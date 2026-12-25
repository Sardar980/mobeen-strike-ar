var Eu=Object.defineProperty;var Au=(n,e,t)=>e in n?Eu(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var U=(n,e,t)=>Au(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();class Tu{constructor(){U(this,"ctx",null);U(this,"masterVolume",.85);U(this,"sfxVolume",.9);U(this,"musicVolume",.25);U(this,"voiceVolume",.8);U(this,"muted",!1);U(this,"indoorMode",!1);U(this,"ambientNode",null);U(this,"ambientGain",null);U(this,"lastDroneBuzzMs",0)}configure(e,t,i,s=this.voiceVolume){if(this.masterVolume=Math.max(0,Math.min(1,e)),this.sfxVolume=Math.max(0,Math.min(1,t)),this.musicVolume=Math.max(0,Math.min(1,i)),this.voiceVolume=Math.max(0,Math.min(1,s)),this.ambientGain&&this.ctx){const a=this.muted?0:this.masterVolume*this.musicVolume*.045;this.ambientGain.gain.setTargetAtTime(a,this.ctx.currentTime,.12)}}setMuted(e){if(this.muted=e,this.ambientGain&&this.ctx){const t=e?0:this.masterVolume*this.musicVolume*.045;this.ambientGain.gain.setTargetAtTime(t,this.ctx.currentTime,.08)}}setIndoorAcoustics(e){this.indoorMode=e}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}gain(){return this.muted?0:this.masterVolume*this.sfxVolume}connectOutput(e,t,i=0){if(typeof e.createStereoPanner=="function"&&Math.abs(i)>.02){const s=e.createStereoPanner();s.pan.setValueAtTime(Math.max(-1,Math.min(1,i)),e.currentTime),t.connect(s),s.connect(e.destination)}else t.connect(e.destination)}playFilteredBurst(e,t,i,s=0,a=0,r=.34,l=1.1){const o=this.ensureContext(),c=this.gain()*i;if(!o||c<=.004)return;const d=o.currentTime+a,h=Math.max(256,Math.floor(o.sampleRate*e)),f=o.createBuffer(1,h,o.sampleRate),g=f.getChannelData(0);for(let m=0;m<h;m++)g[m]=(Math.random()*2-1)*Math.exp(-m/(h*r));const u=o.createBufferSource();u.buffer=f;const v=o.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(this.indoorMode?t*.86:t,d),v.Q.setValueAtTime(this.indoorMode?l*1.35:l,d);const p=o.createGain();p.gain.setValueAtTime(c,d),p.gain.exponentialRampToValueAtTime(8e-4,d+e),u.connect(v),v.connect(p),this.connectOutput(o,p,s),u.start(d),u.stop(d+e+.015),this.indoorMode&&i>=.25&&a===0&&this.playFilteredBurst(e*.9,t*.68,i*.24,s*.5,.048,.45,.9)}playLowPunch(e,t,i,s,a=0){const r=this.ensureContext(),l=this.gain()*s;if(!r||l<=.004)return;const o=r.currentTime,c=r.createOscillator(),d=r.createGain();c.type="triangle",c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(28,t),o+i),d.gain.setValueAtTime(l,o),d.gain.exponentialRampToValueAtTime(.001,o+i),c.connect(d),this.connectOutput(r,d,a),c.start(o),c.stop(o+i+.01)}playWeaponFire(e,t=0){switch(e){case"pistol":this.playLowPunch(220,62,.075,.34,t),this.playFilteredBurst(.095,1950,.38,t,0,.26),this.playFilteredBurst(.045,3600,.16,t,.025,.3);break;case"rifle":this.playLowPunch(195,48,.105,.42,t),this.playFilteredBurst(.13,1380,.46,t,0,.28),this.playFilteredBurst(.055,3100,.18,t,.02,.25);break;case"smg":this.playLowPunch(250,75,.058,.28,t),this.playFilteredBurst(.068,2250,.33,t,0,.25);break;case"shotgun":this.playLowPunch(155,34,.22,.56,t),this.playFilteredBurst(.25,760,.62,t,0,.35,.75),this.playFilteredBurst(.11,2100,.26,t,.015,.3);break;case"sniper":this.playLowPunch(180,36,.26,.54,t),this.playFilteredBurst(.28,1650,.56,t,0,.32,.85),this.playFilteredBurst(.12,3400,.22,t,.03,.28);break;case"cannon":this.playLowPunch(130,30,.32,.58,t),this.playFilteredBurst(.32,540,.6,t,0,.38,.7);break;case"dual":this.playLowPunch(235,68,.075,.32,t),this.playFilteredBurst(.085,2050,.36,t,0,.25);break}}playFootstep(e,t=0){const i=this.indoorMode?e?410:300:e?520:360;this.playFilteredBurst(e?.07:.055,i,e?.16:.095,t,0,.35)}playJump(){this.playFilteredBurst(.09,420,.15,0,0,.4)}playLanding(){this.playLowPunch(115,42,.09,.24),this.playFilteredBurst(.1,310,.2,0,0,.35)}playWeaponSwitch(){this.playFilteredBurst(.05,2400,.16,0,0,.3),this.playFilteredBurst(.045,1650,.18,0,.07,.32)}playMagOut(){this.playFilteredBurst(.06,2600,.2,0,0,.28)}playMagIn(){this.playLowPunch(210,95,.05,.22),this.playFilteredBurst(.055,1850,.24,0,.015,.28)}playBoltRack(){this.playFilteredBurst(.065,3100,.22,0,0,.3),this.playFilteredBurst(.06,2450,.25,0,.09,.28)}playHit(e,t=0){this.playLowPunch(e?310:185,85,.045,e?.22:.16,t),this.playFilteredBurst(.04,e?2900:1450,e?.22:.14,t,0,.25)}playKill(){this.playLowPunch(170,58,.11,.26),this.playFilteredBurst(.065,2200,.2,0,.03,.28)}playExplosion(e=0){this.playLowPunch(110,26,.36,.55,e),this.playFilteredBurst(.42,440,.52,e,0,.45,.65)}playDroneRotor(e=0,t=!1){const i=performance.now();i-this.lastDroneBuzzMs<650||(this.lastDroneBuzzMs=i,this.playFilteredBurst(.24,t?210:380,t?.09:.06,e,0,.85,3.2))}playReload(){this.playMagOut()}playAbility(){this.playFilteredBurst(.14,1500,.22,0,0,.4),this.playLowPunch(280,120,.14,.18)}playDamage(e=0){this.playLowPunch(140,52,.14,.32,e),this.playFilteredBurst(.1,680,.24,e,0,.35)}playUiClick(){this.playFilteredBurst(.025,2600,.08,0,0,.25)}playStartupChord(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime;[130.81,196,261.63,392].forEach((s,a)=>{const r=e.createOscillator(),l=e.createGain();r.connect(l),l.connect(e.destination),r.type=a<2?"sawtooth":"triangle",r.frequency.setValueAtTime(s,i+a*.07),l.gain.setValueAtTime(.001,i+a*.07),l.gain.linearRampToValueAtTime(.065*t,i+a*.07+.18),l.gain.exponentialRampToValueAtTime(8e-4,i+a*.07+1.1),r.start(i+a*.07),r.stop(i+a*.07+1.15)})}startAmbientPulse(){if(this.ambientNode)return;const e=this.ensureContext();if(!e)return;const t=e.sampleRate*2,i=e.createBuffer(1,t,e.sampleRate),s=i.getChannelData(0);let a=0;for(let c=0;c<t;c++){const d=Math.random()*2-1;a=(a+.02*d)/1.02,s[c]=a*2.4}const r=e.createBufferSource();r.buffer=i,r.loop=!0;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(240,e.currentTime);const o=e.createGain();o.gain.setValueAtTime(this.muted?0:this.masterVolume*this.musicVolume*.045,e.currentTime),r.connect(l),l.connect(o),o.connect(e.destination),r.start(),this.ambientNode=r,this.ambientGain=o}stopAmbientPulse(){if(this.ambientNode){try{this.ambientNode.stop()}catch{}this.ambientNode.disconnect(),this.ambientNode=null}this.ambientGain&&(this.ambientGain.disconnect(),this.ambientGain=null)}}const Je=new Tu,Ru="modulepreload",Cu=function(n,e){return new URL(n,e).href},Cl={},os=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){const r=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),o=l?.nonce||l?.getAttribute("nonce");s=Promise.allSettled(t.map(c=>{if(c=Cu(c,i),c in Cl)return;Cl[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!i)for(let u=r.length-1;u>=0;u--){const v=r[u];if(v.href===c&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":Ru,d||(g.as="script"),g.crossOrigin="",g.href=c,o&&g.setAttribute("nonce",o),document.head.appendChild(g),d)return new Promise((u,v)=>{g.addEventListener("load",u),g.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function a(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return s.then(r=>{for(const l of r||[])l.status==="rejected"&&a(l.reason);return e().catch(a)})},Pu=n=>{let e;return n?e=n:typeof fetch>"u"?e=(...t)=>os(async()=>{const{default:i}=await Promise.resolve().then(()=>vs);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)};class Xo extends Error{constructor(e,t="FunctionsError",i){super(e),this.name=t,this.context=i}}class ku extends Xo{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class Lu extends Xo{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class Iu extends Xo{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var Gr;(function(n){n.Any="any",n.ApNortheast1="ap-northeast-1",n.ApNortheast2="ap-northeast-2",n.ApSouth1="ap-south-1",n.ApSoutheast1="ap-southeast-1",n.ApSoutheast2="ap-southeast-2",n.CaCentral1="ca-central-1",n.EuCentral1="eu-central-1",n.EuWest1="eu-west-1",n.EuWest2="eu-west-2",n.EuWest3="eu-west-3",n.SaEast1="sa-east-1",n.UsEast1="us-east-1",n.UsWest1="us-west-1",n.UsWest2="us-west-2"})(Gr||(Gr={}));var Du=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function l(d){try{c(i.next(d))}catch(h){r(h)}}function o(d){try{c(i.throw(d))}catch(h){r(h)}}function c(d){d.done?a(d.value):s(d.value).then(l,o)}c((i=i.apply(n,e||[])).next())})};class Uu{constructor(e,{headers:t={},customFetch:i,region:s=Gr.Any}={}){this.url=e,this.headers=t,this.region=s,this.fetch=Pu(i)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var i;return Du(this,void 0,void 0,function*(){try{const{headers:s,method:a,body:r}=t;let l={},{region:o}=t;o||(o=this.region),o&&o!=="any"&&(l["x-region"]=o);let c;r&&(s&&!Object.prototype.hasOwnProperty.call(s,"Content-Type")||!s)&&(typeof Blob<"u"&&r instanceof Blob||r instanceof ArrayBuffer?(l["Content-Type"]="application/octet-stream",c=r):typeof r=="string"?(l["Content-Type"]="text/plain",c=r):typeof FormData<"u"&&r instanceof FormData?c=r:(l["Content-Type"]="application/json",c=JSON.stringify(r)));const d=yield this.fetch(`${this.url}/${e}`,{method:a||"POST",headers:Object.assign(Object.assign(Object.assign({},l),this.headers),s),body:c}).catch(u=>{throw new ku(u)}),h=d.headers.get("x-relay-error");if(h&&h==="true")throw new Lu(d);if(!d.ok)throw new Iu(d);let f=((i=d.headers.get("Content-Type"))!==null&&i!==void 0?i:"text/plain").split(";")[0].trim(),g;return f==="application/json"?g=yield d.json():f==="application/octet-stream"?g=yield d.blob():f==="text/event-stream"?g=d:f==="multipart/form-data"?g=yield d.formData():g=yield d.text(),{data:g,error:null}}catch(s){return{data:null,error:s}}})}}function Nu(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}function Ou(n){if(n.__esModule)return n;var e=n.default;if(typeof e=="function"){var t=function i(){return this instanceof i?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};t.prototype=e.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(n).forEach(function(i){var s=Object.getOwnPropertyDescriptor(n,i);Object.defineProperty(t,i,s.get?s:{enumerable:!0,get:function(){return n[i]}})}),t}var Rt={},Pn={},kn={},Ln={},In={},Dn={},Fu=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},ls=Fu();const Bu=ls.fetch,fd=ls.fetch.bind(ls),pd=ls.Headers,zu=ls.Request,$u=ls.Response,vs=Object.freeze(Object.defineProperty({__proto__:null,Headers:pd,Request:zu,Response:$u,default:fd,fetch:Bu},Symbol.toStringTag,{value:"Module"})),Hu=Ou(vs);var ta={},Pl;function md(){if(Pl)return ta;Pl=1,Object.defineProperty(ta,"__esModule",{value:!0});class n extends Error{constructor(t){super(t.message),this.name="PostgrestError",this.details=t.details,this.hint=t.hint,this.code=t.code}}return ta.default=n,ta}var kl;function gd(){if(kl)return Dn;kl=1;var n=Dn&&Dn.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(Dn,"__esModule",{value:!0});const e=n(Hu),t=n(md());class i{constructor(a){this.shouldThrowOnError=!1,this.method=a.method,this.url=a.url,this.headers=a.headers,this.schema=a.schema,this.body=a.body,this.shouldThrowOnError=a.shouldThrowOnError,this.signal=a.signal,this.isMaybeSingle=a.isMaybeSingle,a.fetch?this.fetch=a.fetch:typeof fetch>"u"?this.fetch=e.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(a,r){return this.headers=Object.assign({},this.headers),this.headers[a]=r,this}then(a,r){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),this.method!=="GET"&&this.method!=="HEAD"&&(this.headers["Content-Type"]="application/json");const l=this.fetch;let o=l(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async c=>{var d,h,f;let g=null,u=null,v=null,p=c.status,m=c.statusText;if(c.ok){if(this.method!=="HEAD"){const R=await c.text();R===""||(this.headers.Accept==="text/csv"||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?u=R:u=JSON.parse(R))}const S=(d=this.headers.Prefer)===null||d===void 0?void 0:d.match(/count=(exact|planned|estimated)/),b=(h=c.headers.get("content-range"))===null||h===void 0?void 0:h.split("/");S&&b&&b.length>1&&(v=parseInt(b[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(u)&&(u.length>1?(g={code:"PGRST116",details:`Results contain ${u.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},u=null,v=null,p=406,m="Not Acceptable"):u.length===1?u=u[0]:u=null)}else{const S=await c.text();try{g=JSON.parse(S),Array.isArray(g)&&c.status===404&&(u=[],g=null,p=200,m="OK")}catch{c.status===404&&S===""?(p=204,m="No Content"):g={message:S}}if(g&&this.isMaybeSingle&&(!((f=g?.details)===null||f===void 0)&&f.includes("0 rows"))&&(g=null,p=200,m="OK"),g&&this.shouldThrowOnError)throw new t.default(g)}return{error:g,data:u,count:v,status:p,statusText:m}});return this.shouldThrowOnError||(o=o.catch(c=>{var d,h,f;return{error:{message:`${(d=c?.name)!==null&&d!==void 0?d:"FetchError"}: ${c?.message}`,details:`${(h=c?.stack)!==null&&h!==void 0?h:""}`,hint:"",code:`${(f=c?.code)!==null&&f!==void 0?f:""}`},data:null,count:null,status:0,statusText:""}})),o.then(a,r)}returns(){return this}overrideTypes(){return this}}return Dn.default=i,Dn}var Ll;function vd(){if(Ll)return In;Ll=1;var n=In&&In.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(In,"__esModule",{value:!0});const e=n(gd());class t extends e.default{select(s){let a=!1;const r=(s??"*").split("").map(l=>/\s/.test(l)&&!a?"":(l==='"'&&(a=!a),l)).join("");return this.url.searchParams.set("select",r),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(s,{ascending:a=!0,nullsFirst:r,foreignTable:l,referencedTable:o=l}={}){const c=o?`${o}.order`:"order",d=this.url.searchParams.get(c);return this.url.searchParams.set(c,`${d?`${d},`:""}${s}.${a?"asc":"desc"}${r===void 0?"":r?".nullsfirst":".nullslast"}`),this}limit(s,{foreignTable:a,referencedTable:r=a}={}){const l=typeof r>"u"?"limit":`${r}.limit`;return this.url.searchParams.set(l,`${s}`),this}range(s,a,{foreignTable:r,referencedTable:l=r}={}){const o=typeof l>"u"?"offset":`${l}.offset`,c=typeof l>"u"?"limit":`${l}.limit`;return this.url.searchParams.set(o,`${s}`),this.url.searchParams.set(c,`${a-s+1}`),this}abortSignal(s){return this.signal=s,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return this.method==="GET"?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:s=!1,verbose:a=!1,settings:r=!1,buffers:l=!1,wal:o=!1,format:c="text"}={}){var d;const h=[s?"analyze":null,a?"verbose":null,r?"settings":null,l?"buffers":null,o?"wal":null].filter(Boolean).join("|"),f=(d=this.headers.Accept)!==null&&d!==void 0?d:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${c}; for="${f}"; options=${h};`,c==="json"?this:this}rollback(){var s;return((s=this.headers.Prefer)!==null&&s!==void 0?s:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}}return In.default=t,In}var Il;function Yo(){if(Il)return Ln;Il=1;var n=Ln&&Ln.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Ln,"__esModule",{value:!0});const e=n(vd());class t extends e.default{eq(s,a){return this.url.searchParams.append(s,`eq.${a}`),this}neq(s,a){return this.url.searchParams.append(s,`neq.${a}`),this}gt(s,a){return this.url.searchParams.append(s,`gt.${a}`),this}gte(s,a){return this.url.searchParams.append(s,`gte.${a}`),this}lt(s,a){return this.url.searchParams.append(s,`lt.${a}`),this}lte(s,a){return this.url.searchParams.append(s,`lte.${a}`),this}like(s,a){return this.url.searchParams.append(s,`like.${a}`),this}likeAllOf(s,a){return this.url.searchParams.append(s,`like(all).{${a.join(",")}}`),this}likeAnyOf(s,a){return this.url.searchParams.append(s,`like(any).{${a.join(",")}}`),this}ilike(s,a){return this.url.searchParams.append(s,`ilike.${a}`),this}ilikeAllOf(s,a){return this.url.searchParams.append(s,`ilike(all).{${a.join(",")}}`),this}ilikeAnyOf(s,a){return this.url.searchParams.append(s,`ilike(any).{${a.join(",")}}`),this}is(s,a){return this.url.searchParams.append(s,`is.${a}`),this}in(s,a){const r=Array.from(new Set(a)).map(l=>typeof l=="string"&&new RegExp("[,()]").test(l)?`"${l}"`:`${l}`).join(",");return this.url.searchParams.append(s,`in.(${r})`),this}contains(s,a){return typeof a=="string"?this.url.searchParams.append(s,`cs.${a}`):Array.isArray(a)?this.url.searchParams.append(s,`cs.{${a.join(",")}}`):this.url.searchParams.append(s,`cs.${JSON.stringify(a)}`),this}containedBy(s,a){return typeof a=="string"?this.url.searchParams.append(s,`cd.${a}`):Array.isArray(a)?this.url.searchParams.append(s,`cd.{${a.join(",")}}`):this.url.searchParams.append(s,`cd.${JSON.stringify(a)}`),this}rangeGt(s,a){return this.url.searchParams.append(s,`sr.${a}`),this}rangeGte(s,a){return this.url.searchParams.append(s,`nxl.${a}`),this}rangeLt(s,a){return this.url.searchParams.append(s,`sl.${a}`),this}rangeLte(s,a){return this.url.searchParams.append(s,`nxr.${a}`),this}rangeAdjacent(s,a){return this.url.searchParams.append(s,`adj.${a}`),this}overlaps(s,a){return typeof a=="string"?this.url.searchParams.append(s,`ov.${a}`):this.url.searchParams.append(s,`ov.{${a.join(",")}}`),this}textSearch(s,a,{config:r,type:l}={}){let o="";l==="plain"?o="pl":l==="phrase"?o="ph":l==="websearch"&&(o="w");const c=r===void 0?"":`(${r})`;return this.url.searchParams.append(s,`${o}fts${c}.${a}`),this}match(s){return Object.entries(s).forEach(([a,r])=>{this.url.searchParams.append(a,`eq.${r}`)}),this}not(s,a,r){return this.url.searchParams.append(s,`not.${a}.${r}`),this}or(s,{foreignTable:a,referencedTable:r=a}={}){const l=r?`${r}.or`:"or";return this.url.searchParams.append(l,`(${s})`),this}filter(s,a,r){return this.url.searchParams.append(s,`${a}.${r}`),this}}return Ln.default=t,Ln}var Dl;function _d(){if(Dl)return kn;Dl=1;var n=kn&&kn.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(kn,"__esModule",{value:!0});const e=n(Yo());class t{constructor(s,{headers:a={},schema:r,fetch:l}){this.url=s,this.headers=a,this.schema=r,this.fetch=l}select(s,{head:a=!1,count:r}={}){const l=a?"HEAD":"GET";let o=!1;const c=(s??"*").split("").map(d=>/\s/.test(d)&&!o?"":(d==='"'&&(o=!o),d)).join("");return this.url.searchParams.set("select",c),r&&(this.headers.Prefer=`count=${r}`),new e.default({method:l,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(s,{count:a,defaultToNull:r=!0}={}){const l="POST",o=[];if(this.headers.Prefer&&o.push(this.headers.Prefer),a&&o.push(`count=${a}`),r||o.push("missing=default"),this.headers.Prefer=o.join(","),Array.isArray(s)){const c=s.reduce((d,h)=>d.concat(Object.keys(h)),[]);if(c.length>0){const d=[...new Set(c)].map(h=>`"${h}"`);this.url.searchParams.set("columns",d.join(","))}}return new e.default({method:l,url:this.url,headers:this.headers,schema:this.schema,body:s,fetch:this.fetch,allowEmpty:!1})}upsert(s,{onConflict:a,ignoreDuplicates:r=!1,count:l,defaultToNull:o=!0}={}){const c="POST",d=[`resolution=${r?"ignore":"merge"}-duplicates`];if(a!==void 0&&this.url.searchParams.set("on_conflict",a),this.headers.Prefer&&d.push(this.headers.Prefer),l&&d.push(`count=${l}`),o||d.push("missing=default"),this.headers.Prefer=d.join(","),Array.isArray(s)){const h=s.reduce((f,g)=>f.concat(Object.keys(g)),[]);if(h.length>0){const f=[...new Set(h)].map(g=>`"${g}"`);this.url.searchParams.set("columns",f.join(","))}}return new e.default({method:c,url:this.url,headers:this.headers,schema:this.schema,body:s,fetch:this.fetch,allowEmpty:!1})}update(s,{count:a}={}){const r="PATCH",l=[];return this.headers.Prefer&&l.push(this.headers.Prefer),a&&l.push(`count=${a}`),this.headers.Prefer=l.join(","),new e.default({method:r,url:this.url,headers:this.headers,schema:this.schema,body:s,fetch:this.fetch,allowEmpty:!1})}delete({count:s}={}){const a="DELETE",r=[];return s&&r.push(`count=${s}`),this.headers.Prefer&&r.unshift(this.headers.Prefer),this.headers.Prefer=r.join(","),new e.default({method:a,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}}return kn.default=t,kn}var Ms={},Es={},Ul;function Gu(){return Ul||(Ul=1,Object.defineProperty(Es,"__esModule",{value:!0}),Es.version=void 0,Es.version="0.0.0-automated"),Es}var Nl;function Vu(){if(Nl)return Ms;Nl=1,Object.defineProperty(Ms,"__esModule",{value:!0}),Ms.DEFAULT_HEADERS=void 0;const n=Gu();return Ms.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${n.version}`},Ms}var Ol;function qu(){if(Ol)return Pn;Ol=1;var n=Pn&&Pn.__importDefault||function(a){return a&&a.__esModule?a:{default:a}};Object.defineProperty(Pn,"__esModule",{value:!0});const e=n(_d()),t=n(Yo()),i=Vu();class s{constructor(r,{headers:l={},schema:o,fetch:c}={}){this.url=r,this.headers=Object.assign(Object.assign({},i.DEFAULT_HEADERS),l),this.schemaName=o,this.fetch=c}from(r){const l=new URL(`${this.url}/${r}`);return new e.default(l,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(r){return new s(this.url,{headers:this.headers,schema:r,fetch:this.fetch})}rpc(r,l={},{head:o=!1,get:c=!1,count:d}={}){let h;const f=new URL(`${this.url}/rpc/${r}`);let g;o||c?(h=o?"HEAD":"GET",Object.entries(l).filter(([v,p])=>p!==void 0).map(([v,p])=>[v,Array.isArray(p)?`{${p.join(",")}}`:`${p}`]).forEach(([v,p])=>{f.searchParams.append(v,p)})):(h="POST",g=l);const u=Object.assign({},this.headers);return d&&(u.Prefer=`count=${d}`),new t.default({method:h,url:f,headers:u,schema:this.schemaName,body:g,fetch:this.fetch,allowEmpty:!1})}}return Pn.default=s,Pn}var Fl;function Wu(){if(Fl)return Rt;Fl=1;var n=Rt&&Rt.__importDefault||function(l){return l&&l.__esModule?l:{default:l}};Object.defineProperty(Rt,"__esModule",{value:!0}),Rt.PostgrestError=Rt.PostgrestBuilder=Rt.PostgrestTransformBuilder=Rt.PostgrestFilterBuilder=Rt.PostgrestQueryBuilder=Rt.PostgrestClient=void 0;const e=n(qu());Rt.PostgrestClient=e.default;const t=n(_d());Rt.PostgrestQueryBuilder=t.default;const i=n(Yo());Rt.PostgrestFilterBuilder=i.default;const s=n(vd());Rt.PostgrestTransformBuilder=s.default;const a=n(gd());Rt.PostgrestBuilder=a.default;const r=n(md());return Rt.PostgrestError=r.default,Rt.default={PostgrestClient:e.default,PostgrestQueryBuilder:t.default,PostgrestFilterBuilder:i.default,PostgrestTransformBuilder:s.default,PostgrestBuilder:a.default,PostgrestError:r.default},Rt}var ju=Wu();const Xu=Nu(ju),{PostgrestClient:Yu,PostgrestQueryBuilder:Ly,PostgrestFilterBuilder:Iy,PostgrestTransformBuilder:Dy,PostgrestBuilder:Uy,PostgrestError:Ny}=Xu,Ku="2.11.2",Ju={"X-Client-Info":`realtime-js/${Ku}`},Zu="1.0.0",yd=1e4,Qu=1e3;var ns;(function(n){n[n.connecting=0]="connecting",n[n.open=1]="open",n[n.closing=2]="closing",n[n.closed=3]="closed"})(ns||(ns={}));var si;(function(n){n.closed="closed",n.errored="errored",n.joined="joined",n.joining="joining",n.leaving="leaving"})(si||(si={}));var _i;(function(n){n.close="phx_close",n.error="phx_error",n.join="phx_join",n.reply="phx_reply",n.leave="phx_leave",n.access_token="access_token"})(_i||(_i={}));var Vr;(function(n){n.websocket="websocket"})(Vr||(Vr={}));var vn;(function(n){n.Connecting="connecting",n.Open="open",n.Closing="closing",n.Closed="closed"})(vn||(vn={}));class eh{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{})}_binaryDecode(e){const t=new DataView(e),i=new TextDecoder;return this._decodeBroadcast(e,t,i)}_decodeBroadcast(e,t,i){const s=t.getUint8(1),a=t.getUint8(2);let r=this.HEADER_LENGTH+2;const l=i.decode(e.slice(r,r+s));r=r+s;const o=i.decode(e.slice(r,r+a));r=r+a;const c=JSON.parse(i.decode(e.slice(r,e.byteLength)));return{ref:null,topic:l,event:o,payload:c}}}class bd{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}}var mt;(function(n){n.abstime="abstime",n.bool="bool",n.date="date",n.daterange="daterange",n.float4="float4",n.float8="float8",n.int2="int2",n.int4="int4",n.int4range="int4range",n.int8="int8",n.int8range="int8range",n.json="json",n.jsonb="jsonb",n.money="money",n.numeric="numeric",n.oid="oid",n.reltime="reltime",n.text="text",n.time="time",n.timestamp="timestamp",n.timestamptz="timestamptz",n.timetz="timetz",n.tsrange="tsrange",n.tstzrange="tstzrange"})(mt||(mt={}));const Bl=(n,e,t={})=>{var i;const s=(i=t.skipTypes)!==null&&i!==void 0?i:[];return Object.keys(e).reduce((a,r)=>(a[r]=th(r,n,e,s),a),{})},th=(n,e,t,i)=>{const s=e.find(l=>l.name===n),a=s?.type,r=t[n];return a&&!i.includes(a)?xd(a,r):qr(r)},xd=(n,e)=>{if(n.charAt(0)==="_"){const t=n.slice(1,n.length);return ah(e,t)}switch(n){case mt.bool:return ih(e);case mt.float4:case mt.float8:case mt.int2:case mt.int4:case mt.int8:case mt.numeric:case mt.oid:return nh(e);case mt.json:case mt.jsonb:return sh(e);case mt.timestamp:return rh(e);case mt.abstime:case mt.date:case mt.daterange:case mt.int4range:case mt.int8range:case mt.money:case mt.reltime:case mt.text:case mt.time:case mt.timestamptz:case mt.timetz:case mt.tsrange:case mt.tstzrange:return qr(e);default:return qr(e)}},qr=n=>n,ih=n=>{switch(n){case"t":return!0;case"f":return!1;default:return n}},nh=n=>{if(typeof n=="string"){const e=parseFloat(n);if(!Number.isNaN(e))return e}return n},sh=n=>{if(typeof n=="string")try{return JSON.parse(n)}catch(e){return console.log(`JSON parse error: ${e}`),n}return n},ah=(n,e)=>{if(typeof n!="string")return n;const t=n.length-1,i=n[t];if(n[0]==="{"&&i==="}"){let a;const r=n.slice(1,t);try{a=JSON.parse("["+r+"]")}catch{a=r?r.split(","):[]}return a.map(l=>xd(e,l))}return n},rh=n=>typeof n=="string"?n.replace(" ","T"):n,wd=n=>{let e=n;return e=e.replace(/^ws/i,"http"),e=e.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),e.replace(/\/+$/,"")};class nr{constructor(e,t,i={},s=yd){this.channel=e,this.event=t,this.payload=i,this.timeout=s,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var i;return this._hasReceived(e)&&t((i=this.receivedResp)===null||i===void 0?void 0:i.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);const e=t=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)};this.channel._on(this.refEvent,{},e),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter(i=>i.status===e).forEach(i=>i.callback(t))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}}var zl;(function(n){n.SYNC="sync",n.JOIN="join",n.LEAVE="leave"})(zl||(zl={}));class Ns{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};const i=t?.events||{state:"presence_state",diff:"presence_diff"};this.channel._on(i.state,{},s=>{const{onJoin:a,onLeave:r,onSync:l}=this.caller;this.joinRef=this.channel._joinRef(),this.state=Ns.syncState(this.state,s,a,r),this.pendingDiffs.forEach(o=>{this.state=Ns.syncDiff(this.state,o,a,r)}),this.pendingDiffs=[],l()}),this.channel._on(i.diff,{},s=>{const{onJoin:a,onLeave:r,onSync:l}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=Ns.syncDiff(this.state,s,a,r),l())}),this.onJoin((s,a,r)=>{this.channel._trigger("presence",{event:"join",key:s,currentPresences:a,newPresences:r})}),this.onLeave((s,a,r)=>{this.channel._trigger("presence",{event:"leave",key:s,currentPresences:a,leftPresences:r})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(e,t,i,s){const a=this.cloneDeep(e),r=this.transformState(t),l={},o={};return this.map(a,(c,d)=>{r[c]||(o[c]=d)}),this.map(r,(c,d)=>{const h=a[c];if(h){const f=d.map(p=>p.presence_ref),g=h.map(p=>p.presence_ref),u=d.filter(p=>g.indexOf(p.presence_ref)<0),v=h.filter(p=>f.indexOf(p.presence_ref)<0);u.length>0&&(l[c]=u),v.length>0&&(o[c]=v)}else l[c]=d}),this.syncDiff(a,{joins:l,leaves:o},i,s)}static syncDiff(e,t,i,s){const{joins:a,leaves:r}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return i||(i=()=>{}),s||(s=()=>{}),this.map(a,(l,o)=>{var c;const d=(c=e[l])!==null&&c!==void 0?c:[];if(e[l]=this.cloneDeep(o),d.length>0){const h=e[l].map(g=>g.presence_ref),f=d.filter(g=>h.indexOf(g.presence_ref)<0);e[l].unshift(...f)}i(l,d,o)}),this.map(r,(l,o)=>{let c=e[l];if(!c)return;const d=o.map(h=>h.presence_ref);c=c.filter(h=>d.indexOf(h.presence_ref)<0),e[l]=c,s(l,c,o),c.length===0&&delete e[l]}),e}static map(e,t){return Object.getOwnPropertyNames(e).map(i=>t(i,e[i]))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,i)=>{const s=e[i];return"metas"in s?t[i]=s.metas.map(a=>(a.presence_ref=a.phx_ref,delete a.phx_ref,delete a.phx_ref_prev,a)):t[i]=s,t},{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}}var $l;(function(n){n.ALL="*",n.INSERT="INSERT",n.UPDATE="UPDATE",n.DELETE="DELETE"})($l||($l={}));var Hl;(function(n){n.BROADCAST="broadcast",n.PRESENCE="presence",n.POSTGRES_CHANGES="postgres_changes",n.SYSTEM="system"})(Hl||(Hl={}));var Di;(function(n){n.SUBSCRIBED="SUBSCRIBED",n.TIMED_OUT="TIMED_OUT",n.CLOSED="CLOSED",n.CHANNEL_ERROR="CHANNEL_ERROR"})(Di||(Di={}));class Ko{constructor(e,t={config:{}},i){this.topic=e,this.params=t,this.socket=i,this.bindings={},this.state=si.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new nr(this,_i.join,this.params,this.timeout),this.rejoinTimer=new bd(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=si.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(s=>s.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=si.closed,this.socket._remove(this)}),this._onError(s=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,s),this.state=si.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=si.errored,this.rejoinTimer.scheduleTimeout())}),this._on(_i.reply,{},(s,a)=>{this._trigger(this._replyEventName(a),s)}),this.presence=new Ns(this),this.broadcastEndpointURL=wd(this.socket.endPoint)+"/api/broadcast",this.private=this.params.config.private||!1}subscribe(e,t=this.timeout){var i,s;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{const{config:{broadcast:a,presence:r,private:l}}=this.params;this._onError(d=>e?.(Di.CHANNEL_ERROR,d)),this._onClose(()=>e?.(Di.CLOSED));const o={},c={broadcast:a,presence:r,postgres_changes:(s=(i=this.bindings.postgres_changes)===null||i===void 0?void 0:i.map(d=>d.filter))!==null&&s!==void 0?s:[],private:l};this.socket.accessTokenValue&&(o.access_token=this.socket.accessTokenValue),this.updateJoinPayload(Object.assign({config:c},o)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",async({postgres_changes:d})=>{var h;if(this.socket.setAuth(),d===void 0){e?.(Di.SUBSCRIBED);return}else{const f=this.bindings.postgres_changes,g=(h=f?.length)!==null&&h!==void 0?h:0,u=[];for(let v=0;v<g;v++){const p=f[v],{filter:{event:m,schema:M,table:S,filter:b}}=p,R=d&&d[v];if(R&&R.event===m&&R.schema===M&&R.table===S&&R.filter===b)u.push(Object.assign(Object.assign({},p),{id:R.id}));else{this.unsubscribe(),e?.(Di.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=u,e&&e(Di.SUBSCRIBED);return}}).receive("error",d=>{e?.(Di.CHANNEL_ERROR,new Error(JSON.stringify(Object.values(d).join(", ")||"error")))}).receive("timeout",()=>{e?.(Di.TIMED_OUT)})}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,i){return this._on(e,t,i)}async send(e,t={}){var i,s;if(!this._canPush()&&e.type==="broadcast"){const{event:a,payload:r}=e,o={method:"POST",headers:{Authorization:this.socket.accessTokenValue?`Bearer ${this.socket.accessTokenValue}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:a,payload:r,private:this.private}]})};try{const c=await this._fetchWithTimeout(this.broadcastEndpointURL,o,(i=t.timeout)!==null&&i!==void 0?i:this.timeout);return await((s=c.body)===null||s===void 0?void 0:s.cancel()),c.ok?"ok":"error"}catch(c){return c.name==="AbortError"?"timed out":"error"}}else return new Promise(a=>{var r,l,o;const c=this._push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((o=(l=(r=this.params)===null||r===void 0?void 0:r.config)===null||l===void 0?void 0:l.broadcast)===null||o===void 0)&&o.ack)&&a("ok"),c.receive("ok",()=>a("ok")),c.receive("error",()=>a("error")),c.receive("timeout",()=>a("timed out"))})}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=si.leaving;const t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(_i.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise(i=>{const s=new nr(this,_i.leave,{},e);s.receive("ok",()=>{t(),i("ok")}).receive("timeout",()=>{t(),i("timed out")}).receive("error",()=>{i("error")}),s.send(),this._canPush()||s.trigger("ok",{})})}async _fetchWithTimeout(e,t,i){const s=new AbortController,a=setTimeout(()=>s.abort(),i),r=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:s.signal}));return clearTimeout(a),r}_push(e,t,i=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let s=new nr(this,e,t,i);return this._canPush()?s.send():(s.startTimeout(),this.pushBuffer.push(s)),s}_onMessage(e,t,i){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,i){var s,a;const r=e.toLocaleLowerCase(),{close:l,error:o,leave:c,join:d}=_i;if(i&&[l,o,c,d].indexOf(r)>=0&&i!==this._joinRef())return;let f=this._onMessage(r,t,i);if(t&&!f)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(r)?(s=this.bindings.postgres_changes)===null||s===void 0||s.filter(g=>{var u,v,p;return((u=g.filter)===null||u===void 0?void 0:u.event)==="*"||((p=(v=g.filter)===null||v===void 0?void 0:v.event)===null||p===void 0?void 0:p.toLocaleLowerCase())===r}).map(g=>g.callback(f,i)):(a=this.bindings[r])===null||a===void 0||a.filter(g=>{var u,v,p,m,M,S;if(["broadcast","presence","postgres_changes"].includes(r))if("id"in g){const b=g.id,R=(u=g.filter)===null||u===void 0?void 0:u.event;return b&&((v=t.ids)===null||v===void 0?void 0:v.includes(b))&&(R==="*"||R?.toLocaleLowerCase()===((p=t.data)===null||p===void 0?void 0:p.type.toLocaleLowerCase()))}else{const b=(M=(m=g?.filter)===null||m===void 0?void 0:m.event)===null||M===void 0?void 0:M.toLocaleLowerCase();return b==="*"||b===((S=t?.event)===null||S===void 0?void 0:S.toLocaleLowerCase())}else return g.type.toLocaleLowerCase()===r}).map(g=>{if(typeof f=="object"&&"ids"in f){const u=f.data,{schema:v,table:p,commit_timestamp:m,type:M,errors:S}=u;f=Object.assign(Object.assign({},{schema:v,table:p,commit_timestamp:m,eventType:M,new:{},old:{},errors:S}),this._getPayloadRecords(u))}g.callback(f,i)})}_isClosed(){return this.state===si.closed}_isJoined(){return this.state===si.joined}_isJoining(){return this.state===si.joining}_isLeaving(){return this.state===si.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,i){const s=e.toLocaleLowerCase(),a={type:s,filter:t,callback:i};return this.bindings[s]?this.bindings[s].push(a):this.bindings[s]=[a],this}_off(e,t){const i=e.toLocaleLowerCase();return this.bindings[i]=this.bindings[i].filter(s=>{var a;return!(((a=s.type)===null||a===void 0?void 0:a.toLocaleLowerCase())===i&&Ko.isEqual(s.filter,t))}),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const i in e)if(e[i]!==t[i])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(_i.close,{},e)}_onError(e){this._on(_i.error,{},t=>e(t))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=si.joining,this.joinPush.resend(e))}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=Bl(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=Bl(e.columns,e.old_record)),t}}const oh=()=>{},lh=typeof WebSocket<"u",ch=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class dh{constructor(e,t){var i;this.accessTokenValue=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=Ju,this.params={},this.timeout=yd,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=oh,this.conn=null,this.sendBuffer=[],this.serializer=new eh,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.accessToken=null,this._resolveFetch=a=>{let r;return a?r=a:typeof fetch>"u"?r=(...l)=>os(async()=>{const{default:o}=await Promise.resolve().then(()=>vs);return{default:o}},void 0,import.meta.url).then(({default:o})=>o(...l)):r=fetch,(...l)=>r(...l)},this.endPoint=`${e}/${Vr.websocket}`,this.httpEndpoint=wd(e),t?.transport?this.transport=t.transport:this.transport=null,t?.params&&(this.params=t.params),t?.headers&&(this.headers=Object.assign(Object.assign({},this.headers),t.headers)),t?.timeout&&(this.timeout=t.timeout),t?.logger&&(this.logger=t.logger),t?.heartbeatIntervalMs&&(this.heartbeatIntervalMs=t.heartbeatIntervalMs);const s=(i=t?.params)===null||i===void 0?void 0:i.apikey;if(s&&(this.accessTokenValue=s,this.apiKey=s),this.reconnectAfterMs=t?.reconnectAfterMs?t.reconnectAfterMs:a=>[1e3,2e3,5e3,1e4][a-1]||1e4,this.encode=t?.encode?t.encode:(a,r)=>r(JSON.stringify(a)),this.decode=t?.decode?t.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new bd(async()=>{this.disconnect(),this.connect()},this.reconnectAfterMs),this.fetch=this._resolveFetch(t?.fetch),t?.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.worker=t?.worker||!1,this.workerUrl=t?.workerUrl}this.accessToken=t?.accessToken||null}connect(){if(!this.conn){if(this.transport){this.conn=new this.transport(this.endpointURL(),void 0,{headers:this.headers});return}if(lh){this.conn=new WebSocket(this.endpointURL()),this.setupConnection();return}this.conn=new uh(this.endpointURL(),void 0,{close:()=>{this.conn=null}}),os(async()=>{const{default:e}=await import("./browser-DkZvC-Hw.js").then(t=>t.b);return{default:e}},[],import.meta.url).then(({default:e})=>{this.conn=new e(this.endpointURL(),void 0,{headers:this.headers}),this.setupConnection()})}}endpointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:Zu}))}disconnect(e,t){this.conn&&(this.conn.onclose=function(){},e?this.conn.close(e,t??""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){const e=await Promise.all(this.channels.map(t=>t.unsubscribe()));return this.disconnect(),e}log(e,t,i){this.logger(e,t,i)}connectionState(){switch(this.conn&&this.conn.readyState){case ns.connecting:return vn.Connecting;case ns.open:return vn.Open;case ns.closing:return vn.Closing;default:return vn.Closed}}isConnected(){return this.connectionState()===vn.Open}channel(e,t={config:{}}){const i=new Ko(`realtime:${e}`,t,this);return this.channels.push(i),i}push(e){const{topic:t,event:i,payload:s,ref:a}=e,r=()=>{this.encode(e,l=>{var o;(o=this.conn)===null||o===void 0||o.send(l)})};this.log("push",`${t} ${i} (${a})`,s),this.isConnected()?r():this.sendBuffer.push(r)}async setAuth(e=null){let t=e||this.accessToken&&await this.accessToken()||this.accessTokenValue;if(t){let i=null;try{i=JSON.parse(atob(t.split(".")[1]))}catch{}if(i&&i.exp&&!(Math.floor(Date.now()/1e3)-i.exp<0))return this.log("auth",`InvalidJWTToken: Invalid value for JWT claim "exp" with value ${i.exp}`),Promise.reject(`InvalidJWTToken: Invalid value for JWT claim "exp" with value ${i.exp}`);this.accessTokenValue=t,this.channels.forEach(s=>{t&&s.updateJoinPayload({access_token:t}),s.joinedOnce&&s._isJoined()&&s._push(_i.access_token,{access_token:t})})}}async sendHeartbeat(){var e;if(this.isConnected()){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),(e=this.conn)===null||e===void 0||e.close(Qu,"hearbeat timeout");return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth()}}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find(i=>i.topic===e&&(i._isJoined()||i._isJoining()));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter(t=>t._joinRef()!==e._joinRef())}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_onConnMessage(e){this.decode(e.data,t=>{let{topic:i,event:s,payload:a,ref:r}=t;r&&r===this.pendingHeartbeatRef&&(this.pendingHeartbeatRef=null),this.log("receive",`${a.status||""} ${i} ${s} ${r&&"("+r+")"||""}`,a),this.channels.filter(l=>l._isMember(i)).forEach(l=>l._trigger(s,a,r)),this.stateChangeCallbacks.message.forEach(l=>l(t))})}async _onConnOpen(){if(this.log("transport",`connected to ${this.endpointURL()}`),this.flushSendBuffer(),this.reconnectTimer.reset(),!this.worker)this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this.sendHeartbeat(),this.heartbeatIntervalMs);else{this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this.workerRef.terminate()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}this.stateChangeCallbacks.open.forEach(e=>e())}_onConnClose(e){this.log("transport","close",e),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach(t=>t(e))}_onConnError(e){this.log("transport",e.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach(t=>t(e))}_triggerChanError(){this.channels.forEach(e=>e._trigger(_i.error))}_appendParams(e,t){if(Object.keys(t).length===0)return e;const i=e.match(/\?/)?"&":"?",s=new URLSearchParams(t);return`${e}${i}${s}`}_workerObjectUrl(e){let t;if(e)t=e;else{const i=new Blob([ch],{type:"application/javascript"});t=URL.createObjectURL(i)}return t}}class uh{constructor(e,t,i){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=ns.connecting,this.send=()=>{},this.url=null,this.url=e,this.close=i.close}}class Jo extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}}function kt(n){return typeof n=="object"&&n!==null&&"__isStorageError"in n}class hh extends Jo{constructor(e,t){super(e),this.name="StorageApiError",this.status=t}toJSON(){return{name:this.name,message:this.message,status:this.status}}}class Wr extends Jo{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}}var fh=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function l(d){try{c(i.next(d))}catch(h){r(h)}}function o(d){try{c(i.throw(d))}catch(h){r(h)}}function c(d){d.done?a(d.value):s(d.value).then(l,o)}c((i=i.apply(n,e||[])).next())})};const Sd=n=>{let e;return n?e=n:typeof fetch>"u"?e=(...t)=>os(async()=>{const{default:i}=await Promise.resolve().then(()=>vs);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)},ph=()=>fh(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield os(()=>Promise.resolve().then(()=>vs),void 0,import.meta.url)).Response:Response}),jr=n=>{if(Array.isArray(n))return n.map(t=>jr(t));if(typeof n=="function"||n!==Object(n))return n;const e={};return Object.entries(n).forEach(([t,i])=>{const s=t.replace(/([-_][a-z])/gi,a=>a.toUpperCase().replace(/[-_]/g,""));e[s]=jr(i)}),e};var Rn=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function l(d){try{c(i.next(d))}catch(h){r(h)}}function o(d){try{c(i.throw(d))}catch(h){r(h)}}function c(d){d.done?a(d.value):s(d.value).then(l,o)}c((i=i.apply(n,e||[])).next())})};const sr=n=>n.msg||n.message||n.error_description||n.error||JSON.stringify(n),mh=(n,e,t)=>Rn(void 0,void 0,void 0,function*(){const i=yield ph();n instanceof i&&!t?.noResolveJson?n.json().then(s=>{e(new hh(sr(s),n.status||500))}).catch(s=>{e(new Wr(sr(s),s))}):e(new Wr(sr(n),n))}),gh=(n,e,t,i)=>{const s={method:n,headers:e?.headers||{}};return n==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json"},e?.headers),i&&(s.body=JSON.stringify(i)),Object.assign(Object.assign({},s),t))};function Ys(n,e,t,i,s,a){return Rn(this,void 0,void 0,function*(){return new Promise((r,l)=>{n(t,gh(e,i,s,a)).then(o=>{if(!o.ok)throw o;return i?.noResolveJson?o:o.json()}).then(o=>r(o)).catch(o=>mh(o,l,i))})})}function Oa(n,e,t,i){return Rn(this,void 0,void 0,function*(){return Ys(n,"GET",e,t,i)})}function Yi(n,e,t,i,s){return Rn(this,void 0,void 0,function*(){return Ys(n,"POST",e,i,s,t)})}function vh(n,e,t,i,s){return Rn(this,void 0,void 0,function*(){return Ys(n,"PUT",e,i,s,t)})}function _h(n,e,t,i){return Rn(this,void 0,void 0,function*(){return Ys(n,"HEAD",e,Object.assign(Object.assign({},t),{noResolveJson:!0}),i)})}function Md(n,e,t,i,s){return Rn(this,void 0,void 0,function*(){return Ys(n,"DELETE",e,i,s,t)})}var Kt=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function l(d){try{c(i.next(d))}catch(h){r(h)}}function o(d){try{c(i.throw(d))}catch(h){r(h)}}function c(d){d.done?a(d.value):s(d.value).then(l,o)}c((i=i.apply(n,e||[])).next())})};const yh={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Gl={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};class bh{constructor(e,t={},i,s){this.url=e,this.headers=t,this.bucketId=i,this.fetch=Sd(s)}uploadOrUpdate(e,t,i,s){return Kt(this,void 0,void 0,function*(){try{let a;const r=Object.assign(Object.assign({},Gl),s);let l=Object.assign(Object.assign({},this.headers),e==="POST"&&{"x-upsert":String(r.upsert)});const o=r.metadata;typeof Blob<"u"&&i instanceof Blob?(a=new FormData,a.append("cacheControl",r.cacheControl),o&&a.append("metadata",this.encodeMetadata(o)),a.append("",i)):typeof FormData<"u"&&i instanceof FormData?(a=i,a.append("cacheControl",r.cacheControl),o&&a.append("metadata",this.encodeMetadata(o))):(a=i,l["cache-control"]=`max-age=${r.cacheControl}`,l["content-type"]=r.contentType,o&&(l["x-metadata"]=this.toBase64(this.encodeMetadata(o)))),s?.headers&&(l=Object.assign(Object.assign({},l),s.headers));const c=this._removeEmptyFolders(t),d=this._getFinalPath(c),h=yield this.fetch(`${this.url}/object/${d}`,Object.assign({method:e,body:a,headers:l},r?.duplex?{duplex:r.duplex}:{})),f=yield h.json();return h.ok?{data:{path:c,id:f.Id,fullPath:f.Key},error:null}:{data:null,error:f}}catch(a){if(kt(a))return{data:null,error:a};throw a}})}upload(e,t,i){return Kt(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",e,t,i)})}uploadToSignedUrl(e,t,i,s){return Kt(this,void 0,void 0,function*(){const a=this._removeEmptyFolders(e),r=this._getFinalPath(a),l=new URL(this.url+`/object/upload/sign/${r}`);l.searchParams.set("token",t);try{let o;const c=Object.assign({upsert:Gl.upsert},s),d=Object.assign(Object.assign({},this.headers),{"x-upsert":String(c.upsert)});typeof Blob<"u"&&i instanceof Blob?(o=new FormData,o.append("cacheControl",c.cacheControl),o.append("",i)):typeof FormData<"u"&&i instanceof FormData?(o=i,o.append("cacheControl",c.cacheControl)):(o=i,d["cache-control"]=`max-age=${c.cacheControl}`,d["content-type"]=c.contentType);const h=yield this.fetch(l.toString(),{method:"PUT",body:o,headers:d}),f=yield h.json();return h.ok?{data:{path:a,fullPath:f.Key},error:null}:{data:null,error:f}}catch(o){if(kt(o))return{data:null,error:o};throw o}})}createSignedUploadUrl(e,t){return Kt(this,void 0,void 0,function*(){try{let i=this._getFinalPath(e);const s=Object.assign({},this.headers);t?.upsert&&(s["x-upsert"]="true");const a=yield Yi(this.fetch,`${this.url}/object/upload/sign/${i}`,{},{headers:s}),r=new URL(this.url+a.url),l=r.searchParams.get("token");if(!l)throw new Jo("No token returned by API");return{data:{signedUrl:r.toString(),path:e,token:l},error:null}}catch(i){if(kt(i))return{data:null,error:i};throw i}})}update(e,t,i){return Kt(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",e,t,i)})}move(e,t,i){return Kt(this,void 0,void 0,function*(){try{return{data:yield Yi(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i?.destinationBucket},{headers:this.headers}),error:null}}catch(s){if(kt(s))return{data:null,error:s};throw s}})}copy(e,t,i){return Kt(this,void 0,void 0,function*(){try{return{data:{path:(yield Yi(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i?.destinationBucket},{headers:this.headers})).Key},error:null}}catch(s){if(kt(s))return{data:null,error:s};throw s}})}createSignedUrl(e,t,i){return Kt(this,void 0,void 0,function*(){try{let s=this._getFinalPath(e),a=yield Yi(this.fetch,`${this.url}/object/sign/${s}`,Object.assign({expiresIn:t},i?.transform?{transform:i.transform}:{}),{headers:this.headers});const r=i?.download?`&download=${i.download===!0?"":i.download}`:"";return a={signedUrl:encodeURI(`${this.url}${a.signedURL}${r}`)},{data:a,error:null}}catch(s){if(kt(s))return{data:null,error:s};throw s}})}createSignedUrls(e,t,i){return Kt(this,void 0,void 0,function*(){try{const s=yield Yi(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),a=i?.download?`&download=${i.download===!0?"":i.download}`:"";return{data:s.map(r=>Object.assign(Object.assign({},r),{signedUrl:r.signedURL?encodeURI(`${this.url}${r.signedURL}${a}`):null})),error:null}}catch(s){if(kt(s))return{data:null,error:s};throw s}})}download(e,t){return Kt(this,void 0,void 0,function*(){const s=typeof t?.transform<"u"?"render/image/authenticated":"object",a=this.transformOptsToQueryString(t?.transform||{}),r=a?`?${a}`:"";try{const l=this._getFinalPath(e);return{data:yield(yield Oa(this.fetch,`${this.url}/${s}/${l}${r}`,{headers:this.headers,noResolveJson:!0})).blob(),error:null}}catch(l){if(kt(l))return{data:null,error:l};throw l}})}info(e){return Kt(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{const i=yield Oa(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:jr(i),error:null}}catch(i){if(kt(i))return{data:null,error:i};throw i}})}exists(e){return Kt(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{return yield _h(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(i){if(kt(i)&&i instanceof Wr){const s=i.originalError;if([400,404].includes(s?.status))return{data:!1,error:i}}throw i}})}getPublicUrl(e,t){const i=this._getFinalPath(e),s=[],a=t?.download?`download=${t.download===!0?"":t.download}`:"";a!==""&&s.push(a);const l=typeof t?.transform<"u"?"render/image":"object",o=this.transformOptsToQueryString(t?.transform||{});o!==""&&s.push(o);let c=s.join("&");return c!==""&&(c=`?${c}`),{data:{publicUrl:encodeURI(`${this.url}/${l}/public/${i}${c}`)}}}remove(e){return Kt(this,void 0,void 0,function*(){try{return{data:yield Md(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(t){if(kt(t))return{data:null,error:t};throw t}})}list(e,t,i){return Kt(this,void 0,void 0,function*(){try{const s=Object.assign(Object.assign(Object.assign({},yh),t),{prefix:e||""});return{data:yield Yi(this.fetch,`${this.url}/object/list/${this.bucketId}`,s,{headers:this.headers},i),error:null}}catch(s){if(kt(s))return{data:null,error:s};throw s}})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){const t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}}const xh="2.7.1",wh={"X-Client-Info":`storage-js/${xh}`};var Un=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function l(d){try{c(i.next(d))}catch(h){r(h)}}function o(d){try{c(i.throw(d))}catch(h){r(h)}}function c(d){d.done?a(d.value):s(d.value).then(l,o)}c((i=i.apply(n,e||[])).next())})};class Sh{constructor(e,t={},i){this.url=e,this.headers=Object.assign(Object.assign({},wh),t),this.fetch=Sd(i)}listBuckets(){return Un(this,void 0,void 0,function*(){try{return{data:yield Oa(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(kt(e))return{data:null,error:e};throw e}})}getBucket(e){return Un(this,void 0,void 0,function*(){try{return{data:yield Oa(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(t){if(kt(t))return{data:null,error:t};throw t}})}createBucket(e,t={public:!1}){return Un(this,void 0,void 0,function*(){try{return{data:yield Yi(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(i){if(kt(i))return{data:null,error:i};throw i}})}updateBucket(e,t){return Un(this,void 0,void 0,function*(){try{return{data:yield vh(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(i){if(kt(i))return{data:null,error:i};throw i}})}emptyBucket(e){return Un(this,void 0,void 0,function*(){try{return{data:yield Yi(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(t){if(kt(t))return{data:null,error:t};throw t}})}deleteBucket(e){return Un(this,void 0,void 0,function*(){try{return{data:yield Md(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(t){if(kt(t))return{data:null,error:t};throw t}})}}class Mh extends Sh{constructor(e,t={},i){super(e,t,i)}from(e){return new bh(this.url,this.headers,e,this.fetch)}}const Eh="2.49.4";let Is="";typeof Deno<"u"?Is="deno":typeof document<"u"?Is="web":typeof navigator<"u"&&navigator.product==="ReactNative"?Is="react-native":Is="node";const Ah={"X-Client-Info":`supabase-js-${Is}/${Eh}`},Th={headers:Ah},Rh={schema:"public"},Ch={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},Ph={};var kh=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function l(d){try{c(i.next(d))}catch(h){r(h)}}function o(d){try{c(i.throw(d))}catch(h){r(h)}}function c(d){d.done?a(d.value):s(d.value).then(l,o)}c((i=i.apply(n,e||[])).next())})};const Lh=n=>{let e;return n?e=n:typeof fetch>"u"?e=fd:e=fetch,(...t)=>e(...t)},Ih=()=>typeof Headers>"u"?pd:Headers,Dh=(n,e,t)=>{const i=Lh(t),s=Ih();return(a,r)=>kh(void 0,void 0,void 0,function*(){var l;const o=(l=yield e())!==null&&l!==void 0?l:n;let c=new s(r?.headers);return c.has("apikey")||c.set("apikey",n),c.has("Authorization")||c.set("Authorization",`Bearer ${o}`),i(a,Object.assign(Object.assign({},r),{headers:c}))})};var Uh=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function l(d){try{c(i.next(d))}catch(h){r(h)}}function o(d){try{c(i.throw(d))}catch(h){r(h)}}function c(d){d.done?a(d.value):s(d.value).then(l,o)}c((i=i.apply(n,e||[])).next())})};function Nh(n){return n.replace(/\/$/,"")}function Oh(n,e){const{db:t,auth:i,realtime:s,global:a}=n,{db:r,auth:l,realtime:o,global:c}=e,d={db:Object.assign(Object.assign({},r),t),auth:Object.assign(Object.assign({},l),i),realtime:Object.assign(Object.assign({},o),s),global:Object.assign(Object.assign({},c),a),accessToken:()=>Uh(this,void 0,void 0,function*(){return""})};return n.accessToken?d.accessToken=n.accessToken:delete d.accessToken,d}const Ed="2.69.1",Zn=30*1e3,Xr=3,ar=Xr*Zn,Fh="http://localhost:9999",Bh="supabase.auth.token",zh={"X-Client-Info":`gotrue-js/${Ed}`},Yr="X-Supabase-Api-Version",Ad={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},$h=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Hh=6e5;class Zo extends Error{constructor(e,t,i){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=i}}function qe(n){return typeof n=="object"&&n!==null&&"__isAuthError"in n}class Gh extends Zo{constructor(e,t,i){super(e,t,i),this.name="AuthApiError",this.status=t,this.code=i}}function Vh(n){return qe(n)&&n.name==="AuthApiError"}class Td extends Zo{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class sn extends Zo{constructor(e,t,i,s){super(e,i,s),this.name=t,this.status=i}}class ji extends sn{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function qh(n){return qe(n)&&n.name==="AuthSessionMissingError"}class rr extends sn{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class ia extends sn{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class na extends sn{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}function Wh(n){return qe(n)&&n.name==="AuthImplicitGrantRedirectError"}class Vl extends sn{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class Kr extends sn{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function or(n){return qe(n)&&n.name==="AuthRetryableFetchError"}class ql extends sn{constructor(e,t,i){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=i}}class Os extends sn{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const Wl="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),jl=` 	
\r=`.split(""),jh=(()=>{const n=new Array(128);for(let e=0;e<n.length;e+=1)n[e]=-1;for(let e=0;e<jl.length;e+=1)n[jl[e].charCodeAt(0)]=-2;for(let e=0;e<Wl.length;e+=1)n[Wl[e].charCodeAt(0)]=e;return n})();function Rd(n,e,t){const i=jh[n];if(i>-1)for(e.queue=e.queue<<6|i,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(i===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(n)}"`)}}function Xl(n){const e=[],t=r=>{e.push(String.fromCodePoint(r))},i={utf8seq:0,codepoint:0},s={queue:0,queuedBits:0},a=r=>{Kh(r,i,t)};for(let r=0;r<n.length;r+=1)Rd(n.charCodeAt(r),s,a);return e.join("")}function Xh(n,e){if(n<=127){e(n);return}else if(n<=2047){e(192|n>>6),e(128|n&63);return}else if(n<=65535){e(224|n>>12),e(128|n>>6&63),e(128|n&63);return}else if(n<=1114111){e(240|n>>18),e(128|n>>12&63),e(128|n>>6&63),e(128|n&63);return}throw new Error(`Unrecognized Unicode codepoint: ${n.toString(16)}`)}function Yh(n,e){for(let t=0;t<n.length;t+=1){let i=n.charCodeAt(t);if(i>55295&&i<=56319){const s=(i-55296)*1024&65535;i=(n.charCodeAt(t+1)-56320&65535|s)+65536,t+=1}Xh(i,e)}}function Kh(n,e,t){if(e.utf8seq===0){if(n<=127){t(n);return}for(let i=1;i<6;i+=1)if(!(n>>7-i&1)){e.utf8seq=i;break}if(e.utf8seq===2)e.codepoint=n&31;else if(e.utf8seq===3)e.codepoint=n&15;else if(e.utf8seq===4)e.codepoint=n&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(n<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|n&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function Jh(n){const e=[],t={queue:0,queuedBits:0},i=s=>{e.push(s)};for(let s=0;s<n.length;s+=1)Rd(n.charCodeAt(s),t,i);return new Uint8Array(e)}function Zh(n){const e=[];return Yh(n,t=>e.push(t)),new Uint8Array(e)}function Qh(n){return Math.round(Date.now()/1e3)+n}function ef(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(n){const e=Math.random()*16|0;return(n=="x"?e:e&3|8).toString(16)})}const wi=()=>typeof window<"u"&&typeof document<"u",on={tested:!1,writable:!1},Fs=()=>{if(!wi())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(on.tested)return on.writable;const n=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(n,n),globalThis.localStorage.removeItem(n),on.tested=!0,on.writable=!0}catch{on.tested=!0,on.writable=!1}return on.writable};function tf(n){const e={},t=new URL(n);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((s,a)=>{e[a]=s})}catch{}return t.searchParams.forEach((i,s)=>{e[s]=i}),e}const Cd=n=>{let e;return n?e=n:typeof fetch>"u"?e=(...t)=>os(async()=>{const{default:i}=await Promise.resolve().then(()=>vs);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)},nf=n=>typeof n=="object"&&n!==null&&"status"in n&&"ok"in n&&"json"in n&&typeof n.json=="function",Pd=async(n,e,t)=>{await n.setItem(e,JSON.stringify(t))},sa=async(n,e)=>{const t=await n.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return t}},aa=async(n,e)=>{await n.removeItem(e)};class Va{constructor(){this.promise=new Va.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}Va.promiseConstructor=Promise;function lr(n){const e=n.split(".");if(e.length!==3)throw new Os("Invalid JWT structure");for(let i=0;i<e.length;i++)if(!$h.test(e[i]))throw new Os("JWT not in base64url format");return{header:JSON.parse(Xl(e[0])),payload:JSON.parse(Xl(e[1])),signature:Jh(e[2]),raw:{header:e[0],payload:e[1]}}}async function sf(n){return await new Promise(e=>{setTimeout(()=>e(null),n)})}function af(n,e){return new Promise((i,s)=>{(async()=>{for(let a=0;a<1/0;a++)try{const r=await n(a);if(!e(a,null,r)){i(r);return}}catch(r){if(!e(a,r)){s(r);return}}})()})}function rf(n){return("0"+n.toString(16)).substr(-2)}function of(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",i=t.length;let s="";for(let a=0;a<56;a++)s+=t.charAt(Math.floor(Math.random()*i));return s}return crypto.getRandomValues(e),Array.from(e,rf).join("")}async function lf(n){const t=new TextEncoder().encode(n),i=await crypto.subtle.digest("SHA-256",t),s=new Uint8Array(i);return Array.from(s).map(a=>String.fromCharCode(a)).join("")}async function cf(n){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),n;const t=await lf(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function Nn(n,e,t=!1){const i=of();let s=i;t&&(s+="/PASSWORD_RECOVERY"),await Pd(n,`${e}-code-verifier`,s);const a=await cf(i);return[a,i===a?"plain":"s256"]}const df=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function uf(n){const e=n.headers.get(Yr);if(!e||!e.match(df))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function hf(n){if(!n)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(n<=e)throw new Error("JWT has expired")}function ff(n){switch(n){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}var pf=function(n,e){var t={};for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&e.indexOf(i)<0&&(t[i]=n[i]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,i=Object.getOwnPropertySymbols(n);s<i.length;s++)e.indexOf(i[s])<0&&Object.prototype.propertyIsEnumerable.call(n,i[s])&&(t[i[s]]=n[i[s]]);return t};const pn=n=>n.msg||n.message||n.error_description||n.error||JSON.stringify(n),mf=[502,503,504];async function Yl(n){var e;if(!nf(n))throw new Kr(pn(n),0);if(mf.includes(n.status))throw new Kr(pn(n),n.status);let t;try{t=await n.json()}catch(a){throw new Td(pn(a),a)}let i;const s=uf(n);if(s&&s.getTime()>=Ad["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?i=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(i=t.error_code),i){if(i==="weak_password")throw new ql(pn(t),n.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(i==="session_not_found")throw new ji}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((a,r)=>a&&typeof r=="string",!0))throw new ql(pn(t),n.status,t.weak_password.reasons);throw new Gh(pn(t),n.status||500,i)}const gf=(n,e,t,i)=>{const s={method:n,headers:e?.headers||{}};return n==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),s.body=JSON.stringify(i),Object.assign(Object.assign({},s),t))};async function Qe(n,e,t,i){var s;const a=Object.assign({},i?.headers);a[Yr]||(a[Yr]=Ad["2024-01-01"].name),i?.jwt&&(a.Authorization=`Bearer ${i.jwt}`);const r=(s=i?.query)!==null&&s!==void 0?s:{};i?.redirectTo&&(r.redirect_to=i.redirectTo);const l=Object.keys(r).length?"?"+new URLSearchParams(r).toString():"",o=await vf(n,e,t+l,{headers:a,noResolveJson:i?.noResolveJson},{},i?.body);return i?.xform?i?.xform(o):{data:Object.assign({},o),error:null}}async function vf(n,e,t,i,s,a){const r=gf(e,i,s,a);let l;try{l=await n(t,Object.assign({},r))}catch(o){throw console.error(o),new Kr(pn(o),0)}if(l.ok||await Yl(l),i?.noResolveJson)return l;try{return await l.json()}catch(o){await Yl(o)}}function Xi(n){var e;let t=null;xf(n)&&(t=Object.assign({},n),n.expires_at||(t.expires_at=Qh(n.expires_in)));const i=(e=n.user)!==null&&e!==void 0?e:n;return{data:{session:t,user:i},error:null}}function Kl(n){const e=Xi(n);return!e.error&&n.weak_password&&typeof n.weak_password=="object"&&Array.isArray(n.weak_password.reasons)&&n.weak_password.reasons.length&&n.weak_password.message&&typeof n.weak_password.message=="string"&&n.weak_password.reasons.reduce((t,i)=>t&&typeof i=="string",!0)&&(e.data.weak_password=n.weak_password),e}function Ki(n){var e;return{data:{user:(e=n.user)!==null&&e!==void 0?e:n},error:null}}function _f(n){return{data:n,error:null}}function yf(n){const{action_link:e,email_otp:t,hashed_token:i,redirect_to:s,verification_type:a}=n,r=pf(n,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),l={action_link:e,email_otp:t,hashed_token:i,redirect_to:s,verification_type:a},o=Object.assign({},r);return{data:{properties:l,user:o},error:null}}function bf(n){return n}function xf(n){return n.access_token&&n.refresh_token&&n.expires_in}var wf=function(n,e){var t={};for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&e.indexOf(i)<0&&(t[i]=n[i]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,i=Object.getOwnPropertySymbols(n);s<i.length;s++)e.indexOf(i[s])<0&&Object.prototype.propertyIsEnumerable.call(n,i[s])&&(t[i[s]]=n[i[s]]);return t};class Sf{constructor({url:e="",headers:t={},fetch:i}){this.url=e,this.headers=t,this.fetch=Cd(i),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t="global"){try{return await Qe(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(i){if(qe(i))return{data:null,error:i};throw i}}async inviteUserByEmail(e,t={}){try{return await Qe(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:Ki})}catch(i){if(qe(i))return{data:{user:null},error:i};throw i}}async generateLink(e){try{const{options:t}=e,i=wf(e,["options"]),s=Object.assign(Object.assign({},i),t);return"newEmail"in i&&(s.new_email=i?.newEmail,delete s.newEmail),await Qe(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:s,headers:this.headers,xform:yf,redirectTo:t?.redirectTo})}catch(t){if(qe(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await Qe(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:Ki})}catch(t){if(qe(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,i,s,a,r,l,o;try{const c={nextPage:null,lastPage:0,total:0},d=await Qe(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(i=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(a=(s=e?.perPage)===null||s===void 0?void 0:s.toString())!==null&&a!==void 0?a:""},xform:bf});if(d.error)throw d.error;const h=await d.json(),f=(r=d.headers.get("x-total-count"))!==null&&r!==void 0?r:0,g=(o=(l=d.headers.get("link"))===null||l===void 0?void 0:l.split(","))!==null&&o!==void 0?o:[];return g.length>0&&(g.forEach(u=>{const v=parseInt(u.split(";")[0].split("=")[1].substring(0,1)),p=JSON.parse(u.split(";")[1].split("=")[1]);c[`${p}Page`]=v}),c.total=parseInt(f)),{data:Object.assign(Object.assign({},h),c),error:null}}catch(c){if(qe(c))return{data:{users:[]},error:c};throw c}}async getUserById(e){try{return await Qe(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:Ki})}catch(t){if(qe(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){try{return await Qe(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:Ki})}catch(i){if(qe(i))return{data:{user:null},error:i};throw i}}async deleteUser(e,t=!1){try{return await Qe(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:Ki})}catch(i){if(qe(i))return{data:{user:null},error:i};throw i}}async _listFactors(e){try{const{data:t,error:i}=await Qe(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:s=>({data:{factors:s},error:null})});return{data:t,error:i}}catch(t){if(qe(t))return{data:null,error:t};throw t}}async _deleteFactor(e){try{return{data:await Qe(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(qe(t))return{data:null,error:t};throw t}}}const Mf={getItem:n=>Fs()?globalThis.localStorage.getItem(n):null,setItem:(n,e)=>{Fs()&&globalThis.localStorage.setItem(n,e)},removeItem:n=>{Fs()&&globalThis.localStorage.removeItem(n)}};function Jl(n={}){return{getItem:e=>n[e]||null,setItem:(e,t)=>{n[e]=t},removeItem:e=>{delete n[e]}}}function Ef(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}const On={debug:!!(globalThis&&Fs()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")};class kd extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}class Af extends kd{}async function Tf(n,e,t){On.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",n,e);const i=new globalThis.AbortController;return e>0&&setTimeout(()=>{i.abort(),On.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",n)},e),await Promise.resolve().then(()=>globalThis.navigator.locks.request(n,e===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:i.signal},async s=>{if(s){On.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",n,s.name);try{return await t()}finally{On.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",n,s.name)}}else{if(e===0)throw On.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",n),new Af(`Acquiring an exclusive Navigator LockManager lock "${n}" immediately failed`);if(On.debug)try{const a=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(a,null,"  "))}catch(a){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",a)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}}))}Ef();const Rf={url:Fh,storageKey:Bh,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:zh,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1};async function Zl(n,e,t){return await t()}class Gs{constructor(e){var t,i;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=Gs.nextInstanceID,Gs.nextInstanceID+=1,this.instanceID>0&&wi()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");const s=Object.assign(Object.assign({},Rf),e);if(this.logDebugMessages=!!s.debug,typeof s.debug=="function"&&(this.logger=s.debug),this.persistSession=s.persistSession,this.storageKey=s.storageKey,this.autoRefreshToken=s.autoRefreshToken,this.admin=new Sf({url:s.url,headers:s.headers,fetch:s.fetch}),this.url=s.url,this.headers=s.headers,this.fetch=Cd(s.fetch),this.lock=s.lock||Zl,this.detectSessionInUrl=s.detectSessionInUrl,this.flowType=s.flowType,this.hasCustomAuthorizationHeader=s.hasCustomAuthorizationHeader,s.lock?this.lock=s.lock:wi()&&(!((t=globalThis?.navigator)===null||t===void 0)&&t.locks)?this.lock=Tf:this.lock=Zl,this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?s.storage?this.storage=s.storage:Fs()?this.storage=Mf:(this.memoryStorage={},this.storage=Jl(this.memoryStorage)):(this.memoryStorage={},this.storage=Jl(this.memoryStorage)),wi()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(a){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",a)}(i=this.broadcastChannel)===null||i===void 0||i.addEventListener("message",async a=>{this._debug("received broadcast notification from other tab or client",a),await this._notifyAllSubscribers(a.data.event,a.data.session,!1)})}this.initialize()}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${Ed}) ${new Date().toISOString()}`,...e),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){var e;try{const t=tf(window.location.href);let i="none";if(this._isImplicitGrantCallback(t)?i="implicit":await this._isPKCECallback(t)&&(i="pkce"),wi()&&this.detectSessionInUrl&&i!=="none"){const{data:s,error:a}=await this._getSessionFromURL(t,i);if(a){if(this._debug("#_initialize()","error detecting session from URL",a),Wh(a)){const o=(e=a.details)===null||e===void 0?void 0:e.code;if(o==="identity_already_exists"||o==="identity_not_found"||o==="single_identity_not_deletable")return{error:a}}return await this._removeSession(),{error:a}}const{session:r,redirectType:l}=s;return this._debug("#_initialize()","detected session in URL",r,"redirect type",l),await this._saveSession(r),setTimeout(async()=>{l==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",r):await this._notifyAllSubscribers("SIGNED_IN",r)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return qe(t)?{error:t}:{error:new Td("Unexpected error during initialization",t)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,i,s;try{const a=await Qe(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(i=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&i!==void 0?i:{},gotrue_meta_security:{captcha_token:(s=e?.options)===null||s===void 0?void 0:s.captchaToken}},xform:Xi}),{data:r,error:l}=a;if(l||!r)return{data:{user:null,session:null},error:l};const o=r.session,c=r.user;return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",o)),{data:{user:c,session:o},error:null}}catch(a){if(qe(a))return{data:{user:null,session:null},error:a};throw a}}async signUp(e){var t,i,s;try{let a;if("email"in e){const{email:d,password:h,options:f}=e;let g=null,u=null;this.flowType==="pkce"&&([g,u]=await Nn(this.storage,this.storageKey)),a=await Qe(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:f?.emailRedirectTo,body:{email:d,password:h,data:(t=f?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:f?.captchaToken},code_challenge:g,code_challenge_method:u},xform:Xi})}else if("phone"in e){const{phone:d,password:h,options:f}=e;a=await Qe(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:d,password:h,data:(i=f?.data)!==null&&i!==void 0?i:{},channel:(s=f?.channel)!==null&&s!==void 0?s:"sms",gotrue_meta_security:{captcha_token:f?.captchaToken}},xform:Xi})}else throw new ia("You must provide either an email or phone number and a password");const{data:r,error:l}=a;if(l||!r)return{data:{user:null,session:null},error:l};const o=r.session,c=r.user;return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",o)),{data:{user:c,session:o},error:null}}catch(a){if(qe(a))return{data:{user:null,session:null},error:a};throw a}}async signInWithPassword(e){try{let t;if("email"in e){const{email:a,password:r,options:l}=e;t=await Qe(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:a,password:r,gotrue_meta_security:{captcha_token:l?.captchaToken}},xform:Kl})}else if("phone"in e){const{phone:a,password:r,options:l}=e;t=await Qe(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:a,password:r,gotrue_meta_security:{captcha_token:l?.captchaToken}},xform:Kl})}else throw new ia("You must provide either an email or phone number and a password");const{data:i,error:s}=t;return s?{data:{user:null,session:null},error:s}:!i||!i.session||!i.user?{data:{user:null,session:null},error:new rr}:(i.session&&(await this._saveSession(i.session),await this._notifyAllSubscribers("SIGNED_IN",i.session)),{data:Object.assign({user:i.user,session:i.session},i.weak_password?{weakPassword:i.weak_password}:null),error:s})}catch(t){if(qe(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOAuth(e){var t,i,s,a;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(i=e.options)===null||i===void 0?void 0:i.scopes,queryParams:(s=e.options)===null||s===void 0?void 0:s.queryParams,skipBrowserRedirect:(a=e.options)===null||a===void 0?void 0:a.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}async _exchangeCodeForSession(e){const t=await sa(this.storage,`${this.storageKey}-code-verifier`),[i,s]=(t??"").split("/");try{const{data:a,error:r}=await Qe(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:i},xform:Xi});if(await aa(this.storage,`${this.storageKey}-code-verifier`),r)throw r;return!a||!a.session||!a.user?{data:{user:null,session:null,redirectType:null},error:new rr}:(a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",a.session)),{data:Object.assign(Object.assign({},a),{redirectType:s??null}),error:r})}catch(a){if(qe(a))return{data:{user:null,session:null,redirectType:null},error:a};throw a}}async signInWithIdToken(e){try{const{options:t,provider:i,token:s,access_token:a,nonce:r}=e,l=await Qe(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:i,id_token:s,access_token:a,nonce:r,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:Xi}),{data:o,error:c}=l;return c?{data:{user:null,session:null},error:c}:!o||!o.session||!o.user?{data:{user:null,session:null},error:new rr}:(o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",o.session)),{data:o,error:c})}catch(t){if(qe(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOtp(e){var t,i,s,a,r;try{if("email"in e){const{email:l,options:o}=e;let c=null,d=null;this.flowType==="pkce"&&([c,d]=await Nn(this.storage,this.storageKey));const{error:h}=await Qe(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:l,data:(t=o?.data)!==null&&t!==void 0?t:{},create_user:(i=o?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:o?.captchaToken},code_challenge:c,code_challenge_method:d},redirectTo:o?.emailRedirectTo});return{data:{user:null,session:null},error:h}}if("phone"in e){const{phone:l,options:o}=e,{data:c,error:d}=await Qe(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:l,data:(s=o?.data)!==null&&s!==void 0?s:{},create_user:(a=o?.shouldCreateUser)!==null&&a!==void 0?a:!0,gotrue_meta_security:{captcha_token:o?.captchaToken},channel:(r=o?.channel)!==null&&r!==void 0?r:"sms"}});return{data:{user:null,session:null,messageId:c?.message_id},error:d}}throw new ia("You must provide either an email or phone number.")}catch(l){if(qe(l))return{data:{user:null,session:null},error:l};throw l}}async verifyOtp(e){var t,i;try{let s,a;"options"in e&&(s=(t=e.options)===null||t===void 0?void 0:t.redirectTo,a=(i=e.options)===null||i===void 0?void 0:i.captchaToken);const{data:r,error:l}=await Qe(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:a}}),redirectTo:s,xform:Xi});if(l)throw l;if(!r)throw new Error("An error occurred on token verification.");const o=r.session,c=r.user;return o?.access_token&&(await this._saveSession(o),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",o)),{data:{user:c,session:o},error:null}}catch(s){if(qe(s))return{data:{user:null,session:null},error:s};throw s}}async signInWithSSO(e){var t,i,s;try{let a=null,r=null;return this.flowType==="pkce"&&([a,r]=await Nn(this.storage,this.storageKey)),await Qe(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:(i=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&i!==void 0?i:void 0}),!((s=e?.options)===null||s===void 0)&&s.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:a,code_challenge_method:r}),headers:this.headers,xform:_f})}catch(a){if(qe(a))return{data:null,error:a};throw a}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:i}=e;if(i)throw i;if(!t)throw new ji;const{error:s}=await Qe(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:s}})}catch(e){if(qe(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{const t=`${this.url}/resend`;if("email"in e){const{email:i,type:s,options:a}=e,{error:r}=await Qe(this.fetch,"POST",t,{headers:this.headers,body:{email:i,type:s,gotrue_meta_security:{captcha_token:a?.captchaToken}},redirectTo:a?.emailRedirectTo});return{data:{user:null,session:null},error:r}}else if("phone"in e){const{phone:i,type:s,options:a}=e,{data:r,error:l}=await Qe(this.fetch,"POST",t,{headers:this.headers,body:{phone:i,type:s,gotrue_meta_security:{captcha_token:a?.captchaToken}}});return{data:{user:null,session:null,messageId:r?.message_id},error:l}}throw new ia("You must provide either an email or phone number and a type")}catch(t){if(qe(t))return{data:{user:null,session:null},error:t};throw t}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const i=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),s=(async()=>(await i,await t()))();return this.pendingInLock.push((async()=>{try{await s}catch{}})()),s}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const i=t();for(this.pendingInLock.push((async()=>{try{await i}catch{}})()),await i;this.pendingInLock.length;){const s=[...this.pendingInLock];await Promise.all(s),this.pendingInLock.splice(0,s.length)}return await i}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await sa(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const i=e.expires_at?e.expires_at*1e3-Date.now()<ar:!1;if(this._debug("#__loadSession()",`session has${i?"":" not"} expired`,"expires_at",e.expires_at),!i){if(this.storage.isServer){let r=this.suppressGetSessionWarning;e=new Proxy(e,{get:(o,c,d)=>(!r&&c==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),r=!0,this.suppressGetSessionWarning=!0),Reflect.get(o,c,d))})}return{data:{session:e},error:null}}const{session:s,error:a}=await this._callRefreshToken(e.refresh_token);return a?{data:{session:null},error:a}:{data:{session:s},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(e){try{return e?await Qe(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:Ki}):await this._useSession(async t=>{var i,s,a;const{data:r,error:l}=t;if(l)throw l;return!(!((i=r.session)===null||i===void 0)&&i.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new ji}:await Qe(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(a=(s=r.session)===null||s===void 0?void 0:s.access_token)!==null&&a!==void 0?a:void 0,xform:Ki})})}catch(t){if(qe(t))return qh(t)&&(await this._removeSession(),await aa(this.storage,`${this.storageKey}-code-verifier`)),{data:{user:null},error:t};throw t}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async i=>{const{data:s,error:a}=i;if(a)throw a;if(!s.session)throw new ji;const r=s.session;let l=null,o=null;this.flowType==="pkce"&&e.email!=null&&([l,o]=await Nn(this.storage,this.storageKey));const{data:c,error:d}=await Qe(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:t?.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:l,code_challenge_method:o}),jwt:r.access_token,xform:Ki});if(d)throw d;return r.user=c.user,await this._saveSession(r),await this._notifyAllSubscribers("USER_UPDATED",r),{data:{user:r.user},error:null}})}catch(i){if(qe(i))return{data:{user:null},error:i};throw i}}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new ji;const t=Date.now()/1e3;let i=t,s=!0,a=null;const{payload:r}=lr(e.access_token);if(r.exp&&(i=r.exp,s=i<=t),s){const{session:l,error:o}=await this._callRefreshToken(e.refresh_token);if(o)return{data:{user:null,session:null},error:o};if(!l)return{data:{user:null,session:null},error:null};a=l}else{const{data:l,error:o}=await this._getUser(e.access_token);if(o)throw o;a={access_token:e.access_token,refresh_token:e.refresh_token,user:l.user,token_type:"bearer",expires_in:i-t,expires_at:i},await this._saveSession(a),await this._notifyAllSubscribers("SIGNED_IN",a)}return{data:{user:a.user,session:a},error:null}}catch(t){if(qe(t))return{data:{session:null,user:null},error:t};throw t}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{var i;if(!e){const{data:r,error:l}=t;if(l)throw l;e=(i=r.session)!==null&&i!==void 0?i:void 0}if(!e?.refresh_token)throw new ji;const{session:s,error:a}=await this._callRefreshToken(e.refresh_token);return a?{data:{user:null,session:null},error:a}:s?{data:{user:s.user,session:s},error:null}:{data:{user:null,session:null},error:null}})}catch(t){if(qe(t))return{data:{user:null,session:null},error:t};throw t}}async _getSessionFromURL(e,t){try{if(!wi())throw new na("No browser detected.");if(e.error||e.error_description||e.error_code)throw new na(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new Vl("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new na("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Vl("No code detected.");const{data:M,error:S}=await this._exchangeCodeForSession(e.code);if(S)throw S;const b=new URL(window.location.href);return b.searchParams.delete("code"),window.history.replaceState(window.history.state,"",b.toString()),{data:{session:M.session,redirectType:null},error:null}}const{provider_token:i,provider_refresh_token:s,access_token:a,refresh_token:r,expires_in:l,expires_at:o,token_type:c}=e;if(!a||!l||!r||!c)throw new na("No session defined in URL");const d=Math.round(Date.now()/1e3),h=parseInt(l);let f=d+h;o&&(f=parseInt(o));const g=f-d;g*1e3<=Zn&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${g}s, should have been closer to ${h}s`);const u=f-h;d-u>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",u,f,d):d-u<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",u,f,d);const{data:v,error:p}=await this._getUser(a);if(p)throw p;const m={provider_token:i,provider_refresh_token:s,access_token:a,expires_in:h,expires_at:f,refresh_token:r,token_type:c,user:v.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:m,redirectType:e.type},error:null}}catch(i){if(qe(i))return{data:{session:null,redirectType:null},error:i};throw i}}_isImplicitGrantCallback(e){return!!(e.access_token||e.error_description)}async _isPKCECallback(e){const t=await sa(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:"global"}){return await this._useSession(async t=>{var i;const{data:s,error:a}=t;if(a)return{error:a};const r=(i=s.session)===null||i===void 0?void 0:i.access_token;if(r){const{error:l}=await this.admin.signOut(r,e);if(l&&!(Vh(l)&&(l.status===404||l.status===401||l.status===403)))return{error:l}}return e!=="others"&&(await this._removeSession(),await aa(this.storage,`${this.storageKey}-code-verifier`)),{error:null}})}onAuthStateChange(e){const t=ef(),i={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,i),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(t)})))(),{data:{subscription:i}}}async _emitInitialSession(e){return await this._useSession(async t=>{var i,s;try{const{data:{session:a},error:r}=t;if(r)throw r;await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",a)),this._debug("INITIAL_SESSION","callback id",e,"session",a)}catch(a){await((s=this.stateChangeEmitters.get(e))===null||s===void 0?void 0:s.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",a),console.error(a)}})}async resetPasswordForEmail(e,t={}){let i=null,s=null;this.flowType==="pkce"&&([i,s]=await Nn(this.storage,this.storageKey,!0));try{return await Qe(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:i,code_challenge_method:s,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(a){if(qe(a))return{data:null,error:a};throw a}}async getUserIdentities(){var e;try{const{data:t,error:i}=await this.getUser();if(i)throw i;return{data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null}}catch(t){if(qe(t))return{data:null,error:t};throw t}}async linkIdentity(e){var t;try{const{data:i,error:s}=await this._useSession(async a=>{var r,l,o,c,d;const{data:h,error:f}=a;if(f)throw f;const g=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(r=e.options)===null||r===void 0?void 0:r.redirectTo,scopes:(l=e.options)===null||l===void 0?void 0:l.scopes,queryParams:(o=e.options)===null||o===void 0?void 0:o.queryParams,skipBrowserRedirect:!0});return await Qe(this.fetch,"GET",g,{headers:this.headers,jwt:(d=(c=h.session)===null||c===void 0?void 0:c.access_token)!==null&&d!==void 0?d:void 0})});if(s)throw s;return wi()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(i?.url),{data:{provider:e.provider,url:i?.url},error:null}}catch(i){if(qe(i))return{data:{provider:e.provider,url:null},error:i};throw i}}async unlinkIdentity(e){try{return await this._useSession(async t=>{var i,s;const{data:a,error:r}=t;if(r)throw r;return await Qe(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(s=(i=a.session)===null||i===void 0?void 0:i.access_token)!==null&&s!==void 0?s:void 0})})}catch(t){if(qe(t))return{data:null,error:t};throw t}}async _refreshAccessToken(e){const t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{const i=Date.now();return await af(async s=>(s>0&&await sf(200*Math.pow(2,s-1)),this._debug(t,"refreshing attempt",s),await Qe(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:Xi})),(s,a)=>{const r=200*Math.pow(2,s);return a&&or(a)&&Date.now()+r-i<Zn})}catch(i){if(this._debug(t,"error",i),qe(i))return{data:{session:null,user:null},error:i};throw i}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const i=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",i),wi()&&!t.skipBrowserRedirect&&window.location.assign(i),{data:{provider:e,url:i},error:null}}async _recoverAndRefresh(){var e;const t="#_recoverAndRefresh()";this._debug(t,"begin");try{const i=await sa(this.storage,this.storageKey);if(this._debug(t,"session from storage",i),!this._isValidSession(i)){this._debug(t,"session is not valid"),i!==null&&await this._removeSession();return}const s=((e=i.expires_at)!==null&&e!==void 0?e:1/0)*1e3-Date.now()<ar;if(this._debug(t,`session has${s?"":" not"} expired with margin of ${ar}s`),s){if(this.autoRefreshToken&&i.refresh_token){const{error:a}=await this._callRefreshToken(i.refresh_token);a&&(console.error(a),or(a)||(this._debug(t,"refresh failed with a non-retryable error, removing the session",a),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",i)}catch(i){this._debug(t,"error",i),console.error(i);return}finally{this._debug(t,"end")}}async _callRefreshToken(e){var t,i;if(!e)throw new ji;if(this.refreshingDeferred)return this.refreshingDeferred.promise;const s=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(s,"begin");try{this.refreshingDeferred=new Va;const{data:a,error:r}=await this._refreshAccessToken(e);if(r)throw r;if(!a.session)throw new ji;await this._saveSession(a.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",a.session);const l={session:a.session,error:null};return this.refreshingDeferred.resolve(l),l}catch(a){if(this._debug(s,"error",a),qe(a)){const r={session:null,error:a};return or(a)||await this._removeSession(),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(r),r}throw(i=this.refreshingDeferred)===null||i===void 0||i.reject(a),a}finally{this.refreshingDeferred=null,this._debug(s,"end")}}async _notifyAllSubscribers(e,t,i=!0){const s=`#_notifyAllSubscribers(${e})`;this._debug(s,"begin",t,`broadcast = ${i}`);try{this.broadcastChannel&&i&&this.broadcastChannel.postMessage({event:e,session:t});const a=[],r=Array.from(this.stateChangeEmitters.values()).map(async l=>{try{await l.callback(e,t)}catch(o){a.push(o)}});if(await Promise.all(r),a.length>0){for(let l=0;l<a.length;l+=1)console.error(a[l]);throw a[0]}}finally{this._debug(s,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0,await Pd(this.storage,this.storageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await aa(this.storage,this.storageKey),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&wi()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),Zn);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:i}}=t;if(!i||!i.refresh_token||!i.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const s=Math.floor((i.expires_at*1e3-e)/Zn);this._debug("#_autoRefreshTokenTick()",`access token expires in ${s} ticks, a tick lasts ${Zn}ms, refresh threshold is ${Xr} ticks`),s<=Xr&&await this._callRefreshToken(i.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e.isAcquireTimeout||e instanceof kd)this._debug("auto refresh token tick lock not available");else throw e}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!wi()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,i){const s=[`provider=${encodeURIComponent(t)}`];if(i?.redirectTo&&s.push(`redirect_to=${encodeURIComponent(i.redirectTo)}`),i?.scopes&&s.push(`scopes=${encodeURIComponent(i.scopes)}`),this.flowType==="pkce"){const[a,r]=await Nn(this.storage,this.storageKey),l=new URLSearchParams({code_challenge:`${encodeURIComponent(a)}`,code_challenge_method:`${encodeURIComponent(r)}`});s.push(l.toString())}if(i?.queryParams){const a=new URLSearchParams(i.queryParams);s.push(a.toString())}return i?.skipBrowserRedirect&&s.push(`skip_http_redirect=${i.skipBrowserRedirect}`),`${e}?${s.join("&")}`}async _unenroll(e){try{return await this._useSession(async t=>{var i;const{data:s,error:a}=t;return a?{data:null,error:a}:await Qe(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(i=s?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if(qe(t))return{data:null,error:t};throw t}}async _enroll(e){try{return await this._useSession(async t=>{var i,s;const{data:a,error:r}=t;if(r)return{data:null,error:r};const l=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:{issuer:e.issuer}),{data:o,error:c}=await Qe(this.fetch,"POST",`${this.url}/factors`,{body:l,headers:this.headers,jwt:(i=a?.session)===null||i===void 0?void 0:i.access_token});return c?{data:null,error:c}:(e.factorType==="totp"&&(!((s=o?.totp)===null||s===void 0)&&s.qr_code)&&(o.totp.qr_code=`data:image/svg+xml;utf-8,${o.totp.qr_code}`),{data:o,error:null})})}catch(t){if(qe(t))return{data:null,error:t};throw t}}async _verify(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var i;const{data:s,error:a}=t;if(a)return{data:null,error:a};const{data:r,error:l}=await Qe(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:(i=s?.session)===null||i===void 0?void 0:i.access_token});return l?{data:null,error:l}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+r.expires_in},r)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",r),{data:r,error:l})})}catch(t){if(qe(t))return{data:null,error:t};throw t}})}async _challenge(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var i;const{data:s,error:a}=t;return a?{data:null,error:a}:await Qe(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:(i=s?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if(qe(t))return{data:null,error:t};throw t}})}async _challengeAndVerify(e){const{data:t,error:i}=await this._challenge({factorId:e.factorId});return i?{data:null,error:i}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){const{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};const i=e?.factors||[],s=i.filter(r=>r.factor_type==="totp"&&r.status==="verified"),a=i.filter(r=>r.factor_type==="phone"&&r.status==="verified");return{data:{all:i,totp:s,phone:a},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async e=>{var t,i;const{data:{session:s},error:a}=e;if(a)return{data:null,error:a};if(!s)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:r}=lr(s.access_token);let l=null;r.aal&&(l=r.aal);let o=l;((i=(t=s.user.factors)===null||t===void 0?void 0:t.filter(h=>h.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(o="aal2");const d=r.amr||[];return{data:{currentLevel:l,nextLevel:o,currentAuthenticationMethods:d},error:null}}))}async fetchJwk(e,t={keys:[]}){let i=t.keys.find(r=>r.kid===e);if(i||(i=this.jwks.keys.find(r=>r.kid===e),i&&this.jwks_cached_at+Hh>Date.now()))return i;const{data:s,error:a}=await Qe(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;if(!s.keys||s.keys.length===0)throw new Os("JWKS is empty");if(this.jwks=s,this.jwks_cached_at=Date.now(),i=s.keys.find(r=>r.kid===e),!i)throw new Os("No matching signing key found in JWKS");return i}async getClaims(e,t={keys:[]}){try{let i=e;if(!i){const{data:g,error:u}=await this.getSession();if(u||!g.session)return{data:null,error:u};i=g.session.access_token}const{header:s,payload:a,signature:r,raw:{header:l,payload:o}}=lr(i);if(hf(a.exp),!s.kid||s.alg==="HS256"||!("crypto"in globalThis&&"subtle"in globalThis.crypto)){const{error:g}=await this.getUser(i);if(g)throw g;return{data:{claims:a,header:s,signature:r},error:null}}const c=ff(s.alg),d=await this.fetchJwk(s.kid,t),h=await crypto.subtle.importKey("jwk",d,c,!0,["verify"]);if(!await crypto.subtle.verify(c,h,r,Zh(`${l}.${o}`)))throw new Os("Invalid JWT signature");return{data:{claims:a,header:s,signature:r},error:null}}catch(i){if(qe(i))return{data:null,error:i};throw i}}}Gs.nextInstanceID=0;const Cf=Gs;class Pf extends Cf{constructor(e){super(e)}}var kf=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function l(d){try{c(i.next(d))}catch(h){r(h)}}function o(d){try{c(i.throw(d))}catch(h){r(h)}}function c(d){d.done?a(d.value):s(d.value).then(l,o)}c((i=i.apply(n,e||[])).next())})};class Lf{constructor(e,t,i){var s,a,r;if(this.supabaseUrl=e,this.supabaseKey=t,!e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supabaseKey is required.");const l=Nh(e);this.realtimeUrl=`${l}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${l}/auth/v1`,this.storageUrl=`${l}/storage/v1`,this.functionsUrl=`${l}/functions/v1`;const o=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,c={db:Rh,realtime:Ph,auth:Object.assign(Object.assign({},Ch),{storageKey:o}),global:Th},d=Oh(i??{},c);this.storageKey=(s=d.auth.storageKey)!==null&&s!==void 0?s:"",this.headers=(a=d.global.headers)!==null&&a!==void 0?a:{},d.accessToken?(this.accessToken=d.accessToken,this.auth=new Proxy({},{get:(h,f)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(f)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((r=d.auth)!==null&&r!==void 0?r:{},this.headers,d.global.fetch),this.fetch=Dh(t,this._getAccessToken.bind(this),d.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers,accessToken:this._getAccessToken.bind(this)},d.realtime)),this.rest=new Yu(`${l}/rest/v1`,{headers:this.headers,schema:d.db.schema,fetch:this.fetch}),d.accessToken||this._listenForAuthEvents()}get functions(){return new Uu(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new Mh(this.storageUrl,this.headers,this.fetch)}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},i={}){return this.rest.rpc(e,t,i)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return kf(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();const{data:i}=yield this.auth.getSession();return(t=(e=i.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:null})}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:s,storageKey:a,flowType:r,lock:l,debug:o},c,d){const h={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new Pf({url:this.authUrl,headers:Object.assign(Object.assign({},h),c),storageKey:a,autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:s,flowType:r,lock:l,debug:o,fetch:d,hasCustomAuthorizationHeader:"Authorization"in this.headers})}_initRealtimeClient(e){return new dh(this.realtimeUrl,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,i)=>{this._handleTokenChanged(t,"CLIENT",i?.access_token)})}_handleTokenChanged(e,t,i){(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==i?this.changedAccessToken=i:e==="SIGNED_OUT"&&(this.realtime.setAuth(),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}}const If=(n,e,t)=>new Lf(n,e,t),cs={common:{label:"COMMON",color:"#94a3b8",bg:"rgba(148,163,184,0.16)",glow:"rgba(148,163,184,0.35)"},uncommon:{label:"UNCOMMON",color:"#22c55e",bg:"rgba(34,197,94,0.16)",glow:"rgba(34,197,94,0.4)"},rare:{label:"RARE",color:"#38bdf8",bg:"rgba(56,189,248,0.18)",glow:"rgba(56,189,248,0.45)"},epic:{label:"EPIC",color:"#a855f7",bg:"rgba(168,85,247,0.2)",glow:"rgba(168,85,247,0.5)"},legendary:{label:"LEGENDARY",color:"#facc15",bg:"rgba(250,204,21,0.2)",glow:"rgba(250,204,21,0.55)"},mythic:{label:"MYTHIC",color:"#ff2e63",bg:"rgba(255,46,99,0.22)",glow:"rgba(255,46,99,0.6)"}},Ht=[{id:"viper_pistol",name:"Viper Pistol",slot:"secondary",category:"Tactical Sidearm",rarity:"common",description:"Standard-issue Mobeen Strike AR laser sidearm. Crisp recoil control, fast energy cell swap, and pinpoint close-range accuracy.",damage:25,accuracyStat:84,fireRateMs:250,ammoCapacity:15,reloadMs:1050,rangeMeters:35,pellets:1,spread:.014,precisionMultiplier:1.8,beamColor:"#00f0ff",bodyColor:"#1e293b",accentColor:"#00f0ff",unlockLevel:1,unlockCost:0,soundType:"pistol",modelShape:"pistol"},{id:"gaper",name:"Gaper",slot:"secondary",category:"High-Impact Sidearm",rarity:"uncommon",description:"Twin-capacitor heavy energy pistol built to punch through drone shields with wider plasma impact.",damage:36,accuracyStat:78,fireRateMs:340,ammoCapacity:12,reloadMs:1250,rangeMeters:40,pellets:1,spread:.02,precisionMultiplier:1.9,beamColor:"#22c55e",bodyColor:"#17261f",accentColor:"#22c55e",unlockLevel:2,unlockCost:420,soundType:"pistol",modelShape:"heavy_pistol"},{id:"onyx",name:"Onyx",slot:"secondary",category:"Stealth Precision Pistol",rarity:"rare",description:"Carbon-obsidian silenced rail pistol delivering high-velocity core-piercing bolts with minimal bloom.",damage:44,accuracyStat:92,fireRateMs:310,ammoCapacity:10,reloadMs:1180,rangeMeters:52,pellets:1,spread:.008,precisionMultiplier:2.15,beamColor:"#38bdf8",bodyColor:"#090d16",accentColor:"#38bdf8",unlockLevel:3,unlockCost:750,soundType:"pistol",modelShape:"heavy_pistol"},{id:"phantom_9",name:"Phantom-9 Burst",slot:"secondary",category:"Auto-Burst Pistol",rarity:"epic",description:"Rapid triple-diode sidearm engineered for aggressive close-quarters arena flanks.",damage:22,accuracyStat:80,fireRateMs:145,ammoCapacity:24,reloadMs:1300,rangeMeters:34,pellets:1,spread:.028,precisionMultiplier:1.65,beamColor:"#a855f7",bodyColor:"#1e1035",accentColor:"#c084fc",unlockLevel:5,unlockCost:1150,soundType:"smg",modelShape:"pistol"},{id:"solaris_sidearm",name:"Solaris Gold-X",slot:"secondary",category:"Legendary Hand Cannon",rarity:"legendary",description:"Superheated gold-alloy thermal emitter that melts boss armor plates on precision hits.",damage:62,accuracyStat:90,fireRateMs:420,ammoCapacity:8,reloadMs:1400,rangeMeters:58,pellets:1,spread:.01,precisionMultiplier:2.3,beamColor:"#facc15",bodyColor:"#29200b",accentColor:"#facc15",unlockLevel:7,unlockCost:1850,soundType:"sniper",modelShape:"heavy_pistol"},{id:"mythic_eclipse",name:"Eclipse Nova Mk-IX",slot:"secondary",category:"Mythic Plasma Sidearm",rarity:"mythic",description:"Experimental crimson-core dual-beam pistol forged in the Mobeen Factory with zero thermal falloff.",damage:42,accuracyStat:95,fireRateMs:210,ammoCapacity:18,reloadMs:1100,rangeMeters:62,pellets:2,spread:.014,precisionMultiplier:2.2,beamColor:"#ff2e63",bodyColor:"#240814",accentColor:"#ff2e63",unlockLevel:10,unlockCost:3200,soundType:"dual",modelShape:"heavy_pistol"},{id:"vanguard_plasma",name:"Vanguard Plasma Rifle",slot:"primary",category:"Assault Blaster",rarity:"common",description:"Balanced military-grade magnetic rail rifle tuned for mid-range AR skirmishes and drone waves.",damage:29,accuracyStat:83,fireRateMs:165,ammoCapacity:30,reloadMs:1500,rangeMeters:60,pellets:1,spread:.02,precisionMultiplier:1.7,beamColor:"#00ffd5",bodyColor:"#132238",accentColor:"#00ffd5",unlockLevel:1,unlockCost:0,soundType:"rifle",modelShape:"rifle"},{id:"hyperion_smg",name:"Hyperion Laser SMG",slot:"primary",category:"Rapid Photon SMG",rarity:"uncommon",description:"Ultra-high fire-rate photon carbine that saturates fast-moving scout drones and arena opponents.",damage:18,accuracyStat:74,fireRateMs:88,ammoCapacity:42,reloadMs:1320,rangeMeters:34,pellets:1,spread:.038,precisionMultiplier:1.48,beamColor:"#ff2e93",bodyColor:"#25122b",accentColor:"#ff2e93",unlockLevel:2,unlockCost:480,soundType:"smg",modelShape:"smg"},{id:"nova_scatter",name:"Nova Scatter Blaster",slot:"primary",category:"CQB Energy Shotgun",rarity:"rare",description:"Six-beam wide plasma burst emitter devastating against close-range drone swarms.",damage:17,accuracyStat:66,fireRateMs:650,ammoCapacity:8,reloadMs:1850,rangeMeters:24,pellets:6,spread:.09,precisionMultiplier:1.38,beamColor:"#f97316",bodyColor:"#29170b",accentColor:"#f97316",unlockLevel:3,unlockCost:720,soundType:"shotgun",modelShape:"shotgun"},{id:"helios_carbine",name:"Helios Tactical Carbine",slot:"primary",category:"Precision Pulse Rifle",rarity:"rare",description:"Stabilized burst-capable military laser carbine with integrated holographic optics.",damage:35,accuracyStat:89,fireRateMs:185,ammoCapacity:26,reloadMs:1420,rangeMeters:72,pellets:1,spread:.012,precisionMultiplier:1.9,beamColor:"#38bdf8",bodyColor:"#102138",accentColor:"#38bdf8",unlockLevel:4,unlockCost:960,soundType:"rifle",modelShape:"rifle"},{id:"spectre_precision",name:"Spectre Precision Rail",slot:"primary",category:"Marksman Rail Blaster",rarity:"epic",description:"Long-barrel coherent plasma railgun built for massive critical core multiplier strikes.",damage:86,accuracyStat:97,fireRateMs:880,ammoCapacity:6,reloadMs:2050,rangeMeters:110,pellets:1,spread:.004,precisionMultiplier:2.45,beamColor:"#a855f7",bodyColor:"#19112b",accentColor:"#c084fc",unlockLevel:5,unlockCost:1350,soundType:"sniper",modelShape:"sniper"},{id:"gemini_dual",name:"Gemini Dual Blasters",slot:"primary",category:"Synchronized Akimbo",rarity:"legendary",description:"Paired left/right twin photon blasters alternating relentless dual energy arcs.",damage:23,accuracyStat:79,fireRateMs:110,ammoCapacity:38,reloadMs:1620,rangeMeters:42,pellets:2,spread:.04,precisionMultiplier:1.55,beamColor:"#facc15",bodyColor:"#26210c",accentColor:"#facc15",unlockLevel:6,unlockCost:1950,soundType:"dual",modelShape:"dual"},{id:"titan_cannon",name:"Titan Ion Cannon",slot:"primary",category:"Mythic Heavy Siege",rarity:"mythic",description:"Apex heavy ion accelerator engineered to shatter multi-phase Boss Drone shields.",damage:112,accuracyStat:85,fireRateMs:1080,ammoCapacity:5,reloadMs:2350,rangeMeters:85,pellets:1,spread:.015,precisionMultiplier:1.75,beamColor:"#ff2e63",bodyColor:"#260b14",accentColor:"#ff2e63",unlockLevel:8,unlockCost:2800,soundType:"cannon",modelShape:"cannon"}];function Jt(n){return Ht.find(e=>e.id===n)||Ht.find(e=>e.id==="vanguard_plasma")}const di=[{id:"energy_grenade",name:"Energy Grenade",kind:"grenade",rarity:"common",icon:"💥",description:"Virtual plasma charge triggering a 3D shockwave dealing heavy AoE damage to nearby drones.",cooldownSec:12,durationSec:1.2,maxChargesPerMatch:5,unlockCost:0,color:"#ff6b35"},{id:"flashbang",name:"Photon Flashbang",kind:"grenade",rarity:"uncommon",icon:"✨",description:"Blinding holographic flashburst that disorients enemy drones and interrupts incoming fire for 3.5s.",cooldownSec:13,durationSec:3.5,maxChargesPerMatch:5,unlockCost:280,color:"#fef08a"},{id:"emp_pulse",name:"EMP Pulse",kind:"grenade",rarity:"rare",icon:"⚡",description:"Electromagnetic shockwave that strips enemy shields instantly and stuns drones for 4.5s.",cooldownSec:15,durationSec:4.5,maxChargesPerMatch:4,unlockCost:450,color:"#38bdf8"},{id:"shield_device",name:"Shield Device",kind:"tactical",rarity:"common",icon:"🛡️",description:"Projects a hexagonal frontal holographic barrier reducing incoming virtual blasts by 70% for 6s.",cooldownSec:14,durationSec:6,maxChargesPerMatch:6,unlockCost:0,color:"#00f0ff"},{id:"repair_module",name:"Healing / Repair Module",kind:"tactical",rarity:"uncommon",icon:"💚",description:"Suit nanobots immediately restore +48 HP and +30 Shield energy during intense waves.",cooldownSec:16,durationSec:2,maxChargesPerMatch:5,unlockCost:340,color:"#10b981"},{id:"tactical_scanner",name:"Tactical Scanner",kind:"tactical",rarity:"rare",icon:"📡",description:"Sweeps the room with 3D AR pulse highlighting stealth drones, piercing cover, and granting +25% damage.",cooldownSec:14,durationSec:7,maxChargesPerMatch:6,unlockCost:480,color:"#a855f7"},{id:"drone_disruptor",name:"Drone Disruptor",kind:"tactical",rarity:"epic",icon:"🧲",description:"Hacks hostile drone navigation, slowing all targets by 65% and exposing critical cores for 6s.",cooldownSec:17,durationSec:6,maxChargesPerMatch:4,unlockCost:650,color:"#facc15"},{id:"decoy_device",name:"Decoy Device",kind:"tactical",rarity:"epic",icon:"👤",description:"Deploys a 3D holographic operator decoy that attracts hostile laser fire away from you for 6.5s.",cooldownSec:15,durationSec:6.5,maxChargesPerMatch:5,unlockCost:560,color:"#ec4899"}],Fa=[{id:"vanguard_ops",name:"Commander Vanguard",callsign:"UNIT-01",rarity:"common",description:"Frontline futuristic military operator outfitted in balanced titanium-composite AR armor.",primaryColor:"#1e3a5f",visorColor:"#00f0ff",unlockCost:0,bonusText:"+5% Reload Stability"},{id:"ghost_recon",name:"Spectre Recon",callsign:"GHOST-7",rarity:"rare",description:"Stealth cyber-infiltrator with optical HUD visor and lightweight carbon exosuit.",primaryColor:"#23163b",visorColor:"#a855f7",unlockCost:750,bonusText:"+8% Precision Core Bonus"},{id:"aegis_titan",name:"Aegis Heavy",callsign:"TITAN-4",rarity:"epic",description:"Reinforced defense specialist engineered for prolonged Drone Survival & Boss Hunt raids.",primaryColor:"#0f3329",visorColor:"#10b981",unlockCost:1100,bonusText:"+15 Max Shield Capacity"},{id:"valkyrie_prime",name:"Valkyrie Prime",callsign:"APEX-9",rarity:"legendary",description:"Elite gold-and-crimson tactical commander forged for Ranked Season champions.",primaryColor:"#36101e",visorColor:"#facc15",unlockCost:1800,bonusText:"+10% Match XP Boost"}],ts=[{id:"scout_orb",name:"Scout Orb Mk-I",role:"Recon Assist",rarity:"common",description:"Orbits your 3D AR field and fires automated pulse tags every 2.2 seconds.",damagePerShot:14,fireIntervalMs:2200,shieldRegenBonus:1,unlockCost:0,color:"#00f0ff"},{id:"aegis_drone",name:"Aegis Guardian",role:"Shield Support",rarity:"rare",description:"Reinforces suit shield recharge and intercepts hostile drone volleys.",damagePerShot:12,fireIntervalMs:2400,shieldRegenBonus:4,unlockCost:650,color:"#10b981"},{id:"striker_wasp",name:"Striker Wasp X",role:"Heavy Offense",rarity:"epic",description:"Twin-emitter autonomous combat drone locking onto elite & boss weakpoints.",damagePerShot:24,fireIntervalMs:1450,shieldRegenBonus:1,unlockCost:980,color:"#f97316"}],Vs=[{id:"obsidian_neon",name:"Obsidian Neon",color:"#00f0ff",body:"#0f172a",rarity:"common",cost:0},{id:"crimson_vanguard",name:"Crimson Vanguard",color:"#ff2e63",body:"#2a0c16",rarity:"rare",cost:450},{id:"emerald_phantom",name:"Emerald Phantom",color:"#10b981",body:"#09241d",rarity:"rare",cost:520},{id:"quantum_violet",name:"Quantum Violet",color:"#a855f7",body:"#1f1038",rarity:"epic",cost:800},{id:"solar_apex",name:"Solar Apex Gold",color:"#facc15",body:"#2b2009",rarity:"legendary",cost:1200}],Jr=[{id:"tactical_alloy",name:"Tactical Alloy",body:"#1e293b",energy:"#00f0ff",finish:"none",rarity:"common",cost:0},{id:"cyber_magenta",name:"Cyber Magenta",body:"#2b0f26",energy:"#ff2e93",finish:"plasma_pulse",rarity:"rare",cost:350},{id:"aurora_emerald",name:"Aurora Matrix",body:"#0c2620",energy:"#00ffd5",finish:"holo_grid",rarity:"epic",cost:550},{id:"solar_forge",name:"Solar Forge",body:"#2b1e08",energy:"#facc15",finish:"solar_flux",rarity:"legendary",cost:900},{id:"crimson_myth",name:"Crimson Overdrive",body:"#290710",energy:"#ff2e63",finish:"plasma_pulse",rarity:"mythic",cost:1450}],Zr=[{id:"factory_steel",name:"Military Alloy",color:"#00f0ff",rarity:"common",cost:0},{id:"stealth_carbon",name:"Stealth Carbon",color:"#a855f7",rarity:"rare",cost:420},{id:"golden_sentinel",name:"Golden Sentinel",color:"#facc15",rarity:"legendary",cost:880}],Ld=[{id:"bundle_viper_elite",name:"Viper & Gaper Recon Pack",rarity:"rare",description:"Unlocks Gaper Sidearm + Cyber Magenta Skin + EMP Pulse at 25% discount.",items:["gaper","cyber_magenta","emp_pulse"],cost:890,originalCost:1220},{id:"bundle_onyx_ops",name:"Onyx Stealth Operations Pack",rarity:"epic",description:"Unlocks Onyx Pistol + Spectre Recon Character + Tactical Scanner.",items:["onyx","ghost_recon","tactical_scanner"],cost:1490,originalCost:1980}],Id=[{id:"cyber_striker",label:"Cyber Striker",emoji:"🦾",color:"#00f0ff"},{id:"neon_recon",label:"Neon Recon",emoji:"🕶️",color:"#a855f7"},{id:"aegis_titan",label:"Aegis Titan",emoji:"🛡️",color:"#10b981"},{id:"plasma_ace",label:"Plasma Ace",emoji:"⚡",color:"#facc15"},{id:"valkyrie_op",label:"Valkyrie Op",emoji:"🎯",color:"#ff2e63"},{id:"drone_master",label:"Drone Master",emoji:"🤖",color:"#38bdf8"}],Df=["Rookie Striker","Viper Specialist","Onyx Sharpshooter","AR Drone Hunter","Boss Slayer","Squad Commander","Season 1 Legend"],Uf=[{id:"starter_bolt",label:"Starter Bolt",icon:"⚡"},{id:"precision_eye",label:"Precision Eye",icon:"🎯"},{id:"shield_wall",label:"Aegis Wall",icon:"🛡️"},{id:"boss_crown",label:"Boss Crown",icon:"👑"},{id:"streak_flame",label:"Streak Flame",icon:"🔥"},{id:"squad_star",label:"Squad Alpha",icon:"🌟"}],Dd=[{tier:1,title:"200 Arena Coins",type:"coins",value:200,rarity:"common",icon:"🪙"},{tier:2,title:"Title: Viper Specialist",type:"title",value:"Viper Specialist",rarity:"uncommon",icon:"🏷️"},{tier:3,title:"350 Arena Coins",type:"coins",value:350,rarity:"uncommon",icon:"🪙"},{tier:4,title:"Skin: Cyber Magenta",type:"skin",value:"cyber_magenta",rarity:"rare",icon:"🎨"},{tier:5,title:"Drone Skin: Stealth Carbon",type:"drone_skin",value:"stealth_carbon",rarity:"rare",icon:"🤖"},{tier:6,title:"500 Arena Coins",type:"coins",value:500,rarity:"rare",icon:"🪙"},{tier:7,title:"Weapon: Onyx Pistol",type:"weapon",value:"onyx",rarity:"rare",icon:"🔫"},{tier:8,title:"Badge: Boss Crown",type:"badge",value:"boss_crown",rarity:"epic",icon:"👑"},{tier:9,title:"Skin: Aurora Matrix",type:"skin",value:"aurora_emerald",rarity:"epic",icon:"✨"},{tier:10,title:"750 Arena Coins",type:"coins",value:750,rarity:"epic",icon:"🪙"},{tier:11,title:"Drone Skin: Golden Sentinel",type:"drone_skin",value:"golden_sentinel",rarity:"legendary",icon:"🛸"},{tier:12,title:"Skin: Solar Forge",type:"skin",value:"solar_forge",rarity:"legendary",icon:"🔥"},{tier:13,title:"1000 Arena Coins",type:"coins",value:1e3,rarity:"legendary",icon:"🪙"},{tier:14,title:"Title: Season 1 Legend",type:"title",value:"Season 1 Legend",rarity:"mythic",icon:"🏆"},{tier:15,title:"Skin: Crimson Overdrive",type:"skin",value:"crimson_myth",rarity:"mythic",icon:"💎"}],Qr={omega_sentinel:{id:"omega_sentinel",name:"OMEGA SENTINEL MK-IV",subtitle:"Tri-Phase Orbital Command Core",maxHp:950,maxShield:380,phases:3,color:"#ff2e63",xpReward:460,coinReward:290,description:"Cycles through Plasma Barrage, Rotating 3D Holo-Shield, and Overdrive Drone Summon phases."},plasma_leviathan:{id:"plasma_leviathan",name:"PLASMA LEVIATHAN",subtitle:"Heavy Siege Dreadnought",maxHp:1300,maxShield:520,phases:3,color:"#f97316",xpReward:600,coinReward:380,description:"Armored 3D dreadnought with exposed thermal vents and EMP shockwave pulses."},cyber_valkyrie:{id:"cyber_valkyrie",name:"CYBER VALKYRIE APEX",subtitle:"High-Mobility Stealth Commander",maxHp:1100,maxShield:450,phases:3,color:"#a855f7",xpReward:680,coinReward:440,description:"Rapid lateral dashes, optical stealth cloaking intervals, and precision laser volleys."}},Ql=[{id:"m01_basic_training",order:1,title:"01. AR Room Calibration & First Contact",category:"training",difficulty:"Beginner",description:"Calibrate your real-world 3D AR room view and neutralize 6 scout drones.",objectiveText:"Eliminate 6 3D Scout Drones",requiredLevel:1,targetKills:6,timeLimitSec:90,enemyTypes:["practice_target","scout_drone"],xpReward:130,coinReward:90},{id:"m02_aim_calibration",order:2,title:"02. Precision Aim Training",category:"aim",difficulty:"Beginner",description:"Track fast-strafing 3D drones across your room using device gyro or touch.",objectiveText:"Destroy 10 moving targets",requiredLevel:1,targetKills:10,timeLimitSec:80,enemyTypes:["practice_target","scout_drone"],xpReward:160,coinReward:110},{id:"m03_accuracy_trial",order:3,title:"03. Viper Marksman Accuracy Trial",category:"accuracy",difficulty:"Standard",description:"Neutralize 8 drones while maintaining at least 55% accuracy.",objectiveText:"8 Eliminations with >= 55% Accuracy",requiredLevel:1,targetKills:8,timeLimitSec:90,minAccuracy:55,enemyTypes:["scout_drone","striker_drone"],xpReward:195,coinReward:135},{id:"m04_reload_drill",order:4,title:"04. Tactical Reload Mastery",category:"reload",difficulty:"Standard",description:"Perform 3 tactical reloads under pressure and eliminate 10 drones.",objectiveText:"10 Kills + 3 Tactical Reloads",requiredLevel:1,targetKills:10,timeLimitSec:100,requiredReloads:3,enemyTypes:["scout_drone","striker_drone"],xpReward:210,coinReward:145},{id:"m05_drone_sweep",order:5,title:"05. Sector Alpha Drone Sweep",category:"elimination",difficulty:"Standard",description:"Clear a mixed Scout and Striker drone squad invading your room.",objectiveText:"Eliminate 14 Hostile Drones",requiredLevel:2,targetKills:14,timeLimitSec:110,enemyTypes:["scout_drone","striker_drone"],xpReward:240,coinReward:165},{id:"m06_relay_defense",order:6,title:"06. Relay Core Defense",category:"defense",difficulty:"Standard",description:"Defend the 3D holographic Relay Core from striker and heavy waves.",objectiveText:"Defend Core & Eliminate 15 Drones",requiredLevel:2,targetKills:15,timeLimitSec:120,defenseCoreHp:320,enemyTypes:["scout_drone","striker_drone","heavy_shield_drone"],xpReward:275,coinReward:190},{id:"m07_shield_breakers",order:7,title:"07. Heavy Shield Breakers",category:"elimination",difficulty:"Hard",description:"Armored Heavy Shield Drones deployed! Use EMP Pulse or core hits.",objectiveText:"Destroy 12 Heavy & Striker Drones",requiredLevel:3,targetKills:12,timeLimitSec:120,enemyTypes:["heavy_shield_drone","striker_drone"],xpReward:310,coinReward:220},{id:"m08_blitz_timer",order:8,title:"08. 60-Second Blitz Challenge",category:"timed",difficulty:"Hard",description:"High-speed arena blitz: clear 12 drones before the countdown hits zero.",objectiveText:"12 Eliminations within 60 seconds",requiredLevel:3,targetKills:12,timeLimitSec:60,enemyTypes:["scout_drone","striker_drone"],xpReward:330,coinReward:235},{id:"m09_boss_omega",order:9,title:"09. BOSS HUNT: Omega Sentinel",category:"boss",difficulty:"Boss",description:"Confront the 3D Omega Sentinel Mk-IV across 3 combat phases.",objectiveText:"Defeat Omega Sentinel Mk-IV",requiredLevel:4,targetKills:1,timeLimitSec:180,bossId:"omega_sentinel",enemyTypes:["boss_omega","scout_drone"],xpReward:500,coinReward:340},{id:"m10_boss_leviathan",order:10,title:"10. BOSS HUNT: Plasma Leviathan",category:"boss",difficulty:"Boss",description:"Shatter the siege shield of the Plasma Leviathan Dreadnought.",objectiveText:"Defeat Plasma Leviathan",requiredLevel:5,targetKills:1,timeLimitSec:200,bossId:"plasma_leviathan",enemyTypes:["boss_leviathan","heavy_shield_drone"],xpReward:650,coinReward:430},{id:"m11_boss_valkyrie",order:11,title:"11. APEX BOSS: Cyber Valkyrie",category:"boss",difficulty:"Boss",description:"Defeat the fastest cloaked 3D drone commander in Mobeen Strike AR.",objectiveText:"Defeat Cyber Valkyrie Apex",requiredLevel:6,targetKills:1,timeLimitSec:210,bossId:"cyber_valkyrie",enemyTypes:["boss_valkyrie","stealth_assassin"],xpReward:820,coinReward:560}],ec=[{id:"daily_elim_15",type:"daily",title:"Daily AR Sweep",description:"Score 15 eliminations in any 3D AR mode today.",progress:0,target:15,xpReward:180,coinReward:140,claimed:!1},{id:"daily_precision_5",type:"daily",title:"Core Precision",description:"Land 5 critical core hits today.",progress:0,target:5,xpReward:150,coinReward:110,claimed:!1},{id:"daily_mission_1",type:"daily",title:"Solo Operation",description:"Complete 1 Solo AR or Mission run.",progress:0,target:1,xpReward:160,coinReward:120,claimed:!1},{id:"weekly_wins_5",type:"weekly",title:"Weekly Champion",description:"Win 5 matches across Solo, FFA, Teams, or Boss Hunt.",progress:0,target:5,xpReward:500,coinReward:380,claimed:!1},{id:"weekly_kills_60",type:"weekly",title:"Drone Terminator",description:"Reach 60 eliminations this week.",progress:0,target:60,xpReward:540,coinReward:420,claimed:!1},{id:"event_neon_surge",type:"event",title:"Special Event: Cyber Vanguard",description:"Defeat any 3D Boss Drone during Season 1.",progress:0,target:1,xpReward:700,coinReward:550,claimed:!1},{id:"col_weapons_4",type:"collection",title:"Arsenal Collector",description:"Unlock 4 weapons in your Army collection.",progress:2,target:4,xpReward:400,coinReward:320,claimed:!1},{id:"ach_first_blood",type:"achievement",title:"First Contact",description:"Complete your first 3D AR combat match.",progress:0,target:1,xpReward:140,coinReward:110,claimed:!1},{id:"ach_boss_slayer",type:"achievement",title:"Apex Boss Slayer",description:"Defeat 3 Boss Drones.",progress:0,target:3,xpReward:650,coinReward:500,claimed:!1}],Nf={default:{hit:"#00f0ff",precision:"#facc15",damage:"#ff2e63",friendly:"#10b981",enemy:"#ff2e63"},protanopia:{hit:"#38bdf8",precision:"#fde047",damage:"#f97316",friendly:"#06b6d4",enemy:"#eab308"},deuteranopia:{hit:"#60a5fa",precision:"#facc15",damage:"#ec4899",friendly:"#38bdf8",enemy:"#f97316"},tritanopia:{hit:"#22d3ee",precision:"#fb7185",damage:"#ef4444",friendly:"#2dd4bf",enemy:"#f43f5e"}},Of=[{id:"urban_outpost",name:"Urban Outpost",environment:"Modern Street & Interiors",lighting:"Dusk Daylight",description:"Two-story concrete command building with walkable interior, watch-house bunker, armored APC & Jersey barriers.",accentColor:"#38bdf8"},{id:"industrial_facility",name:"Industrial Facility",environment:"Steel Foundry & Containers",lighting:"Overcast Industrial",description:"Walkable steel warehouse bay, stacked freight containers, industrial silos & catwalk cover.",accentColor:"#f59e0b"},{id:"desert_outpost",name:"Desert Military Outpost",environment:"Arid FOB Compound",lighting:"Bright Desert Sun",description:"Sandstone compound walls, concrete FOB operations room, armored Humvee & fortified sandbag bunkers.",accentColor:"#eab308"},{id:"forest_tactical",name:"Forest Tactical Compound",environment:"Woodland Recon Sector",lighting:"Misty Woodland",description:"Dense pine woodland cover, timber/concrete ranger outpost with walkable interior & tactical boulders.",accentColor:"#22c55e"},{id:"indoor_cqb",name:"Indoor CQB Breach House",environment:"Close-Quarters Interior",lighting:"Fluorescent Tactical",description:"Multi-room enclosed breach facility with interconnected corridors, doorways, pillars & indoor reverb acoustics.",accentColor:"#60a5fa"},{id:"night_ops",name:"Night Operation Base",environment:"Moonlit Airfield",lighting:"Night Floodlights",description:"Stealth night-ops compound under moonlight, tactical floodlight pools & fortified hangar cover.",accentColor:"#a855f7"}],qs=[{id:"field_olive",name:"Field Olive Tactical Jacket",color:"#3b4736",trim:"#1e261b",rarity:"common",cost:0},{id:"urban_slate",name:"Urban Slate Softshell",color:"#334155",trim:"#0f172a",rarity:"uncommon",cost:280},{id:"desert_tan",name:"Desert Coyote Combat Jacket",color:"#8f7a5a",trim:"#524533",rarity:"rare",cost:420},{id:"midnight_ops",name:"Midnight Stealth Parka",color:"#181c24",trim:"#38bdf8",rarity:"epic",cost:680},{id:"apex_platinum",name:"Apex Platinum Recon Coat",color:"#475569",trim:"#60a5fa",rarity:"legendary",cost:1100}],Ws=[{id:"ranger_bdu",name:"Ranger BDU Uniform",pantColor:"#2c342b",bootColor:"#1f1c18",rarity:"common",cost:0},{id:"swat_charcoal",name:"SWAT Charcoal Ripstop",pantColor:"#1e242c",bootColor:"#111317",rarity:"uncommon",cost:260},{id:"arid_multicam",name:"Arid Patrol Trousers",pantColor:"#78684e",bootColor:"#4a3d2b",rarity:"rare",cost:390},{id:"arctic_spec",name:"Arctic Spec-Ops Kit",pantColor:"#94a3b8",bootColor:"#334155",rarity:"epic",cost:620}],eo=[{id:"balaclava_black",name:"Tactical Balaclava",color:"#181b20",rarity:"common",cost:0},{id:"respirator_pro",name:"Dual-Filter Respirator",color:"#2b323c",rarity:"rare",cost:340},{id:"ballistic_half",name:"Carbon Half-Face Mask",color:"#111827",rarity:"epic",cost:520}],to=[{id:"assault_pack",name:"MOLLE Assault Pack",color:"#2b3329",rarity:"common",cost:0},{id:"comms_pack",name:"Recon Comms Radio Pack",color:"#1f2937",rarity:"rare",cost:360},{id:"drone_carrier",name:"UAV Drone Deployment Pack",color:"#334155",rarity:"epic",cost:580}],tc={};class Ff{constructor(){U(this,"webVideoEl",null);U(this,"webStream",null);U(this,"cameraActive",!1)}get isAndroid(){return typeof window<"u"&&!!window.MobeenNative?.isNativeAndroid?.()}getAppInfo(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getAppInfo())}catch{}return{appName:"Mobeen Strike AR",packageName:"com.sardarmobeen.mobeenstrikear",versionName:"4.0.0",versionCode:6,creator:"Created & Developed by Sardar Mobeen"}}getBuildSupabaseConfig(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getBuildSupabaseConfig())}catch{return{url:"",anonKey:""}}return{url:tc?.VITE_SUPABASE_URL||"",anonKey:tc?.VITE_SUPABASE_ANON_KEY||""}}getDeviceCapabilities(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getDeviceCapabilities())}catch{}const e=typeof navigator<"u"?navigator:{},t=!!(e.mediaDevices&&e.mediaDevices.getUserMedia),i=e.hardwareConcurrency||4,s=(e.deviceMemory||4)*1024,a=s<=4096||i<=4;return{manufacturer:"Web Preview",model:"Browser Runtime",device:"web",androidVersion:"N/A (Install APK on Android 12-16 for CameraX & ARCore)",sdkInt:0,totalRamMb:s,availableRamMb:Math.round(s*.55),isLowRamDevice:a,cpuCores:i,hasCamera:t,hasBackCamera:t,cameraHardwareLevel:t?"WEB_MEDIA_DEVICES":"NONE",hasGyroscope:typeof DeviceOrientationEvent<"u",hasRotationVector:typeof DeviceOrientationEvent<"u",hasAccelerometer:typeof DeviceMotionEvent<"u",arCoreSupported:!1,arCoreStatus:"ANDROID_APK_REQUIRED",depthSupported:!1,recommendedArMode:t?"estimated_vision":"practice_fallback",modeExplanation:t?"Browser preview mode: real CameraX and Google ARCore activate automatically inside the Android APK.":"No camera detected. Running Non-AR Practice Arena fallback.",recommendedGraphics:a?"low":"medium",recommendedFps:a?30:60,android12Plus:!1}}hasCameraPermission(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.hasCameraPermission():this.cameraActive}requestCameraPermission(){return this.isAndroid&&window.MobeenNative?new Promise(e=>{const t=i=>{window.removeEventListener("native:cameraPermission",t);const s=i.detail;e(!!s?.granted)};window.addEventListener("native:cameraPermission",t),window.MobeenNative.requestCameraPermission()}):this.startCamera("medium")}async startCamera(e){if(typeof document<"u"&&(document.documentElement.classList.add("ar-camera-active"),document.body.classList.add("ar-camera-active")),this.isAndroid&&window.MobeenNative){const t=await new Promise(i=>{let s=!1;const a=c=>{s||(s=!0,window.removeEventListener("native:cameraState",r),window.removeEventListener("native:cameraPermission",l),window.clearTimeout(o),i(c))},r=c=>{const d=c.detail?.state;d==="active"?a(!0):(d==="error"||d==="permission_denied")&&a(!1)},l=c=>{c.detail?.granted===!1&&a(!1)},o=window.setTimeout(()=>{a(!!window.MobeenNative?.hasCameraPermission?.())},3500);window.addEventListener("native:cameraState",r),window.addEventListener("native:cameraPermission",l),window.MobeenNative.startCamera(e),window.MobeenNative.startSensors()});return this.cameraActive=t,!t&&typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),t}if(typeof navigator<"u"&&navigator.mediaDevices?.getUserMedia)try{const t=e==="low"?{width:640,height:480}:e==="high"?{width:1280,height:720}:{width:960,height:540};return this.webStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},...t},audio:!1}),this.webVideoEl||(this.webVideoEl=document.createElement("video"),this.webVideoEl.id="web-camera-bg",this.webVideoEl.autoplay=!0,this.webVideoEl.muted=!0,this.webVideoEl.playsInline=!0,document.body.prepend(this.webVideoEl)),this.webVideoEl.srcObject=this.webStream,await this.webVideoEl.play(),this.cameraActive=!0,!0}catch{return this.cameraActive=!1,typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),!1}return typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),!1}stopCamera(){if(typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),this.cameraActive=!1,this.isAndroid&&window.MobeenNative){window.MobeenNative.stopCamera(),window.MobeenNative.stopSensors();return}this.webStream&&(this.webStream.getTracks().forEach(e=>e.stop()),this.webStream=null),this.webVideoEl&&(this.webVideoEl.remove(),this.webVideoEl=null)}setCameraQuality(e){this.isAndroid&&window.MobeenNative&&window.MobeenNative.setCameraQuality(e)}triggerHaptic(e,t){if(t){if(this.isAndroid&&window.MobeenNative)window.MobeenNative.triggerHaptic(e);else if(typeof navigator<"u"&&navigator.vibrate){const i=e==="heavy_fire"?35:e==="damage"?[40,30,50]:18;navigator.vibrate(i)}}}openExternalAuthUrl(e){this.isAndroid&&window.MobeenNative?window.MobeenNative.openExternalAuthUrl(e):window.location.href=e}getLocalIp(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.getLocalIp():"192.168.1.100"}startLanHost(e,t,i){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.startLanHost(e,t,i))}catch(s){return{ok:!1,error:s.message}}return{ok:!1,error:"LAN Wi-Fi/Hotspot hosting requires the Android APK"}}connectLanHost(e,t){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.connectLanHost(e,t))}catch(i){return{ok:!1,error:i.message}}return{ok:!1,error:"LAN Wi-Fi connection requires the Android APK"}}sendLanMessage(e){return this.isAndroid&&window.MobeenNative?window.MobeenNative.sendLanMessage(JSON.stringify(e)):!1}startLanDiscovery(){this.isAndroid&&window.MobeenNative&&window.MobeenNative.startLanDiscovery()}stopLan(){this.isAndroid&&window.MobeenNative&&window.MobeenNative.stopLan()}clearCache(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.clearAppCache():!0}setOrientationMode(e){if(this.isAndroid&&window.MobeenNative){window.MobeenNative.setOrientationMode(e);return}typeof screen<"u"&&screen.orientation?.lock&&(e==="gameplay_landscape"||e==="landscape_lock"?screen.orientation.lock("landscape").catch(()=>{}):e==="portrait_menu"?screen.orientation.lock("portrait").catch(()=>{}):screen.orientation.unlock?.())}async shareInvite(e,t=!0){if(this.isAndroid&&window.MobeenNative)return window.MobeenNative.shareInvite(e,t),!0;if(t&&typeof window<"u")return window.open(`https://wa.me/?text=${encodeURIComponent(e)}`,"_blank","noopener"),!0;if(typeof navigator<"u"&&navigator.share)try{return await navigator.share({title:"Mobeen Strike AR Match Invite",text:e}),!0}catch{return!1}try{return await navigator.clipboard?.writeText(e),!0}catch{return!1}}onOrientationChanged(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s&&e(s)};return window.addEventListener("native:orientationChanged",t),()=>window.removeEventListener("native:orientationChanged",t)}onRoomInvite(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s?.roomCode&&e(s.roomCode)};return window.addEventListener("native:roomInvite",t),()=>window.removeEventListener("native:roomInvite",t)}onSensor(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s&&e(s)};return window.addEventListener("native:sensor",t),()=>window.removeEventListener("native:sensor",t)}onCoverFrame(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s&&e(s)};return window.addEventListener("native:coverFrame",t),()=>window.removeEventListener("native:coverFrame",t)}onOAuthCallback(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s?.url&&e(s.url)};return window.addEventListener("native:oauthCallback",t),()=>window.removeEventListener("native:oauthCallback",t)}onLanMessage(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s&&e(s)};return window.addEventListener("native:lan:message",t),()=>window.removeEventListener("native:lan:message",t)}onAppResumed(e){if(typeof window>"u")return()=>{};const t=()=>e();return window.addEventListener("native:appResumed",t),()=>window.removeEventListener("native:appResumed",t)}onLanRooms(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s?.rooms&&e(s.rooms)};return window.addEventListener("native:lan:rooms",t),()=>window.removeEventListener("native:lan:rooms",t)}}const Ne=new Ff,cr="https://ecuzkxkprmjhkesczccp.supabase.co",dr="sb_publishable_Z7cA3CldyWWrf5qNMHt-pw_r1LhIQQi",ur="https://mobeen-strike-ar.vercel.app",As={androidCallback:"com.sardarmobeen.mobeenstrikear://auth/callback",webCallback:`${ur}/auth/callback`,emailConfirm:`${ur}/auth/confirm`,passwordReset:`${ur}/auth/reset-password`},Ti={cloudConfig:"msar_cloud_config_v2",localState:"msar_local_state_v2",settings:"msar_settings_v2"},ic={graphics:"medium",fpsLimit:60,textureQuality:"medium",shadowQuality:"low",effectsQuality:"medium",resolutionScale:1,dynamicResolution:!0,batterySaver:!1,cameraQuality:"high",masterVolume:.85,sfxVolume:.9,musicVolume:.25,voiceVolume:.8,voiceChatMode:"muted",hapticsEnabled:!0,crosshairStyle:"tactical_cross",crosshairColor:"#00f0ff",crosshairSize:1,cameraSensitivity:1,aimSensitivity:1,adsSensitivity:.72,gyroEnabled:!0,orientationMode:"auto_rotate",hudLayout:"standard",leftHanded:!1,autoRotation:!0,hudOpacity:.92,colorblindMode:"default",language:"en",showCoverOverlay:!0,safePlayAcknowledged:!1};function Bf(n,e){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let i=n;for(let s=0;s<e;s++)i+=t[Math.floor(Math.random()*t.length)];return i}function Ts(n){return Math.max(1,Math.floor(Math.sqrt(Math.max(0,n)/180))+1)}function zf(n){return n>=3200?"Apex Legend":n>=2600?"Cyber Master":n>=2100?"Diamond I":n>=1750?"Platinum I":n>=1450?"Gold I":n>=1200?"Silver I":"Bronze I"}function nc(){return[{item_type:"primary",item_id:"vanguard_plasma",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"primary"},{item_type:"secondary",item_id:"viper_pistol",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"secondary"},{item_type:"tactical",item_id:"shield_device",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"tactical"},{item_type:"grenade",item_id:"energy_grenade",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"grenade"},{item_type:"character",item_id:"vanguard_ops",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"character"},{item_type:"skin",item_id:"obsidian_neon",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"armor_skin"},{item_type:"jacket",item_id:"field_olive",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"jacket"},{item_type:"outfit",item_id:"ranger_bdu",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"outfit"},{item_type:"mask",item_id:"balaclava_black",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"mask"},{item_type:"backpack",item_id:"assault_pack",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"backpack"},{item_type:"weapon_skin",item_id:"tactical_alloy",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{}},{item_type:"drone_skin",item_id:"factory_steel",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{}},{item_type:"companion",item_id:"scout_orb",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"companion"}]}function sc(){return[{name:"Alpha Assault",primary:"vanguard_plasma",secondary:"viper_pistol",special:"vanguard_plasma",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"},{name:"Recon Strike",primary:"vanguard_plasma",secondary:"viper_pistol",special:"viper_pistol",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"},{name:"Boss Siege",primary:"vanguard_plasma",secondary:"viper_pistol",special:"vanguard_plasma",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"}]}function hr(n,e,t=!0){const i=e||`guest_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,s=(n||`Striker_${Math.floor(1e3+Math.random()*9e3)}`).replace(/[^a-zA-Z0-9_]/g,"").slice(0,20)||"Striker01";return{id:i,player_code:Bf("MS-",6),username:s,display_name:s,country_code:"PK",avatar_id:"cyber_striker",character_id:"vanguard_ops",operator_gender:"male",armor_skin:"obsidian_neon",jacket_skin:"field_olive",outfit_skin:"ranger_bdu",helmet_skin:"vanguard_visor",mask_skin:"balaclava_black",backpack_skin:"assault_pack",gloves_skin:"carbon_grip",drone_skin:"factory_steel",title:"Rookie Striker",badge:"starter_bolt",squad_id:null,squad_name:null,squad_tag:null,is_guest:t,email:null,email_verified:!1,google_linked:!1,level:1,xp:0,coins:850,diamonds:120,platinum:25,battle_pass_xp:0,battle_pass_tier:1,daily_login_streak:1,last_daily_claim_date:null,rank_points:1e3,rank_tier:"Bronze I",wins:0,losses:0,draws:0,matches_played:0,kills:0,deaths:0,shots_fired:0,shots_hit:0,precision_hits:0,win_streak:0,best_win_streak:0,total_play_seconds:0,armor_level:1,shield_level:1,active_companion:"scout_orb",online_status:"online",privacy_settings:{profileVisibility:"public",showOnline:!0,allowFriendRequests:!0,allowInvites:!0,showMatchHistory:!0,safePlayParentalLock:!1},alert_settings:{matchInvites:!0,friendRequests:!0,dailyRewards:!0,missionReminders:!0,squadAlerts:!0,events:!0}}}class $f{constructor(){U(this,"supabase",null);U(this,"cloudConfig",{url:cr,anonKey:dr});U(this,"state");U(this,"settings");U(this,"listeners",new Set);U(this,"passwordRecoveryMode",!1);U(this,"passwordRecoveryError",null);U(this,"emailConfirmState",{active:!1,ok:!1,message:""});U(this,"lastResetSentMs",0);U(this,"lastSignupSentMs",0);this.settings=this.loadSettings(),this.state=this.loadLocalState(),this.initCloudClient(),this.bindOAuthDeepLink()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){this.saveLocalState(),this.listeners.forEach(e=>e())}get client(){return this.supabase}get isCloudConnected(){return this.supabase!==null}get isSignedInCloud(){return this.supabase!==null&&!!(this.state.profile&&!this.state.profile.is_guest)}getCloudConfig(){return{...this.cloudConfig}}setCloudConfig(e,t){const i=e.trim().replace(/\/+$/,""),s=t.trim();return!i||!s?(localStorage.removeItem(Ti.cloudConfig),this.cloudConfig={url:cr,anonKey:dr},this.initCloudClient(),this.emit(),{ok:!0}):i.startsWith("https://")?s.includes("service_role")||s.startsWith("sb_secret_")?{ok:!1,error:"Security block: never enter a service_role or secret key in the client app."}:(this.cloudConfig={url:i,anonKey:s},localStorage.setItem(Ti.cloudConfig,JSON.stringify(this.cloudConfig)),this.initCloudClient(),this.emit(),{ok:!0}):{ok:!1,error:"Supabase URL must start with https://"}}initCloudClient(){const e=Ne.getBuildSupabaseConfig();let t={};try{const a=localStorage.getItem(Ti.cloudConfig);a&&(t=JSON.parse(a))}catch{}const i=t.url||e.url||cr,s=t.anonKey||e.anonKey||dr;this.cloudConfig={url:i,anonKey:s},this.supabase=If(i,s,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,flowType:"pkce"},realtime:{params:{eventsPerSecond:20}}})}bindOAuthDeepLink(){Ne.onOAuthCallback(async e=>{await this.handleOAuthCallbackUrl(e)}),Ne.onAppResumed(async()=>{if(this.supabase)try{await this.supabase.auth.refreshSession();const{data:e}=await this.supabase.auth.getUser();e.user&&(await this.hydrateFromCloudUser(e.user),this.emit())}catch{}})}get isPasswordRecoveryActive(){return this.passwordRecoveryMode}get recoveryError(){return this.passwordRecoveryError}get emailConfirmationStatus(){return this.emailConfirmState}clearEmailConfirmation(){this.emailConfirmState={active:!1,ok:!1,message:""},this.emit()}clearPasswordRecovery(){this.passwordRecoveryMode=!1,this.passwordRecoveryError=null,this.emit()}async handleOAuthCallbackUrl(e){if(!this.supabase)return{ok:!1,error:"Cloud client unavailable"};try{const t=new URL(e),i=t.searchParams.get("code"),s=t.searchParams.get("token_hash"),a=t.searchParams.get("type"),r=t.searchParams.get("error_description")||t.searchParams.get("error"),l=a==="recovery"||t.hash.includes("type=recovery")||t.pathname.includes("reset"),o=t.pathname.includes("/auth/confirm")||a==="signup"||a==="email"||t.hash.includes("type=signup");if(r){const c=decodeURIComponent(r.replace(/\+/g," "));return(l||c.toLowerCase().includes("expired")||c.toLowerCase().includes("otp"))&&(o?this.emailConfirmState={active:!0,ok:!1,message:c}:(this.passwordRecoveryMode=!0,this.passwordRecoveryError=c),this.emit()),{ok:!1,recovery:l,confirmed:!1,error:c}}if(s&&a){const{data:c,error:d}=await this.supabase.auth.verifyOtp({token_hash:s,type:a});return d?(l?(this.passwordRecoveryMode=!0,this.passwordRecoveryError=d.message):this.emailConfirmState={active:!0,ok:!1,message:d.message},this.emit(),{ok:!1,recovery:l,error:d.message}):l?(this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit(),{ok:!0,recovery:!0}):(c.user&&await this.hydrateFromCloudUser(c.user),this.emailConfirmState={active:!0,ok:!0,message:"Your Mobeen Strike AR account email has been verified! Return to the app to deploy."},this.emit(),{ok:!0,confirmed:!0})}if(i){const{data:c,error:d}=await this.supabase.auth.exchangeCodeForSession(i);if(d)return l?(this.passwordRecoveryMode=!0,this.passwordRecoveryError=d.message):o&&(this.emailConfirmState={active:!0,ok:!1,message:d.message}),this.emit(),{ok:!1,recovery:l,error:d.message};if(l)return this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit(),{ok:!0,recovery:!0};if(c.user)return await this.hydrateFromCloudUser(c.user),o&&(this.emailConfirmState={active:!0,ok:!0,message:`Account verified for ${c.user.email||"Commander"}! Tap Open Mobeen Strike AR below.`}),this.emit(),{ok:!0,confirmed:o}}if(t.hash&&t.hash.includes("access_token=")){const c=new URLSearchParams(t.hash.slice(1)),d=c.get("access_token"),h=c.get("refresh_token");if(d&&h){const{data:f,error:g}=await this.supabase.auth.setSession({access_token:d,refresh_token:h});if(g)return{ok:!1,error:g.message};if(l)return this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit(),{ok:!0,recovery:!0};if(f.user)return await this.hydrateFromCloudUser(f.user),o&&(this.emailConfirmState={active:!0,ok:!0,message:`Email verified for ${f.user.email||"Commander"}! You can now open Mobeen Strike AR.`}),this.emit(),{ok:!0,confirmed:o}}}return o?(this.emailConfirmState={active:!0,ok:!0,message:"Email verification link opened. Sign in inside Mobeen Strike AR using your registered email and password."},this.emit(),{ok:!0,confirmed:!0}):{ok:!1,error:"Callback contained no authorization code"}}catch(t){return{ok:!1,error:t.message}}}async restoreSession(){if(this.supabase){this.supabase.auth.onAuthStateChange(e=>{e==="PASSWORD_RECOVERY"&&(this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit())});try{if(typeof window<"u"&&(window.location.search.includes("code=")||window.location.hash.includes("access_token=")||window.location.search.includes("error=")||window.location.hash.includes("type=recovery"))&&(await this.handleOAuthCallbackUrl(window.location.href),this.passwordRecoveryMode))return null;const{data:e}=await this.supabase.auth.getUser();if(e.user)return await this.hydrateFromCloudUser(e.user),this.emit(),this.state.profile}catch{}}return this.state.profile}async hydrateFromCloudUser(e){if(!this.supabase)return;const t=this.state.profile?.is_guest?{...this.state.profile}:null,i=t?[...this.state.inventory]:[],{data:s}=await this.supabase.from("msar_profiles").select("*, msar_squads(name, tag)").eq("id",e.id).maybeSingle(),a=!!(e.app_metadata?.provider==="google"||e.identities?.some(h=>h.provider==="google"));if(s){const h=s.msar_squads,f=Array.isArray(s.guest_migrated_nonces)?s.guest_migrated_nonces:[],g=!!(t&&t.id&&!f.includes(t.id)&&(t.xp>0||t.coins>850)),u=g?Number(s.coins)+Math.max(0,t.coins-850):Number(s.coins),v=g?Number(s.xp)+t.xp:Number(s.xp);this.state.profile={...hr(s.username,e.id,!1),...s,coins:u,xp:v,level:Ts(v),squad_name:h?.name||null,squad_tag:h?.tag||null,email:e.email||null,email_verified:!!e.email_confirmed_at,google_linked:a,is_guest:!1},g&&await this.supabase.from("msar_profiles").update({xp:v,coins:u,level:Ts(v),guest_migrated_nonces:[...f,t.id],updated_at:new Date().toISOString()}).eq("id",e.id)}else{const h=(t?.username||e.user_metadata?.username||e.user_metadata?.full_name||e.email?.split("@")[0]||"Striker").replace(/[^a-zA-Z0-9_]/g,"").slice(0,15),f=`${h.length>=3?h:"Striker"}_${e.id.slice(0,5)}`,g=hr(f,e.id,!1);g.display_name=e.user_metadata?.full_name||t?.display_name||f,g.avatar_url=e.user_metadata?.avatar_url||null,g.email=e.email||null,g.email_verified=!!e.email_confirmed_at,g.google_linked=a,t&&(g.xp=t.xp,g.level=Ts(t.xp),g.coins=Math.max(g.coins,t.coins),g.wins=t.wins,g.kills=t.kills,g.matches_played=t.matches_played),await this.supabase.from("msar_profiles").upsert({id:e.id,player_code:g.player_code,username:g.username,display_name:g.display_name,avatar_url:g.avatar_url,country_code:g.country_code,level:g.level,xp:g.xp,coins:g.coins,wins:g.wins,kills:g.kills,matches_played:g.matches_played,guest_migrated_nonces:t?[t.id]:[],is_guest:!1,online_status:"online"}),this.state.profile=g;const u=i.length>0?i:nc();for(const v of u)await this.supabase.from("msar_inventory").upsert({user_id:e.id,...v},{onConflict:"user_id,item_type,item_id"})}const[r,l,o,c,d]=await Promise.all([this.supabase.from("msar_inventory").select("*").eq("user_id",e.id),this.supabase.from("msar_mission_progress").select("*").eq("user_id",e.id),this.supabase.from("msar_battle_pass_claims").select("tier").eq("user_id",e.id),this.supabase.from("msar_match_participants").select("*, msar_matches(game_mode, is_multiplayer, is_ranked, ar_mode, duration_seconds, server_validated, metadata)").eq("user_id",e.id).order("created_at",{ascending:!1}).limit(25),this.supabase.from("msar_transactions").select("*").eq("user_id",e.id).order("created_at",{ascending:!1}).limit(30)]);if(r.data&&r.data.length>0&&(this.state.inventory=r.data),l.data){const h={};for(const f of l.data)h[f.mission_id]=f;this.state.missions=h}o.data&&(this.state.claimedBattlePassTiers=o.data.map(h=>Number(h.tier))),d.data&&(this.state.transactions=d.data),c.data&&(this.state.matches=c.data.map(h=>{const f=h.msar_matches||{},g=f.metadata||{};return{id:String(h.match_id||h.id),game_mode:String(f.game_mode||"solo"),is_multiplayer:!!f.is_multiplayer,is_ranked:!!f.is_ranked,ar_mode:f.ar_mode||"estimated_vision",duration_seconds:Number(f.duration_seconds||0),outcome:h.outcome||"win",kills:Number(h.kills||0),deaths:Number(h.deaths||0),shots_fired:Number(h.shots_fired||0),shots_hit:Number(h.shots_hit||0),precision_hits:Number(h.precision_hits||0),accuracy:Number(h.accuracy||0),damage_dealt:Number(h.damage_dealt||0),xp_earned:Number(h.xp_earned||0),coins_earned:Number(h.coins_earned||0),rank_delta:Number(h.rank_delta||0),server_validated:!!f.server_validated,mission_id:g.mission_id||null,waves_cleared:Number(g.waves_cleared||0),boss_defeated:!!g.boss_defeated,opponents:Array.isArray(h.opponents)?h.opponents:[],created_at:String(h.created_at||new Date().toISOString())}})),await this.supabase.from("msar_profiles").update({online_status:"online",last_seen_at:new Date().toISOString()}).eq("id",e.id),this.pushLocalNotification("system","Cloud Account Synced",`Welcome back, ${this.state.profile?.display_name}!`)}async signInWithGoogle(){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const e=Ne.isAndroid?As.androidCallback:As.webCallback,{data:t,error:i}=await this.supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:e,skipBrowserRedirect:Ne.isAndroid,queryParams:{prompt:"select_account",access_type:"offline"}}});return i?{ok:!1,error:i.message}:(t?.url&&Ne.isAndroid&&Ne.openExternalAuthUrl(t.url),{ok:!0,message:"Opening Google Sign-In for Mobeen Strike AR..."})}async signInEmail(e,t){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const{data:i,error:s}=await this.supabase.auth.signInWithPassword({email:e.trim(),password:t});return s?{ok:!1,error:s.message}:(i.user&&(await this.hydrateFromCloudUser(i.user),this.emit()),{ok:!0})}formatAuthEmailError(e){const t=e.toLowerCase();return t.includes("rate limit")||t.includes("too many")||t.includes("429")?"Email rate limit reached on Supabase built-in mailer (max 2–4 emails/hr). Wait a few minutes or configure Custom SMTP in Supabase Dashboard → Authentication → SMTP Settings. Google Sign-In works without email rate limits.":e}async signUpEmail(e,t,i){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const s=i.trim().replace(/[^a-zA-Z0-9_]/g,"").slice(0,20);if(s.length<3)return{ok:!1,error:"Username must be at least 3 characters."};const a=Date.now(),r=6e4-(a-this.lastSignupSentMs);if(r>0)return{ok:!1,error:`Please wait ${Math.ceil(r/1e3)}s before sending another verification email.`};const{data:l,error:o}=await this.supabase.auth.signUp({email:e.trim(),password:t,options:{data:{username:s,full_name:s,app_name:"Mobeen Strike AR"},emailRedirectTo:As.emailConfirm}});return o?{ok:!1,error:this.formatAuthEmailError(o.message)}:l.user&&l.user.identities&&l.user.identities.length===0?{ok:!1,error:"An account with this email already exists. Try signing in or using Forgot Password."}:(this.lastSignupSentMs=a,l.user&&l.session?(await this.hydrateFromCloudUser(l.user),this.emit(),{ok:!0,message:"Account created & signed in!"}):{ok:!0,message:"Verification email sent! Open the link in your inbox, then tap Open Mobeen Strike AR."})}async resendVerificationEmail(e){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const t=Date.now(),i=6e4-(t-this.lastSignupSentMs);if(i>0)return{ok:!1,error:`Please wait ${Math.ceil(i/1e3)}s before resending confirmation.`};const{error:s}=await this.supabase.auth.resend({type:"signup",email:e.trim(),options:{emailRedirectTo:As.emailConfirm}});return s?{ok:!1,error:this.formatAuthEmailError(s.message)}:(this.lastSignupSentMs=t,{ok:!0,message:"Verification email re-sent! Check Inbox & Spam."})}async signInGuest(e){return(!this.state.profile||!this.state.profile.is_guest)&&(this.state.profile=hr(e?.trim()||void 0,void 0,!0)),this.emit(),{ok:!0,message:"Offline Guest Mode active — full Solo 3D AR, Army, Factory & Tactical Points work offline and safely merge once when linked."}}async linkGuestWithEmail(e,t){const i=this.state.profile?.username||"Striker";return this.signUpEmail(e,t,i)}async resetPassword(e){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const t=Date.now(),i=6e4-(t-this.lastResetSentMs);if(i>0)return{ok:!1,error:`Please wait ${Math.ceil(i/1e3)}s before resending a reset link.`,cooldownSec:Math.ceil(i/1e3)};const s=As.passwordReset,{error:a}=await this.supabase.auth.resetPasswordForEmail(e.trim(),{redirectTo:s});return a?{ok:!1,error:this.formatAuthEmailError(a.message)}:(this.lastResetSentMs=t,{ok:!0,message:"Password reset email sent! Open the link in your inbox to set a new password."})}async updatePassword(e){if(!this.supabase)return{ok:!1,error:"Cloud account required."};if(e.length<6)return{ok:!1,error:"Password must be at least 6 characters."};const{error:t}=await this.supabase.auth.updateUser({password:e});return t?{ok:!1,error:t.message}:(this.passwordRecoveryMode=!1,this.passwordRecoveryError=null,this.emit(),{ok:!0})}async updateEmail(e){if(!this.supabase)return{ok:!1,error:"Cloud account required."};const{error:t}=await this.supabase.auth.updateUser({email:e.trim()});return t?{ok:!1,error:t.message}:{ok:!0,message:"Confirmation links sent to verify your new email address."}}async revokeAllSessions(){if(!this.supabase)return{ok:!0};const{error:e}=await this.supabase.auth.signOut({scope:"global"});return this.state.profile=null,this.emit(),e?{ok:!1,error:e.message}:{ok:!0}}async runNetworkDiagnostics(){const e=performance.now();let t=!1;try{t=(await fetch(`${this.cloudConfig.url}/auth/v1/health`,{headers:{apikey:this.cloudConfig.anonKey}})).ok}catch{t=!1}return{cloudReachable:t,latencyMs:Math.round(performance.now()-e),localIp:Ne.getLocalIp(),online:typeof navigator<"u"?navigator.onLine:!0}}async signOut(){this.supabase&&this.state.profile&&!this.state.profile.is_guest&&(await this.supabase.from("msar_profiles").update({online_status:"offline",last_seen_at:new Date().toISOString()}).eq("id",this.state.profile.id),await this.supabase.auth.signOut()),this.state.profile=null,this.emit()}async deleteAccount(){if(this.supabase&&this.state.profile&&!this.state.profile.is_guest){const{error:e}=await this.supabase.functions.invoke("msar-delete-account",{body:{}});if(e)return{ok:!1,error:e.message};await this.supabase.auth.signOut({scope:"global"})}return localStorage.removeItem(Ti.localState),this.state=this.createEmptyState(),this.emit(),{ok:!0}}getState(){return this.state}getProfile(){return this.state.profile}getSettings(){return{...this.settings}}getActiveLoadout(){return this.state.loadouts[this.state.activeLoadoutIndex]||this.state.loadouts[0]}selectLoadout(e){e>=0&&e<this.state.loadouts.length&&(this.state.activeLoadoutIndex=e,this.emit())}updateActiveLoadout(e){const t=this.getActiveLoadout();this.state.loadouts[this.state.activeLoadoutIndex]={...t,...e},e.character&&this.state.profile&&(this.state.profile.character_id=e.character),this.isSignedInCloud&&this.state.profile&&this.supabase.from("msar_profiles").update({loadouts:this.state.loadouts,active_loadout_index:this.state.activeLoadoutIndex,character_id:this.state.profile.character_id}).eq("id",this.state.profile.id),this.emit()}updateSettings(e){return this.settings={...this.settings,...e},localStorage.setItem(Ti.settings,JSON.stringify(this.settings)),this.emit(),this.settings}async updateProfile(e){if(!this.state.profile)return{ok:!1,error:"Not signed in"};if(this.state.profile={...this.state.profile,...e},this.isSignedInCloud){const t=this.state.profile,{error:i}=await this.supabase.from("msar_profiles").update({display_name:t.display_name,country_code:t.country_code,avatar_id:t.avatar_id,character_id:t.character_id,armor_skin:t.armor_skin,title:t.title,badge:t.badge,armor_level:t.armor_level,shield_level:t.shield_level,active_companion:t.active_companion,privacy_settings:t.privacy_settings,alert_settings:t.alert_settings,updated_at:new Date().toISOString()}).eq("id",t.id);if(i)return{ok:!1,error:i.message}}return this.emit(),{ok:!0}}isItemUnlocked(e,t){return this.state.inventory.some(i=>i.item_type===e&&i.item_id===t)}getInventoryItem(e,t){return this.state.inventory.find(i=>i.item_type===e&&i.item_id===t)}getWeaponCustomization(e){const t=Ht.find(a=>a.id===e)||Ht[0],s=this.getInventoryItem(t.slot,e)?.custom_config||{};return{skinId:s.skinId||"tactical_alloy",primaryColor:s.primaryColor||t.bodyColor,energyColor:s.energyColor||t.beamColor,animatedFinish:s.animatedFinish||"none",optics:!!s.optics,energyCore:!!s.energyCore,coolingVent:!!s.coolingVent}}async saveWeaponCustomization(e,t){const i=Ht.find(a=>a.id===e);if(!i)return;const s=this.getInventoryItem(i.slot,e);s&&(s.custom_config={...s.custom_config,...t},this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_inventory").update({custom_config:s.custom_config}).eq("user_id",this.state.profile.id).eq("item_type",i.slot).eq("item_id",e),this.emit())}async purchaseItem(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};if(this.isItemUnlocked(e.type,e.id))return{ok:!0};if(e.requiredLevel&&t.level<e.requiredLevel)return{ok:!1,error:`Requires Level ${e.requiredLevel}`};if(t.coins<e.cost)return{ok:!1,error:`Insufficient coins (need ${e.cost}, have ${t.coins})`};t.coins-=e.cost;const i={item_type:e.type,item_id:e.id,rarity:e.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}};this.state.inventory.push(i);const s={id:`tx_${Date.now()}`,item_id:e.id,item_name:e.name,category:e.type,coins_spent:e.cost,coins_earned:0,balance_after:t.coins,created_at:new Date().toISOString()};this.state.transactions=[s,...this.state.transactions].slice(0,40);const a=this.state.challenges.find(r=>r.id==="col_weapons_4");if(a&&(e.type==="primary"||e.type==="secondary")){const r=this.state.inventory.filter(l=>l.item_type==="primary"||l.item_type==="secondary").length;a.progress=Math.min(a.target,r)}return this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_profiles").update({coins:t.coins}).eq("id",t.id),this.supabase.from("msar_inventory").upsert({user_id:t.id,...i},{onConflict:"user_id,item_type,item_id"}),this.supabase.from("msar_transactions").insert({user_id:t.id,item_id:e.id,item_name:e.name,category:e.type,coins_spent:e.cost,balance_after:t.coins})]),this.emit(),{ok:!0}}async purchaseBundle(e){const t=Ld.find(a=>a.id===e),i=this.state.profile;if(!t||!i)return{ok:!1,error:"Bundle unavailable"};if(i.coins<t.cost)return{ok:!1,error:`Need ${t.cost} coins`};i.coins-=t.cost;const s={gaper:{type:"secondary",rarity:"uncommon"},onyx:{type:"secondary",rarity:"rare"},cyber_magenta:{type:"weapon_skin",rarity:"rare"},emp_pulse:{type:"grenade",rarity:"rare"},ghost_recon:{type:"character",rarity:"rare"},tactical_scanner:{type:"tactical",rarity:"rare"}};for(const a of t.items){const r=s[a];r&&!this.isItemUnlocked(r.type,a)&&this.state.inventory.push({item_type:r.type,item_id:a,rarity:r.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}})}return this.state.transactions=[{id:`tx_${Date.now()}`,item_id:t.id,item_name:t.name,category:"bundle",coins_spent:t.cost,coins_earned:0,balance_after:i.coins,created_at:new Date().toISOString()},...this.state.transactions].slice(0,40),this.isSignedInCloud&&await this.supabase.from("msar_profiles").update({coins:i.coins}).eq("id",i.id),this.emit(),{ok:!0}}async upgradeWeapon(e){const t=Ht.find(r=>r.id===e),i=this.state.profile;if(!t||!i)return{ok:!1,error:"Weapon not found"};const s=this.getInventoryItem(t.slot,e);if(!s)return{ok:!1,error:"Unlock weapon first"};if(s.upgrade_level>=5)return{ok:!1,error:"Max upgrade level (5)"};const a=s.upgrade_level*220;return i.coins<a?{ok:!1,error:`Need ${a} coins`}:(i.coins-=a,s.upgrade_level+=1,this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_profiles").update({coins:i.coins}).eq("id",i.id),this.supabase.from("msar_inventory").update({upgrade_level:s.upgrade_level}).eq("user_id",i.id).eq("item_type",t.slot).eq("item_id",e)]),this.emit(),{ok:!0})}async claimDailyLoginReward(){const e=this.state.profile;if(!e)return{ok:!1,error:"Sign in required"};const t=new Date().toISOString().slice(0,10);if(e.last_daily_claim_date===t)return{ok:!1,error:"Already claimed today! Come back tomorrow."};const i=150+Math.min(6,e.daily_login_streak)*50;return e.coins+=i,e.daily_login_streak+=1,e.last_daily_claim_date=t,this.state.transactions=[{id:`daily_${Date.now()}`,item_id:"daily_login",item_name:`Day ${e.daily_login_streak} Login Bonus`,category:"daily_reward",coins_spent:0,coins_earned:i,balance_after:e.coins,created_at:new Date().toISOString()},...this.state.transactions].slice(0,40),this.isSignedInCloud&&await this.supabase.from("msar_profiles").update({coins:e.coins,daily_login_streak:e.daily_login_streak,last_daily_claim_date:t}).eq("id",e.id),this.emit(),{ok:!0,coins:i}}async claimBattlePassTier(e){const t=this.state.profile,i=Dd.find(s=>s.tier===e);if(!t||!i)return{ok:!1,error:"Reward unavailable"};if(t.battle_pass_tier<e)return{ok:!1,error:`Reach Battle Pass Tier ${e} first`};if(this.state.claimedBattlePassTiers.includes(e))return{ok:!1,error:"Already claimed"};if(this.state.claimedBattlePassTiers.push(e),i.type==="coins")t.coins+=Number(i.value);else if(i.type==="skin")this.isItemUnlocked("weapon_skin",String(i.value))||this.state.inventory.push({item_type:"weapon_skin",item_id:String(i.value),rarity:i.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}});else if(i.type==="drone_skin")this.isItemUnlocked("drone_skin",String(i.value))||this.state.inventory.push({item_type:"drone_skin",item_id:String(i.value),rarity:i.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}});else if(i.type==="weapon"){const s=Ht.find(a=>a.id===i.value);s&&!this.isItemUnlocked(s.slot,s.id)&&this.state.inventory.push({item_type:s.slot,item_id:s.id,rarity:s.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}})}else i.type==="title"?t.title=String(i.value):i.type==="badge"&&(t.badge=String(i.value));return this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_battle_pass_claims").upsert({user_id:t.id,season_id:"S1_CYBER_VANGUARD",tier:e},{onConflict:"user_id,season_id,tier"}),this.supabase.from("msar_profiles").update({coins:t.coins,title:t.title,badge:t.badge}).eq("id",t.id)]),this.emit(),{ok:!0,message:`Claimed Tier ${e}: ${i.title}!`}}getWeaponStats(e){const t=Ht.find(r=>r.id===e)||Ht[0],i=this.getInventoryItem(t.slot,e),s=i?.upgrade_level||1,a=i?.custom_config||{};return{damage:Math.round(t.damage*(1+(s-1)*.12)*(a.energyCore?1.15:1)),accuracyStat:Math.min(99,t.accuracyStat+(s-1)*2+(a.optics?6:0)),fireRateMs:Math.round(t.fireRateMs*(a.coolingVent?.88:1)),ammoCapacity:t.ammoCapacity+(s-1)*2,reloadMs:Math.round(t.reloadMs*(a.coolingVent?.85:1)),precisionMultiplier:Number((t.precisionMultiplier+(a.optics?.25:0)).toFixed(2))}}async submitMatchResult(e){const t=this.state.profile,i=e.shots_fired>0?Number((e.shots_hit/e.shots_fired*100).toFixed(1)):0,s=`msar_${Date.now()}_${Math.random().toString(36).slice(2,10)}`;let a=!1;const r=e.kills*12+e.precision_hits*8+(e.waves_cleared||0)*15+(e.boss_defeated?60:0),l=e.duration_seconds<5&&e.kills===0?0:e.boss_defeated||e.outcome==="win"&&r>=85?100:e.outcome==="win"||r>=55?50:e.outcome==="draw"||r>=25?30:20;let o=(e.outcome==="win"?180:e.outcome==="draw"?95:55)+e.kills*24+e.precision_hits*12+(e.waves_cleared||0)*40+(e.boss_defeated?180:0),c=l;const d=l>=100?15:l>=50?8:l>=30?4:l>0?2:0,h=e.boss_defeated?10:e.outcome==="win"&&(e.is_ranked||e.is_multiplayer)?6:e.outcome==="win"?3:0;let f=Math.round(o*.65),g=e.is_ranked||e.is_multiplayer?e.outcome==="win"?30:e.outcome==="draw"?6:-16:e.outcome==="win"?10:0,u=s;if(this.isSignedInCloud&&t)try{const{data:p,error:m}=await this.supabase.functions.invoke("msar-validate-match",{body:{...e,client_match_nonce:s}});!m&&p&&!p.duplicate&&(a=!!p.validated,o=Number(p.xp_earned??o),c=Number(p.coins_earned??c),f=Number(p.bp_xp_earned??f),g=Number(p.rank_delta??g),u=String(p.match_id||u))}catch{}const v={id:u,game_mode:e.game_mode,is_multiplayer:e.is_multiplayer,is_ranked:e.is_ranked,ar_mode:e.ar_mode,duration_seconds:e.duration_seconds,outcome:e.outcome,kills:e.kills,deaths:e.deaths,shots_fired:e.shots_fired,shots_hit:e.shots_hit,precision_hits:e.precision_hits,accuracy:i,damage_dealt:e.damage_dealt,xp_earned:o,coins_earned:c,diamonds_earned:d,platinum_earned:h,rank_delta:g,server_validated:a,mission_id:e.mission_id||null,waves_cleared:e.waves_cleared||0,boss_defeated:e.boss_defeated||!1,opponents:e.opponents||[],created_at:new Date().toISOString()};if(t){t.xp+=o,t.level=Ts(t.xp),t.coins+=c,t.diamonds=(t.diamonds??120)+d,t.platinum=(t.platinum??25)+h,t.battle_pass_xp+=f,t.battle_pass_tier=Math.min(15,Math.floor(t.battle_pass_xp/450)+1),t.rank_points=Math.max(0,t.rank_points+g),t.rank_tier=zf(t.rank_points),t.matches_played+=1,e.outcome==="win"?(t.wins+=1,t.win_streak+=1,t.best_win_streak=Math.max(t.best_win_streak,t.win_streak)):e.outcome==="loss"?(t.losses+=1,t.win_streak=0):t.draws+=1,t.kills+=e.kills,t.deaths+=e.deaths,t.shots_fired+=e.shots_fired,t.shots_hit+=e.shots_hit,t.precision_hits+=e.precision_hits,t.total_play_seconds+=e.duration_seconds;const p=this.getActiveLoadout(),m=this.getInventoryItem("primary",p.primary);m&&(m.mastery_xp=(m.mastery_xp||0)+e.kills*15+25)}if(e.mission_id){const p=this.state.missions[e.mission_id],m=e.mission_stars||(e.outcome==="win"?1:0);this.state.missions[e.mission_id]={mission_id:e.mission_id,completed:!!(p?.completed||e.outcome==="win"),stars:Math.max(p?.stars||0,m),best_score:Math.max(p?.best_score||0,e.damage_dealt+e.kills*100),best_time_seconds:e.outcome==="win"?p?.best_time_seconds?Math.min(p.best_time_seconds,e.duration_seconds):e.duration_seconds:p?.best_time_seconds||null,attempts:(p?.attempts||0)+1}}for(const p of this.state.challenges)p.id==="daily_elim_15"||p.id==="weekly_kills_60"?p.progress=Math.min(p.target,p.progress+e.kills):p.id==="daily_precision_5"?p.progress=Math.min(p.target,p.progress+e.precision_hits):(p.id==="daily_mission_1"&&e.outcome==="win"||p.id==="weekly_wins_5"&&e.outcome==="win"||(p.id==="event_neon_surge"||p.id==="ach_boss_slayer")&&e.boss_defeated||p.id==="ach_first_blood")&&(p.progress=Math.min(p.target,p.progress+1));return this.state.matches=[v,...this.state.matches].slice(0,50),this.state.rewards=[{id:`rew_${Date.now()}`,source:e.game_mode,title:`${e.game_mode.toUpperCase()} (${e.outcome.toUpperCase()})`,xp_delta:o,coins_delta:c,created_at:new Date().toISOString()},...this.state.rewards].slice(0,50),this.emit(),v}claimChallenge(e){const t=this.state.challenges.find(s=>s.id===e),i=this.state.profile;return!t||!i?{ok:!1,error:"Challenge not found"}:t.claimed?{ok:!1,error:"Already claimed"}:t.progress<t.target?{ok:!1,error:"Complete objective first"}:(t.claimed=!0,i.xp+=t.xpReward,i.coins+=t.coinReward,i.level=Ts(i.xp),this.isSignedInCloud&&this.supabase.from("msar_profiles").update({xp:i.xp,coins:i.coins,level:i.level}).eq("id",i.id),this.emit(),{ok:!0})}async createSquad(e,t,i){const s=this.state.profile;if(!s)return{ok:!1,error:"Sign in required"};const a=e.trim().slice(0,28),r=t.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5);if(a.length<3||r.length<2)return{ok:!1,error:"Squad name (3+ chars) and tag (2-5 chars) required."};let l=`sq_${Date.now()}`;if(this.isSignedInCloud){const{data:o,error:c}=await this.supabase.from("msar_squads").insert({name:a,tag:r,badge:i,leader_id:s.id}).select("id").single();if(c||!o)return{ok:!1,error:c?.message||"Could not create squad"};l=o.id,await Promise.all([this.supabase.from("msar_squad_members").upsert({squad_id:l,user_id:s.id,role:"leader"}),this.supabase.from("msar_profiles").update({squad_id:l}).eq("id",s.id)])}return s.squad_id=l,s.squad_name=a,s.squad_tag=r,this.state.mySquad={id:l,name:a,tag:r,badge:i,description:"Elite AR Strike Squad",leader_id:s.id,total_xp:s.xp,total_wins:s.wins,total_matches:s.matches_played,member_count:1,members:[{user_id:s.id,username:s.username,role:"leader",level:s.level}]},this.emit(),{ok:!0}}async fetchPublicSquads(){if(this.isSignedInCloud){const{data:e}=await this.supabase.from("msar_squad_leaderboard").select("*").limit(30);if(e&&e.length>0)return e}return this.state.mySquad?[this.state.mySquad]:[]}async joinSquad(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};if(this.isSignedInCloud){const{error:i}=await this.supabase.from("msar_squad_members").upsert({squad_id:e.id,user_id:t.id,role:"member"},{onConflict:"user_id"});if(i)return{ok:!1,error:i.message};await this.supabase.from("msar_profiles").update({squad_id:e.id}).eq("id",t.id)}return t.squad_id=e.id,t.squad_name=e.name,t.squad_tag=e.tag,this.state.mySquad=e,this.emit(),{ok:!0}}async leaveSquad(){const e=this.state.profile;e&&(this.isSignedInCloud&&e.squad_id&&await Promise.all([this.supabase.from("msar_squad_members").delete().eq("user_id",e.id),this.supabase.from("msar_profiles").update({squad_id:null}).eq("id",e.id)]),e.squad_id=null,e.squad_name=null,e.squad_tag=null,this.state.mySquad=null,this.emit())}async searchPlayers(e){if(!this.isSignedInCloud||!e.trim())return[];const t=e.trim(),{data:i}=await this.supabase.from("msar_profiles").select("*").or(`username.ilike.%${t}%,player_code.ilike.%${t}%`).limit(15),s=this.state.profile?.id;return(i||[]).filter(a=>a.id!==s&&!this.state.blockedIds.includes(a.id))}async loadFriends(){const e=this.state.profile;if(!this.isSignedInCloud||!e)return this.state.friends;const{data:t}=await this.supabase.from("msar_friendships").select("id, requester_id, addressee_id, status").or(`requester_id.eq.${e.id},addressee_id.eq.${e.id}`).in("status",["pending","accepted"]);if(!t||t.length===0)return this.state.friends=[],this.emit(),[];const i=t.map(r=>r.requester_id===e.id?r.addressee_id:r.requester_id),{data:s}=await this.supabase.from("msar_profiles").select("id, username, display_name, player_code, level, rank_tier, online_status").in("id",i),a=new Map((s||[]).map(r=>[r.id,r]));return this.state.friends=t.map(r=>{const l=r.requester_id===e.id?r.addressee_id:r.requester_id,o=a.get(l);return o?{friendship_id:String(r.id),user_id:l,username:o.username,display_name:o.display_name,player_code:o.player_code,level:o.level,rank_tier:o.rank_tier,online_status:o.online_status,status:r.status==="accepted"?"accepted":r.addressee_id===e.id?"pending_incoming":"pending_outgoing"}:null}).filter(r=>r!==null),this.emit(),this.state.friends}async sendFriendRequest(e){const t=this.state.profile;if(!this.isSignedInCloud||!t)return{ok:!1,error:"Sign in with Google or Email to add online friends."};const{error:i}=await this.supabase.from("msar_friendships").insert({requester_id:t.id,addressee_id:e,status:"pending"});return i?{ok:!1,error:i.message}:(await this.loadFriends(),{ok:!0})}async respondFriendRequest(e,t){this.isSignedInCloud&&(await this.supabase.from("msar_friendships").update({status:t?"accepted":"rejected"}).eq("id",Number(e)),await this.loadFriends())}async removeFriend(e){this.isSignedInCloud?(await this.supabase.from("msar_friendships").delete().eq("id",Number(e)),await this.loadFriends()):(this.state.friends=this.state.friends.filter(t=>t.friendship_id!==e),this.emit())}async blockPlayer(e){this.state.blockedIds.includes(e)||this.state.blockedIds.push(e),this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_blocked_players").upsert({blocker_id:this.state.profile.id,blocked_id:e},{onConflict:"blocker_id,blocked_id"}),this.emit()}async reportPlayer(e,t,i){this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_reports").insert({reporter_id:this.state.profile.id,reported_id:e,reason:t,details:i.slice(0,480)})}async sendRoomInvite(e,t){const i=this.state.profile;if(!this.isSignedInCloud||!i)return{ok:!1,error:"Online account required for cloud invites."};const{error:s}=await this.supabase.from("msar_room_invites").insert({room_id:e,sender_id:i.id,recipient_id:t});return s?{ok:!1,error:s.message}:{ok:!0}}async fetchWorldLeaderboard(){if(this.isSignedInCloud){const{data:i}=await this.supabase.from("msar_world_leaderboard").select("*").limit(50);if(i&&i.length>0)return{live:!0,rows:i}}const e=this.state.profile;if(!e)return{live:!1,rows:[]};const t=e.shots_fired>0?Number((e.shots_hit/e.shots_fired*100).toFixed(1)):0;return{live:!1,rows:[{id:e.id,player_code:e.player_code,username:e.username,display_name:e.display_name,country_code:e.country_code,avatar_id:e.avatar_id,level:e.level,xp:e.xp,rank_points:e.rank_points,rank_tier:e.rank_tier,wins:e.wins,kills:e.kills,squad_name:e.squad_name,accuracy:t}]}}pushLocalNotification(e,t,i){this.state.notifications=[{id:`n_${Date.now()}_${Math.random()}`,category:e,title:t,body:i,is_read:!1,created_at:new Date().toISOString()},...this.state.notifications].slice(0,25),this.emit()}markAllNotificationsRead(){this.state.notifications.forEach(e=>e.is_read=!0),this.emit()}async upgradeSuit(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};const i=e==="armor"?t.armor_level:t.shield_level;if(i>=10)return{ok:!1,error:"Already Max Level (10)"};const s=i*200;return t.coins<s?{ok:!1,error:`Need ${s} coins`}:(t.coins-=s,e==="armor"?t.armor_level+=1:t.shield_level+=1,await this.updateProfile({coins:t.coins,armor_level:t.armor_level,shield_level:t.shield_level}),{ok:!0})}clearAllCache(){Ne.clearCache(),localStorage.removeItem(Ti.settings),this.settings=this.loadSettings(),this.emit()}createEmptyState(){return{profile:null,inventory:nc(),loadouts:sc(),activeLoadoutIndex:0,missions:{},matches:[],rewards:[],transactions:[],claimedBattlePassTiers:[],challenges:ec.map(e=>({...e})),notifications:[{id:"welcome_1",category:"daily_reward",title:"Daily Login Bonus Ready!",body:"Claim your free Arena Coins in the Store.",is_read:!1,created_at:new Date().toISOString()},{id:"welcome_2",category:"event",title:"Season 1: Cyber Vanguard Live",body:"Earn free Battle Pass rewards including Onyx Pistol & Crimson Overdrive skin.",is_read:!1,created_at:new Date().toISOString()}],friends:[],blockedIds:[],mySquad:null}}loadLocalState(){try{const e=localStorage.getItem(Ti.localState);if(e){const t=JSON.parse(e);return{...this.createEmptyState(),...t,loadouts:t.loadouts&&t.loadouts.length>0?t.loadouts:sc(),challenges:t.challenges&&t.challenges.length>0?t.challenges:ec.map(i=>({...i}))}}}catch{}return this.createEmptyState()}saveLocalState(){try{localStorage.setItem(Ti.localState,JSON.stringify(this.state))}catch{}}loadSettings(){try{const t=localStorage.getItem(Ti.settings);if(t)return{...ic,...JSON.parse(t)}}catch{}const e=Ne.getDeviceCapabilities();return{...ic,graphics:e.recommendedGraphics,fpsLimit:e.recommendedFps,cameraQuality:e.isLowRamDevice?"low":"medium",batterySaver:e.isLowRamDevice}}}const k=new $f;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qo="171",Hf=0,ac=1,Gf=2,Ud=1,el=2,Ii=3,tn=0,Vt=1,Zt=2,Qi=0,ss=1,rc=2,oc=3,lc=4,Vf=5,_n=100,qf=101,Wf=102,jf=103,Xf=104,Yf=200,Kf=201,Jf=202,Zf=203,io=204,no=205,Qf=206,ep=207,tp=208,ip=209,np=210,sp=211,ap=212,rp=213,op=214,so=0,ao=1,ro=2,ds=3,oo=4,lo=5,co=6,uo=7,Nd=0,lp=1,cp=2,en=0,dp=1,up=2,hp=3,qa=4,fp=5,pp=6,mp=7,Od=300,us=301,hs=302,ho=303,fo=304,Wa=306,Mn=1e3,bn=1001,po=1002,xi=1003,gp=1004,ra=1005,Mi=1006,fr=1007,xn=1008,zi=1009,Fd=1010,Bd=1011,js=1012,tl=1013,En=1014,Ni=1015,Ks=1016,il=1017,nl=1018,fs=1020,zd=35902,$d=1021,Hd=1022,bi=1023,Gd=1024,Vd=1025,as=1026,ps=1027,qd=1028,sl=1029,Wd=1030,al=1031,rl=1033,Pa=33776,ka=33777,La=33778,Ia=33779,mo=35840,go=35841,vo=35842,_o=35843,yo=36196,bo=37492,xo=37496,wo=37808,So=37809,Mo=37810,Eo=37811,Ao=37812,To=37813,Ro=37814,Co=37815,Po=37816,ko=37817,Lo=37818,Io=37819,Do=37820,Uo=37821,Da=36492,No=36494,Oo=36495,jd=36283,Fo=36284,Bo=36285,zo=36286,vp=3200,_p=3201,Xd=0,yp=1,Ji="",ci="srgb",ms="srgb-linear",Ba="linear",ut="srgb",Fn=7680,cc=519,bp=512,xp=513,wp=514,Yd=515,Sp=516,Mp=517,Ep=518,Ap=519,dc=35044,uc="300 es",Oi=2e3,za=2001;class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hc=1234567;const Bs=Math.PI/180,Xs=180/Math.PI;function ys(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function ol(n,e){return(n%e+e)%e}function Tp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Rp(n,e,t){return n!==e?(t-n)/(e-n):0}function zs(n,e,t){return(1-t)*n+t*e}function Cp(n,e,t,i){return zs(n,e,1-Math.exp(-t*i))}function Pp(n,e=1){return e-Math.abs(ol(n,e*2)-e)}function kp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Lp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ip(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Dp(n,e){return n+Math.random()*(e-n)}function Up(n){return n*(.5-Math.random())}function Np(n){n!==void 0&&(hc=n);let e=hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Op(n){return n*Bs}function Fp(n){return n*Xs}function Bp(n){return(n&n-1)===0&&n!==0}function zp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $p(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hp(n,e,t,i,s){const a=Math.cos,r=Math.sin,l=a(t/2),o=r(t/2),c=a((e+i)/2),d=r((e+i)/2),h=a((e-i)/2),f=r((e-i)/2),g=a((i-e)/2),u=r((i-e)/2);switch(s){case"XYX":n.set(l*d,o*h,o*f,l*c);break;case"YZY":n.set(o*f,l*d,o*h,l*c);break;case"ZXZ":n.set(o*h,o*f,l*d,l*c);break;case"XZX":n.set(l*d,o*u,o*g,l*c);break;case"YXY":n.set(o*g,l*d,o*u,l*c);break;case"ZYZ":n.set(o*u,o*g,l*d,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const oa={DEG2RAD:Bs,RAD2DEG:Xs,generateUUID:ys,clamp:et,euclideanModulo:ol,mapLinear:Tp,inverseLerp:Rp,lerp:zs,damp:Cp,pingpong:Pp,smoothstep:kp,smootherstep:Lp,randInt:Ip,randFloat:Dp,randFloatSpread:Up,seededRandom:Np,degToRad:Op,radToDeg:Fp,isPowerOfTwo:Bp,ceilPowerOfTwo:zp,floorPowerOfTwo:$p,setQuaternionFromProperEuler:Hp,normalize:Bt,denormalize:Qn};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,i,s,a,r,l,o,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,l,o,c)}set(e,t,i,s,a,r,l,o,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=a,d[5]=o,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],l=i[3],o=i[6],c=i[1],d=i[4],h=i[7],f=i[2],g=i[5],u=i[8],v=s[0],p=s[3],m=s[6],M=s[1],S=s[4],b=s[7],R=s[2],x=s[5],C=s[8];return a[0]=r*v+l*M+o*R,a[3]=r*p+l*S+o*x,a[6]=r*m+l*b+o*C,a[1]=c*v+d*M+h*R,a[4]=c*p+d*S+h*x,a[7]=c*m+d*b+h*C,a[2]=f*v+g*M+u*R,a[5]=f*p+g*S+u*x,a[8]=f*m+g*b+u*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],d=e[8];return t*r*d-t*l*c-i*a*d+i*l*o+s*a*c-s*r*o}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],d=e[8],h=d*r-l*c,f=l*o-d*a,g=c*a-r*o,u=t*h+i*f+s*g;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/u;return e[0]=h*v,e[1]=(s*c-d*i)*v,e[2]=(l*i-s*r)*v,e[3]=f*v,e[4]=(d*t-s*o)*v,e[5]=(s*a-l*t)*v,e[6]=g*v,e[7]=(i*o-c*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,l){const o=Math.cos(a),c=Math.sin(a);return this.set(i*o,i*c,-i*(o*r+c*l)+r+e,-s*c,s*o,-s*(-c*r+o*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(pr.makeScale(e,t)),this}rotate(e){return this.premultiply(pr.makeRotation(-e)),this}translate(e,t){return this.premultiply(pr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pr=new We;function Kd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){const n=$a("canvas");return n.style.display="block",n}const fc={};function es(n){n in fc||(fc[n]=!0,console.warn(n))}function Vp(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function qp(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){const n={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ut&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ut&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},fromWorkingColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},toWorkingColorSpace:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Ba:this.spaces[s].transfer},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ms]:{primaries:e,whitePoint:i,transfer:Ba,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),n}const ot=jp();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bn;class Xp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bn===void 0&&(Bn=$a("canvas")),Bn.width=e.width,Bn.height=e.height;const i=Bn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Bn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$a("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Fi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yp=0;class Jd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,l=s.length;r<l;r++)s[r].isDataTexture?a.push(mr(s[r].image)):a.push(mr(s[r]))}else a=mr(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function mr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kp=0;class qt extends _s{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,i=bn,s=bn,a=Mi,r=xn,l=bi,o=zi,c=qt.DEFAULT_ANISOTROPY,d=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ys(),this.name="",this.source=new Jd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Od;qt.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,i=0,s=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const o=e.elements,c=o[0],d=o[4],h=o[8],f=o[1],g=o[5],u=o[9],v=o[2],p=o[6],m=o[10];if(Math.abs(d-f)<.01&&Math.abs(h-v)<.01&&Math.abs(u-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+v)<.1&&Math.abs(u+p)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,b=(g+1)/2,R=(m+1)/2,x=(d+f)/4,C=(h+v)/4,A=(u+p)/4;return S>b&&S>R?S<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(S),s=x/i,a=C/i):b>R?b<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),i=x/s,a=A/s):R<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),i=C/a,s=A/a),this.set(i,s,a,t),this}let M=Math.sqrt((p-u)*(p-u)+(h-v)*(h-v)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(p-u)/M,this.y=(h-v)/M,this.z=(f-d)/M,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jp extends _s{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new qt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let l=0;l<r;l++)this.textures[l]=a.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Jd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends Jp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Zd extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zp extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,l){let o=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3];const f=a[r+0],g=a[r+1],u=a[r+2],v=a[r+3];if(l===0){e[t+0]=o,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(l===1){e[t+0]=f,e[t+1]=g,e[t+2]=u,e[t+3]=v;return}if(h!==v||o!==f||c!==g||d!==u){let p=1-l;const m=o*f+c*g+d*u+h*v,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const R=Math.sqrt(S),x=Math.atan2(R,m*M);p=Math.sin(p*x)/R,l=Math.sin(l*x)/R}const b=l*M;if(o=o*p+f*b,c=c*p+g*b,d=d*p+u*b,h=h*p+v*b,p===1-l){const R=1/Math.sqrt(o*o+c*c+d*d+h*h);o*=R,c*=R,d*=R,h*=R}}e[t]=o,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,a,r){const l=i[s],o=i[s+1],c=i[s+2],d=i[s+3],h=a[r],f=a[r+1],g=a[r+2],u=a[r+3];return e[t]=l*u+d*h+o*g-c*f,e[t+1]=o*u+d*f+c*h-l*g,e[t+2]=c*u+d*g+l*f-o*h,e[t+3]=d*u-l*h-o*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,l=Math.cos,o=Math.sin,c=l(i/2),d=l(s/2),h=l(a/2),f=o(i/2),g=o(s/2),u=o(a/2);switch(r){case"XYZ":this._x=f*d*h+c*g*u,this._y=c*g*h-f*d*u,this._z=c*d*u+f*g*h,this._w=c*d*h-f*g*u;break;case"YXZ":this._x=f*d*h+c*g*u,this._y=c*g*h-f*d*u,this._z=c*d*u-f*g*h,this._w=c*d*h+f*g*u;break;case"ZXY":this._x=f*d*h-c*g*u,this._y=c*g*h+f*d*u,this._z=c*d*u+f*g*h,this._w=c*d*h-f*g*u;break;case"ZYX":this._x=f*d*h-c*g*u,this._y=c*g*h+f*d*u,this._z=c*d*u-f*g*h,this._w=c*d*h+f*g*u;break;case"YZX":this._x=f*d*h+c*g*u,this._y=c*g*h+f*d*u,this._z=c*d*u-f*g*h,this._w=c*d*h-f*g*u;break;case"XZY":this._x=f*d*h-c*g*u,this._y=c*g*h-f*d*u,this._z=c*d*u+f*g*h,this._w=c*d*h+f*g*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],l=t[5],o=t[9],c=t[2],d=t[6],h=t[10],f=i+l+h;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(d-o)*g,this._y=(a-c)*g,this._z=(r-s)*g}else if(i>l&&i>h){const g=2*Math.sqrt(1+i-l-h);this._w=(d-o)/g,this._x=.25*g,this._y=(s+r)/g,this._z=(a+c)/g}else if(l>h){const g=2*Math.sqrt(1+l-i-h);this._w=(a-c)/g,this._x=(s+r)/g,this._y=.25*g,this._z=(o+d)/g}else{const g=2*Math.sqrt(1+h-i-l);this._w=(r-s)/g,this._x=(a+c)/g,this._y=(o+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,l=t._x,o=t._y,c=t._z,d=t._w;return this._x=i*d+r*l+s*c-a*o,this._y=s*d+r*o+a*l-i*c,this._z=a*d+r*c+i*o-s*l,this._w=r*d-i*l-s*o-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,a=this._z,r=this._w;let l=r*e._w+i*e._x+s*e._y+a*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;const o=1-l*l;if(o<=Number.EPSILON){const g=1-t;return this._w=g*r+t*this._w,this._x=g*i+t*this._x,this._y=g*s+t*this._y,this._z=g*a+t*this._z,this.normalize(),this}const c=Math.sqrt(o),d=Math.atan2(c,l),h=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=r*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=a*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,l=e.z,o=e.w,c=2*(r*s-l*i),d=2*(l*t-a*s),h=2*(a*i-r*t);return this.x=t+o*c+r*h-l*d,this.y=i+o*d+l*c-a*h,this.z=s+o*h+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,l=t.y,o=t.z;return this.x=s*o-a*l,this.y=a*r-i*o,this.z=i*l-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gr.copy(this).projectOnVector(e),this.sub(gr)}reflect(e){return this.sub(gr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gr=new O,gc=new Js;class Zs{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,l=a.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,mi):mi.fromBufferAttribute(a,r),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),ca.subVectors(this.max,Rs),zn.subVectors(e.a,Rs),$n.subVectors(e.b,Rs),Hn.subVectors(e.c,Rs),$i.subVectors($n,zn),Hi.subVectors(Hn,$n),ln.subVectors(zn,Hn);let t=[0,-$i.z,$i.y,0,-Hi.z,Hi.y,0,-ln.z,ln.y,$i.z,0,-$i.x,Hi.z,0,-Hi.x,ln.z,0,-ln.x,-$i.y,$i.x,0,-Hi.y,Hi.x,0,-ln.y,ln.x,0];return!vr(t,zn,$n,Hn,ca)||(t=[1,0,0,0,1,0,0,0,1],!vr(t,zn,$n,Hn,ca))?!1:(da.crossVectors($i,Hi),t=[da.x,da.y,da.z],vr(t,zn,$n,Hn,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ri=[new O,new O,new O,new O,new O,new O,new O,new O],mi=new O,la=new Zs,zn=new O,$n=new O,Hn=new O,$i=new O,Hi=new O,ln=new O,Rs=new O,ca=new O,da=new O,cn=new O;function vr(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){cn.fromArray(n,a);const l=s.x*Math.abs(cn.x)+s.y*Math.abs(cn.y)+s.z*Math.abs(cn.z),o=e.dot(cn),c=t.dot(cn),d=i.dot(cn);if(Math.max(-Math.max(o,c,d),Math.min(o,c,d))>l)return!1}return!0}const Qp=new Zs,Cs=new O,_r=new O;class ja{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qp.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);const t=Cs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Cs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_r.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(_r)),this.expandByPoint(Cs.copy(e.center).sub(_r))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ci=new O,yr=new O,ua=new O,Gi=new O,br=new O,ha=new O,xr=new O;class ll{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yr.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(yr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ua),l=Gi.dot(this.direction),o=-Gi.dot(ua),c=Gi.lengthSq(),d=Math.abs(1-r*r);let h,f,g,u;if(d>0)if(h=r*o-l,f=r*l-o,u=a*d,h>=0)if(f>=-u)if(f<=u){const v=1/d;h*=v,f*=v,g=h*(h+r*f+2*l)+f*(r*h+f+2*o)+c}else f=a,h=Math.max(0,-(r*f+l)),g=-h*h+f*(f+2*o)+c;else f=-a,h=Math.max(0,-(r*f+l)),g=-h*h+f*(f+2*o)+c;else f<=-u?(h=Math.max(0,-(-r*a+l)),f=h>0?-a:Math.min(Math.max(-a,-o),a),g=-h*h+f*(f+2*o)+c):f<=u?(h=0,f=Math.min(Math.max(-a,-o),a),g=f*(f+2*o)+c):(h=Math.max(0,-(r*a+l)),f=h>0?a:Math.min(Math.max(-a,-o),a),g=-h*h+f*(f+2*o)+c);else f=r>0?-a:a,h=Math.max(0,-(r*f+l)),g=-h*h+f*(f+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(yr).addScaledVector(ua,f),g}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);const i=Ci.dot(this.direction),s=Ci.dot(Ci)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),l=i-r,o=i+r;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,l,o;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(a=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(a=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),h>=0?(l=(e.min.z-f.z)*h,o=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,o=(e.min.z-f.z)*h),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,s,a){br.subVectors(t,e),ha.subVectors(i,e),xr.crossVectors(br,ha);let r=this.direction.dot(xr),l;if(r>0){if(s)return null;l=1}else if(r<0)l=-1,r=-r;else return null;Gi.subVectors(this.origin,e);const o=l*this.direction.dot(ha.crossVectors(Gi,ha));if(o<0)return null;const c=l*this.direction.dot(br.cross(Gi));if(c<0||o+c>r)return null;const d=-l*Gi.dot(xr);return d<0?null:this.at(d/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,i,s,a,r,l,o,c,d,h,f,g,u,v,p){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,l,o,c,d,h,f,g,u,v,p)}set(e,t,i,s,a,r,l,o,c,d,h,f,g,u,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=a,m[5]=r,m[9]=l,m[13]=o,m[2]=c,m[6]=d,m[10]=h,m[14]=f,m[3]=g,m[7]=u,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Gn.setFromMatrixColumn(e,0).length(),a=1/Gn.setFromMatrixColumn(e,1).length(),r=1/Gn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const f=r*d,g=r*h,u=l*d,v=l*h;t[0]=o*d,t[4]=-o*h,t[8]=c,t[1]=g+u*c,t[5]=f-v*c,t[9]=-l*o,t[2]=v-f*c,t[6]=u+g*c,t[10]=r*o}else if(e.order==="YXZ"){const f=o*d,g=o*h,u=c*d,v=c*h;t[0]=f+v*l,t[4]=u*l-g,t[8]=r*c,t[1]=r*h,t[5]=r*d,t[9]=-l,t[2]=g*l-u,t[6]=v+f*l,t[10]=r*o}else if(e.order==="ZXY"){const f=o*d,g=o*h,u=c*d,v=c*h;t[0]=f-v*l,t[4]=-r*h,t[8]=u+g*l,t[1]=g+u*l,t[5]=r*d,t[9]=v-f*l,t[2]=-r*c,t[6]=l,t[10]=r*o}else if(e.order==="ZYX"){const f=r*d,g=r*h,u=l*d,v=l*h;t[0]=o*d,t[4]=u*c-g,t[8]=f*c+v,t[1]=o*h,t[5]=v*c+f,t[9]=g*c-u,t[2]=-c,t[6]=l*o,t[10]=r*o}else if(e.order==="YZX"){const f=r*o,g=r*c,u=l*o,v=l*c;t[0]=o*d,t[4]=v-f*h,t[8]=u*h+g,t[1]=h,t[5]=r*d,t[9]=-l*d,t[2]=-c*d,t[6]=g*h+u,t[10]=f-v*h}else if(e.order==="XZY"){const f=r*o,g=r*c,u=l*o,v=l*c;t[0]=o*d,t[4]=-h,t[8]=c*d,t[1]=f*h+v,t[5]=r*d,t[9]=g*h-u,t[2]=u*h-g,t[6]=l*d,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(em,e,tm)}lookAt(e,t,i){const s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Vi.crossVectors(i,ii),Vi.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Vi.crossVectors(i,ii)),Vi.normalize(),fa.crossVectors(ii,Vi),s[0]=Vi.x,s[4]=fa.x,s[8]=ii.x,s[1]=Vi.y,s[5]=fa.y,s[9]=ii.y,s[2]=Vi.z,s[6]=fa.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],l=i[4],o=i[8],c=i[12],d=i[1],h=i[5],f=i[9],g=i[13],u=i[2],v=i[6],p=i[10],m=i[14],M=i[3],S=i[7],b=i[11],R=i[15],x=s[0],C=s[4],A=s[8],_=s[12],y=s[1],P=s[5],N=s[9],$=s[13],L=s[2],W=s[6],F=s[10],ae=s[14],I=s[3],ne=s[7],de=s[11],he=s[15];return a[0]=r*x+l*y+o*L+c*I,a[4]=r*C+l*P+o*W+c*ne,a[8]=r*A+l*N+o*F+c*de,a[12]=r*_+l*$+o*ae+c*he,a[1]=d*x+h*y+f*L+g*I,a[5]=d*C+h*P+f*W+g*ne,a[9]=d*A+h*N+f*F+g*de,a[13]=d*_+h*$+f*ae+g*he,a[2]=u*x+v*y+p*L+m*I,a[6]=u*C+v*P+p*W+m*ne,a[10]=u*A+v*N+p*F+m*de,a[14]=u*_+v*$+p*ae+m*he,a[3]=M*x+S*y+b*L+R*I,a[7]=M*C+S*P+b*W+R*ne,a[11]=M*A+S*N+b*F+R*de,a[15]=M*_+S*$+b*ae+R*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],l=e[5],o=e[9],c=e[13],d=e[2],h=e[6],f=e[10],g=e[14],u=e[3],v=e[7],p=e[11],m=e[15];return u*(+a*o*h-s*c*h-a*l*f+i*c*f+s*l*g-i*o*g)+v*(+t*o*g-t*c*f+a*r*f-s*r*g+s*c*d-a*o*d)+p*(+t*c*h-t*l*g-a*r*h+i*r*g+a*l*d-i*c*d)+m*(-s*l*d-t*o*h+t*l*f+s*r*h-i*r*f+i*o*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],l=e[5],o=e[6],c=e[7],d=e[8],h=e[9],f=e[10],g=e[11],u=e[12],v=e[13],p=e[14],m=e[15],M=h*p*c-v*f*c+v*o*g-l*p*g-h*o*m+l*f*m,S=u*f*c-d*p*c-u*o*g+r*p*g+d*o*m-r*f*m,b=d*v*c-u*h*c+u*l*g-r*v*g-d*l*m+r*h*m,R=u*h*o-d*v*o-u*l*f+r*v*f+d*l*p-r*h*p,x=t*M+i*S+s*b+a*R;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/x;return e[0]=M*C,e[1]=(v*f*a-h*p*a-v*s*g+i*p*g+h*s*m-i*f*m)*C,e[2]=(l*p*a-v*o*a+v*s*c-i*p*c-l*s*m+i*o*m)*C,e[3]=(h*o*a-l*f*a-h*s*c+i*f*c+l*s*g-i*o*g)*C,e[4]=S*C,e[5]=(d*p*a-u*f*a+u*s*g-t*p*g-d*s*m+t*f*m)*C,e[6]=(u*o*a-r*p*a-u*s*c+t*p*c+r*s*m-t*o*m)*C,e[7]=(r*f*a-d*o*a+d*s*c-t*f*c-r*s*g+t*o*g)*C,e[8]=b*C,e[9]=(u*h*a-d*v*a-u*i*g+t*v*g+d*i*m-t*h*m)*C,e[10]=(r*v*a-u*l*a+u*i*c-t*v*c-r*i*m+t*l*m)*C,e[11]=(d*l*a-r*h*a-d*i*c+t*h*c+r*i*g-t*l*g)*C,e[12]=R*C,e[13]=(d*v*s-u*h*s+u*i*f-t*v*f-d*i*p+t*h*p)*C,e[14]=(u*l*s-r*v*s-u*i*o+t*v*o+r*i*p-t*l*p)*C,e[15]=(r*h*s-d*l*s+d*i*o-t*h*o-r*i*f+t*l*f)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,l=e.y,o=e.z,c=a*r,d=a*l;return this.set(c*r+i,c*l-s*o,c*o+s*l,0,c*l+s*o,d*l+i,d*o-s*r,0,c*o-s*l,d*o+s*r,a*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,l=t._z,o=t._w,c=a+a,d=r+r,h=l+l,f=a*c,g=a*d,u=a*h,v=r*d,p=r*h,m=l*h,M=o*c,S=o*d,b=o*h,R=i.x,x=i.y,C=i.z;return s[0]=(1-(v+m))*R,s[1]=(g+b)*R,s[2]=(u-S)*R,s[3]=0,s[4]=(g-b)*x,s[5]=(1-(f+m))*x,s[6]=(p+M)*x,s[7]=0,s[8]=(u+S)*C,s[9]=(p-M)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=Gn.set(s[0],s[1],s[2]).length();const r=Gn.set(s[4],s[5],s[6]).length(),l=Gn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],gi.copy(this);const c=1/a,d=1/r,h=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=d,gi.elements[5]*=d,gi.elements[6]*=d,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),i.x=a,i.y=r,i.z=l,this}makePerspective(e,t,i,s,a,r,l=Oi){const o=this.elements,c=2*a/(t-e),d=2*a/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s);let g,u;if(l===Oi)g=-(r+a)/(r-a),u=-2*r*a/(r-a);else if(l===za)g=-r/(r-a),u=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=d,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=u,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,s,a,r,l=Oi){const o=this.elements,c=1/(t-e),d=1/(i-s),h=1/(r-a),f=(t+e)*c,g=(i+s)*d;let u,v;if(l===Oi)u=(r+a)*h,v=-2*h;else if(l===za)u=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*d,o[9]=0,o[13]=-g,o[2]=0,o[6]=0,o[10]=v,o[14]=-u,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Gn=new O,gi=new gt,em=new O(0,0,0),tm=new O(1,1,1),Vi=new O,fa=new O,ii=new O,vc=new gt,_c=new Js;class Ei{constructor(e=0,t=0,i=0,s=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],l=s[8],o=s[1],c=s[5],d=s[9],h=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class cl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let im=0;const yc=new O,Vn=new Js,Pi=new gt,pa=new O,Ps=new O,nm=new O,sm=new Js,bc=new O(1,0,0),xc=new O(0,1,0),wc=new O(0,0,1),Sc={type:"added"},am={type:"removed"},qn={type:"childadded",child:null},wr={type:"childremoved",child:null};class Lt extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new O,t=new Ei,i=new Js,s=new O(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new We}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.premultiply(Vn),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(xc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(xc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pa.copy(e):pa.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Ps,pa,this.up):Pi.lookAt(pa,Ps,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Vn.setFromRotationMatrix(Pi),this.quaternion.premultiply(Vn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sc),qn.child=e,this.dispatchEvent(qn),qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),wr.child=e,this.dispatchEvent(wr),wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sc),qn.child=e,this.dispatchEvent(qn),qn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,d=o.length;c<d;c++){const h=o[c];a(e.shapes,h)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));s.material=l}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];s.animations.push(a(e.animations,o))}}if(t){const l=r(e.geometries),o=r(e.materials),c=r(e.textures),d=r(e.images),h=r(e.shapes),f=r(e.skeletons),g=r(e.animations),u=r(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),u.length>0&&(i.nodes=u)}return i.object=s,i;function r(l){const o=[];for(const c in l){const d=l[c];delete d.metadata,o.push(d)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Lt.DEFAULT_UP=new O(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new O,ki=new O,Sr=new O,Li=new O,Wn=new O,jn=new O,Mc=new O,Mr=new O,Er=new O,Ar=new O,Tr=new ht,Rr=new ht,Cr=new ht;class yi{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),vi.subVectors(e,t),s.cross(vi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){vi.subVectors(s,t),ki.subVectors(i,t),Sr.subVectors(e,t);const r=vi.dot(vi),l=vi.dot(ki),o=vi.dot(Sr),c=ki.dot(ki),d=ki.dot(Sr),h=r*c-l*l;if(h===0)return a.set(0,0,0),null;const f=1/h,g=(c*o-l*d)*f,u=(r*d-l*o)*f;return a.set(1-g-u,u,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,a,r,l,o){return this.getBarycoord(e,t,i,s,Li)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,Li.x),o.addScaledVector(r,Li.y),o.addScaledVector(l,Li.z),o)}static getInterpolatedAttribute(e,t,i,s,a,r){return Tr.setScalar(0),Rr.setScalar(0),Cr.setScalar(0),Tr.fromBufferAttribute(e,t),Rr.fromBufferAttribute(e,i),Cr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Tr,a.x),r.addScaledVector(Rr,a.y),r.addScaledVector(Cr,a.z),r}static isFrontFacing(e,t,i,s){return vi.subVectors(i,t),ki.subVectors(e,t),vi.cross(ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),vi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return yi.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,l;Wn.subVectors(s,i),jn.subVectors(a,i),Mr.subVectors(e,i);const o=Wn.dot(Mr),c=jn.dot(Mr);if(o<=0&&c<=0)return t.copy(i);Er.subVectors(e,s);const d=Wn.dot(Er),h=jn.dot(Er);if(d>=0&&h<=d)return t.copy(s);const f=o*h-d*c;if(f<=0&&o>=0&&d<=0)return r=o/(o-d),t.copy(i).addScaledVector(Wn,r);Ar.subVectors(e,a);const g=Wn.dot(Ar),u=jn.dot(Ar);if(u>=0&&g<=u)return t.copy(a);const v=g*c-o*u;if(v<=0&&c>=0&&u<=0)return l=c/(c-u),t.copy(i).addScaledVector(jn,l);const p=d*u-g*h;if(p<=0&&h-d>=0&&g-u>=0)return Mc.subVectors(a,s),l=(h-d)/(h-d+(g-u)),t.copy(s).addScaledVector(Mc,l);const m=1/(p+v+f);return r=v*m,l=f*m,t.copy(i).addScaledVector(Wn,r).addScaledVector(jn,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Pr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ce{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=ol(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Pr(r,a,e+1/3),this.g=Pr(r,a,e),this.b=Pr(r,a,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=ci){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],l=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){const i=Qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return ot.fromWorkingColorSpace(Ot.copy(this),e),Math.round(et(Ot.r*255,0,255))*65536+Math.round(et(Ot.g*255,0,255))*256+Math.round(et(Ot.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(Ot.copy(this),t);const i=Ot.r,s=Ot.g,a=Ot.b,r=Math.max(i,s,a),l=Math.min(i,s,a);let o,c;const d=(l+r)/2;if(l===r)o=0,c=0;else{const h=r-l;switch(c=d<=.5?h/(r+l):h/(2-r-l),r){case i:o=(s-a)/h+(s<a?6:0);break;case s:o=(a-i)/h+2;break;case a:o=(i-s)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=d,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=ci){ot.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,s=Ot.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(ma);const i=zs(qi.h,ma.h,t),s=zs(qi.s,ma.s,t),a=zs(qi.l,ma.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Ce;Ce.NAMES=Qd;let rm=0;class bs extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=ss,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=no,this.blendEquation=_n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fn,this.stencilZFail=Fn,this.stencilZPass=Fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==tn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==io&&(i.blendSrc=this.blendSrc),this.blendDst!==no&&(i.blendDst=this.blendDst),this.blendEquation!==_n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const l in a){const o=a[l];delete o.metadata,r.push(o)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Et extends bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new O,ga=new Ze;class ui{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dc,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}}class eu extends ui{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class tu extends ui{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class xt extends ui{constructor(e,t,i){super(new Float32Array(e),t,i)}}let om=0;const oi=new gt,kr=new Lt,Xn=new O,ni=new Zs,ks=new Zs,Ct=new O;class jt extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kd(e)?tu:eu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new We().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xn).negate(),this.translate(Xn.x,Xn.y,Xn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];ni.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const l=t[a];ks.setFromBufferAttribute(l),this.morphTargetsRelative?(Ct.addVectors(ni.min,ks.min),ni.expandByPoint(Ct),Ct.addVectors(ni.max,ks.max),ni.expandByPoint(Ct)):(ni.expandByPoint(ks.min),ni.expandByPoint(ks.max))}ni.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Ct.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let a=0,r=t.length;a<r;a++){const l=t[a],o=this.morphTargetsRelative;for(let c=0,d=l.count;c<d;c++)Ct.fromBufferAttribute(l,c),o&&(Xn.fromBufferAttribute(e,c),Ct.add(Xn)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),l=[],o=[];for(let A=0;A<i.count;A++)l[A]=new O,o[A]=new O;const c=new O,d=new O,h=new O,f=new Ze,g=new Ze,u=new Ze,v=new O,p=new O;function m(A,_,y){c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,_),h.fromBufferAttribute(i,y),f.fromBufferAttribute(a,A),g.fromBufferAttribute(a,_),u.fromBufferAttribute(a,y),d.sub(c),h.sub(c),g.sub(f),u.sub(f);const P=1/(g.x*u.y-u.x*g.y);isFinite(P)&&(v.copy(d).multiplyScalar(u.y).addScaledVector(h,-g.y).multiplyScalar(P),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-u.x).multiplyScalar(P),l[A].add(v),l[_].add(v),l[y].add(v),o[A].add(p),o[_].add(p),o[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,_=M.length;A<_;++A){const y=M[A],P=y.start,N=y.count;for(let $=P,L=P+N;$<L;$+=3)m(e.getX($+0),e.getX($+1),e.getX($+2))}const S=new O,b=new O,R=new O,x=new O;function C(A){R.fromBufferAttribute(s,A),x.copy(R);const _=l[A];S.copy(_),S.sub(R.multiplyScalar(R.dot(_))).normalize(),b.crossVectors(x,_);const P=b.dot(o[A])<0?-1:1;r.setXYZW(A,S.x,S.y,S.z,P)}for(let A=0,_=M.length;A<_;++A){const y=M[A],P=y.start,N=y.count;for(let $=P,L=P+N;$<L;$+=3)C(e.getX($+0)),C(e.getX($+1)),C(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ui(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);const s=new O,a=new O,r=new O,l=new O,o=new O,c=new O,d=new O,h=new O;if(e)for(let f=0,g=e.count;f<g;f+=3){const u=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,u),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),l.fromBufferAttribute(i,u),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),l.add(d),o.add(d),c.add(d),i.setXYZ(u,l.x,l.y,l.z),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(l,o){const c=l.array,d=l.itemSize,h=l.normalized,f=new c.constructor(o.length*d);let g=0,u=0;for(let v=0,p=o.length;v<p;v++){l.isInterleavedBufferAttribute?g=o[v]*l.data.stride+l.offset:g=o[v]*d;for(let m=0;m<d;m++)f[u++]=c[g++]}return new ui(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,i=this.index.array,s=this.attributes;for(const l in s){const o=s[l],c=e(o,i);t.setAttribute(l,c)}const a=this.morphAttributes;for(const l in a){const o=[],c=a[l];for(let d=0,h=c.length;d<h;d++){const f=c[d],g=e(f,i);o.push(g)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,o=r.length;l<o;l++){const c=r[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const o in i){const c=i[o];e.data.attributes[o]=c.toJSON(e.data)}const s={};let a=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],d=[];for(let h=0,f=c.length;h<f;h++){const g=c[h];d.push(g.toJSON(e.data))}d.length>0&&(s[o]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],h=a[c];for(let f=0,g=h.length;f<g;f++)d.push(h[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ec=new gt,dn=new ll,va=new ja,Ac=new O,_a=new O,ya=new O,ba=new O,Lr=new O,xa=new O,Tc=new O,wa=new O;class Y extends Lt{constructor(e=new jt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(a&&l){xa.set(0,0,0);for(let o=0,c=a.length;o<c;o++){const d=l[o],h=a[o];d!==0&&(Lr.fromBufferAttribute(h,e),r?xa.addScaledVector(Lr,d):xa.addScaledVector(Lr.sub(t),d))}t.add(xa)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(a),dn.copy(e.ray).recast(e.near),!(va.containsPoint(dn.origin)===!1&&(dn.intersectSphere(va,Ac)===null||dn.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(Ec.copy(a).invert(),dn.copy(e.ray).applyMatrix4(Ec),!(i.boundingBox!==null&&dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dn)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,f=a.groups,g=a.drawRange;if(l!==null)if(Array.isArray(r))for(let u=0,v=f.length;u<v;u++){const p=f[u],m=r[p.materialIndex],M=Math.max(p.start,g.start),S=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let b=M,R=S;b<R;b+=3){const x=l.getX(b),C=l.getX(b+1),A=l.getX(b+2);s=Sa(this,m,e,i,c,d,h,x,C,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const u=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let p=u,m=v;p<m;p+=3){const M=l.getX(p),S=l.getX(p+1),b=l.getX(p+2);s=Sa(this,r,e,i,c,d,h,M,S,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(r))for(let u=0,v=f.length;u<v;u++){const p=f[u],m=r[p.materialIndex],M=Math.max(p.start,g.start),S=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let b=M,R=S;b<R;b+=3){const x=b,C=b+1,A=b+2;s=Sa(this,m,e,i,c,d,h,x,C,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const u=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let p=u,m=v;p<m;p+=3){const M=p,S=p+1,b=p+2;s=Sa(this,r,e,i,c,d,h,M,S,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function lm(n,e,t,i,s,a,r,l){let o;if(e.side===Vt?o=i.intersectTriangle(r,a,s,!0,l):o=i.intersectTriangle(s,a,r,e.side===tn,l),o===null)return null;wa.copy(l),wa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(wa);return c<t.near||c>t.far?null:{distance:c,point:wa.clone(),object:n}}function Sa(n,e,t,i,s,a,r,l,o,c){n.getVertexPosition(l,_a),n.getVertexPosition(o,ya),n.getVertexPosition(c,ba);const d=lm(n,e,t,i,_a,ya,ba,Tc);if(d){const h=new O;yi.getBarycoord(Tc,_a,ya,ba,h),s&&(d.uv=yi.getInterpolatedAttribute(s,l,o,c,h,new Ze)),a&&(d.uv1=yi.getInterpolatedAttribute(a,l,o,c,h,new Ze)),r&&(d.normal=yi.getInterpolatedAttribute(r,l,o,c,h,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:l,b:o,c,normal:new O,materialIndex:0};yi.getNormal(_a,ya,ba,f.normal),d.face=f,d.barycoord=h}return d}class ve extends jt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const l=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const o=[],c=[],d=[],h=[];let f=0,g=0;u("z","y","x",-1,-1,i,t,e,r,a,0),u("z","y","x",1,-1,i,t,-e,r,a,1),u("x","z","y",1,1,e,i,t,s,r,2),u("x","z","y",1,-1,e,i,-t,s,r,3),u("x","y","z",1,-1,e,t,i,s,a,4),u("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(o),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(h,2));function u(v,p,m,M,S,b,R,x,C,A,_){const y=b/C,P=R/A,N=b/2,$=R/2,L=x/2,W=C+1,F=A+1;let ae=0,I=0;const ne=new O;for(let de=0;de<F;de++){const he=de*P-$;for(let Pe=0;Pe<W;Pe++){const Oe=Pe*y-N;ne[v]=Oe*M,ne[p]=he*S,ne[m]=L,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[p]=0,ne[m]=x>0?1:-1,d.push(ne.x,ne.y,ne.z),h.push(Pe/C),h.push(1-de/A),ae+=1}}for(let de=0;de<A;de++)for(let he=0;he<C;he++){const Pe=f+he+W*de,Oe=f+he+W*(de+1),Q=f+(he+1)+W*(de+1),oe=f+(he+1)+W*de;o.push(Pe,Oe,oe),o.push(Oe,Q,oe),I+=6}l.addGroup(g,I,_),g+=I,f+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ve(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function zt(n){const e={};for(let t=0;t<n.length;t++){const i=gs(n[t]);for(const s in i)e[s]=i[s]}return e}function cm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function iu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const dm={clone:gs,merge:zt};var um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class nu extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new O,Rc=new Ze,Cc=new Ze;class Gt extends nu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Cc),t.subVectors(Cc,Rc)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const o=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/o,t-=r.offsetY*i/c,s*=r.width/o,i*=r.height/c}const l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Yn=-90,Kn=1;class fm extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gt(Yn,Kn,e,t);s.layers=this.layers,this.add(s);const a=new Gt(Yn,Kn,e,t);a.layers=this.layers,this.add(a);const r=new Gt(Yn,Kn,e,t);r.layers=this.layers,this.add(r);const l=new Gt(Yn,Kn,e,t);l.layers=this.layers,this.add(l);const o=new Gt(Yn,Kn,e,t);o.layers=this.layers,this.add(o);const c=new Gt(Yn,Kn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,l,o]=t;for(const c of t)this.remove(c);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,l,o,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,l),e.setRenderTarget(i,3,s),e.render(t,o),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(h,f,g),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}}class su extends qt{constructor(e,t,i,s,a,r,l,o,c,d){e=e!==void 0?e:[],t=t!==void 0?t:us,super(e,t,i,s,a,r,l,o,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pm extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new su(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),a=new nn({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Qi});a.uniforms.tEquirect.value=t;const r=new Y(s,a),l=t.minFilter;return t.minFilter===xn&&(t.minFilter=Mi),new fm(1,10,this).update(e,r),t.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class Xa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new Xa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ya extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ir=new O,mm=new O,gm=new We;class mn{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ir.subVectors(i,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ir),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||gm.getNormalMatrix(e),s=this.coplanarPoint(Ir).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const un=new ja,Ma=new O;class dl{constructor(e=new mn,t=new mn,i=new mn,s=new mn,a=new mn,r=new mn){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(a),l[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi){const i=this.planes,s=e.elements,a=s[0],r=s[1],l=s[2],o=s[3],c=s[4],d=s[5],h=s[6],f=s[7],g=s[8],u=s[9],v=s[10],p=s[11],m=s[12],M=s[13],S=s[14],b=s[15];if(i[0].setComponents(o-a,f-c,p-g,b-m).normalize(),i[1].setComponents(o+a,f+c,p+g,b+m).normalize(),i[2].setComponents(o+r,f+d,p+u,b+M).normalize(),i[3].setComponents(o-r,f-d,p-u,b-M).normalize(),i[4].setComponents(o-l,f-h,p-v,b-S).normalize(),t===Oi)i[5].setComponents(o+l,f+h,p+v,b+S).normalize();else if(t===za)i[5].setComponents(l,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(un)}intersectsSprite(e){return un.center.set(0,0,0),un.radius=.7071067811865476,un.applyMatrix4(e.matrixWorld),this.intersectsSphere(un)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ul extends bs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Pc=new gt,$o=new ll,Ea=new ja,Aa=new O;class au extends Lt{constructor(e=new jt,t=new ul){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=a,e.ray.intersectsSphere(Ea)===!1)return;Pc.copy(s).invert(),$o.copy(e.ray).applyMatrix4(Pc);const l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let u=f,v=g;u<v;u++){const p=c.getX(u);Aa.fromBufferAttribute(h,p),kc(Aa,p,o,s,e,t,this)}}else{const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let u=f,v=g;u<v;u++)Aa.fromBufferAttribute(h,u),kc(Aa,u,o,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}}function kc(n,e,t,i,s,a,r){const l=$o.distanceSqToPoint(n);if(l<t){const o=new O;$o.closestPointToPoint(n,o),o.applyMatrix4(i);const c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Dt extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ha extends qt{constructor(e,t,i,s,a,r,l,o,c){super(e,t,i,s,a,r,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ru extends qt{constructor(e,t,i,s,a,r,l,o,c,d=as){if(d!==as&&d!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===as&&(i=En),i===void 0&&d===ps&&(i=fs),super(null,s,a,r,l,o,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:xi,this.minFilter=o!==void 0?o:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class wn extends jt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],l=[],o=[],c=new O,d=new Ze;r.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const g=i+h/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),r.push(c.x,c.y,c.z),l.push(0,0,1),d.x=(r[f]/e+1)/2,d.y=(r[f+1]/e+1)/2,o.push(d.x,d.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tt extends jt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:l,thetaLength:o};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],f=[],g=[];let u=0;const v=[],p=i/2;let m=0;M(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(g,2));function M(){const b=new O,R=new O;let x=0;const C=(t-e)/i;for(let A=0;A<=a;A++){const _=[],y=A/a,P=y*(t-e)+e;for(let N=0;N<=s;N++){const $=N/s,L=$*o+l,W=Math.sin(L),F=Math.cos(L);R.x=P*W,R.y=-y*i+p,R.z=P*F,h.push(R.x,R.y,R.z),b.set(W,C,F).normalize(),f.push(b.x,b.y,b.z),g.push($,1-y),_.push(u++)}v.push(_)}for(let A=0;A<s;A++)for(let _=0;_<a;_++){const y=v[_][A],P=v[_+1][A],N=v[_+1][A+1],$=v[_][A+1];(e>0||_!==0)&&(d.push(y,P,$),x+=3),(t>0||_!==a-1)&&(d.push(P,N,$),x+=3)}c.addGroup(m,x,0),m+=x}function S(b){const R=u,x=new Ze,C=new O;let A=0;const _=b===!0?e:t,y=b===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*y,0),f.push(0,y,0),g.push(.5,.5),u++;const P=u;for(let N=0;N<=s;N++){const L=N/s*o+l,W=Math.cos(L),F=Math.sin(L);C.x=_*F,C.y=p*y,C.z=_*W,h.push(C.x,C.y,C.z),f.push(0,y,0),x.x=W*.5+.5,x.y=F*.5*y+.5,g.push(x.x,x.y),u++}for(let N=0;N<s;N++){const $=R+N,L=P+N;b===!0?d.push(L,L+1,$):d.push(L+1,L,$),A+=3}c.addGroup(m,A,b===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $s extends tt{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,l=Math.PI*2){super(0,e,t,i,s,a,r,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l}}static fromJSON(e){return new $s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ka extends jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];l(s),c(i),d(),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(a.slice(),3)),this.setAttribute("uv",new xt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){const S=new O,b=new O,R=new O;for(let x=0;x<t.length;x+=3)g(t[x+0],S),g(t[x+1],b),g(t[x+2],R),o(S,b,R,M)}function o(M,S,b,R){const x=R+1,C=[];for(let A=0;A<=x;A++){C[A]=[];const _=M.clone().lerp(b,A/x),y=S.clone().lerp(b,A/x),P=x-A;for(let N=0;N<=P;N++)N===0&&A===x?C[A][N]=_:C[A][N]=_.clone().lerp(y,N/P)}for(let A=0;A<x;A++)for(let _=0;_<2*(x-A)-1;_++){const y=Math.floor(_/2);_%2===0?(f(C[A][y+1]),f(C[A+1][y]),f(C[A][y])):(f(C[A][y+1]),f(C[A+1][y+1]),f(C[A+1][y]))}}function c(M){const S=new O;for(let b=0;b<a.length;b+=3)S.x=a[b+0],S.y=a[b+1],S.z=a[b+2],S.normalize().multiplyScalar(M),a[b+0]=S.x,a[b+1]=S.y,a[b+2]=S.z}function d(){const M=new O;for(let S=0;S<a.length;S+=3){M.x=a[S+0],M.y=a[S+1],M.z=a[S+2];const b=p(M)/2/Math.PI+.5,R=m(M)/Math.PI+.5;r.push(b,1-R)}u(),h()}function h(){for(let M=0;M<r.length;M+=6){const S=r[M+0],b=r[M+2],R=r[M+4],x=Math.max(S,b,R),C=Math.min(S,b,R);x>.9&&C<.1&&(S<.2&&(r[M+0]+=1),b<.2&&(r[M+2]+=1),R<.2&&(r[M+4]+=1))}}function f(M){a.push(M.x,M.y,M.z)}function g(M,S){const b=M*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function u(){const M=new O,S=new O,b=new O,R=new O,x=new Ze,C=new Ze,A=new Ze;for(let _=0,y=0;_<a.length;_+=9,y+=6){M.set(a[_+0],a[_+1],a[_+2]),S.set(a[_+3],a[_+4],a[_+5]),b.set(a[_+6],a[_+7],a[_+8]),x.set(r[y+0],r[y+1]),C.set(r[y+2],r[y+3]),A.set(r[y+4],r[y+5]),R.copy(M).add(S).add(b).divideScalar(3);const P=p(R);v(x,y+0,M,P),v(C,y+2,S,P),v(A,y+4,b,P)}}function v(M,S,b,R){R<0&&M.x===1&&(r[S]=M.x-1),b.x===0&&b.z===0&&(r[S]=R/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.vertices,e.indices,e.radius,e.details)}}class hl extends Ka{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new hl(e.radius,e.detail)}}class fl extends Ka{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fl(e.radius,e.detail)}}class hi extends jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,d=o+1,h=e/l,f=t/o,g=[],u=[],v=[],p=[];for(let m=0;m<d;m++){const M=m*f-r;for(let S=0;S<c;S++){const b=S*h-a;u.push(b,-M,0),v.push(0,0,1),p.push(S/l),p.push(1-m/o)}}for(let m=0;m<o;m++)for(let M=0;M<l;M++){const S=M+c*m,b=M+c*(m+1),R=M+1+c*(m+1),x=M+1+c*m;g.push(S,b,x),g.push(b,R,x)}this.setIndex(g),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bi extends jt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const o=Math.min(r+l,Math.PI);let c=0;const d=[],h=new O,f=new O,g=[],u=[],v=[],p=[];for(let m=0;m<=i;m++){const M=[],S=m/i;let b=0;m===0&&r===0?b=.5/t:m===i&&o===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){const x=R/t;h.x=-e*Math.cos(s+x*a)*Math.sin(r+S*l),h.y=e*Math.cos(r+S*l),h.z=e*Math.sin(s+x*a)*Math.sin(r+S*l),u.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),p.push(x+b,1-S),M.push(c++)}d.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){const S=d[m][M+1],b=d[m][M],R=d[m+1][M],x=d[m+1][M+1];(m!==0||r>0)&&g.push(S,b,x),(m!==i-1||o<Math.PI)&&g.push(b,R,x)}this.setIndex(g),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tn extends jt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const r=[],l=[],o=[],c=[],d=new O,h=new O,f=new O;for(let g=0;g<=i;g++)for(let u=0;u<=s;u++){const v=u/s*a,p=g/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),l.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(h,d).normalize(),o.push(f.x,f.y,f.z),c.push(u/s),c.push(g/i)}for(let g=1;g<=i;g++)for(let u=1;u<=s;u++){const v=(s+1)*g+u-1,p=(s+1)*(g-1)+u-1,m=(s+1)*(g-1)+u,M=(s+1)*g+u;r.push(v,p,M),r.push(p,m,M)}this.setIndex(r),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ue extends bs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xd,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vm extends bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _m extends bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class pl extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ml extends pl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Dr=new gt,Lc=new O,Ic=new O;class ou{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Lc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lc),Ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ic),t.updateMatrixWorld(),Dr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Dc=new gt,Ls=new O,Ur=new O;class ym extends ou{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ls),Ur.copy(i.position),Ur.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ur),i.updateMatrixWorld(),s.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Dc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc)}}class Ja extends pl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class lu extends nu{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,l-=d*this.view.offsetY,o=l-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,l,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bm extends ou{constructor(){super(new lu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sn extends pl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new bm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class xm extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Uc=new gt;class wm{constructor(e,t,i=0,s=1/0){this.ray=new ll(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uc),this}intersectObject(e,t=!0,i=[]){return Ho(e,this,i,t),i.sort(Nc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Ho(e[s],this,i,t);return i.sort(Nc),i}}function Nc(n,e){return n.distance-e.distance}function Ho(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,l=a.length;r<l;r++)Ho(a[r],e,t,!0)}}function Oc(n,e,t,i){const s=Sm(i);switch(t){case $d:return n*e;case Gd:return n*e;case Vd:return n*e*2;case qd:return n*e/s.components*s.byteLength;case sl:return n*e/s.components*s.byteLength;case Wd:return n*e*2/s.components*s.byteLength;case al:return n*e*2/s.components*s.byteLength;case Hd:return n*e*3/s.components*s.byteLength;case bi:return n*e*4/s.components*s.byteLength;case rl:return n*e*4/s.components*s.byteLength;case Pa:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case La:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case go:case _o:return Math.max(n,16)*Math.max(e,8)/4;case mo:case vo:return Math.max(n,8)*Math.max(e,8)/2;case yo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case To:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Da:case No:case Oo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jd:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bo:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sm(n){switch(n){case zi:case Fd:return{byteLength:1,components:1};case js:case Bd:case Ks:return{byteLength:2,components:1};case il:case nl:return{byteLength:2,components:4};case En:case tl:case Ni:return{byteLength:4,components:1};case zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cu(){let n=null,e=!1,t=null,i=null;function s(a,r){t(a,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Mm(n){const e=new WeakMap;function t(l,o){const c=l.array,d=l.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(o,f),n.bufferData(o,c,d),l.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,o,c){const d=o.array,h=o.updateRanges;if(n.bindBuffer(c,l),h.length===0)n.bufferSubData(c,0,d);else{h.sort((g,u)=>g.start-u.start);let f=0;for(let g=1;g<h.length;g++){const u=h[f],v=h[g];v.start<=u.start+u.count+1?u.count=Math.max(u.count,v.start+v.count-u.start):(++f,h[f]=v)}h.length=f+1;for(let g=0,u=h.length;g<u;g++){const v=h[g];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const o=e.get(l);o&&(n.deleteBuffer(o.buffer),e.delete(l))}function r(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,t(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,o),c.version=l.version}}return{get:s,remove:a,update:r}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Sg=`struct PhysicalMaterial {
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
}`,Mg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Lv=`#define DISTANCE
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
}`,Iv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Bv=`uniform vec3 diffuse;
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
}`,zv=`#define LAMBERT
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
}`,$v=`#define LAMBERT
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
}`,Hv=`#define MATCAP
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
}`,Gv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,qv=`#define NORMAL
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
}`,Wv=`#define PHONG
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
}`,jv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,Kv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,Zv=`uniform float size;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,t0=`uniform vec3 color;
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
}`,i0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Em,alphahash_pars_fragment:Am,alphamap_fragment:Tm,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:km,aomap_pars_fragment:Lm,batching_pars_vertex:Im,batching_vertex:Dm,begin_vertex:Um,beginnormal_vertex:Nm,bsdfs:Om,iridescence_fragment:Fm,bumpmap_pars_fragment:Bm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:qm,color_pars_vertex:Wm,color_vertex:jm,common:Xm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:Km,displacementmap_pars_vertex:Jm,displacementmap_vertex:Zm,emissivemap_fragment:Qm,emissivemap_pars_fragment:eg,colorspace_fragment:tg,colorspace_pars_fragment:ig,envmap_fragment:ng,envmap_common_pars_fragment:sg,envmap_pars_fragment:ag,envmap_pars_vertex:rg,envmap_physical_pars_fragment:vg,envmap_vertex:og,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:dg,fog_pars_fragment:ug,gradientmap_pars_fragment:hg,lightmap_pars_fragment:fg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:_g,lights_toon_pars_fragment:yg,lights_phong_fragment:bg,lights_phong_pars_fragment:xg,lights_physical_fragment:wg,lights_physical_pars_fragment:Sg,lights_fragment_begin:Mg,lights_fragment_maps:Eg,lights_fragment_end:Ag,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:kg,map_pars_fragment:Lg,map_particle_fragment:Ig,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Og,morphcolor_vertex:Fg,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:$g,normal_fragment_begin:Hg,normal_fragment_maps:Gg,normal_pars_fragment:Vg,normal_pars_vertex:qg,normal_vertex:Wg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Jg,opaque_fragment:Zg,packing:Qg,premultiplied_alpha_fragment:ev,project_vertex:tv,dithering_fragment:iv,dithering_pars_fragment:nv,roughnessmap_fragment:sv,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:rv,shadowmap_pars_vertex:ov,shadowmap_vertex:lv,shadowmask_pars_fragment:cv,skinbase_vertex:dv,skinning_pars_vertex:uv,skinning_vertex:hv,skinnormal_vertex:fv,specularmap_fragment:pv,specularmap_pars_fragment:mv,tonemapping_fragment:gv,tonemapping_pars_fragment:vv,transmission_fragment:_v,transmission_pars_fragment:yv,uv_pars_fragment:bv,uv_pars_vertex:xv,uv_vertex:wv,worldpos_vertex:Sv,background_vert:Mv,background_frag:Ev,backgroundCube_vert:Av,backgroundCube_frag:Tv,cube_vert:Rv,cube_frag:Cv,depth_vert:Pv,depth_frag:kv,distanceRGBA_vert:Lv,distanceRGBA_frag:Iv,equirect_vert:Dv,equirect_frag:Uv,linedashed_vert:Nv,linedashed_frag:Ov,meshbasic_vert:Fv,meshbasic_frag:Bv,meshlambert_vert:zv,meshlambert_frag:$v,meshmatcap_vert:Hv,meshmatcap_frag:Gv,meshnormal_vert:Vv,meshnormal_frag:qv,meshphong_vert:Wv,meshphong_frag:jv,meshphysical_vert:Xv,meshphysical_frag:Yv,meshtoon_vert:Kv,meshtoon_frag:Jv,points_vert:Zv,points_frag:Qv,shadow_vert:e0,shadow_frag:t0,sprite_vert:i0,sprite_frag:n0},pe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Si={basic:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:zt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:zt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:zt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:zt([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:zt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:zt([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:zt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:zt([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:zt([pe.common,pe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:zt([pe.lights,pe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Si.physical={uniforms:zt([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Ta={r:0,b:0,g:0},hn=new Ei,s0=new gt;function a0(n,e,t,i,s,a,r){const l=new Ce(0);let o=a===!0?0:1,c,d,h=null,f=0,g=null;function u(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?t:e).get(b)),b}function v(S){let b=!1;const R=u(S);R===null?m(l,o):R&&R.isColor&&(m(R,1),b=!0);const x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(S,b){const R=u(b);R&&(R.isCubeTexture||R.mapping===Wa)?(d===void 0&&(d=new Y(new ve(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:gs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(x,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),hn.copy(b.backgroundRotation),hn.x*=-1,hn.y*=-1,hn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(hn.y*=-1,hn.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(hn)),d.material.toneMapped=ot.getTransfer(R.colorSpace)!==ut,(h!==R||f!==R.version||g!==n.toneMapping)&&(d.material.needsUpdate=!0,h=R,f=R.version,g=n.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Y(new hi(2,2),new nn({name:"BackgroundMaterial",uniforms:gs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ot.getTransfer(R.colorSpace)!==ut,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,h=R,f=R.version,g=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,b){S.getRGB(Ta,iu(n)),i.buffers.color.setClear(Ta.r,Ta.g,Ta.b,b,r)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return l},setClearColor:function(S,b=1){l.set(S),o=b,m(l,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(l,o)},render:v,addToRenderList:p,dispose:M}}function r0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let a=s,r=!1;function l(y,P,N,$,L){let W=!1;const F=h($,N,P);a!==F&&(a=F,c(a.object)),W=g(y,$,N,L),W&&u(y,$,N,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,b(y,P,N,$),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function o(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function d(y){return n.deleteVertexArray(y)}function h(y,P,N){const $=N.wireframe===!0;let L=i[y.id];L===void 0&&(L={},i[y.id]=L);let W=L[P.id];W===void 0&&(W={},L[P.id]=W);let F=W[$];return F===void 0&&(F=f(o()),W[$]=F),F}function f(y){const P=[],N=[],$=[];for(let L=0;L<t;L++)P[L]=0,N[L]=0,$[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:$,object:y,attributes:{},index:null}}function g(y,P,N,$){const L=a.attributes,W=P.attributes;let F=0;const ae=N.getAttributes();for(const I in ae)if(ae[I].location>=0){const de=L[I];let he=W[I];if(he===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),de===void 0||de.attribute!==he||he&&de.data!==he.data)return!0;F++}return a.attributesNum!==F||a.index!==$}function u(y,P,N,$){const L={},W=P.attributes;let F=0;const ae=N.getAttributes();for(const I in ae)if(ae[I].location>=0){let de=W[I];de===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(de=y.instanceColor));const he={};he.attribute=de,de&&de.data&&(he.data=de.data),L[I]=he,F++}a.attributes=L,a.attributesNum=F,a.index=$}function v(){const y=a.newAttributes;for(let P=0,N=y.length;P<N;P++)y[P]=0}function p(y){m(y,0)}function m(y,P){const N=a.newAttributes,$=a.enabledAttributes,L=a.attributeDivisors;N[y]=1,$[y]===0&&(n.enableVertexAttribArray(y),$[y]=1),L[y]!==P&&(n.vertexAttribDivisor(y,P),L[y]=P)}function M(){const y=a.newAttributes,P=a.enabledAttributes;for(let N=0,$=P.length;N<$;N++)P[N]!==y[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function S(y,P,N,$,L,W,F){F===!0?n.vertexAttribIPointer(y,P,N,L,W):n.vertexAttribPointer(y,P,N,$,L,W)}function b(y,P,N,$){v();const L=$.attributes,W=N.getAttributes(),F=P.defaultAttributeValues;for(const ae in W){const I=W[ae];if(I.location>=0){let ne=L[ae];if(ne===void 0&&(ae==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),ae==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){const de=ne.normalized,he=ne.itemSize,Pe=e.get(ne);if(Pe===void 0)continue;const Oe=Pe.buffer,Q=Pe.type,oe=Pe.bytesPerElement,ee=Q===n.INT||Q===n.UNSIGNED_INT||ne.gpuType===tl;if(ne.isInterleavedBufferAttribute){const V=ne.data,te=V.stride,ue=ne.offset;if(V.isInstancedInterleavedBuffer){for(let be=0;be<I.locationSize;be++)m(I.location+be,V.meshPerAttribute);y.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let be=0;be<I.locationSize;be++)p(I.location+be);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let be=0;be<I.locationSize;be++)S(I.location+be,he/I.locationSize,Q,de,te*oe,(ue+he/I.locationSize*be)*oe,ee)}else{if(ne.isInstancedBufferAttribute){for(let V=0;V<I.locationSize;V++)m(I.location+V,ne.meshPerAttribute);y.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let V=0;V<I.locationSize;V++)p(I.location+V);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let V=0;V<I.locationSize;V++)S(I.location+V,he/I.locationSize,Q,de,he*oe,he/I.locationSize*V*oe,ee)}}else if(F!==void 0){const de=F[ae];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(I.location,de);break;case 3:n.vertexAttrib3fv(I.location,de);break;case 4:n.vertexAttrib4fv(I.location,de);break;default:n.vertexAttrib1fv(I.location,de)}}}}M()}function R(){A();for(const y in i){const P=i[y];for(const N in P){const $=P[N];for(const L in $)d($[L].object),delete $[L];delete P[N]}delete i[y]}}function x(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const N in P){const $=P[N];for(const L in $)d($[L].object),delete $[L];delete P[N]}delete i[y.id]}function C(y){for(const P in i){const N=i[P];if(N[y.id]===void 0)continue;const $=N[y.id];for(const L in $)d($[L].object),delete $[L];delete N[y.id]}}function A(){_(),r=!0,a!==s&&(a=s,c(a.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:_,dispose:R,releaseStatesOfGeometry:x,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function o0(n,e,t){let i;function s(c){i=c}function a(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),t.update(d,i,h))}function l(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let g=0;for(let u=0;u<h;u++)g+=d[u];t.update(g,i,1)}function o(c,d,h,f){if(h===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<c.length;u++)r(c[u],d[u],f[u]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let u=0;for(let v=0;v<h;v++)u+=d[v]*f[v];t.update(u,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=l,this.renderMultiDrawInstances=o}function l0(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==bi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){const A=C===Ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==zi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ni&&!A)}function o(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=o(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=u>0,x=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:R,maxSamples:x}}function c0(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new mn,l=new We,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const g=h.length!==0||f||i!==0||s;return s=f,i=h.length,g},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,g){const u=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||u===null||u.length===0||a&&!p)a?d(null):c();else{const M=a?0:i,S=M*4;let b=m.clippingState||null;o.value=b,b=d(u,f,S,g);for(let R=0;R!==S;++R)b[R]=t[R];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,g,u){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=o.value,u!==!0||p===null){const m=g+v*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,b=g;S!==v;++S,b+=4)r.copy(h[S]).applyMatrix4(M,l),r.normal.toArray(p,b),p[b+3]=r.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function d0(n){let e=new WeakMap;function t(r,l){return l===ho?r.mapping=us:l===fo&&(r.mapping=hs),r}function i(r){if(r&&r.isTexture){const l=r.mapping;if(l===ho||l===fo)if(e.has(r)){const o=e.get(r).texture;return t(o,r.mapping)}else{const o=r.image;if(o&&o.height>0){const c=new pm(o.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const l=r.target;l.removeEventListener("dispose",s);const o=e.get(l);o!==void 0&&(e.delete(l),o.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const is=4,Fc=[.125,.215,.35,.446,.526,.582],yn=20,Nr=new lu,Bc=new Ce;let Or=null,Fr=0,Br=0,zr=!1;const gn=(1+Math.sqrt(5))/2,Jn=1/gn,zc=[new O(-gn,Jn,0),new O(gn,Jn,0),new O(-Jn,0,gn),new O(Jn,0,gn),new O(0,gn,-Jn),new O(0,gn,Jn),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class Go{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Or=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Br=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Or,Fr,Br),this._renderer.xr.enabled=zr,e.scissorTest=!1,Ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Or=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Br=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Ks,format:bi,colorSpace:ms,depthBuffer:!1},s=$c(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u0(a)),this._blurMaterial=h0(a,e,t)}return s}_compileMaterial(e){const t=new Y(this._lodPlanes[0],e);this._renderer.compile(t,Nr)}_sceneToCubeUV(e,t,i,s){const l=new Gt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Bc),d.toneMapping=en,d.autoClear=!1;const g=new Et({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),u=new Y(new ve,g);let v=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,v=!0):(g.color.copy(Bc),v=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(l.up.set(0,o[m],0),l.lookAt(c[m],0,0)):M===1?(l.up.set(0,0,o[m]),l.lookAt(0,c[m],0)):(l.up.set(0,o[m],0),l.lookAt(0,0,c[m]));const S=this._cubeSize;Ra(s,M*S,m>2?S:0,S,S),d.setRenderTarget(s),v&&d.render(u,l),d.render(e,l)}u.geometry.dispose(),u.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===us||e.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new Y(this._lodPlanes[0],a),l=a.uniforms;l.envMap.value=e;const o=this._cubeSize;Ra(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(r,Nr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),l=zc[(s-a-1)%zc.length];this._blur(e,a-1,a,r,l)}t.autoClear=i}_blur(e,t,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",a),this._halfBlur(r,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,r,l){const o=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Y(this._lodPlanes[s],c),f=c.uniforms,g=this._sizeLods[i]-1,u=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*yn-1),v=a/u,p=isFinite(a)?1+Math.floor(d*v):yn;p>yn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${yn}`);const m=[];let M=0;for(let C=0;C<yn;++C){const A=C/v,_=Math.exp(-A*A/2);m.push(_),C===0?M+=_:C<p&&(M+=2*_)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:S}=this;f.dTheta.value=u,f.mipInt.value=S-i;const b=this._sizeLods[s],R=3*b*(s>S-is?s-S+is:0),x=4*(this._cubeSize-b);Ra(t,R,x,3*b,2*b),o.setRenderTarget(t),o.render(h,Nr)}}function u0(n){const e=[],t=[],i=[];let s=n;const a=n-is+1+Fc.length;for(let r=0;r<a;r++){const l=Math.pow(2,s);t.push(l);let o=1/l;r>n-is?o=Fc[r-n+is-1]:r===0&&(o=0),i.push(o);const c=1/(l-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],g=6,u=6,v=3,p=2,m=1,M=new Float32Array(v*u*g),S=new Float32Array(p*u*g),b=new Float32Array(m*u*g);for(let x=0;x<g;x++){const C=x%3*2/3-1,A=x>2?0:-1,_=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];M.set(_,v*u*x),S.set(f,p*u*x);const y=[x,x,x,x,x,x];b.set(y,m*u*x)}const R=new jt;R.setAttribute("position",new ui(M,v)),R.setAttribute("uv",new ui(S,p)),R.setAttribute("faceIndex",new ui(b,m)),e.push(R),s>is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $c(n,e,t){const i=new An(n,e,t);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ra(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function h0(n,e,t){const i=new Float32Array(yn),s=new O(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:yn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Hc(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Gc(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function f0(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const o=l.mapping,c=o===ho||o===fo,d=o===us||o===hs;if(c||d){let h=e.get(l);const f=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new Go(n)),h=c?t.fromEquirectangular(l,h):t.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),h.texture;if(h!==void 0)return h.texture;{const g=l.image;return c&&g&&g.height>0||d&&g&&s(g)?(t===null&&(t=new Go(n)),h=c?t.fromEquirectangular(l):t.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),l.addEventListener("dispose",a),h.texture):null}}}return l}function s(l){let o=0;const c=6;for(let d=0;d<c;d++)l[d]!==void 0&&o++;return o===c}function a(l){const o=l.target;o.removeEventListener("dispose",a);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function p0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&es("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function m0(n,e,t,i){const s={},a=new WeakMap;function r(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const u in f.attributes)e.remove(f.attributes[u]);f.removeEventListener("dispose",r),delete s[f.id];const g=a.get(f);g&&(e.remove(g),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(h,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function o(h){const f=h.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER)}function c(h){const f=[],g=h.index,u=h.attributes.position;let v=0;if(g!==null){const M=g.array;v=g.version;for(let S=0,b=M.length;S<b;S+=3){const R=M[S+0],x=M[S+1],C=M[S+2];f.push(R,x,x,C,C,R)}}else if(u!==void 0){const M=u.array;v=u.version;for(let S=0,b=M.length/3-1;S<b;S+=3){const R=S+0,x=S+1,C=S+2;f.push(R,x,x,C,C,R)}}else return;const p=new(Kd(f)?tu:eu)(f,1);p.version=v;const m=a.get(h);m&&e.remove(m),a.set(h,p)}function d(h){const f=a.get(h);if(f){const g=h.index;g!==null&&f.version<g.version&&c(h)}else c(h);return a.get(h)}return{get:l,update:o,getWireframeAttribute:d}}function g0(n,e,t){let i;function s(f){i=f}let a,r;function l(f){a=f.type,r=f.bytesPerElement}function o(f,g){n.drawElements(i,g,a,f*r),t.update(g,i,1)}function c(f,g,u){u!==0&&(n.drawElementsInstanced(i,g,a,f*r,u),t.update(g,i,u))}function d(f,g,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,f,0,u);let p=0;for(let m=0;m<u;m++)p+=g[m];t.update(p,i,1)}function h(f,g,u,v){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/r,g[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,g,0,a,f,0,v,0,u);let m=0;for(let M=0;M<u;M++)m+=g[M]*v[M];t.update(m,i,1)}}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function v0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,l){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=l*(a/3);break;case n.LINES:t.lines+=l*(a/2);break;case n.LINE_STRIP:t.lines+=l*(a-1);break;case n.LINE_LOOP:t.lines+=l*a;break;case n.POINTS:t.points+=l*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _0(n,e,t){const i=new WeakMap,s=new ht;function a(r,l,o){const c=r.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(l);if(f===void 0||f.count!==h){let _=function(){C.dispose(),i.delete(l),l.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();const g=l.morphAttributes.position!==void 0,u=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let S=0;g===!0&&(S=1),u===!0&&(S=2),v===!0&&(S=3);let b=l.attributes.position.count*S,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const x=new Float32Array(b*R*4*h),C=new Zd(x,b,R,h);C.type=Ni,C.needsUpdate=!0;const A=S*4;for(let y=0;y<h;y++){const P=p[y],N=m[y],$=M[y],L=b*R*4*y;for(let W=0;W<P.count;W++){const F=W*A;g===!0&&(s.fromBufferAttribute(P,W),x[L+F+0]=s.x,x[L+F+1]=s.y,x[L+F+2]=s.z,x[L+F+3]=0),u===!0&&(s.fromBufferAttribute(N,W),x[L+F+4]=s.x,x[L+F+5]=s.y,x[L+F+6]=s.z,x[L+F+7]=0),v===!0&&(s.fromBufferAttribute($,W),x[L+F+8]=s.x,x[L+F+9]=s.y,x[L+F+10]=s.z,x[L+F+11]=$.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Ze(b,R)},i.set(l,f),l.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const u=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(n,"morphTargetBaseInfluence",u),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function y0(n,e,t,i){let s=new WeakMap;function a(o){const c=i.render.frame,d=o.geometry,h=e.get(o,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),s.get(o)!==c&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){const f=o.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function r(){s=new WeakMap}function l(o){const c=o.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}const du=new qt,Vc=new ru(1,1),uu=new Zd,hu=new Zp,fu=new su,qc=[],Wc=[],jc=new Float32Array(16),Xc=new Float32Array(9),Yc=new Float32Array(4);function xs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=qc[s];if(a===void 0&&(a=new Float32Array(s),qc[s]=a),e!==0){i.toArray(a,0);for(let r=1,l=0;r!==e;++r)l+=t,n[r].toArray(a,l)}return a}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Za(n,e){let t=Wc[e];t===void 0&&(t=new Int32Array(e),Wc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function b0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function x0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function w0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function S0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function M0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,i))return;Yc.set(i),n.uniformMatrix2fv(this.addr,!1,Yc),Tt(t,i)}}function E0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,i))return;Xc.set(i),n.uniformMatrix3fv(this.addr,!1,Xc),Tt(t,i)}}function A0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,i))return;jc.set(i),n.uniformMatrix4fv(this.addr,!1,jc),Tt(t,i)}}function T0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function R0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function C0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function P0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function k0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function L0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function I0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function D0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function U0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Vc.compareFunction=Yd,a=Vc):a=du,t.setTexture2D(e||a,s)}function N0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hu,s)}function O0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||fu,s)}function F0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||uu,s)}function B0(n){switch(n){case 5126:return b0;case 35664:return x0;case 35665:return w0;case 35666:return S0;case 35674:return M0;case 35675:return E0;case 35676:return A0;case 5124:case 35670:return T0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return k0;case 36294:return L0;case 36295:return I0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return F0}}function z0(n,e){n.uniform1fv(this.addr,e)}function $0(n,e){const t=xs(e,this.size,2);n.uniform2fv(this.addr,t)}function H0(n,e){const t=xs(e,this.size,3);n.uniform3fv(this.addr,t)}function G0(n,e){const t=xs(e,this.size,4);n.uniform4fv(this.addr,t)}function V0(n,e){const t=xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function q0(n,e){const t=xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function W0(n,e){const t=xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j0(n,e){n.uniform1iv(this.addr,e)}function X0(n,e){n.uniform2iv(this.addr,e)}function Y0(n,e){n.uniform3iv(this.addr,e)}function K0(n,e){n.uniform4iv(this.addr,e)}function J0(n,e){n.uniform1uiv(this.addr,e)}function Z0(n,e){n.uniform2uiv(this.addr,e)}function Q0(n,e){n.uniform3uiv(this.addr,e)}function e_(n,e){n.uniform4uiv(this.addr,e)}function t_(n,e,t){const i=this.cache,s=e.length,a=Za(t,s);At(i,a)||(n.uniform1iv(this.addr,a),Tt(i,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||du,a[r])}function i_(n,e,t){const i=this.cache,s=e.length,a=Za(t,s);At(i,a)||(n.uniform1iv(this.addr,a),Tt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||hu,a[r])}function n_(n,e,t){const i=this.cache,s=e.length,a=Za(t,s);At(i,a)||(n.uniform1iv(this.addr,a),Tt(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||fu,a[r])}function s_(n,e,t){const i=this.cache,s=e.length,a=Za(t,s);At(i,a)||(n.uniform1iv(this.addr,a),Tt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||uu,a[r])}function a_(n){switch(n){case 5126:return z0;case 35664:return $0;case 35665:return H0;case 35666:return G0;case 35674:return V0;case 35675:return q0;case 35676:return W0;case 5124:case 35670:return j0;case 35667:case 35671:return X0;case 35668:case 35672:return Y0;case 35669:case 35673:return K0;case 5125:return J0;case 36294:return Z0;case 36295:return Q0;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return s_}}class r_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=B0(t.type)}}class o_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}}class l_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const l=s[a];l.setValue(e,t[l.id],i)}}}const $r=/(\w+)(\])?(\[|\.)?/g;function Kc(n,e){n.seq.push(e),n.map[e.id]=e}function c_(n,e,t){const i=n.name,s=i.length;for($r.lastIndex=0;;){const a=$r.exec(i),r=$r.lastIndex;let l=a[1];const o=a[2]==="]",c=a[3];if(o&&(l=l|0),c===void 0||c==="["&&r+2===s){Kc(t,c===void 0?new r_(l,n,e):new o_(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new l_(l),Kc(t,h)),t=h}}}class Ua{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);c_(a,r,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const l=t[a],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Jc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const d_=37297;let u_=0;function h_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const l=r+1;i.push(`${l===e?">":" "} ${l}: ${t[r]}`)}return i.join(`
`)}const Zc=new We;function f_(n){ot._getMatrix(Zc,ot.workingColorSpace,n);const e=`mat3( ${Zc.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Ba:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+h_(n.getShaderSource(e),r)}else return s}function p_(n,e){const t=f_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function m_(n,e){let t;switch(e){case dp:t="Linear";break;case up:t="Reinhard";break;case hp:t="Cineon";break;case qa:t="ACESFilmic";break;case pp:t="AgX";break;case mp:t="Neutral";break;case fp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ca=new O;function g_(){ot.getLuminanceCoefficients(Ca);const n=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function __(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function y_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let l=1;a.type===n.FLOAT_MAT2&&(l=2),a.type===n.FLOAT_MAT3&&(l=3),a.type===n.FLOAT_MAT4&&(l=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:l}}return t}function Ds(n){return n!==""}function ed(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function td(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vo(n){return n.replace(b_,w_)}const x_=new Map;function w_(n,e){let t=Ye[e];if(t===void 0){const i=x_.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Vo(t)}const S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(n){return n.replace(S_,M_)}function M_(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function nd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function E_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===el?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function A_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case us:case hs:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case hs:e="ENVMAP_MODE_REFRACTION";break}return e}function R_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nd:e="ENVMAP_BLENDING_MULTIPLY";break;case lp:e="ENVMAP_BLENDING_MIX";break;case cp:e="ENVMAP_BLENDING_ADD";break}return e}function C_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function P_(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,l=t.fragmentShader;const o=E_(t),c=A_(t),d=T_(t),h=R_(t),f=C_(t),g=v_(t),u=__(a),v=s.createProgram();let p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ds).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ds).join(`
`),m.length>0&&(m+=`
`)):(p=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),m=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==en?"#define TONE_MAPPING":"",t.toneMapping!==en?Ye.tonemapping_pars_fragment:"",t.toneMapping!==en?m_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,p_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),r=Vo(r),r=ed(r,t),r=td(r,t),l=Vo(l),l=ed(l,t),l=td(l,t),r=id(r),l=id(l),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=M+p+r,b=M+m+l,R=Jc(s,s.VERTEX_SHADER,S),x=Jc(s,s.FRAGMENT_SHADER,b);s.attachShader(v,R),s.attachShader(v,x),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),$=s.getShaderInfoLog(R).trim(),L=s.getShaderInfoLog(x).trim();let W=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,x);else{const ae=Qc(s,R,"vertex"),I=Qc(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+ae+`
`+I)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):($===""||L==="")&&(F=!1);F&&(P.diagnostics={runnable:W,programLog:N,vertexShader:{log:$,prefix:p},fragmentShader:{log:L,prefix:m}})}s.deleteShader(R),s.deleteShader(x),A=new Ua(s,v),_=y_(s,v)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,d_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=x,this}let k_=0;class L_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new I_(e),t.set(e,i)),i}}class I_{constructor(e){this.id=k_++,this.code=e,this.usedTimes=0}}function D_(n,e,t,i,s,a,r){const l=new cl,o=new L_,c=new Set,d=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let g=s.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,y,P,N,$){const L=N.fog,W=$.geometry,F=_.isMeshStandardMaterial?N.environment:null,ae=(_.isMeshStandardMaterial?t:e).get(_.envMap||F),I=ae&&ae.mapping===Wa?ae.image.height:null,ne=u[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const de=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,he=de!==void 0?de.length:0;let Pe=0;W.morphAttributes.position!==void 0&&(Pe=1),W.morphAttributes.normal!==void 0&&(Pe=2),W.morphAttributes.color!==void 0&&(Pe=3);let Oe,Q,oe,ee;if(ne){const dt=Si[ne];Oe=dt.vertexShader,Q=dt.fragmentShader}else Oe=_.vertexShader,Q=_.fragmentShader,o.update(_),oe=o.getVertexShaderID(_),ee=o.getFragmentShaderID(_);const V=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),ue=$.isInstancedMesh===!0,be=$.isBatchedMesh===!0,Ge=!!_.map,De=!!_.matcap,it=!!ae,D=!!_.aoMap,_t=!!_.lightMap,Fe=!!_.bumpMap,je=!!_.normalMap,Re=!!_.displacementMap,st=!!_.emissiveMap,Ae=!!_.metalnessMap,T=!!_.roughnessMap,w=_.anisotropy>0,B=_.clearcoat>0,K=_.dispersion>0,ie=_.iridescence>0,Z=_.sheen>0,Se=_.transmission>0,fe=w&&!!_.anisotropyMap,we=B&&!!_.clearcoatMap,Ke=B&&!!_.clearcoatNormalMap,ce=B&&!!_.clearcoatRoughnessMap,xe=ie&&!!_.iridescenceMap,Ie=ie&&!!_.iridescenceThicknessMap,Be=Z&&!!_.sheenColorMap,Ee=Z&&!!_.sheenRoughnessMap,nt=!!_.specularMap,Xe=!!_.specularColorMap,pt=!!_.specularIntensityMap,z=Se&&!!_.transmissionMap,me=Se&&!!_.thicknessMap,J=!!_.gradientMap,se=!!_.alphaMap,ye=_.alphaTest>0,_e=!!_.alphaHash,Ve=!!_.extensions;let yt=en;_.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(yt=n.toneMapping);const Ut={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:Oe,fragmentShader:Q,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:be,batchingColor:be&&$._colorsTexture!==null,instancing:ue,instancingColor:ue&&$.instanceColor!==null,instancingMorph:ue&&$.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ms,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:De,envMap:it,envMapMode:it&&ae.mapping,envMapCubeUVHeight:I,aoMap:D,lightMap:_t,bumpMap:Fe,normalMap:je,displacementMap:f&&Re,emissiveMap:st,normalMapObjectSpace:je&&_.normalMapType===yp,normalMapTangentSpace:je&&_.normalMapType===Xd,metalnessMap:Ae,roughnessMap:T,anisotropy:w,anisotropyMap:fe,clearcoat:B,clearcoatMap:we,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ce,dispersion:K,iridescence:ie,iridescenceMap:xe,iridescenceThicknessMap:Ie,sheen:Z,sheenColorMap:Be,sheenRoughnessMap:Ee,specularMap:nt,specularColorMap:Xe,specularIntensityMap:pt,transmission:Se,transmissionMap:z,thicknessMap:me,gradientMap:J,opaque:_.transparent===!1&&_.blending===ss&&_.alphaToCoverage===!1,alphaMap:se,alphaTest:ye,alphaHash:_e,combine:_.combine,mapUv:Ge&&v(_.map.channel),aoMapUv:D&&v(_.aoMap.channel),lightMapUv:_t&&v(_.lightMap.channel),bumpMapUv:Fe&&v(_.bumpMap.channel),normalMapUv:je&&v(_.normalMap.channel),displacementMapUv:Re&&v(_.displacementMap.channel),emissiveMapUv:st&&v(_.emissiveMap.channel),metalnessMapUv:Ae&&v(_.metalnessMap.channel),roughnessMapUv:T&&v(_.roughnessMap.channel),anisotropyMapUv:fe&&v(_.anisotropyMap.channel),clearcoatMapUv:we&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(_.sheenRoughnessMap.channel),specularMapUv:nt&&v(_.specularMap.channel),specularColorMapUv:Xe&&v(_.specularColorMap.channel),specularIntensityMapUv:pt&&v(_.specularIntensityMap.channel),transmissionMapUv:z&&v(_.transmissionMap.channel),thicknessMapUv:me&&v(_.thicknessMap.channel),alphaMapUv:se&&v(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(je||w),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!W.attributes.uv&&(Ge||se),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:te,skinning:$.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Pe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:st&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Zt,flipSided:_.side===Vt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function m(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)y.push(P),y.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(M(y,_),S(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function M(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function S(_,y){l.disableAll(),y.supportsVertexTextures&&l.enable(0),y.instancing&&l.enable(1),y.instancingColor&&l.enable(2),y.instancingMorph&&l.enable(3),y.matcap&&l.enable(4),y.envMap&&l.enable(5),y.normalMapObjectSpace&&l.enable(6),y.normalMapTangentSpace&&l.enable(7),y.clearcoat&&l.enable(8),y.iridescence&&l.enable(9),y.alphaTest&&l.enable(10),y.vertexColors&&l.enable(11),y.vertexAlphas&&l.enable(12),y.vertexUv1s&&l.enable(13),y.vertexUv2s&&l.enable(14),y.vertexUv3s&&l.enable(15),y.vertexTangents&&l.enable(16),y.anisotropy&&l.enable(17),y.alphaHash&&l.enable(18),y.batching&&l.enable(19),y.dispersion&&l.enable(20),y.batchingColor&&l.enable(21),_.push(l.mask),l.disableAll(),y.fog&&l.enable(0),y.useFog&&l.enable(1),y.flatShading&&l.enable(2),y.logarithmicDepthBuffer&&l.enable(3),y.reverseDepthBuffer&&l.enable(4),y.skinning&&l.enable(5),y.morphTargets&&l.enable(6),y.morphNormals&&l.enable(7),y.morphColors&&l.enable(8),y.premultipliedAlpha&&l.enable(9),y.shadowMapEnabled&&l.enable(10),y.doubleSided&&l.enable(11),y.flipSided&&l.enable(12),y.useDepthPacking&&l.enable(13),y.dithering&&l.enable(14),y.transmission&&l.enable(15),y.sheen&&l.enable(16),y.opaque&&l.enable(17),y.pointsUvs&&l.enable(18),y.decodeVideoTexture&&l.enable(19),y.decodeVideoTextureEmissive&&l.enable(20),y.alphaToCoverage&&l.enable(21),_.push(l.mask)}function b(_){const y=u[_.type];let P;if(y){const N=Si[y];P=dm.clone(N.uniforms)}else P=_.uniforms;return P}function R(_,y){let P;for(let N=0,$=d.length;N<$;N++){const L=d[N];if(L.cacheKey===y){P=L,++P.usedTimes;break}}return P===void 0&&(P=new P_(n,y,_,a),d.push(P)),P}function x(_){if(--_.usedTimes===0){const y=d.indexOf(_);d[y]=d[d.length-1],d.pop(),_.destroy()}}function C(_){o.remove(_)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:R,releaseProgram:x,releaseShaderCache:C,programs:d,dispose:A}}function U_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let l=n.get(r);return l===void 0&&(l={},n.set(r,l)),l}function i(r){n.delete(r)}function s(r,l,o){n.get(r)[l]=o}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function N_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ad(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(h,f,g,u,v,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:g,groupOrder:u,renderOrder:h.renderOrder,z:v,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=g,m.groupOrder=u,m.renderOrder=h.renderOrder,m.z=v,m.group=p),e++,m}function l(h,f,g,u,v,p){const m=r(h,f,g,u,v,p);g.transmission>0?i.push(m):g.transparent===!0?s.push(m):t.push(m)}function o(h,f,g,u,v,p){const m=r(h,f,g,u,v,p);g.transmission>0?i.unshift(m):g.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||N_),i.length>1&&i.sort(f||sd),s.length>1&&s.sort(f||sd)}function d(){for(let h=e,f=n.length;h<f;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:o,finish:d,sort:c}}function O_(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new ad,n.set(i,[r])):s>=a.length?(r=new ad,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function F_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ce};break;case"SpotLight":t={position:new O,direction:new O,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function B_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let z_=0;function $_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function H_(n){const e=new F_,t=B_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,a=new gt,r=new gt;function l(c){let d=0,h=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let g=0,u=0,v=0,p=0,m=0,M=0,S=0,b=0,R=0,x=0,C=0;c.sort($_);for(let _=0,y=c.length;_<y;_++){const P=c[_],N=P.color,$=P.intensity,L=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=N.r*$,h+=N.g*$,f+=N.b*$;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],$);C++}else if(P.isDirectionalLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ae=P.shadow,I=t.get(P);I.shadowIntensity=ae.intensity,I.shadowBias=ae.bias,I.shadowNormalBias=ae.normalBias,I.shadowRadius=ae.radius,I.shadowMapSize=ae.mapSize,i.directionalShadow[g]=I,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=P.shadow.matrix,M++}i.directional[g]=F,g++}else if(P.isSpotLight){const F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(N).multiplyScalar($),F.distance=L,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[v]=F;const ae=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,ae.updateMatrices(P),P.castShadow&&x++),i.spotLightMatrix[v]=ae.matrix,P.castShadow){const I=t.get(P);I.shadowIntensity=ae.intensity,I.shadowBias=ae.bias,I.shadowNormalBias=ae.normalBias,I.shadowRadius=ae.radius,I.shadowMapSize=ae.mapSize,i.spotShadow[v]=I,i.spotShadowMap[v]=W,b++}v++}else if(P.isRectAreaLight){const F=e.get(P);F.color.copy(N).multiplyScalar($),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=F,p++}else if(P.isPointLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const ae=P.shadow,I=t.get(P);I.shadowIntensity=ae.intensity,I.shadowBias=ae.bias,I.shadowNormalBias=ae.normalBias,I.shadowRadius=ae.radius,I.shadowMapSize=ae.mapSize,I.shadowCameraNear=ae.camera.near,I.shadowCameraFar=ae.camera.far,i.pointShadow[u]=I,i.pointShadowMap[u]=W,i.pointShadowMatrix[u]=P.shadow.matrix,S++}i.point[u]=F,u++}else if(P.isHemisphereLight){const F=e.get(P);F.skyColor.copy(P.color).multiplyScalar($),F.groundColor.copy(P.groundColor).multiplyScalar($),i.hemi[m]=F,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const A=i.hash;(A.directionalLength!==g||A.pointLength!==u||A.spotLength!==v||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==M||A.numPointShadows!==S||A.numSpotShadows!==b||A.numSpotMaps!==R||A.numLightProbes!==C)&&(i.directional.length=g,i.spot.length=v,i.rectArea.length=p,i.point.length=u,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=b+R-x,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=C,A.directionalLength=g,A.pointLength=u,A.spotLength=v,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=M,A.numPointShadows=S,A.numSpotShadows=b,A.numSpotMaps=R,A.numLightProbes=C,i.version=z_++)}function o(c,d){let h=0,f=0,g=0,u=0,v=0;const p=d.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const S=c[m];if(S.isDirectionalLight){const b=i.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(S.isSpotLight){const b=i.spot[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(S.isRectAreaLight){const b=i.rectArea[u];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),r.identity(),a.copy(S.matrixWorld),a.premultiply(p),r.extractRotation(a),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),u++}else if(S.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const b=i.hemi[v];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:l,setupView:o,state:i}}function rd(n){const e=new H_(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function a(d){t.push(d)}function r(d){i.push(d)}function l(){e.setup(t)}function o(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:o,pushLight:a,pushShadow:r}}function G_(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let l;return r===void 0?(l=new rd(n),e.set(s,[l])):a>=r.length?(l=new rd(n),r.push(l)):l=r[a],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`;function W_(n,e,t){let i=new dl;const s=new Ze,a=new Ze,r=new ht,l=new vm({depthPacking:_p}),o=new _m,c={},d=t.maxTextureSize,h={[tn]:Vt,[Vt]:tn,[Zt]:Zt},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:V_,fragmentShader:q_}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const u=new jt;u.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Y(u,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let m=this.type;this.render=function(x,C,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||x.length===0)return;const _=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Qi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const $=m!==Ii&&this.type===Ii,L=m===Ii&&this.type!==Ii;for(let W=0,F=x.length;W<F;W++){const ae=x[W],I=ae.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const ne=I.getFrameExtents();if(s.multiply(ne),a.copy(I.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/ne.x),s.x=a.x*ne.x,I.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/ne.y),s.y=a.y*ne.y,I.mapSize.y=a.y)),I.map===null||$===!0||L===!0){const he=this.type!==Ii?{minFilter:xi,magFilter:xi}:{};I.map!==null&&I.map.dispose(),I.map=new An(s.x,s.y,he),I.map.texture.name=ae.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const de=I.getViewportCount();for(let he=0;he<de;he++){const Pe=I.getViewport(he);r.set(a.x*Pe.x,a.y*Pe.y,a.x*Pe.z,a.y*Pe.w),N.viewport(r),I.updateMatrices(ae,he),i=I.getFrustum(),b(C,A,I.camera,ae,this.type)}I.isPointLightShadow!==!0&&this.type===Ii&&M(I,A),I.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(_,y,P)};function M(x,C){const A=e.update(v);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,g.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new An(s.x,s.y)),f.uniforms.shadow_pass.value=x.map.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(C,null,A,f,v,null),g.uniforms.shadow_pass.value=x.mapPass.texture,g.uniforms.resolution.value=x.mapSize,g.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(C,null,A,g,v,null)}function S(x,C,A,_){let y=null;const P=A.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(P!==void 0)y=P;else if(y=A.isPointLight===!0?o:l,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const N=y.uuid,$=C.uuid;let L=c[N];L===void 0&&(L={},c[N]=L);let W=L[$];W===void 0&&(W=y.clone(),L[$]=W,C.addEventListener("dispose",R)),y=W}if(y.visible=C.visible,y.wireframe=C.wireframe,_===Ii?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=n.properties.get(y);N.light=A}return y}function b(x,C,A,_,y){if(x.visible===!1)return;if(x.layers.test(C.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&y===Ii)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,x.matrixWorld);const $=e.update(x),L=x.material;if(Array.isArray(L)){const W=$.groups;for(let F=0,ae=W.length;F<ae;F++){const I=W[F],ne=L[I.materialIndex];if(ne&&ne.visible){const de=S(x,ne,_,y);x.onBeforeShadow(n,x,C,A,$,de,I),n.renderBufferDirect(A,null,$,de,x,I),x.onAfterShadow(n,x,C,A,$,de,I)}}}else if(L.visible){const W=S(x,L,_,y);x.onBeforeShadow(n,x,C,A,$,W,null),n.renderBufferDirect(A,null,$,W,x,null),x.onAfterShadow(n,x,C,A,$,W,null)}}const N=x.children;for(let $=0,L=N.length;$<L;$++)b(N[$],C,A,_,y)}function R(x){x.target.removeEventListener("dispose",R);for(const A in c){const _=c[A],y=x.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const j_={[so]:ao,[ro]:co,[oo]:uo,[ds]:lo,[ao]:so,[co]:ro,[uo]:oo,[lo]:ds};function X_(n,e){function t(){let z=!1;const me=new ht;let J=null;const se=new ht(0,0,0,0);return{setMask:function(ye){J!==ye&&!z&&(n.colorMask(ye,ye,ye,ye),J=ye)},setLocked:function(ye){z=ye},setClear:function(ye,_e,Ve,yt,Ut){Ut===!0&&(ye*=yt,_e*=yt,Ve*=yt),me.set(ye,_e,Ve,yt),se.equals(me)===!1&&(n.clearColor(ye,_e,Ve,yt),se.copy(me))},reset:function(){z=!1,J=null,se.set(-1,0,0,0)}}}function i(){let z=!1,me=!1,J=null,se=null,ye=null;return{setReversed:function(_e){if(me!==_e){const Ve=e.get("EXT_clip_control");me?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);const yt=ye;ye=null,this.setClear(yt)}me=_e},getReversed:function(){return me},setTest:function(_e){_e?V(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(_e){J!==_e&&!z&&(n.depthMask(_e),J=_e)},setFunc:function(_e){if(me&&(_e=j_[_e]),se!==_e){switch(_e){case so:n.depthFunc(n.NEVER);break;case ao:n.depthFunc(n.ALWAYS);break;case ro:n.depthFunc(n.LESS);break;case ds:n.depthFunc(n.LEQUAL);break;case oo:n.depthFunc(n.EQUAL);break;case lo:n.depthFunc(n.GEQUAL);break;case co:n.depthFunc(n.GREATER);break;case uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=_e}},setLocked:function(_e){z=_e},setClear:function(_e){ye!==_e&&(me&&(_e=1-_e),n.clearDepth(_e),ye=_e)},reset:function(){z=!1,J=null,se=null,ye=null,me=!1}}}function s(){let z=!1,me=null,J=null,se=null,ye=null,_e=null,Ve=null,yt=null,Ut=null;return{setTest:function(dt){z||(dt?V(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(dt){me!==dt&&!z&&(n.stencilMask(dt),me=dt)},setFunc:function(dt,fi,Ai){(J!==dt||se!==fi||ye!==Ai)&&(n.stencilFunc(dt,fi,Ai),J=dt,se=fi,ye=Ai)},setOp:function(dt,fi,Ai){(_e!==dt||Ve!==fi||yt!==Ai)&&(n.stencilOp(dt,fi,Ai),_e=dt,Ve=fi,yt=Ai)},setLocked:function(dt){z=dt},setClear:function(dt){Ut!==dt&&(n.clearStencil(dt),Ut=dt)},reset:function(){z=!1,me=null,J=null,se=null,ye=null,_e=null,Ve=null,yt=null,Ut=null}}}const a=new t,r=new i,l=new s,o=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,g=[],u=null,v=!1,p=null,m=null,M=null,S=null,b=null,R=null,x=null,C=new Ce(0,0,0),A=0,_=!1,y=null,P=null,N=null,$=null,L=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,ae=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(I)[1]),F=ae>=1):I.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),F=ae>=2);let ne=null,de={};const he=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Oe=new ht().fromArray(he),Q=new ht().fromArray(Pe);function oe(z,me,J,se){const ye=new Uint8Array(4),_e=n.createTexture();n.bindTexture(z,_e),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<J;Ve++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(me+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return _e}const ee={};ee[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),l.setClear(0),V(n.DEPTH_TEST),r.setFunc(ds),Fe(!1),je(ac),V(n.CULL_FACE),D(Qi);function V(z){d[z]!==!0&&(n.enable(z),d[z]=!0)}function te(z){d[z]!==!1&&(n.disable(z),d[z]=!1)}function ue(z,me){return h[z]!==me?(n.bindFramebuffer(z,me),h[z]=me,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=me),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=me),!0):!1}function be(z,me){let J=g,se=!1;if(z){J=f.get(me),J===void 0&&(J=[],f.set(me,J));const ye=z.textures;if(J.length!==ye.length||J[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ve=ye.length;_e<Ve;_e++)J[_e]=n.COLOR_ATTACHMENT0+_e;J.length=ye.length,se=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,se=!0);se&&n.drawBuffers(J)}function Ge(z){return u!==z?(n.useProgram(z),u=z,!0):!1}const De={[_n]:n.FUNC_ADD,[qf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};De[jf]=n.MIN,De[Xf]=n.MAX;const it={[Yf]:n.ZERO,[Kf]:n.ONE,[Jf]:n.SRC_COLOR,[io]:n.SRC_ALPHA,[np]:n.SRC_ALPHA_SATURATE,[tp]:n.DST_COLOR,[Qf]:n.DST_ALPHA,[Zf]:n.ONE_MINUS_SRC_COLOR,[no]:n.ONE_MINUS_SRC_ALPHA,[ip]:n.ONE_MINUS_DST_COLOR,[ep]:n.ONE_MINUS_DST_ALPHA,[sp]:n.CONSTANT_COLOR,[ap]:n.ONE_MINUS_CONSTANT_COLOR,[rp]:n.CONSTANT_ALPHA,[op]:n.ONE_MINUS_CONSTANT_ALPHA};function D(z,me,J,se,ye,_e,Ve,yt,Ut,dt){if(z===Qi){v===!0&&(te(n.BLEND),v=!1);return}if(v===!1&&(V(n.BLEND),v=!0),z!==Vf){if(z!==p||dt!==_){if((m!==_n||b!==_n)&&(n.blendEquation(n.FUNC_ADD),m=_n,b=_n),dt)switch(z){case ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,S=null,R=null,x=null,C.set(0,0,0),A=0,p=z,_=dt}return}ye=ye||me,_e=_e||J,Ve=Ve||se,(me!==m||ye!==b)&&(n.blendEquationSeparate(De[me],De[ye]),m=me,b=ye),(J!==M||se!==S||_e!==R||Ve!==x)&&(n.blendFuncSeparate(it[J],it[se],it[_e],it[Ve]),M=J,S=se,R=_e,x=Ve),(yt.equals(C)===!1||Ut!==A)&&(n.blendColor(yt.r,yt.g,yt.b,Ut),C.copy(yt),A=Ut),p=z,_=!1}function _t(z,me){z.side===Zt?te(n.CULL_FACE):V(n.CULL_FACE);let J=z.side===Vt;me&&(J=!J),Fe(J),z.blending===ss&&z.transparent===!1?D(Qi):D(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),a.setMask(z.colorWrite);const se=z.stencilWrite;l.setTest(se),se&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),st(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function je(z){z!==Hf?(V(n.CULL_FACE),z!==P&&(z===ac?n.cullFace(n.BACK):z===Gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),P=z}function Re(z){z!==N&&(F&&n.lineWidth(z),N=z)}function st(z,me,J){z?(V(n.POLYGON_OFFSET_FILL),($!==me||L!==J)&&(n.polygonOffset(me,J),$=me,L=J)):te(n.POLYGON_OFFSET_FILL)}function Ae(z){z?V(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function T(z){z===void 0&&(z=n.TEXTURE0+W-1),ne!==z&&(n.activeTexture(z),ne=z)}function w(z,me,J){J===void 0&&(ne===null?J=n.TEXTURE0+W-1:J=ne);let se=de[J];se===void 0&&(se={type:void 0,texture:void 0},de[J]=se),(se.type!==z||se.texture!==me)&&(ne!==J&&(n.activeTexture(J),ne=J),n.bindTexture(z,me||ee[z]),se.type=z,se.texture=me)}function B(){const z=de[ne];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ke(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(z){Oe.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Oe.copy(z))}function Ee(z){Q.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Q.copy(z))}function nt(z,me){let J=c.get(me);J===void 0&&(J=new WeakMap,c.set(me,J));let se=J.get(z);se===void 0&&(se=n.getUniformBlockIndex(me,z.name),J.set(z,se))}function Xe(z,me){const se=c.get(me).get(z);o.get(me)!==se&&(n.uniformBlockBinding(me,se,z.__bindingPointIndex),o.set(me,se))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ne=null,de={},h={},f=new WeakMap,g=[],u=null,v=!1,p=null,m=null,M=null,S=null,b=null,R=null,x=null,C=new Ce(0,0,0),A=0,_=!1,y=null,P=null,N=null,$=null,L=null,Oe.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),l.reset()}return{buffers:{color:a,depth:r,stencil:l},enable:V,disable:te,bindFramebuffer:ue,drawBuffers:be,useProgram:Ge,setBlending:D,setMaterial:_t,setFlipSided:Fe,setCullFace:je,setLineWidth:Re,setPolygonOffset:st,setScissorTest:Ae,activeTexture:T,bindTexture:w,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:ie,texImage2D:xe,texImage3D:Ie,updateUBOMapping:nt,uniformBlockBinding:Xe,texStorage2D:Ke,texStorage3D:ce,texSubImage2D:Z,texSubImage3D:Se,compressedTexSubImage2D:fe,compressedTexSubImage3D:we,scissor:Be,viewport:Ee,reset:pt}}function Y_(n,e,t,i,s,a,r){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,d=new WeakMap;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(T,w){return g?new OffscreenCanvas(T,w):$a("canvas")}function v(T,w,B){let K=1;const ie=Ae(T);if((ie.width>B||ie.height>B)&&(K=B/Math.max(ie.width,ie.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Z=Math.floor(K*ie.width),Se=Math.floor(K*ie.height);h===void 0&&(h=u(Z,Se));const fe=w?u(Z,Se):h;return fe.width=Z,fe.height=Se,fe.getContext("2d").drawImage(T,0,0,Z,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Se+")."),fe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function p(T){return T.generateMipmaps}function m(T){n.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,w,B,K,ie=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=w;if(w===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),w===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),w===n.RGBA){const Se=ie?Ba:ot.getTransfer(K);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=Se===ut?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function b(T,w){let B;return T?w===null||w===En||w===fs?B=n.DEPTH24_STENCIL8:w===Ni?B=n.DEPTH32F_STENCIL8:w===js&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===En||w===fs?B=n.DEPTH_COMPONENT24:w===Ni?B=n.DEPTH_COMPONENT32F:w===js&&(B=n.DEPTH_COMPONENT16),B}function R(T,w){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==xi&&T.minFilter!==Mi?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function x(T){const w=T.target;w.removeEventListener("dispose",x),A(w),w.isVideoTexture&&d.delete(w)}function C(T){const w=T.target;w.removeEventListener("dispose",C),y(w)}function A(T){const w=i.get(T);if(w.__webglInit===void 0)return;const B=T.source,K=f.get(B);if(K){const ie=K[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&_(T),Object.keys(K).length===0&&f.delete(B)}i.remove(T)}function _(T){const w=i.get(T);n.deleteTexture(w.__webglTexture);const B=T.source,K=f.get(B);delete K[w.__cacheKey],r.memory.textures--}function y(T){const w=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let ie=0;ie<w.__webglFramebuffer[K].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[K][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)n.deleteFramebuffer(w.__webglFramebuffer[K]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const B=T.textures;for(let K=0,ie=B.length;K<ie;K++){const Z=i.get(B[K]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(B[K])}i.remove(T)}let P=0;function N(){P=0}function $(){const T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function L(T){const w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function W(T,w){const B=i.get(T);if(T.isVideoTexture&&Re(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){const K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(B,T,w);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function F(T,w){const B=i.get(T);if(T.version>0&&B.__version!==T.version){Q(B,T,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function ae(T,w){const B=i.get(T);if(T.version>0&&B.__version!==T.version){Q(B,T,w);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function I(T,w){const B=i.get(T);if(T.version>0&&B.__version!==T.version){oe(B,T,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}const ne={[Mn]:n.REPEAT,[bn]:n.CLAMP_TO_EDGE,[po]:n.MIRRORED_REPEAT},de={[xi]:n.NEAREST,[gp]:n.NEAREST_MIPMAP_NEAREST,[ra]:n.NEAREST_MIPMAP_LINEAR,[Mi]:n.LINEAR,[fr]:n.LINEAR_MIPMAP_NEAREST,[xn]:n.LINEAR_MIPMAP_LINEAR},he={[bp]:n.NEVER,[Ap]:n.ALWAYS,[xp]:n.LESS,[Yd]:n.LEQUAL,[wp]:n.EQUAL,[Ep]:n.GEQUAL,[Sp]:n.GREATER,[Mp]:n.NOTEQUAL};function Pe(T,w){if(w.type===Ni&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Mi||w.magFilter===fr||w.magFilter===ra||w.magFilter===xn||w.minFilter===Mi||w.minFilter===fr||w.minFilter===ra||w.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ne[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ne[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ne[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,de[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,de[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,he[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xi||w.minFilter!==ra&&w.minFilter!==xn||w.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Oe(T,w){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",x));const K=w.source;let ie=f.get(K);ie===void 0&&(ie={},f.set(K,ie));const Z=L(w);if(Z!==T.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,B=!0),ie[Z].usedTimes++;const Se=ie[T.__cacheKey];Se!==void 0&&(ie[T.__cacheKey].usedTimes--,Se.usedTimes===0&&_(w)),T.__cacheKey=Z,T.__webglTexture=ie[Z].texture}return B}function Q(T,w,B){let K=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=n.TEXTURE_3D);const ie=Oe(T,w),Z=w.source;t.bindTexture(K,T.__webglTexture,n.TEXTURE0+B);const Se=i.get(Z);if(Z.version!==Se.__version||ie===!0){t.activeTexture(n.TEXTURE0+B);const fe=ot.getPrimaries(ot.workingColorSpace),we=w.colorSpace===Ji?null:ot.getPrimaries(w.colorSpace),Ke=w.colorSpace===Ji||fe===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ce=v(w.image,!1,s.maxTextureSize);ce=st(w,ce);const xe=a.convert(w.format,w.colorSpace),Ie=a.convert(w.type);let Be=S(w.internalFormat,xe,Ie,w.colorSpace,w.isVideoTexture);Pe(K,w);let Ee;const nt=w.mipmaps,Xe=w.isVideoTexture!==!0,pt=Se.__version===void 0||ie===!0,z=Z.dataReady,me=R(w,ce);if(w.isDepthTexture)Be=b(w.format===ps,w.type),pt&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Be,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Be,ce.width,ce.height,0,xe,Ie,null));else if(w.isDataTexture)if(nt.length>0){Xe&&pt&&t.texStorage2D(n.TEXTURE_2D,me,Be,nt[0].width,nt[0].height);for(let J=0,se=nt.length;J<se;J++)Ee=nt[J],Xe?z&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ee.width,Ee.height,xe,Ie,Ee.data):t.texImage2D(n.TEXTURE_2D,J,Be,Ee.width,Ee.height,0,xe,Ie,Ee.data);w.generateMipmaps=!1}else Xe?(pt&&t.texStorage2D(n.TEXTURE_2D,me,Be,ce.width,ce.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce.width,ce.height,xe,Ie,ce.data)):t.texImage2D(n.TEXTURE_2D,0,Be,ce.width,ce.height,0,xe,Ie,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xe&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Be,nt[0].width,nt[0].height,ce.depth);for(let J=0,se=nt.length;J<se;J++)if(Ee=nt[J],w.format!==bi)if(xe!==null)if(Xe){if(z)if(w.layerUpdates.size>0){const ye=Oc(Ee.width,Ee.height,w.format,w.type);for(const _e of w.layerUpdates){const Ve=Ee.data.subarray(_e*ye/Ee.data.BYTES_PER_ELEMENT,(_e+1)*ye/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,_e,Ee.width,Ee.height,1,xe,Ve)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ee.width,Ee.height,ce.depth,xe,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Be,Ee.width,Ee.height,ce.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ee.width,Ee.height,ce.depth,xe,Ie,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,Be,Ee.width,Ee.height,ce.depth,0,xe,Ie,Ee.data)}else{Xe&&pt&&t.texStorage2D(n.TEXTURE_2D,me,Be,nt[0].width,nt[0].height);for(let J=0,se=nt.length;J<se;J++)Ee=nt[J],w.format!==bi?xe!==null?Xe?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Ee.width,Ee.height,xe,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,J,Be,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?z&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Ee.width,Ee.height,xe,Ie,Ee.data):t.texImage2D(n.TEXTURE_2D,J,Be,Ee.width,Ee.height,0,xe,Ie,Ee.data)}else if(w.isDataArrayTexture)if(Xe){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Be,ce.width,ce.height,ce.depth),z)if(w.layerUpdates.size>0){const J=Oc(ce.width,ce.height,w.format,w.type);for(const se of w.layerUpdates){const ye=ce.data.subarray(se*J/ce.data.BYTES_PER_ELEMENT,(se+1)*J/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ce.width,ce.height,1,xe,Ie,ye)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,xe,Ie,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,ce.width,ce.height,ce.depth,0,xe,Ie,ce.data);else if(w.isData3DTexture)Xe?(pt&&t.texStorage3D(n.TEXTURE_3D,me,Be,ce.width,ce.height,ce.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,xe,Ie,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Be,ce.width,ce.height,ce.depth,0,xe,Ie,ce.data);else if(w.isFramebufferTexture){if(pt)if(Xe)t.texStorage2D(n.TEXTURE_2D,me,Be,ce.width,ce.height);else{let J=ce.width,se=ce.height;for(let ye=0;ye<me;ye++)t.texImage2D(n.TEXTURE_2D,ye,Be,J,se,0,xe,Ie,null),J>>=1,se>>=1}}else if(nt.length>0){if(Xe&&pt){const J=Ae(nt[0]);t.texStorage2D(n.TEXTURE_2D,me,Be,J.width,J.height)}for(let J=0,se=nt.length;J<se;J++)Ee=nt[J],Xe?z&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,xe,Ie,Ee):t.texImage2D(n.TEXTURE_2D,J,Be,xe,Ie,Ee);w.generateMipmaps=!1}else if(Xe){if(pt){const J=Ae(ce);t.texStorage2D(n.TEXTURE_2D,me,Be,J.width,J.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Ie,ce)}else t.texImage2D(n.TEXTURE_2D,0,Be,xe,Ie,ce);p(w)&&m(K),Se.__version=Z.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function oe(T,w,B){if(w.image.length!==6)return;const K=Oe(T,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+B);const Z=i.get(ie);if(ie.version!==Z.__version||K===!0){t.activeTexture(n.TEXTURE0+B);const Se=ot.getPrimaries(ot.workingColorSpace),fe=w.colorSpace===Ji?null:ot.getPrimaries(w.colorSpace),we=w.colorSpace===Ji||Se===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ke=w.isCompressedTexture||w.image[0].isCompressedTexture,ce=w.image[0]&&w.image[0].isDataTexture,xe=[];for(let se=0;se<6;se++)!Ke&&!ce?xe[se]=v(w.image[se],!0,s.maxCubemapSize):xe[se]=ce?w.image[se].image:w.image[se],xe[se]=st(w,xe[se]);const Ie=xe[0],Be=a.convert(w.format,w.colorSpace),Ee=a.convert(w.type),nt=S(w.internalFormat,Be,Ee,w.colorSpace),Xe=w.isVideoTexture!==!0,pt=Z.__version===void 0||K===!0,z=ie.dataReady;let me=R(w,Ie);Pe(n.TEXTURE_CUBE_MAP,w);let J;if(Ke){Xe&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,nt,Ie.width,Ie.height);for(let se=0;se<6;se++){J=xe[se].mipmaps;for(let ye=0;ye<J.length;ye++){const _e=J[ye];w.format!==bi?Be!==null?Xe?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,0,0,_e.width,_e.height,Be,_e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,nt,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,0,0,_e.width,_e.height,Be,Ee,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,nt,_e.width,_e.height,0,Be,Ee,_e.data)}}}else{if(J=w.mipmaps,Xe&&pt){J.length>0&&me++;const se=Ae(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,nt,se.width,se.height)}for(let se=0;se<6;se++)if(ce){Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,xe[se].width,xe[se].height,Be,Ee,xe[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,xe[se].width,xe[se].height,0,Be,Ee,xe[se].data);for(let ye=0;ye<J.length;ye++){const Ve=J[ye].image[se].image;Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,0,0,Ve.width,Ve.height,Be,Ee,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,nt,Ve.width,Ve.height,0,Be,Ee,Ve.data)}}else{Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Be,Ee,xe[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,nt,Be,Ee,xe[se]);for(let ye=0;ye<J.length;ye++){const _e=J[ye];Xe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,0,0,Be,Ee,_e.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,nt,Be,Ee,_e.image[se])}}}p(w)&&m(n.TEXTURE_CUBE_MAP),Z.__version=ie.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function ee(T,w,B,K,ie,Z){const Se=a.convert(B.format,B.colorSpace),fe=a.convert(B.type),we=S(B.internalFormat,Se,fe,B.colorSpace),Ke=i.get(w),ce=i.get(B);if(ce.__renderTarget=w,!Ke.__hasExternalTextures){const xe=Math.max(1,w.width>>Z),Ie=Math.max(1,w.height>>Z);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,we,xe,Ie,w.depth,0,Se,fe,null):t.texImage2D(ie,Z,we,xe,Ie,0,Se,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),je(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ie,ce.__webglTexture,0,Fe(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ie,ce.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function V(T,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){const K=w.depthTexture,ie=K&&K.isDepthTexture?K.type:null,Z=b(w.stencilBuffer,ie),Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Fe(w);je(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Z,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,T)}else{const K=w.textures;for(let ie=0;ie<K.length;ie++){const Z=K[ie],Se=a.convert(Z.format,Z.colorSpace),fe=a.convert(Z.type),we=S(Z.internalFormat,Se,fe,Z.colorSpace),Ke=Fe(w);B&&je(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,we,w.width,w.height):je(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,we,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,we,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);const ie=K.__webglTexture,Z=Fe(w);if(w.depthTexture.format===as)je(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===ps)je(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ue(T){const w=i.get(T),B=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){const K=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=K}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");te(w.__webglFramebuffer,T)}else if(B){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=n.createRenderbuffer(),V(w.__webglDepthbuffer[K],T,!1);else{const ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),V(w.__webglDepthbuffer,T,!1);else{const K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(T,w,B){const K=i.get(T);w!==void 0&&ee(K.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ue(T)}function Ge(T){const w=T.texture,B=i.get(T),K=i.get(w);T.addEventListener("dispose",C);const ie=T.textures,Z=T.isWebGLCubeRenderTarget===!0,Se=ie.length>1;if(Se||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=w.version,r.memory.textures++),Z){B.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[fe]=[];for(let we=0;we<w.mipmaps.length;we++)B.__webglFramebuffer[fe][we]=n.createFramebuffer()}else B.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)B.__webglFramebuffer[fe]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Se)for(let fe=0,we=ie.length;fe<we;fe++){const Ke=i.get(ie[fe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&je(T)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const we=ie[fe];B.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[fe]);const Ke=a.convert(we.format,we.colorSpace),ce=a.convert(we.type),xe=S(we.internalFormat,Ke,ce,we.colorSpace,T.isXRRenderTarget===!0),Ie=Fe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,xe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,B.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),V(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)ee(B.__webglFramebuffer[fe][we],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we);else ee(B.__webglFramebuffer[fe],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(w)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let fe=0,we=ie.length;fe<we;fe++){const Ke=ie[fe],ce=i.get(Ke);t.bindTexture(n.TEXTURE_2D,ce.__webglTexture),Pe(n.TEXTURE_2D,Ke),ee(B.__webglFramebuffer,T,Ke,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),p(Ke)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(fe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,K.__webglTexture),Pe(fe,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)ee(B.__webglFramebuffer[we],T,w,n.COLOR_ATTACHMENT0,fe,we);else ee(B.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,fe,0);p(w)&&m(fe),t.unbindTexture()}T.depthBuffer&&ue(T)}function De(T){const w=T.textures;for(let B=0,K=w.length;B<K;B++){const ie=w[B];if(p(ie)){const Z=M(T),Se=i.get(ie).__webglTexture;t.bindTexture(Z,Se),m(Z),t.unbindTexture()}}}const it=[],D=[];function _t(T){if(T.samples>0){if(je(T)===!1){const w=T.textures,B=T.width,K=T.height;let ie=n.COLOR_BUFFER_BIT;const Z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(T),fe=w.length>1;if(fe)for(let we=0;we<w.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let we=0;we<w.length;we++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);const Ke=i.get(w[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,ie,n.NEAREST),o===!0&&(it.length=0,D.length=0,it.push(n.COLOR_ATTACHMENT0+we),T.depthBuffer&&T.resolveDepthBuffer===!1&&(it.push(Z),D.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let we=0;we<w.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);const Ke=i.get(w[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&o){const w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Fe(T){return Math.min(s.maxSamples,T.samples)}function je(T){const w=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(T){const w=r.render.frame;d.get(T)!==w&&(d.set(T,w),T.update())}function st(T,w){const B=T.colorSpace,K=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==ms&&B!==Ji&&(ot.getTransfer(B)===ut?(K!==bi||ie!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function Ae(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=F,this.setTexture3D=ae,this.setTextureCube=I,this.rebindTextures=be,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=je}function K_(n,e){function t(i,s=Ji){let a;const r=ot.getTransfer(s);if(i===zi)return n.UNSIGNED_BYTE;if(i===il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fd)return n.BYTE;if(i===Bd)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===En)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===Ks)return n.HALF_FLOAT;if(i===$d)return n.ALPHA;if(i===Hd)return n.RGB;if(i===bi)return n.RGBA;if(i===Gd)return n.LUMINANCE;if(i===Vd)return n.LUMINANCE_ALPHA;if(i===as)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===qd)return n.RED;if(i===sl)return n.RED_INTEGER;if(i===Wd)return n.RG;if(i===al)return n.RG_INTEGER;if(i===rl)return n.RGBA_INTEGER;if(i===Pa||i===ka||i===La||i===Ia)if(r===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Pa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Pa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mo||i===go||i===vo||i===_o)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===mo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_o)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yo||i===bo||i===xo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===yo||i===bo)return r===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===xo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wo||i===So||i===Mo||i===Eo||i===Ao||i===To||i===Ro||i===Co||i===Po||i===ko||i===Lo||i===Io||i===Do||i===Uo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===wo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===So)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ao)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===To)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ro)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Co)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Po)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ko)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Do)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Da||i===No||i===Oo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Da)return r===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===No)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jd||i===Fo||i===Bo||i===zo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Da)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Fo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const J_={type:"move"};class Hr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),g=.02,u=.005;c.inputState.pinching&&f>g+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(J_)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`;class ey{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new qt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new nn({vertexShader:Z_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ty extends _s{constructor(e,t){super();const i=this;let s=null,a=1,r=null,l="local-floor",o=1,c=null,d=null,h=null,f=null,g=null,u=null;const v=new ey,p=t.getContextAttributes();let m=null,M=null;const S=[],b=[],R=new Ze;let x=null;const C=new Gt;C.viewport=new ht;const A=new Gt;A.viewport=new ht;const _=[C,A],y=new xm;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let oe=S[Q];return oe===void 0&&(oe=new Hr,S[Q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Q){let oe=S[Q];return oe===void 0&&(oe=new Hr,S[Q]=oe),oe.getGripSpace()},this.getHand=function(Q){let oe=S[Q];return oe===void 0&&(oe=new Hr,S[Q]=oe),oe.getHandSpace()};function $(Q){const oe=b.indexOf(Q.inputSource);if(oe===-1)return;const ee=S[oe];ee!==void 0&&(ee.update(Q.inputSource,Q.frame,c||r),ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function L(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",W);for(let Q=0;Q<S.length;Q++){const oe=b[Q];oe!==null&&(b[Q]=null,S[Q].disconnect(oe))}P=null,N=null,v.reset(),e.setRenderTarget(m),g=null,f=null,h=null,s=null,M=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",L),s.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const oe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new An(g.framebufferWidth,g.framebufferHeight,{format:bi,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let oe=null,ee=null,V=null;p.depth&&(V=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=p.stencil?ps:as,ee=p.stencil?fs:En);const te={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:a};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new An(f.textureWidth,f.textureHeight,{format:bi,type:zi,depthTexture:new ru(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await s.requestReferenceSpace(l),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(Q){for(let oe=0;oe<Q.removed.length;oe++){const ee=Q.removed[oe],V=b.indexOf(ee);V>=0&&(b[V]=null,S[V].disconnect(ee))}for(let oe=0;oe<Q.added.length;oe++){const ee=Q.added[oe];let V=b.indexOf(ee);if(V===-1){for(let ue=0;ue<S.length;ue++)if(ue>=b.length){b.push(ee),V=ue;break}else if(b[ue]===null){b[ue]=ee,V=ue;break}if(V===-1)break}const te=S[V];te&&te.connect(ee)}}const F=new O,ae=new O;function I(Q,oe,ee){F.setFromMatrixPosition(oe.matrixWorld),ae.setFromMatrixPosition(ee.matrixWorld);const V=F.distanceTo(ae),te=oe.projectionMatrix.elements,ue=ee.projectionMatrix.elements,be=te[14]/(te[10]-1),Ge=te[14]/(te[10]+1),De=(te[9]+1)/te[5],it=(te[9]-1)/te[5],D=(te[8]-1)/te[0],_t=(ue[8]+1)/ue[0],Fe=be*D,je=be*_t,Re=V/(-D+_t),st=Re*-D;if(oe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(st),Q.translateZ(Re),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),te[10]===-1)Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const Ae=be+Re,T=Ge+Re,w=Fe-st,B=je+(V-st),K=De*Ge/T*Ae,ie=it*Ge/T*Ae;Q.projectionMatrix.makePerspective(w,B,K,ie,Ae,T),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ne(Q,oe){oe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(oe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let oe=Q.near,ee=Q.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(ee=v.depthFar)),y.near=A.near=C.near=oe,y.far=A.far=C.far=ee,(P!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,N=y.far),C.layers.mask=Q.layers.mask|2,A.layers.mask=Q.layers.mask|4,y.layers.mask=C.layers.mask|A.layers.mask;const V=Q.parent,te=y.cameras;ne(y,V);for(let ue=0;ue<te.length;ue++)ne(te[ue],V);te.length===2?I(y,C,A):y.projectionMatrix.copy(C.projectionMatrix),de(Q,y,V)};function de(Q,oe,ee){ee===null?Q.matrix.copy(oe.matrixWorld):(Q.matrix.copy(ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(oe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Xs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&g===null))return o},this.setFoveation=function(Q){o=Q,f!==null&&(f.fixedFoveation=Q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let he=null;function Pe(Q,oe){if(d=oe.getViewerPose(c||r),u=oe,d!==null){const ee=d.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let V=!1;ee.length!==y.cameras.length&&(y.cameras.length=0,V=!0);for(let ue=0;ue<ee.length;ue++){const be=ee[ue];let Ge=null;if(g!==null)Ge=g.getViewport(be);else{const it=h.getViewSubImage(f,be);Ge=it.viewport,ue===0&&(e.setRenderTargetTextures(M,it.colorTexture,f.ignoreDepthValues?void 0:it.depthStencilTexture),e.setRenderTarget(M))}let De=_[ue];De===void 0&&(De=new Gt,De.layers.enable(ue),De.viewport=new ht,_[ue]=De),De.matrix.fromArray(be.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(be.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ue===0&&(y.matrix.copy(De.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),V===!0&&y.cameras.push(De)}const te=s.enabledFeatures;if(te&&te.includes("depth-sensing")){const ue=h.getDepthInformation(ee[0]);ue&&ue.isValid&&ue.texture&&v.init(e,ue,s.renderState)}}for(let ee=0;ee<S.length;ee++){const V=b[ee],te=S[ee];V!==null&&te!==void 0&&te.update(V,oe,c||r)}he&&he(Q,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),u=null}const Oe=new cu;Oe.setAnimationLoop(Pe),this.setAnimationLoop=function(Q){he=Q},this.dispose=function(){}}}const fn=new Ei,iy=new gt;function ny(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,iu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,S,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(p,m):m.isMeshToonMaterial?(a(p,m),h(p,m)):m.isMeshPhongMaterial?(a(p,m),d(p,m)):m.isMeshStandardMaterial?(a(p,m),f(p,m),m.isMeshPhysicalMaterial&&g(p,m,b)):m.isMeshMatcapMaterial?(a(p,m),u(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),v(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?o(p,m,M,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Vt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Vt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=e.get(m),S=M.envMap,b=M.envMapRotation;S&&(p.envMap.value=S,fn.copy(b),fn.x*=-1,fn.y*=-1,fn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fn.y*=-1,fn.z*=-1),p.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(fn)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function o(p,m,M,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function u(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sy(n,e,t,i){let s={},a={},r=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(M,S){const b=S.program;i.uniformBlockBinding(M,b)}function c(M,S){let b=s[M.id];b===void 0&&(u(M),b=d(M),s[M.id]=b,M.addEventListener("dispose",p));const R=S.program;i.updateUBOMapping(M,R);const x=e.render.frame;a[M.id]!==x&&(f(M),a[M.id]=x)}function d(M){const S=h();M.__bindingPointIndex=S;const b=n.createBuffer(),R=M.__size,x=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,b),b}function h(){for(let M=0;M<l;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=s[M.id],b=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let x=0,C=b.length;x<C;x++){const A=Array.isArray(b[x])?b[x]:[b[x]];for(let _=0,y=A.length;_<y;_++){const P=A[_];if(g(P,x,_,R)===!0){const N=P.__offset,$=Array.isArray(P.value)?P.value:[P.value];let L=0;for(let W=0;W<$.length;W++){const F=$[W],ae=v(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,N+L,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,L),L+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(M,S,b,R){const x=M.value,C=S+"_"+b;if(R[C]===void 0)return typeof x=="number"||typeof x=="boolean"?R[C]=x:R[C]=x.clone(),!0;{const A=R[C];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return R[C]=x,!0}else if(A.equals(x)===!1)return A.copy(x),!0}return!1}function u(M){const S=M.uniforms;let b=0;const R=16;for(let C=0,A=S.length;C<A;C++){const _=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,P=_.length;y<P;y++){const N=_[y],$=Array.isArray(N.value)?N.value:[N.value];for(let L=0,W=$.length;L<W;L++){const F=$[L],ae=v(F),I=b%R,ne=I%ae.boundary,de=I+ne;b+=ne,de!==0&&R-de<ae.storage&&(b+=R-de),N.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=ae.storage}}}const x=b%R;return x>0&&(b+=R-x),M.__size=b,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function p(M){const S=M.target;S.removeEventListener("dispose",p);const b=r.indexOf(S.__bindingPointIndex);r.splice(b,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:o,update:c,dispose:m}}class vl{constructor(e={}){const{canvas:t=Gp(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const u=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=en,this.toneMappingExposure=1;const b=this;let R=!1,x=0,C=0,A=null,_=-1,y=null;const P=new ht,N=new ht;let $=null;const L=new Ce(0);let W=0,F=t.width,ae=t.height,I=1,ne=null,de=null;const he=new ht(0,0,F,ae),Pe=new ht(0,0,F,ae);let Oe=!1;const Q=new dl;let oe=!1,ee=!1;const V=new gt,te=new gt,ue=new O,be=new ht,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function it(){return A===null?I:1}let D=i;function _t(E,H){return t.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qo}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),D===null){const H="webgl2";if(D=_t(H,E),D===null)throw _t(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Fe,je,Re,st,Ae,T,w,B,K,ie,Z,Se,fe,we,Ke,ce,xe,Ie,Be,Ee,nt,Xe,pt,z;function me(){Fe=new p0(D),Fe.init(),Xe=new K_(D,Fe),je=new l0(D,Fe,e,Xe),Re=new X_(D,Fe),je.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),st=new v0(D),Ae=new U_,T=new Y_(D,Fe,Re,Ae,je,Xe,st),w=new d0(b),B=new f0(b),K=new Mm(D),pt=new r0(D,K),ie=new m0(D,K,st,pt),Z=new y0(D,ie,K,st),Be=new _0(D,je,T),ce=new c0(Ae),Se=new D_(b,w,B,Fe,je,pt,ce),fe=new ny(b,Ae),we=new O_,Ke=new G_(Fe),Ie=new a0(b,w,B,Re,Z,g,o),xe=new W_(b,Z,je),z=new sy(D,st,je,Re),Ee=new o0(D,Fe,st),nt=new g0(D,Fe,st),st.programs=Se.programs,b.capabilities=je,b.extensions=Fe,b.properties=Ae,b.renderLists=we,b.shadowMap=xe,b.state=Re,b.info=st}me();const J=new ty(b,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(E){E!==void 0&&(I=E,this.setSize(F,ae,!1))},this.getSize=function(E){return E.set(F,ae)},this.setSize=function(E,H,j=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,ae=H,t.width=Math.floor(E*I),t.height=Math.floor(H*I),j===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(F*I,ae*I).floor()},this.setDrawingBufferSize=function(E,H,j){F=E,ae=H,I=j,t.width=Math.floor(E*j),t.height=Math.floor(H*j),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,H,j,X){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,H,j,X),Re.viewport(P.copy(he).multiplyScalar(I).round())},this.getScissor=function(E){return E.copy(Pe)},this.setScissor=function(E,H,j,X){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,H,j,X),Re.scissor(N.copy(Pe).multiplyScalar(I).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){Re.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(E=!0,H=!0,j=!0){let X=0;if(E){let G=!1;if(A!==null){const le=A.texture.format;G=le===rl||le===al||le===sl}if(G){const le=A.texture.type,ge=le===zi||le===En||le===js||le===fs||le===il||le===nl,Me=Ie.getClearColor(),Te=Ie.getClearAlpha(),ze=Me.r,$e=Me.g,ke=Me.b;ge?(u[0]=ze,u[1]=$e,u[2]=ke,u[3]=Te,D.clearBufferuiv(D.COLOR,0,u)):(v[0]=ze,v[1]=$e,v[2]=ke,v[3]=Te,D.clearBufferiv(D.COLOR,0,v))}else X|=D.COLOR_BUFFER_BIT}H&&(X|=D.DEPTH_BUFFER_BIT),j&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ie.dispose(),we.dispose(),Ke.dispose(),Ae.dispose(),w.dispose(),B.dispose(),Z.dispose(),pt.dispose(),z.dispose(),Se.dispose(),J.dispose(),J.removeEventListener("sessionstart",wl),J.removeEventListener("sessionend",Sl),an.stop()};function se(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=st.autoReset,H=xe.enabled,j=xe.autoUpdate,X=xe.needsUpdate,G=xe.type;me(),st.autoReset=E,xe.enabled=H,xe.autoUpdate=j,xe.needsUpdate=X,xe.type=G}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ve(E){const H=E.target;H.removeEventListener("dispose",Ve),yt(H)}function yt(E){Ut(E),Ae.remove(E)}function Ut(E){const H=Ae.get(E).programs;H!==void 0&&(H.forEach(function(j){Se.releaseProgram(j)}),E.isShaderMaterial&&Se.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,j,X,G,le){H===null&&(H=Ge);const ge=G.isMesh&&G.matrixWorld.determinant()<0,Me=bu(E,H,j,X,G);Re.setMaterial(X,ge);let Te=j.index,ze=1;if(X.wireframe===!0){if(Te=ie.getWireframeAttribute(j),Te===void 0)return;ze=2}const $e=j.drawRange,ke=j.attributes.position;let at=$e.start*ze,lt=($e.start+$e.count)*ze;le!==null&&(at=Math.max(at,le.start*ze),lt=Math.min(lt,(le.start+le.count)*ze)),Te!==null?(at=Math.max(at,0),lt=Math.min(lt,Te.count)):ke!=null&&(at=Math.max(at,0),lt=Math.min(lt,ke.count));const wt=lt-at;if(wt<0||wt===1/0)return;pt.setup(G,X,Me,j,Te);let bt,rt=Ee;if(Te!==null&&(bt=K.get(Te),rt=nt,rt.setIndex(bt)),G.isMesh)X.wireframe===!0?(Re.setLineWidth(X.wireframeLinewidth*it()),rt.setMode(D.LINES)):rt.setMode(D.TRIANGLES);else if(G.isLine){let Le=X.linewidth;Le===void 0&&(Le=1),Re.setLineWidth(Le*it()),G.isLineSegments?rt.setMode(D.LINES):G.isLineLoop?rt.setMode(D.LINE_LOOP):rt.setMode(D.LINE_STRIP)}else G.isPoints?rt.setMode(D.POINTS):G.isSprite&&rt.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)rt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))rt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Le=G._multiDrawStarts,It=G._multiDrawCounts,ct=G._multiDrawCount,pi=Te?K.get(Te).bytesPerElement:1,Cn=Ae.get(X).currentProgram.getUniforms();for(let ti=0;ti<ct;ti++)Cn.setValue(D,"_gl_DrawID",ti),rt.render(Le[ti]/pi,It[ti])}else if(G.isInstancedMesh)rt.renderInstances(at,wt,G.count);else if(j.isInstancedBufferGeometry){const Le=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,It=Math.min(j.instanceCount,Le);rt.renderInstances(at,wt,It)}else rt.render(at,wt)};function dt(E,H,j){E.transparent===!0&&E.side===Zt&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,ea(E,H,j),E.side=tn,E.needsUpdate=!0,ea(E,H,j),E.side=Zt):ea(E,H,j)}this.compile=function(E,H,j=null){j===null&&(j=E),m=Ke.get(j),m.init(H),S.push(m),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),E!==j&&E.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const X=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const le=G.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){const Me=le[ge];dt(Me,j,G),X.add(Me)}else dt(le,j,G),X.add(le)}),S.pop(),m=null,X},this.compileAsync=function(E,H,j=null){const X=this.compile(E,H,j);return new Promise(G=>{function le(){if(X.forEach(function(ge){Ae.get(ge).currentProgram.isReady()&&X.delete(ge)}),X.size===0){G(E);return}setTimeout(le,10)}Fe.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let fi=null;function Ai(E){fi&&fi(E)}function wl(){an.stop()}function Sl(){an.start()}const an=new cu;an.setAnimationLoop(Ai),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(E){fi=E,J.setAnimationLoop(E),E===null?an.stop():an.start()},J.addEventListener("sessionstart",wl),J.addEventListener("sessionend",Sl),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,H,A),m=Ke.get(E,S.length),m.init(H),S.push(m),te.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q.setFromProjectionMatrix(te),ee=this.localClippingEnabled,oe=ce.init(this.clippingPlanes,ee),p=we.get(E,M.length),p.init(),M.push(p),J.enabled===!0&&J.isPresenting===!0){const le=b.xr.getDepthSensingMesh();le!==null&&tr(le,H,-1/0,b.sortObjects)}tr(E,H,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(ne,de),De=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,De&&Ie.addToRenderList(p,E),this.info.render.frame++,oe===!0&&ce.beginShadows();const j=m.state.shadowsArray;xe.render(j,E,H),oe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,G=p.transmissive;if(m.setupLights(),H.isArrayCamera){const le=H.cameras;if(G.length>0)for(let ge=0,Me=le.length;ge<Me;ge++){const Te=le[ge];El(X,G,E,Te)}De&&Ie.render(E);for(let ge=0,Me=le.length;ge<Me;ge++){const Te=le[ge];Ml(p,E,Te,Te.viewport)}}else G.length>0&&El(X,G,E,H),De&&Ie.render(E),Ml(p,E,H);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(b,E,H),pt.resetDefaultState(),_=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],oe===!0&&ce.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function tr(E,H,j,X){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){X&&be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);const ge=Z.update(E),Me=E.material;Me.visible&&p.push(E,ge,Me,j,be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){const ge=Z.update(E),Me=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),be.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),be.copy(ge.boundingSphere.center)),be.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(Me)){const Te=ge.groups;for(let ze=0,$e=Te.length;ze<$e;ze++){const ke=Te[ze],at=Me[ke.materialIndex];at&&at.visible&&p.push(E,ge,at,j,be.z,ke)}}else Me.visible&&p.push(E,ge,Me,j,be.z,null)}}const le=E.children;for(let ge=0,Me=le.length;ge<Me;ge++)tr(le[ge],H,j,X)}function Ml(E,H,j,X){const G=E.opaque,le=E.transmissive,ge=E.transparent;m.setupLightsView(j),oe===!0&&ce.setGlobalState(b.clippingPlanes,j),X&&Re.viewport(P.copy(X)),G.length>0&&Qs(G,H,j),le.length>0&&Qs(le,H,j),ge.length>0&&Qs(ge,H,j),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function El(E,H,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new An(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Ks:zi,minFilter:xn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const le=m.state.transmissionRenderTarget[X.id],ge=X.viewport||P;le.setSize(ge.z,ge.w);const Me=b.getRenderTarget();b.setRenderTarget(le),b.getClearColor(L),W=b.getClearAlpha(),W<1&&b.setClearColor(16777215,.5),b.clear(),De&&Ie.render(j);const Te=b.toneMapping;b.toneMapping=en;const ze=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),oe===!0&&ce.setGlobalState(b.clippingPlanes,X),Qs(E,j,X),T.updateMultisampleRenderTarget(le),T.updateRenderTargetMipmap(le),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ke=0,at=H.length;ke<at;ke++){const lt=H[ke],wt=lt.object,bt=lt.geometry,rt=lt.material,Le=lt.group;if(rt.side===Zt&&wt.layers.test(X.layers)){const It=rt.side;rt.side=Vt,rt.needsUpdate=!0,Al(wt,j,X,bt,rt,Le),rt.side=It,rt.needsUpdate=!0,$e=!0}}$e===!0&&(T.updateMultisampleRenderTarget(le),T.updateRenderTargetMipmap(le))}b.setRenderTarget(Me),b.setClearColor(L,W),ze!==void 0&&(X.viewport=ze),b.toneMapping=Te}function Qs(E,H,j){const X=H.isScene===!0?H.overrideMaterial:null;for(let G=0,le=E.length;G<le;G++){const ge=E[G],Me=ge.object,Te=ge.geometry,ze=X===null?ge.material:X,$e=ge.group;Me.layers.test(j.layers)&&Al(Me,H,j,Te,ze,$e)}}function Al(E,H,j,X,G,le){E.onBeforeRender(b,H,j,X,G,le),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(b,H,j,X,E,le),G.transparent===!0&&G.side===Zt&&G.forceSinglePass===!1?(G.side=Vt,G.needsUpdate=!0,b.renderBufferDirect(j,H,X,G,E,le),G.side=tn,G.needsUpdate=!0,b.renderBufferDirect(j,H,X,G,E,le),G.side=Zt):b.renderBufferDirect(j,H,X,G,E,le),E.onAfterRender(b,H,j,X,G,le)}function ea(E,H,j){H.isScene!==!0&&(H=Ge);const X=Ae.get(E),G=m.state.lights,le=m.state.shadowsArray,ge=G.state.version,Me=Se.getParameters(E,G.state,le,H,j),Te=Se.getProgramCacheKey(Me);let ze=X.programs;X.environment=E.isMeshStandardMaterial?H.environment:null,X.fog=H.fog,X.envMap=(E.isMeshStandardMaterial?B:w).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",Ve),ze=new Map,X.programs=ze);let $e=ze.get(Te);if($e!==void 0){if(X.currentProgram===$e&&X.lightsStateVersion===ge)return Rl(E,Me),$e}else Me.uniforms=Se.getUniforms(E),E.onBeforeCompile(Me,b),$e=Se.acquireProgram(Me,Te),ze.set(Te,$e),X.uniforms=Me.uniforms;const ke=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=ce.uniform),Rl(E,Me),X.needsLights=wu(E),X.lightsStateVersion=ge,X.needsLights&&(ke.ambientLightColor.value=G.state.ambient,ke.lightProbe.value=G.state.probe,ke.directionalLights.value=G.state.directional,ke.directionalLightShadows.value=G.state.directionalShadow,ke.spotLights.value=G.state.spot,ke.spotLightShadows.value=G.state.spotShadow,ke.rectAreaLights.value=G.state.rectArea,ke.ltc_1.value=G.state.rectAreaLTC1,ke.ltc_2.value=G.state.rectAreaLTC2,ke.pointLights.value=G.state.point,ke.pointLightShadows.value=G.state.pointShadow,ke.hemisphereLights.value=G.state.hemi,ke.directionalShadowMap.value=G.state.directionalShadowMap,ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ke.spotShadowMap.value=G.state.spotShadowMap,ke.spotLightMatrix.value=G.state.spotLightMatrix,ke.spotLightMap.value=G.state.spotLightMap,ke.pointShadowMap.value=G.state.pointShadowMap,ke.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=$e,X.uniformsList=null,$e}function Tl(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=Ua.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Rl(E,H){const j=Ae.get(E);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function bu(E,H,j,X,G){H.isScene!==!0&&(H=Ge),T.resetTextureUnits();const le=H.fog,ge=X.isMeshStandardMaterial?H.environment:null,Me=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ms,Te=(X.isMeshStandardMaterial?B:w).get(X.envMap||ge),ze=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$e=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,lt=!!j.morphAttributes.color;let wt=en;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(wt=b.toneMapping);const bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rt=bt!==void 0?bt.length:0,Le=Ae.get(X),It=m.state.lights;if(oe===!0&&(ee===!0||E!==y)){const Ft=E===y&&X.id===_;ce.setState(X,E,Ft)}let ct=!1;X.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==It.state.version||Le.outputColorSpace!==Me||G.isBatchedMesh&&Le.batching===!1||!G.isBatchedMesh&&Le.batching===!0||G.isBatchedMesh&&Le.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Le.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Le.instancing===!1||!G.isInstancedMesh&&Le.instancing===!0||G.isSkinnedMesh&&Le.skinning===!1||!G.isSkinnedMesh&&Le.skinning===!0||G.isInstancedMesh&&Le.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Le.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Le.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Le.instancingMorph===!1&&G.morphTexture!==null||Le.envMap!==Te||X.fog===!0&&Le.fog!==le||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ce.numPlanes||Le.numIntersection!==ce.numIntersection)||Le.vertexAlphas!==ze||Le.vertexTangents!==$e||Le.morphTargets!==ke||Le.morphNormals!==at||Le.morphColors!==lt||Le.toneMapping!==wt||Le.morphTargetsCount!==rt)&&(ct=!0):(ct=!0,Le.__version=X.version);let pi=Le.currentProgram;ct===!0&&(pi=ea(X,H,G));let Cn=!1,ti=!1,Ss=!1;const vt=pi.getUniforms(),ai=Le.uniforms;if(Re.useProgram(pi.program)&&(Cn=!0,ti=!0,Ss=!0),X.id!==_&&(_=X.id,ti=!0),Cn||y!==E){Re.buffers.depth.getReversed()?(V.copy(E.projectionMatrix),qp(V),Wp(V),vt.setValue(D,"projectionMatrix",V)):vt.setValue(D,"projectionMatrix",E.projectionMatrix),vt.setValue(D,"viewMatrix",E.matrixWorldInverse);const Yt=vt.map.cameraPosition;Yt!==void 0&&Yt.setValue(D,ue.setFromMatrixPosition(E.matrixWorld)),je.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,ti=!0,Ss=!0)}if(G.isSkinnedMesh){vt.setOptional(D,G,"bindMatrix"),vt.setOptional(D,G,"bindMatrixInverse");const Ft=G.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),vt.setValue(D,"boneTexture",Ft.boneTexture,T))}G.isBatchedMesh&&(vt.setOptional(D,G,"batchingTexture"),vt.setValue(D,"batchingTexture",G._matricesTexture,T),vt.setOptional(D,G,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",G._indirectTexture,T),vt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",G._colorsTexture,T));const ri=j.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&Be.update(G,j,pi),(ti||Le.receiveShadow!==G.receiveShadow)&&(Le.receiveShadow=G.receiveShadow,vt.setValue(D,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ai.envMap.value=Te,ai.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&H.environment!==null&&(ai.envMapIntensity.value=H.environmentIntensity),ti&&(vt.setValue(D,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&xu(ai,Ss),le&&X.fog===!0&&fe.refreshFogUniforms(ai,le),fe.refreshMaterialUniforms(ai,X,I,ae,m.state.transmissionRenderTarget[E.id]),Ua.upload(D,Tl(Le),ai,T)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ua.upload(D,Tl(Le),ai,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(D,"center",G.center),vt.setValue(D,"modelViewMatrix",G.modelViewMatrix),vt.setValue(D,"normalMatrix",G.normalMatrix),vt.setValue(D,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ft=X.uniformsGroups;for(let Yt=0,ir=Ft.length;Yt<ir;Yt++){const rn=Ft[Yt];z.update(rn,pi),z.bind(rn,pi)}}return pi}function xu(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function wu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,H,j){Ae.get(E.texture).__webglTexture=H,Ae.get(E.depthTexture).__webglTexture=j;const X=Ae.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=j===void 0,X.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){const j=Ae.get(E);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,j=0){A=E,x=H,C=j;let X=!0,G=null,le=!1,ge=!1;if(E){const Te=Ae.get(E);if(Te.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Te.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Te.__hasExternalTextures)T.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ke=E.depthTexture;if(Te.__boundDepthTexture!==ke){if(ke!==null&&Ae.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ge=!0);const $e=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[H])?G=$e[H][j]:G=$e[H],le=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?G=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?G=$e[j]:G=$e,P.copy(E.viewport),N.copy(E.scissor),$=E.scissorTest}else P.copy(he).multiplyScalar(I).floor(),N.copy(Pe).multiplyScalar(I).floor(),$=Oe;if(Re.bindFramebuffer(D.FRAMEBUFFER,G)&&X&&Re.drawBuffers(E,G),Re.viewport(P),Re.scissor(N),Re.setScissorTest($),le){const Te=Ae.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Te.__webglTexture,j)}else if(ge){const Te=Ae.get(E.texture),ze=H||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.__webglTexture,j||0,ze)}_=-1},this.readRenderTargetPixels=function(E,H,j,X,G,le,ge){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){Re.bindFramebuffer(D.FRAMEBUFFER,Me);try{const Te=E.texture,ze=Te.format,$e=Te.type;if(!je.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-X&&j>=0&&j<=E.height-G&&D.readPixels(H,j,X,G,Xe.convert(ze),Xe.convert($e),le)}finally{const Te=A!==null?Ae.get(A).__webglFramebuffer:null;Re.bindFramebuffer(D.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,H,j,X,G,le,ge){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){const Te=E.texture,ze=Te.format,$e=Te.type;if(!je.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-X&&j>=0&&j<=E.height-G){Re.bindFramebuffer(D.FRAMEBUFFER,Me);const ke=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ke),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),D.readPixels(H,j,X,G,Xe.convert(ze),Xe.convert($e),0);const at=A!==null?Ae.get(A).__webglFramebuffer:null;Re.bindFramebuffer(D.FRAMEBUFFER,at);const lt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Vp(D,lt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ke),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.deleteBuffer(ke),D.deleteSync(lt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,j=0){E.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-j),G=Math.floor(E.image.width*X),le=Math.floor(E.image.height*X),ge=H!==null?H.x:0,Me=H!==null?H.y:0;T.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,ge,Me,G,le),Re.unbindTexture()};const Su=D.createFramebuffer(),Mu=D.createFramebuffer();this.copyTextureToTexture=function(E,H,j=null,X=null,G=0,le=null){E.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],H=arguments[2],le=arguments[3]||0,j=null),le===null&&(G!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=G,G=0):le=0);let ge,Me,Te,ze,$e,ke,at,lt,wt;const bt=E.isCompressedTexture?E.mipmaps[le]:E.image;if(j!==null)ge=j.max.x-j.min.x,Me=j.max.y-j.min.y,Te=j.isBox3?j.max.z-j.min.z:1,ze=j.min.x,$e=j.min.y,ke=j.isBox3?j.min.z:0;else{const ri=Math.pow(2,-G);ge=Math.floor(bt.width*ri),Me=Math.floor(bt.height*ri),E.isDataArrayTexture?Te=bt.depth:E.isData3DTexture?Te=Math.floor(bt.depth*ri):Te=1,ze=0,$e=0,ke=0}X!==null?(at=X.x,lt=X.y,wt=X.z):(at=0,lt=0,wt=0);const rt=Xe.convert(H.format),Le=Xe.convert(H.type);let It;H.isData3DTexture?(T.setTexture3D(H,0),It=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(T.setTexture2DArray(H,0),It=D.TEXTURE_2D_ARRAY):(T.setTexture2D(H,0),It=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const ct=D.getParameter(D.UNPACK_ROW_LENGTH),pi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Cn=D.getParameter(D.UNPACK_SKIP_PIXELS),ti=D.getParameter(D.UNPACK_SKIP_ROWS),Ss=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,bt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ke);const vt=E.isDataArrayTexture||E.isData3DTexture,ai=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const ri=Ae.get(E),Ft=Ae.get(H),Yt=Ae.get(ri.__renderTarget),ir=Ae.get(Ft.__renderTarget);Re.bindFramebuffer(D.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let rn=0;rn<Te;rn++)vt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,G,ke+rn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(H).__webglTexture,le,wt+rn)),D.blitFramebuffer(ze,$e,ge,Me,at,lt,ge,Me,D.DEPTH_BUFFER_BIT,D.NEAREST);Re.bindFramebuffer(D.READ_FRAMEBUFFER,null),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Ae.has(E)){const ri=Ae.get(E),Ft=Ae.get(H);Re.bindFramebuffer(D.READ_FRAMEBUFFER,Su),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mu);for(let Yt=0;Yt<Te;Yt++)vt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ri.__webglTexture,G,ke+Yt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ri.__webglTexture,G),ai?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.__webglTexture,le,wt+Yt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ft.__webglTexture,le),G!==0?D.blitFramebuffer(ze,$e,ge,Me,at,lt,ge,Me,D.COLOR_BUFFER_BIT,D.NEAREST):ai?D.copyTexSubImage3D(It,le,at,lt,wt+Yt,ze,$e,ge,Me):D.copyTexSubImage2D(It,le,at,lt,ze,$e,ge,Me);Re.bindFramebuffer(D.READ_FRAMEBUFFER,null),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ai?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(It,le,at,lt,wt,ge,Me,Te,rt,Le,bt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(It,le,at,lt,wt,ge,Me,Te,rt,bt.data):D.texSubImage3D(It,le,at,lt,wt,ge,Me,Te,rt,Le,bt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,le,at,lt,ge,Me,rt,Le,bt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,le,at,lt,bt.width,bt.height,rt,bt.data):D.texSubImage2D(D.TEXTURE_2D,le,at,lt,ge,Me,rt,Le,bt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ct),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Cn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ti),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ss),le===0&&H.generateMipmaps&&D.generateMipmap(It),Re.unbindTexture()},this.copyTextureToTexture3D=function(E,H,j=null,X=null,G=0){return E.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,X=arguments[1]||null,E=arguments[2],H=arguments[3],G=arguments[4]||0),es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,j,X,G)},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),Re.unbindTexture()},this.resetState=function(){x=0,C=0,A=null,Re.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const ay=["badword","hack","cheat","scam"];function od(n){let e=n.replace(/[<>]/g,"").trim().slice(0,180);for(const t of ay)e=e.replace(new RegExp(t,"gi"),"***");return e}function ry(){const n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<6;t++)e+=n[Math.floor(Math.random()*n.length)];return e}function ld(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`match_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}class oy{constructor(){U(this,"activeRoom",null);U(this,"pendingApproval",null);U(this,"channel",null);U(this,"chatMessages",[]);U(this,"pingMs",0);U(this,"pingTimer",null);U(this,"connectionState","idle");U(this,"listeners",new Set);U(this,"eventListeners",new Set);U(this,"unsubLan",null)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onCombatEvent(e){return this.eventListeners.add(e),()=>this.eventListeners.delete(e)}emit(){this.listeners.forEach(e=>e())}emitEvent(e){this.eventListeners.forEach(t=>t(e))}getRoom(){return this.activeRoom}getPendingApproval(){return this.pendingApproval}clearPendingApproval(){this.pendingApproval=null,this.emit()}getChat(){return this.chatMessages}getPingMs(){return this.pingMs}getConnectionState(){return this.connectionState}async createRoom(e){const t=k.getProfile();if(!t)return{ok:!1,error:"Sign in required"};await this.leaveRoom(),this.pendingApproval=null;const i=Math.max(2,Math.min(24,Math.round(e.maxPlayers||4))),s=ry(),a=e.gameMode==="ffa",r=a?0:e.teamCount?Math.max(2,Math.min(4,e.teamCount)):e.gameMode==="2v2v2"||e.gameMode==="3v3v2"?3:2,l=e.mapId||e.customRules.mapId||"urban_outpost",o=e.botDifficulty||e.customRules.botDifficulty||"normal",c={...e.customRules,mapId:l,teamCount:r,teamSizes:e.teamSizes||e.gameMode,botDifficulty:o},d={user_id:t.id,username:t.username,player_code:t.player_code,avatar_id:t.avatar_id||"cyber_striker",online_status:"online",team:a?"ffa":"alpha",is_ready:!0,is_connected:!0,ping_ms:0,is_bot:!1};let h=`room_${Date.now()}`,f,g;const u=new Date(Date.now()+2*60*60*1e3).toISOString();if(e.transport==="lan_wifi"){const p=Ne.startLanHost(s,t.username,e.gameMode);if(!p.ok)return{ok:!1,error:p.error||"LAN Wi-Fi host unavailable"};f=p.ip,g=p.port}else if(e.transport==="supabase_realtime"){if(!k.isSignedInCloud||!k.client)return{ok:!1,error:"Sign in with Google or Email for Online Free Rooms (or choose Local Wi-Fi LAN / Practice Bots)."};let p=null;if(e.password?.trim()){const S=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(`${s}:${e.password.trim()}`));p=Array.from(new Uint8Array(S)).map(b=>b.toString(16).padStart(2,"0")).join("")}const{data:m,error:M}=await k.client.from("msar_rooms").insert({room_code:s,host_id:t.id,room_name:e.roomName.trim()||`${t.username}'s Arena`,game_mode:e.gameMode,is_private:e.isPrivate,require_host_approval:!!e.requireHostApproval,expires_at:u,password_hash:p,max_players:i,allow_spectators:e.allowSpectators,custom_rules:c,status:"waiting"}).select("id").single();if(M||!m)return{ok:!1,error:M?.message||"Could not create online room"};h=m.id,await k.client.from("msar_room_participants").upsert({room_id:h,user_id:t.id,team:d.team,is_ready:!0,is_connected:!0},{onConflict:"room_id,user_id"})}const v=e.transport==="local_bots"?!0:!!e.botsEnabled;return this.activeRoom={id:h,room_code:s,host_id:t.id,room_name:e.roomName.trim()||`${t.username}'s Arena`,game_mode:e.gameMode,map_id:l,team_count:r,team_sizes:e.teamSizes||e.gameMode,is_private:e.isPrivate,has_password:!!e.password?.trim(),require_host_approval:!!e.requireHostApproval,bots_enabled:v,bot_difficulty:o,expires_at:u,max_players:i,allow_spectators:e.allowSpectators,custom_rules:c,status:"waiting",transport:e.transport,lan_ip:f,lan_port:g,participants:[d],pending_requests:[],rematch_votes:[]},this.chatMessages=[{id:`sys_${Date.now()}`,sender_id:"system",sender_name:"COMMAND",body:`FREE Room ${s} created (${a?"Free-for-All Individual":`${e.gameMode.toUpperCase()} • ${r} Teams`} • Map: ${l.replace(/_/g," ")} • Max ${i} Players).`,created_at:new Date().toISOString()}],v&&this.populateOptionalBots(),e.transport==="supabase_realtime"?this.connectRealtimeChannel(s):e.transport==="lan_wifi"&&this.bindLanListener(),this.emit(),{ok:!0,room:this.activeRoom}}setBotsEnabled(e){this.activeRoom&&(this.activeRoom.bots_enabled=e,this.activeRoom.participants=this.activeRoom.participants.filter(t=>!t.is_bot),e&&this.populateOptionalBots(),this.emit())}buildWhatsAppInviteMessage(){if(!this.activeRoom)return"";const e=this.activeRoom,t=`https://mobeen-strike-ar.vercel.app/?join=${e.room_code}`;return["⚡ MOBEEN STRIKE AR — FREE PRIVATE ROOM INVITE",`Mode: ${e.game_mode==="ffa"?`FREE-FOR-ALL (Up to ${e.max_players} Players)`:`${e.game_mode.toUpperCase()} (${e.team_count||2} Teams • Up to ${e.max_players} Players)`}`,`Map: ${(e.map_id||"urban_outpost").replace(/_/g," ").toUpperCase()}`,`Room: ${e.room_name}`,`Room Code: ${e.room_code}`,e.lan_ip?`Wi-Fi LAN Host: ${e.lan_ip}:${e.lan_port}`:`Tap to Open in Mobeen Strike AR: ${t}`].join(`
`)}async syncRoomStateFromServer(){if(!this.activeRoom||!k.isSignedInCloud||!k.client||this.activeRoom.transport!=="supabase_realtime")return;const{data:e,error:t}=await k.client.functions.invoke("msar-room-action",{body:{action:"get_room_state",room_id:this.activeRoom.id}});if(!(t||!e?.room)){if(this.activeRoom.host_id=e.room.host_id,this.activeRoom.status=e.room.status,this.activeRoom.rematch_votes=e.room.rematch_votes||[],Array.isArray(e.pending_requests)&&(this.activeRoom.pending_requests=e.pending_requests),Array.isArray(e.participants)&&e.participants.length>0){const i=this.activeRoom.participants.filter(a=>a.is_bot),s=e.participants.map(a=>{const r=this.activeRoom?.participants.find(l=>l.user_id===a.user_id);return{...a,ping_ms:r?.ping_ms??a.ping_ms??this.pingMs,is_connected:r?.is_connected??a.is_connected??!0}});this.activeRoom.participants=[...s,...i]}this.emit()}}async refreshPendingJoinRequests(){await this.syncRoomStateFromServer()}async respondJoinRequest(e,t){if(!k.isSignedInCloud||!k.client)return{ok:!1,error:"Cloud required"};const{data:i,error:s}=await k.client.functions.invoke("msar-room-action",{body:{action:"respond_join_request",request_id:e,approve:t}});if(s||i?.error)return{ok:!1,error:s?.message||i?.error};if(this.activeRoom&&Array.isArray(i?.participants)){const a=this.activeRoom.participants.filter(r=>r.is_bot);this.activeRoom.participants=[...i.participants,...a]}return await this.syncRoomStateFromServer(),{ok:!0}}async joinRoomByCode(e,t="",i=!1){const s=k.getProfile();if(!s||!k.isSignedInCloud||!k.client)return{ok:!1,error:"Sign in with Google or Email to join Online Free Room Codes."};const a=e.trim().toUpperCase();if(!a||a.length<4)return{ok:!1,error:"Invalid room code. Enter a 6-character code."};const{data:r,error:l}=await k.client.functions.invoke("msar-room-action",{body:{action:"request_join",room_code:a,password:t,as_spectator:i}});if(l){let h=l.message||"Unable to join room.";const f=l.context;if(f&&typeof f.json=="function")try{const g=await f.json();if(g?.error&&(h=String(g.error)),g?.rejected)return this.pendingApproval=null,this.emit(),{ok:!1,rejected:!0,error:h}}catch{}return{ok:!1,error:h}}if(r?.pending_approval){const h=r.message||"Join request sent — waiting for host approval.";return this.pendingApproval={roomCode:a,password:t,message:h},this.emit(),{ok:!0,pendingApproval:!0,message:h}}if(!r?.room)return{ok:!1,error:r?.error||"Room code not found, full, or expired."};this.pendingApproval=null,await this.leaveRoom();const o=r.room,c=o.game_mode==="ffa",d=Array.isArray(r.participants)&&r.participants.length>0?r.participants:[{user_id:s.id,username:s.username,player_code:s.player_code,avatar_id:s.avatar_id||"cyber_striker",online_status:"online",team:i?"spectator":c?"ffa":"omega",is_ready:!1,is_connected:!0,ping_ms:0}];return this.activeRoom={id:o.id,room_code:o.room_code,host_id:o.host_id,room_name:o.room_name,game_mode:o.game_mode,map_id:o.custom_rules?.mapId||"urban_outpost",team_count:c?0:o.custom_rules?.teamCount||(o.game_mode==="2v2v2"||o.game_mode==="3v3v2"?3:2),team_sizes:o.custom_rules?.teamSizes||o.game_mode,is_private:o.is_private,has_password:!!o.password_hash,require_host_approval:!!o.require_host_approval,bots_enabled:!1,bot_difficulty:o.custom_rules?.botDifficulty||"normal",expires_at:o.expires_at,max_players:o.max_players,allow_spectators:o.allow_spectators,custom_rules:o.custom_rules,status:o.status,transport:"supabase_realtime",participants:d,pending_requests:[],rematch_votes:o.rematch_votes||[]},this.chatMessages=[{id:`sys_${Date.now()}`,sender_id:"system",sender_name:"COMMAND",body:`Joined FREE Room ${o.room_code} (${c?"Free-for-All":o.game_mode.toUpperCase()}).`,created_at:new Date().toISOString()}],this.connectRealtimeChannel(o.room_code),this.emit(),{ok:!0}}async checkPendingApprovalAndJoin(){return this.pendingApproval?this.joinRoomByCode(this.pendingApproval.roomCode,this.pendingApproval.password):{ok:!1,error:"No pending join request"}}joinLanRoom(e,t,i){const s=k.getProfile();if(!s)return{ok:!1,error:"Sign in required"};const a=Ne.connectLanHost(e,t);return a.ok?(this.activeRoom={id:`lan_${Date.now()}`,room_code:i||"LAN",host_id:"lan_host",room_name:`Wi-Fi Arena (${e})`,game_mode:"tdm",is_private:!0,has_password:!1,bots_enabled:!1,max_players:12,allow_spectators:!0,custom_rules:{scoreLimit:15,timeLimitSec:180,friendlyFire:!1,abilitiesEnabled:!0},status:"waiting",transport:"lan_wifi",lan_ip:e,lan_port:t,participants:[{user_id:s.id,username:s.username,player_code:s.player_code,avatar_id:s.avatar_id||"cyber_striker",online_status:"online",team:"omega",is_ready:!1,is_connected:!0,ping_ms:6}],rematch_votes:[]},this.bindLanListener(),this.broadcast({type:"ready",senderId:s.id,senderName:s.username,payload:{player_code:s.player_code,avatar_id:s.avatar_id||"cyber_striker",team:"omega",is_ready:!1},ts:Date.now()}),this.emit(),{ok:!0}):{ok:!1,error:a.error||"Unable to connect to LAN host"}}populateOptionalBots(){if(!this.activeRoom)return;const e=this.activeRoom.game_mode,t=this.activeRoom.participants.filter(r=>!r.is_bot),i=Math.max(0,this.activeRoom.max_players-t.length),s=["alpha","omega","delta","bravo"].slice(0,Math.max(2,Math.min(4,this.activeRoom.team_count||(e==="2v2v2"||e==="3v3v2"?3:2)))),a=["[BOT] Viper","[BOT] Onyx","[BOT] Valkyrie","[BOT] Nova","[BOT] Titan","[BOT] Apex","[BOT] Pulse","[BOT] Spectre","[BOT] Helios","[BOT] Gaper","[BOT] Cipher","[BOT] Recon"];for(let r=0;r<i;r++){let l="ffa";e!=="ffa"&&(l=s.reduce((o,c)=>{const d=this.activeRoom.participants.filter(f=>f.team===c).length,h=this.activeRoom.participants.filter(f=>f.team===o).length;return d<h?c:o},s[0])),this.activeRoom.participants.push({user_id:`bot_${r+1}`,username:`${a[r%a.length]}${r>=a.length?` #${r+1}`:""}`,player_code:`BOT-${r+1}`,avatar_id:"drone_ace",online_status:"online",team:l,is_ready:!0,is_connected:!0,ping_ms:8,is_bot:!0})}}async trackPresence(){const e=k.getProfile();if(!this.channel||!e||!this.activeRoom)return;const t=this.activeRoom.participants.find(i=>i.user_id===e.id);try{await this.channel.track({username:e.username,player_code:e.player_code,avatar_id:e.avatar_id||"cyber_striker",online_status:"online",team:t?.team||(this.activeRoom.game_mode==="ffa"?"ffa":"alpha"),is_ready:!!t?.is_ready,ping_ms:this.pingMs})}catch{}}connectRealtimeChannel(e){const t=k.client,i=k.getProfile();if(!t||!i)return;this.connectionState="connecting";const s=t.channel(`msar_room_${e}`,{config:{presence:{key:i.id},broadcast:{self:!1}}});s.on("broadcast",{event:"combat"},({payload:a})=>this.handleIncomingEvent(a)).on("presence",{event:"sync"},()=>{if(!this.activeRoom)return;const a=s.presenceState(),r=[];for(const[l,o]of Object.entries(a)){const c=o[0]||{};r.push({user_id:l,username:String(c.username||"Player"),player_code:String(c.player_code||"MS-000000"),avatar_id:String(c.avatar_id||"cyber_striker"),online_status:"online",team:c.team||(this.activeRoom.game_mode==="ffa"?"ffa":"alpha"),is_ready:!!c.is_ready,is_connected:!0,ping_ms:Number(c.ping_ms||this.pingMs),is_bot:!1})}if(r.length>0){const l=this.activeRoom.participants.filter(o=>o.is_bot);this.activeRoom.participants=[...r,...l],this.emit()}}).subscribe(async a=>{a==="SUBSCRIBED"?(this.connectionState="connected",await this.trackPresence(),this.startPingLoop(),this.emit()):(a==="CHANNEL_ERROR"||a==="TIMED_OUT")&&(this.connectionState="reconnecting",this.emit())}),this.channel=s}bindLanListener(){this.unsubLan?.(),this.connectionState="connected",this.pingMs=6,this.unsubLan=Ne.onLanMessage(e=>this.handleIncomingEvent(e))}startPingLoop(){this.pingTimer&&clearInterval(this.pingTimer),this.pingTimer=window.setInterval(()=>{const e=k.getProfile();!e||!this.activeRoom||this.broadcast({type:"ping",senderId:e.id,senderName:e.username,payload:{sentAt:Date.now()},ts:Date.now()})},3500)}handleIncomingEvent(e){if(!this.activeRoom)return;const t=k.getProfile();if(e.type==="ping"&&t&&e.senderId!==t.id){this.broadcast({type:"pong",senderId:t.id,senderName:t.username,payload:{sentAt:e.payload.sentAt,targetId:e.senderId},ts:Date.now()});return}if(e.type==="pong"&&t&&e.payload.targetId===t.id){const i=Number(e.payload.sentAt||0);i>0&&(this.pingMs=Math.max(4,Math.min(999,Math.round((Date.now()-i)/2))),this.emit());return}if(e.type==="chat"){this.chatMessages=[...this.chatMessages,{id:`m_${e.ts}`,sender_id:e.senderId,sender_name:e.senderName,body:od(String(e.payload.body||"")),created_at:new Date(e.ts).toISOString()}].slice(-40),this.emit();return}if(e.type==="ready"||e.type==="team"){const i=this.activeRoom.participants.find(s=>s.user_id===e.senderId);i?(typeof e.payload.is_ready=="boolean"&&(i.is_ready=e.payload.is_ready),typeof e.payload.team=="string"&&(i.team=e.payload.team),typeof e.payload.avatar_id=="string"&&(i.avatar_id=e.payload.avatar_id)):this.activeRoom.participants.push({user_id:e.senderId,username:e.senderName,player_code:String(e.payload.player_code||"SYNC"),avatar_id:String(e.payload.avatar_id||"cyber_striker"),online_status:"online",team:e.payload.team||(this.activeRoom.game_mode==="ffa"?"ffa":"omega"),is_ready:!!e.payload.is_ready,is_connected:!0,ping_ms:this.pingMs||10}),this.emit();return}if(e.type==="rematch"){this.activeRoom.rematch_votes.includes(e.senderId)||(this.activeRoom.rematch_votes.push(e.senderId),this.chatMessages=[...this.chatMessages,{id:`rm_${e.ts}`,sender_id:"system",sender_name:"COMMAND",body:`${e.senderName} voted for a Rematch (${this.activeRoom.rematch_votes.length} votes).`,created_at:new Date(e.ts).toISOString()}].slice(-40),this.emit());return}if(e.type==="host_changed"&&typeof e.payload.newHostId=="string"){this.activeRoom.host_id=e.payload.newHostId,this.emit();return}if(e.type==="start"){this.activeRoom.status="in_progress",this.activeRoom.match_id=String(e.payload.matchId||ld()),this.activeRoom.match_started_at=Number(e.payload.matchStartedAt||Date.now()),typeof e.payload.botsEnabled=="boolean"&&(this.activeRoom.bots_enabled=e.payload.botsEnabled),Array.isArray(e.payload.participants)&&e.payload.participants.length>0&&(this.activeRoom.participants=e.payload.participants),this.emit(),this.emitEvent(e);return}this.emitEvent(e)}broadcast(e){this.activeRoom&&(this.activeRoom.transport==="supabase_realtime"&&this.channel?this.channel.send({type:"broadcast",event:"combat",payload:e}):this.activeRoom.transport==="lan_wifi"&&Ne.sendLanMessage(e))}async startMatchBroadcast(){const e=k.getProfile(),t=ld(),i=Date.now()+2100;return!this.activeRoom||!e?{matchId:t,matchStartedAt:i}:(this.activeRoom.status="in_progress",this.activeRoom.match_id=t,this.activeRoom.match_started_at=i,this.activeRoom.rematch_votes=[],this.activeRoom.transport==="supabase_realtime"&&k.isSignedInCloud&&k.client&&k.client.functions.invoke("msar-room-action",{body:{action:"start_match",room_id:this.activeRoom.id}}).catch(()=>{}),this.broadcast({type:"start",senderId:e.id,senderName:e.username,payload:{matchId:t,matchStartedAt:i,mode:this.activeRoom.game_mode,customRules:this.activeRoom.custom_rules,botsEnabled:!!this.activeRoom.bots_enabled,participants:this.activeRoom.participants},ts:Date.now()}),this.emit(),{matchId:t,matchStartedAt:i})}toggleReady(){const e=k.getProfile();if(!this.activeRoom||!e)return;const t=this.activeRoom.participants.find(i=>i.user_id===e.id);t&&(t.is_ready=!t.is_ready,this.trackPresence(),this.broadcast({type:"ready",senderId:e.id,senderName:e.username,payload:{is_ready:t.is_ready,team:t.team,player_code:e.player_code,avatar_id:e.avatar_id},ts:Date.now()}),this.activeRoom.transport==="supabase_realtime"&&k.isSignedInCloud&&k.client&&k.client.from("msar_room_participants").update({is_ready:t.is_ready}).eq("room_id",this.activeRoom.id).eq("user_id",e.id).then(()=>{}),this.emit())}switchTeam(e){const t=k.getProfile();if(!this.activeRoom||!t||this.activeRoom.game_mode==="ffa"&&(e==="alpha"||e==="omega"||e==="delta"||e==="bravo"))return;const i=this.activeRoom.participants.find(s=>s.user_id===t.id);i&&(i.team=e,this.trackPresence(),this.broadcast({type:"team",senderId:t.id,senderName:t.username,payload:{team:e,is_ready:i.is_ready,player_code:t.player_code,avatar_id:t.avatar_id},ts:Date.now()}),this.activeRoom.transport==="supabase_realtime"&&k.isSignedInCloud&&k.client&&k.client.from("msar_room_participants").update({team:e}).eq("room_id",this.activeRoom.id).eq("user_id",t.id).then(()=>{}),this.emit())}sendChatMessage(e){const t=k.getProfile();if(!this.activeRoom||!t)return;const i=od(e);i&&(this.chatMessages.push({id:`m_${Date.now()}`,sender_id:t.id,sender_name:t.username,body:i,created_at:new Date().toISOString()}),this.broadcast({type:"chat",senderId:t.id,senderName:t.username,payload:{body:i},ts:Date.now()}),this.emit())}voteRematch(){const e=k.getProfile();!this.activeRoom||!e||(this.activeRoom.status="waiting",this.activeRoom.rematch_votes.includes(e.id)||this.activeRoom.rematch_votes.push(e.id),this.broadcast({type:"rematch",senderId:e.id,senderName:e.username,payload:{},ts:Date.now()}),k.isSignedInCloud&&k.client&&this.activeRoom.transport==="supabase_realtime"&&k.client.functions.invoke("msar-room-action",{body:{action:"vote_rematch",room_id:this.activeRoom.id}}),this.emit())}async leaveRoom(){if(this.activeRoom&&this.activeRoom.transport==="supabase_realtime"&&k.isSignedInCloud&&k.client){const e=k.getProfile();try{const{data:t}=await k.client.functions.invoke("msar-room-action",{body:{action:"transfer_host_or_close",room_id:this.activeRoom.id}});t?.new_host_id&&e&&this.broadcast({type:"host_changed",senderId:e.id,senderName:e.username,payload:{newHostId:t.new_host_id},ts:Date.now()})}catch{}}this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null),this.channel&&(await this.channel.unsubscribe(),this.channel=null),this.unsubLan?.(),this.unsubLan=null,Ne.stopLan(),this.activeRoom=null,this.chatMessages=[],this.connectionState="idle",this.emit()}}const He=new oy,cd=new Map;function ws(n,e,t,i=1){const s=`${n}_${e}_${i}`,a=cd.get(s);if(a)return a;if(typeof document>"u")return new Ha({});const r=document.createElement("canvas");r.width=e,r.height=e;const l=r.getContext("2d");l&&t(l,e);const o=new Ha(r);return o.wrapS=Mn,o.wrapT=Mn,i!==1&&o.repeat.set(i,i),o.needsUpdate=!0,cd.set(s,o),o}function _l(){return ws("brushed_metal_bump",256,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<e;t+=2){const i=112+Math.floor(Math.sin(t*1.7)*14+t%7*3);n.fillStyle=`rgb(${i},${i},${i})`,n.fillRect(0,t,e,1)}n.strokeStyle="#383838",n.lineWidth=2,n.strokeRect(8,8,e-16,e-16),n.beginPath(),n.moveTo(0,e*.5),n.lineTo(e,e*.5),n.stroke(),n.fillStyle="#b8b8b8";for(const[t,i]of[[20,20],[e-20,20],[20,e-20],[e-20,e-20]])n.beginPath(),n.arc(t,i,4,0,Math.PI*2),n.fill()})}function pu(){return ws("polymer_grip_bump",128,(n,e)=>{n.fillStyle="#555555",n.fillRect(0,0,e,e),n.fillStyle="#aaaaaa";const t=8;for(let i=0;i<e;i+=t)for(let s=0;s<e;s+=t){const a=i/t%2===0?0:t/2;n.fillRect((s+a)%e,i,3,3)}},3)}function Ga(n="#2a332d",e="#1d2420"){return ws(`fabric_${n}_${e}`,256,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i),t.fillStyle=e;for(let s=0;s<28;s++){const a=s*53%i,r=s*97%i,l=22+s%4*14,o=16+s*3%4*10;t.globalAlpha=.35,t.fillRect(a,r,l,o)}t.globalAlpha=.22,t.strokeStyle="#000000",t.lineWidth=1;for(let s=0;s<i;s+=8)t.beginPath(),t.moveTo(s,0),t.lineTo(s,i),t.moveTo(0,s),t.lineTo(i,s),t.stroke();t.globalAlpha=1},2)}function Na(n="#6b727a",e=2){return ws(`concrete_${n}`,256,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let s=0;s<650;s++){const a=s*73%i,r=s*139%i,l=s%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.09)";t.fillStyle=l,t.fillRect(a,r,2+s%4,2+s%3)}t.strokeStyle="rgba(0,0,0,0.24)",t.lineWidth=2,t.strokeRect(1,1,i-2,i/2-2),t.strokeRect(1,i/2+1,i-2,i/2-2)},e)}function ly(n=8){return ws("asphalt_road",256,(e,t)=>{e.fillStyle="#262a30",e.fillRect(0,0,t,t);for(let i=0;i<900;i++){const s=i*61%t,a=i*113%t;e.fillStyle=i%3===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.14)",e.fillRect(s,a,2,2)}e.strokeStyle="rgba(255,255,255,0.05)",e.lineWidth=1,e.beginPath(),e.moveTo(0,t*.25),e.lineTo(t,t*.27),e.stroke()},n)}function Qa(n=2){return ws("steel_plate",256,(e,t)=>{e.fillStyle="#2c3440",e.fillRect(0,0,t,t),e.strokeStyle="#141920",e.lineWidth=4,e.strokeRect(4,4,t-8,t-8),e.strokeStyle="rgba(255,255,255,0.08)",e.lineWidth=2,e.strokeRect(10,10,t-20,t-20),e.fillStyle="#556070";for(const[i,s]of[[18,18],[t-18,18],[18,t-18],[t-18,t-18]])e.beginPath(),e.arc(i,s,4,0,Math.PI*2),e.fill()},n)}function yl(n,e){try{const t=new Go(n);t.compileEquirectangularShader();const i=new Ya;i.background=new Ce(1450549);const s=new hi(16,16),a=new Y(s,new Et({color:15660543,side:Zt}));a.position.set(0,10,0),a.rotation.x=Math.PI/2,i.add(a);const r=new Y(new hi(10,6),new Et({color:16770229,side:Zt}));r.position.set(10,6,8),r.lookAt(0,0,0),i.add(r);const l=new Y(new hi(10,6),new Et({color:6797281,side:Zt}));l.position.set(-10,4,-8),l.lookAt(0,0,0),i.add(l);const o=new Y(s,new Et({color:1843238,side:Zt}));o.position.set(0,-8,0),o.rotation.x=Math.PI/2,i.add(o);const c=t.fromScene(i,.04);e.environment=c.texture,t.dispose()}catch{}}function dd(n,e,t,i,s){let a=Math.max(-s+t,Math.min(s-t,n)),r=Math.max(-s+t,Math.min(s-t,e));for(let l=0;l<2;l++){for(const o of i){const c=o.minX-t,d=o.maxX+t,h=o.minZ-t,f=o.maxZ+t;if(a>c&&a<d&&r>h&&r<f){const g=a-c,u=d-a,v=r-h,p=f-r,m=Math.min(g,u,v,p);m===g?a=c:m===u?a=d:m===v?r=h:r=f}}a=Math.max(-s+t,Math.min(s-t,a)),r=Math.max(-s+t,Math.min(s-t,r))}return{x:a,z:r}}function cy(n,e,t){for(const i of t)if(n>=i.minX&&n<=i.maxX&&e>=i.minZ&&e<=i.maxZ)return!0;return!1}function dy(n,e="urban_outpost"){const t=new Dt,i=[],s=[],a=e==="indoor_cqb"?17.4:21.2,r=n!=="low",l={urban_outpost:{sky:1582392,fog:1582392,fogDens:.016,sun:16773596,sunInt:2.2,amb:.92,groundTint:"#262a30",wallTint:"#6e7680"},industrial_facility:{sky:1975596,fog:1975596,fogDens:.018,sun:14411504,sunInt:1.9,amb:.88,groundTint:"#323840",wallTint:"#525b66"},desert_outpost:{sky:8037580,fog:12757122,fogDens:.014,sun:16770227,sunInt:2.6,amb:1.05,groundTint:"#b39567",wallTint:"#b89f78"},forest_tactical:{sky:2767668,fog:2504753,fogDens:.022,sun:14676696,sunInt:1.85,amb:.9,groundTint:"#2e3c28",wallTint:"#555d52"},indoor_cqb:{sky:1185568,fog:1185568,fogDens:.02,sun:14412542,sunInt:1.4,amb:1.05,groundTint:"#3a414a",wallTint:"#616a75"},night_ops:{sky:462106,fog:462106,fogDens:.024,sun:9353456,sunInt:1.15,amb:.55,groundTint:"#1b2029",wallTint:"#343c47"}}[e],o=ly(10),c=Na(l.wallTint,2),d=Na("#444b54",2),h=Qa(2),f=Ga("#3b4534","#262d21"),g=new Ue({map:e==="desert_outpost"||e==="forest_tactical"?Na(l.groundTint,8):o,color:new Ce(e==="urban_outpost"||e==="night_ops"?16777215:l.groundTint),roughness:.9,metalness:.06}),u=new Ue({map:c,roughness:.86,metalness:.07}),v=new Ue({map:d,roughness:.9,metalness:.1}),p=new Ue({map:h,roughness:.42,metalness:.72}),m=new Ue({map:h,color:9059627,roughness:.58,metalness:.5}),M=new Ue({map:h,color:2508905,roughness:.55,metalness:.52}),S=new Ue({map:f,color:e==="desert_outpost"?10390116:6055508,roughness:.52,metalness:.42}),b=new Ue({color:1711910,roughness:.5,metalness:.65}),R=new Ue({color:1316377,roughness:.92,metalness:.05}),x=new Ue({color:1913927,emissive:728106,emissiveIntensity:.35,roughness:.14,metalness:.88,transparent:!0,opacity:.82}),C=new Ue({color:9206624,roughness:.95,metalness:.02}),A=new Ue({color:6046507,roughness:.88,metalness:.04}),_=new Ue({color:3877920,roughness:.95,metalness:.02}),y=new Ue({color:2375206,roughness:.88,metalness:.02}),P=new Ue({color:3363636,roughness:.85,metalness:.02}),N=new Et({color:e==="night_ops"?12248829:16768926}),$=new Ue({color:13939282,roughness:.85}),L=(V,te,ue,be,Ge,De,it,D=!0,_t=r)=>{const Fe=new Y(new ve(V,te,ue),it);return Fe.position.set(be,Ge,De),Fe.castShadow=_t,Fe.receiveShadow=r,t.add(Fe),D&&i.push({minX:be-V/2,maxX:be+V/2,minZ:De-ue/2,maxZ:De+ue/2,maxY:Ge+te/2}),Fe},W=(V,te,ue=1.1)=>{const be=new Dt;be.position.set(V,0,te),be.scale.setScalar(ue);const Ge=new Y(new tt(.18,.28,2.4,7),_);Ge.position.y=1.2,Ge.castShadow=r;const De=new Y(new $s(1.65,2.4,8),y);De.position.y=2.9,De.castShadow=r;const it=new Y(new $s(1.3,2.1,8),P);it.position.y=4.2;const D=new Y(new $s(.85,1.6,8),y);D.position.y=5.3,be.add(Ge,De,it,D),t.add(be),i.push({minX:V-.45,maxX:V+.45,minZ:te-.45,maxZ:te+.45,maxY:6})},F=(V,te,ue=-.28)=>{const be=new Dt;be.position.set(V,0,te),be.rotation.y=ue;const Ge=new Y(new ve(2.35,.95,5.2),S);Ge.position.set(0,1,0),Ge.castShadow=r,Ge.receiveShadow=r;const De=new Y(new ve(2.15,.82,2.85),S);De.position.set(0,1.82,-.35),De.castShadow=r;const it=new Y(new ve(2.05,.34,1.6),S);it.position.set(0,1.56,1.65),it.rotation.x=.14;const D=new Y(new ve(2.42,.36,.35),b);D.position.set(0,.72,2.68);const _t=new Y(new ve(1.9,.56,.1),x);_t.position.set(0,1.84,1.07),_t.rotation.x=-.26;const Fe=new Y(new tt(.48,.55,.28,12),b);Fe.position.set(0,2.34,-.4),be.add(Ge,De,it,D,_t,Fe);for(const Re of[-.78,.78]){const st=new Y(new ve(.32,.16,.08),N);st.position.set(Re,1.15,2.62),be.add(st)}const je=new tt(.54,.54,.38,14);je.rotateZ(Math.PI/2);for(const[Re,st]of[[-1.18,1.62],[1.18,1.62],[-1.18,-1.62],[1.18,-1.62]]){const Ae=new Y(je,R);Ae.position.set(Re,.54,st),be.add(Ae)}t.add(be),i.push({minX:V-1.7,maxX:V+1.7,minZ:te-2.8,maxZ:te+2.8,maxY:2.4})};t.add(new Y(new Bi(72,18,12),new Et({color:l.sky,side:Vt,fog:!1})));const ae=new Y(new hi(48,48),g);ae.rotation.x=-Math.PI/2,ae.receiveShadow=r,t.add(ae);const I=a+1,ne=I*2+1.2,de=e==="indoor_cqb"?4.8:3.6;L(ne,de,.8,0,de/2,-I,u,!0),L(ne,de,.8,0,de/2,I,u,!0),L(.8,de,ne,-I,de/2,0,u,!0),L(.8,de,ne,I,de/2,0,u,!0);let he=[[-2.2,-3],[1.2,-6.5],[-3.2,-1.2],[2.2,-10.5],[-8.8,-11.5],[10.8,-11.5],[.4,-1.5],[-5.2,.8]];if(e==="indoor_cqb"){L(ne,.35,ne,0,4.85,0,v,!1,!1),s.push({minX:-a,maxX:a,minZ:-a,maxZ:a}),L(12,4.8,.42,-11.2,2.4,-2.5,u,!0),L(12,4.8,.42,11.2,2.4,-2.5,u,!0),L(6.4,1.8,.45,0,3.9,-2.5,u,!1),L(.42,4.8,10,-5.5,2.4,-11.5,u,!0),L(.42,4.8,10,5.5,2.4,-11.5,u,!0);for(const[V,te]of[[-7.5,4.2],[7.5,4.2],[-10.5,-9.5],[10.5,-9.5]])L(1.1,4.8,1.1,V,2.4,te,v,!0);L(2.6,1.05,1,-2.8,.52,2.5,p,!0),L(2.6,1.05,1,3,.52,-7.8,p,!0),L(1.8,1.15,1.8,-11.2,.58,8.2,M,!0),L(1.8,1.15,1.8,11.2,.58,8.2,m,!0);for(const V of[-11,-3,5,12])L(6.5,.1,.35,0,4.62,V,N,!1,!1);he=[[0,-6.5],[-10,-12],[10,-12],[-9,1],[9,1],[0,-13.5]]}else if(e==="industrial_facility"){s.push({minX:-14,maxX:-4,minZ:-18,maxZ:-8}),L(10.6,.4,10.6,-9,6.2,-13,p,!1,r),L(10,6,.45,-9,3,-18,p,!0),L(.45,6,10,-14,3,-13,p,!0),L(.45,6,10,-4,3,-13,p,!0),L(3.5,6,.45,-12.25,3,-8,p,!0),L(3.5,6,.45,-5.75,3,-8,p,!0),L(3.2,2.2,.48,-9,4.9,-8,p,!1),L(2,.12,.35,-9,5.8,-13,N,!1,!1),L(2.6,2.6,6.4,7.5,1.3,-10.5,m,!0),L(2.6,2.6,6.4,10.4,1.3,-10.5,M,!0),L(2.6,2.6,6.4,9,3.9,-10.5,M,!1),L(6.2,2.6,2.6,6.5,1.3,1.5,m,!0),L(6,2.5,2.5,-10.5,1.25,2.8,M,!0);for(const[V,te]of[[15.5,-15.5],[15.5,-11]]){const ue=new Y(new tt(1.75,1.75,7.5,16),p);ue.position.set(V,3.75,te),ue.castShadow=r,t.add(ue),i.push({minX:V-1.8,maxX:V+1.8,minZ:te-1.8,maxZ:te+1.8,maxY:7.5})}L(2.6,1.15,.7,-1.5,.58,-2,v,!0),L(2.6,1.15,.7,2,.58,-5.5,v,!0),he=[[0,-4],[-9,-12],[2.5,-12],[-3,1],[1.5,-8.5],[-4.5,-4]]}else if(e==="forest_tactical"){s.push({minX:-11,maxX:-3,minZ:-16,maxZ:-9}),L(8.4,.35,7.4,-7,3.6,-12.5,A,!1,r),L(8,3.5,.42,-7,1.75,-16,A,!0),L(.42,3.5,7,-11,1.75,-12.5,A,!0),L(.42,3.5,7,-3,1.75,-12.5,A,!0),L(2.8,3.5,.42,-9.6,1.75,-9,A,!0),L(2.8,3.5,.42,-4.4,1.75,-9,A,!0),L(2.6,.9,.45,-7,3.05,-9,A,!1);const V=[[-16,-16,1.3],[-15,-6,1.2],[-17,4,1.35],[-14,13,1.2],[6,-15,1.35],[13,-14,1.25],[16,-5,1.3],[11,-3,1.15],[15,6,1.25],[9,12,1.3],[-3,-18,1.2],[2,-12,1.1],[-7,3,1.15],[5,3.5,1.2]];for(const[te,ue,be]of V)W(te,ue,be);for(const[te,ue]of[[-2,-3.5],[3.5,-7.2],[7.5,1.2],[-6.5,-2.5]])L(2.2,1.15,1.5,te,.58,ue,v,!0);he=[[0,-5],[-7,-12],[5,-10],[-2,1],[8,-6],[-10,-2]]}else{if(e==="urban_outpost"||e==="night_ops"){L(16,.14,42,-14,.07,-1,u,!1,!1),L(15,.14,42,14.5,.07,-1,u,!1,!1);for(let V=-18;V<=16;V+=4.5){const te=new Y(new hi(.22,2.2),$);te.rotation.x=-Math.PI/2,te.position.set(.2,.02,V),t.add(te)}}s.push({minX:-14,maxX:-4,minZ:-18,maxZ:-8}),L(10,.18,10,-9,.09,-13,v,!1,!1),L(10.4,.35,10.4,-9,3.45,-13,v,!1,r),L(10.6,.38,10.6,-9,6.6,-13,v,!1,r),L(10.6,.65,.3,-9,7.1,-8,u,!1,!1),L(10,6.5,.45,-9,3.25,-18,u,!0),L(.45,6.5,10,-14,3.25,-13,u,!0),L(.45,1.35,10,-4,.68,-13,u,!0),L(.45,1.35,10,-4,3.3,-13,u,!1),L(.45,1.45,10,-4,5.85,-13,u,!1),L(.45,6.5,1.6,-4,3.25,-8.8,u,!0),L(.45,6.5,1.6,-4,3.25,-17.2,u,!0),L(.12,1.45,6.8,-4,2.05,-13,x,!1,!1),L(3.8,6.5,.45,-12.1,3.25,-8,u,!0),L(3.8,6.5,.45,-5.9,3.25,-8,u,!0),L(2.5,3.85,.48,-9,4.58,-8,u,!1),L(2.55,.16,.55,-9,2.65,-8,b,!1,!1),L(2.4,1,1.1,-11.4,.5,-15,p,!0),L(1.8,.12,.32,-9,3.22,-13,N,!1,!1),s.push({minX:7,maxX:15,minZ:-16,maxZ:-9}),L(8.3,.35,7.3,11,3.6,-12.5,v,!1,r),L(8,3.5,.42,11,1.75,-16,u,!0),L(.42,3.5,7,15,1.75,-12.5,u,!0),L(.42,1.25,7,7,.62,-12.5,u,!0),L(.12,1.35,5.2,7,1.9,-12.5,x,!1,!1),L(2.8,3.5,.42,8.4,1.75,-9,u,!0),L(2.8,3.5,.42,13.6,1.75,-9,u,!0),L(2.5,.9,.46,11,3.05,-9,u,!1),F(4.6,-3.4,-.28);for(const[V,te]of[[-2.4,2.2],[1.8,3.6],[9.4,-1.8],[-1,-7.2]])L(2.6,1.05,.68,V,.52,te,u,!0);L(1.6,1.35,1.6,-7.2,.68,2.8,p,!0),L(1.5,1.35,1.5,-8.9,.68,2.5,S,!0),L(1.6,1.3,1.6,11.4,.65,5.2,p,!0);for(let V=0;V<3;V++)for(let te=0;te<5;te++){const ue=new Y(new ve(.62,.26,.42),C);ue.position.set(-4.6+te*.64+V%2*.16,.13+V*.26,5.6),t.add(ue)}i.push({minX:-5,maxX:-1.6,minZ:5.25,maxZ:5.95,maxY:.9});for(const[V,te,ue]of[[-6.2,-5.5,1],[6.6,1.5,-1],[-6.2,9.5,1],[6.6,-11.5,-1]])if(L(.18,5.8,.18,V,2.9,te,b,!0),L(1.4,.1,.1,V+ue*.65,5.72,te,b,!1,!1),L(.55,.08,.22,V+ue*1.1,5.64,te,N,!1,!1),e==="night_ops"&&n!=="low"){const be=new Ja(9684477,2.4,16);be.position.set(V+ue*1.1,5.3,te),t.add(be)}if(e!=="desert_outpost")for(const[V,te]of[[-17.2,-16.5],[-17.8,-2.5],[17.5,-16.2],[17.8,.5],[.5,-19.2]])W(V,te,1.1)}const Pe=n==="low"?70:n==="medium"?140:220,Oe=new Float32Array(Pe*3);for(let V=0;V<Pe;V++)Oe[V*3]=(Math.random()-.5)*36,Oe[V*3+1]=.6+Math.random()*10,Oe[V*3+2]=(Math.random()-.5)*36;const Q=new jt;Q.setAttribute("position",new ui(Oe,3));const oe=e==="desert_outpost"?15126440:e==="night_ops"?9684477:13358561,ee=new au(Q,new ul({color:oe,size:.075,transparent:!0,opacity:e==="indoor_cqb"?.14:.34}));return t.add(ee),{mapId:e,group:t,colliders:i,indoorZones:s,spawnPoints:he,mapBounds:a,weatherParticles:ee,skyColor:l.sky,fogColor:l.fog,fogDensity:l.fogDens,sunColor:l.sun,sunIntensity:l.sunInt,ambientIntensity:l.amb}}function uy(n){if(typeof document>"u")return new Ha({});const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#181e28",t.fillRect(0,0,256,256),t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<=256;s+=32)t.beginPath(),t.moveTo(s,0),t.lineTo(s,256),t.moveTo(0,s),t.lineTo(256,s),t.stroke();t.strokeStyle=n,t.globalAlpha=.42,t.strokeRect(6,6,244,244);const i=new Ha(e);return i.wrapS=Mn,i.wrapT=Mn,i}function bl(n,e,t=!1){const i=Jt(n),s=new Dt,a=[],r=new Dt,l=new Dt,o=e?.primaryColor||i.bodyColor,c=e?.energyColor||i.beamColor,d=cs[i.rarity].color,h=_l(),f=pu(),g=new Ue({color:new Ce(o).lerp(new Ce(2765116),.35),metalness:.84,roughness:.28,bumpMap:h,bumpScale:.008,map:e?.animatedFinish==="holo_grid"?uy(c):null}),u=new Ue({color:1711652,metalness:.88,roughness:.32,bumpMap:h,bumpScale:.006}),v=new Ue({color:1448222,metalness:.14,roughness:.78,bumpMap:f,bumpScale:.014}),p=new Ue({color:10134706,metalness:.92,roughness:.22}),m=new Ue({color:new Ce(c),emissive:new Ce(c),emissiveIntensity:1.5,metalness:.25,roughness:.14});a.push(m);const M=new Ue({color:new Ce(d),metalness:.85,roughness:.24}),S=new Ue({color:2282478,emissive:new Ce(c),emissiveIntensity:.35,metalness:.9,roughness:.08,transparent:!0,opacity:.48}),b=(x=0,C=!0)=>{const A=new Dt;A.position.x=x;const _=i.modelShape,y=_==="pistol"||_==="heavy_pistol",P=_==="sniper"||_==="rifle"||_==="cannon",N=_==="sniper"?.62:_==="cannon"?.68:_==="rifle"?.54:_==="shotgun"?.52:_==="smg"||_==="heavy_pistol"?.44:.38,$=y?.14:_==="sniper"?.62:_==="rifle"?.46:_==="shotgun"?.4:_==="cannon"?.52:.3,L=_==="sniper"?.45:_==="cannon"?.28:_==="rifle"?.24:_==="shotgun"?.18:y?.08:.14,W=_==="cannon"?.14:y?.062:.088,F=_==="cannon"?.17:y?.095:.125,ae=new Y(new ve(W*.96,F*.55,N),v);ae.position.set(0,-F*.2,.02),ae.castShadow=!0,A.add(ae);const I=C&&y?r:A;C&&y&&A.add(r);const ne=new Y(new ve(W,F*.56,N*1.04),g);ne.position.set(0,F*.24,.01),ne.castShadow=!0,I.add(ne);const de=new Y(new ve(W*.72,F*.16,N*.98),u);if(de.position.set(0,F*.54,.01),I.add(de),y)for(let w=0;w<5;w++){const B=new Y(new ve(W+.004,F*.36,.008),u);B.position.set(0,F*.24,N*.24+w*.016),I.add(B)}else{C&&A.add(r);const w=C?r:A,B=new Y(new ve(W*.35,F*.32,.15),p);B.position.set(W*.38,F*.22,-.02);const K=new Y(new tt(.008,.008,.045,8),u);K.rotation.z=Math.PI/2,K.position.set(W*.58,F*.24,.06),w.add(B,K)}const he=-N*.5-$*.5+.02;if(y){const w=new Y(new ve(W*.72,.02,.14),u);w.position.set(0,-F*.5,-N*.28);const B=new Y(new ve(W+.005,.012,N*.52),m);B.position.set(0,.01,-N*.1),A.add(w,B)}else{const w=new Y(new ve(W*.92,F*.88,$),u);w.position.set(0,.005,he),w.castShadow=!0,A.add(w);const B=_==="sniper"?5:4;for(let ie=0;ie<B;ie++){const Z=-N*.52-.06-ie*($/(B+.4)),Se=new Y(new ve(W*.96,.016,.042),m);Se.position.set(0,.015,Z),A.add(Se)}const K=new Y(new ve(W*.48,.095,.046),v);K.position.set(0,-F*.56-.025,he-.02),K.rotation.x=.22,A.add(K)}const Pe=y?N*.7:N*.85+$*.92,Oe=N*.35,Q=Math.min(18,Math.max(6,Math.floor(Pe/.045)));for(let w=0;w<Q;w++){const B=new Y(new ve(W*.52,.012,.02),u);B.position.set(0,F*.64,Oe-w*(Pe/Q)),A.add(B)}const oe=y?-N*.45:he-$*.48,ee=L+.12,V=_==="cannon"?.042:_==="shotgun"?.028:y?.016:.02,te=new Y(new tt(V,V*1.08,ee,14),u);te.rotation.x=Math.PI/2,te.position.set(0,F*.18,oe-ee*.5),A.add(te);const ue=oe-ee,be=new Y(new tt(V*1.42,V*1.25,.075,8),u);be.rotation.x=Math.PI/2,be.position.set(0,F*.18,ue-.02);const Ge=new Y(new Tn(V*1.15,.006,8,16),m);Ge.position.set(0,F*.18,ue-.056),A.add(be,Ge);const De=new Y(new ve(W*.42,.014,.11),u);De.position.set(0,-F*.72,.07);const it=new Y(new ve(.012,.045,.014),p);it.position.set(0,-F*.56,.09),it.rotation.x=.25;const D=new Y(new ve(W*.78,.19,.078),v);D.position.set(0,-F*.95,.18),D.rotation.x=.3;const _t=new Y(new ve(W*.84,.022,.088),M);_t.position.set(0,-F*1.56,.21),_t.rotation.x=.3,A.add(De,it,D,_t);const Fe=C?l:A;C&&A.add(l);const je=_==="cannon"?.24:_==="smg"?.22:y?.15:.21,Re=W*.58,st=_==="shotgun"?.09:y?.055:.075,Ae=new Y(new ve(Re,je,st),u);Ae.position.set(0,-F*.95,y?.18:-.04),Ae.rotation.x=y?.3:-.14;const T=new Y(new ve(Re+.004,je*.55,.014),m);if(T.position.set(0,-F*.95,(y?.18:-.04)+st*.45),T.rotation.x=Ae.rotation.x,Fe.add(Ae,T),P||_==="shotgun"||_==="smg"){const w=new Y(new tt(.024,.024,.28,10),u);w.rotation.x=Math.PI/2,w.position.set(0,F*.1,N*.5+.13);const B=new Y(new ve(W*.68,F*.95,.22),v);B.position.set(0,-.01,N*.5+.25);const K=new Y(new ve(W*.74,F*1.05,.032),u);K.position.set(0,-.015,N*.5+.36),A.add(w,B,K)}if(e?.optics||_==="sniper"){const w=new Y(new tt(.028,.034,.3,14),u);w.rotation.x=Math.PI/2,w.position.set(0,F*.98,-.04);const B=new Y(new tt(.04,.028,.08,14),u);B.rotation.x=Math.PI/2,B.position.set(0,F*.98,-.2);const K=new Y(new ve(.042,.045,.026),p);K.position.set(0,F*.72,-.1);const ie=K.clone();ie.position.z=.04;const Z=new Y(new wn(.034,14),S);Z.position.set(0,F*.98,-.242),Z.rotation.y=Math.PI,A.add(w,B,K,ie,Z)}else{const w=new Y(new ve(W*.76,.024,.11),u);w.position.set(0,F*.72,.02);const B=new Y(new ve(.01,.056,.075),u);B.position.set(-W*.35,F*.98,.02);const K=B.clone();K.position.x=W*.35;const ie=new Y(new ve(W*.78,.01,.075),u);ie.position.set(0,F*1.22,.02);const Z=new Y(new hi(W*.62,.044),S);Z.position.set(0,F*.98,.02);const Se=new Y(new wn(.005,8),m);Se.position.set(0,F*.98,.022),A.add(w,B,K,ie,Z,Se)}if(e?.energyCore||i.rarity==="legendary"||i.rarity==="mythic"){const w=new Y(new ve(.035,.028,.095),u);w.position.set(W*.56,F*.25,he);const B=new Y(new wn(.008,8),m);B.position.set(W*.56,F*.25,he-.049),B.rotation.y=Math.PI,A.add(w,B)}if(e?.coolingVent)for(let w=0;w<4;w++){const B=new Y(new ve(W+.028,.01,.024),M);B.position.set(0,F*.42,he+.08-w*.065),A.add(B)}if(t){const w=Ga("#232b29","#141918"),B=new Ue({map:w,metalness:.08,roughness:.85}),K=new Ue({color:1580066,metalness:.16,roughness:.72,bumpMap:f,bumpScale:.012}),ie=new Ue({color:2830650,metalness:.55,roughness:.42}),Z=new Y(new ve(.088,.095,.1),K);Z.position.set(.008,-F*.92,.2);const Se=new Y(new ve(.092,.032,.042),ie);Se.position.set(.008,-F*.75,.16);const fe=new Y(new tt(.046,.062,.46,12),B);fe.rotation.x=Math.PI*.44,fe.rotation.z=-.14,fe.position.set(.065,-F*1.45,.44);const we=new Y(new ve(.056,.018,.042),u);we.position.set(.032,-F*1.08,.31);const Ke=new Y(new hi(.036,.026),m);if(Ke.rotation.x=-Math.PI/2,Ke.position.set(.032,-F*.98,.31),A.add(Z,Se,fe,we,Ke),!y){const ce=new Y(new ve(.086,.072,.11),K);ce.position.set(-.02,-F*.65,he+.02);const xe=new Y(new tt(.045,.06,.48,12),B);xe.rotation.x=Math.PI*.42,xe.rotation.z=.48,xe.position.set(-.22,-F*1.32,he+.26),A.add(ce,xe)}}return{unit:A,muzzleZ:ue-.06}};let R=-.7;if(i.modelShape==="dual"){const x=b(-.22,!1),C=b(.22,!0);s.add(x.unit,C.unit),R=C.muzzleZ}else{const x=b(0,!0);s.add(x.unit),R=x.muzzleZ}return{group:s,energyMats:a,muzzlePos:new O(0,.02,R),boltGroup:r,magazineGroup:l}}function mu(n,e,t,i){const s=Fa.find(ee=>ee.id===n)||Fa[0],a=new Dt,r=i?.gender==="female",l=r?.38:.44,o=r?.265:.3,c=Ga(i?.jacketColor||"#3b4736","#1b211a"),d=Ga(i?.pantColor||"#2c342b","#171b17"),h=_l(),f=pu(),g=new Ue({map:c,metalness:.08,roughness:.84}),u=new Ue({map:d,metalness:.06,roughness:.88}),v=new Ue({color:new Ce(s.primaryColor).lerp(new Ce(2041392),.58),metalness:.68,roughness:.36,bumpMap:h,bumpScale:.008}),p=new Ue({color:1909288,metalness:.18,roughness:.78,bumpMap:f,bumpScale:.012}),m=new Ue({color:new Ce(i?.backpackColor||"#2b3329"),metalness:.14,roughness:.82,bumpMap:f,bumpScale:.01}),M=new Ue({color:new Ce(i?.maskColor||"#181b20"),metalness:.15,roughness:.76}),S=new Ue({color:new Ce(i?.bootColor||"#14161a"),metalness:.12,roughness:.82}),b=new Ue({color:new Ce(e||s.visorColor),emissive:new Ce(e||s.visorColor),emissiveIntensity:.48,metalness:.92,roughness:.12}),R=new Ue({color:2106926,metalness:.85,roughness:.28});for(const ee of[-.15,.15]){const V=new Y(new tt(r?.088:.095,.08,.44,12),u);V.position.set(ee,.66,0),V.castShadow=!0;const te=new Y(new tt(.075,.066,.4,12),u);te.position.set(ee,.28,-.01),te.castShadow=!0;const ue=new Y(new ve(.125,.14,.088),v);ue.position.set(ee,.47,.066);const be=new Y(new ve(.135,.11,.24),S);be.position.set(ee,.08,.03);const Ge=new Y(new ve(.145,.035,.26),R);Ge.position.set(ee,.018,.035),a.add(V,te,ue,be,Ge)}const x=new Y(new ve(.075,.18,.11),p);x.position.set(.235,.64,.01),a.add(x);const C=new Y(new ve(r?.39:.42,.17,.24),u);C.position.set(0,.88,0);const A=new Y(new ve(r?.43:.46,.075,.27),p);A.position.set(0,.94,0);const _=new Y(new ve(.085,.065,.03),R);_.position.set(0,.94,.145),a.add(C,A,_);const y=new Y(new ve(l,.56,.25),g);y.position.set(0,1.24,0),y.castShadow=!0;const P=new Y(new tt(.115,.135,.09,12),g);P.position.set(0,1.52,0);const N=new Y(new ve(l*.82,.42,.075),v);N.position.set(0,1.26,.14);const $=new Y(new ve(l*.82,.44,.085),v);$.position.set(0,1.26,-.14);const L=new Y(new ve(.26,.38,.14),m);L.position.set(0,1.27,-.24);const W=new Y(new ve(.21,.16,.06),p);W.position.set(0,1.18,-.32);for(const ee of[-.1,0,.1]){const V=new Y(new ve(.074,.15,.052),p);V.position.set(ee,1.13,.195),a.add(V)}const F=new Y(new ve(.065,.13,.045),R);F.position.set(-.16,1.33,.165);const ae=new Y(new tt(.004,.006,.36,6),R);ae.position.set(-.175,1.54,.165),a.add(y,P,N,$,L,W,F,ae);for(const ee of[-1,1]){const V=new Y(new ve(.15,.17,.21),v);V.position.set(ee*o,1.43,0);const te=new Y(new tt(r?.064:.072,.06,.3,10),g);te.position.set(ee*(o+.01),1.24,.04),te.rotation.x=-.35;const ue=new Y(new tt(.056,.048,.28,10),g);ue.position.set(ee*(o-.03),1.1,ee===1?.22:.25),ue.rotation.x=-1.15,ue.rotation.z=ee*.24;const be=new Y(new ve(.074,.074,.092),S);be.position.set(ee===1?.185:-.05,1.07,ee===1?.36:.44),a.add(V,te,ue,be)}const I=new Y(new tt(.072,.084,.11,10),M);I.position.set(0,1.56,0);const ne=new Y(new Bi(.132,16,16),M);ne.position.set(0,1.69,0);const de=new Y(new ve(.12,.065,.07),R);de.position.set(0,1.635,.105);const he=new Y(new Bi(.16,18,14,0,Math.PI*2,0,Math.PI*.58),v);he.position.set(0,1.71,-.005),he.castShadow=!0;const Pe=new Y(new ve(.068,.065,.032),R);Pe.position.set(0,1.77,.155);for(const ee of[-1,1]){const V=new Y(new tt(.048,.048,.042,12),R);V.rotation.z=Math.PI/2,V.position.set(ee*.15,1.69,0),a.add(V)}const Oe=new Y(new ve(.215,.072,.08),R);Oe.position.set(0,1.705,.105);const Q=new Y(new ve(.195,.054,.025),b);Q.position.set(0,1.705,.145),a.add(I,ne,de,he,Pe,Oe,Q);const{group:oe}=bl(t);return oe.scale.setScalar(.88),oe.position.set(.16,1.09,.42),oe.rotation.set(.06,.62,.04),a.add(oe),a}function Us(n,e,t=!1){const i=new Dt,s=[],a=new Ce(e);if(n==="virtual_opponent"){const _=mu("vanguard_ops",e,"vanguard_plasma");_.position.y=0,_.scale.setScalar(1);const y=new Y(new Bi(.16,10,10),new Et({color:a,transparent:!0,opacity:0}));return y.position.set(0,1.7,.02),i.add(_,y),{group:i,coreMesh:y,rotors:s}}const r=new Ue({color:t?1580068:n==="scout_drone"?2501942:1975340,metalness:.55,roughness:.36,map:Qa(1),bumpMap:_l(),bumpScale:.008}),l=new Ue({color:3884112,metalness:.85,roughness:.28}),o=new Ue({color:1185308,metalness:.88,roughness:.25}),c=new Ue({color:1448480,metalness:.4,roughness:.45,transparent:!0,opacity:.88}),d=new Ue({color:730424,emissive:a,emissiveIntensity:.45,metalness:.95,roughness:.08}),h=new Et({color:15680580}),f=new Et({color:2278750}),g=t||n==="heavy_shield_drone",u=g?6:4,v=t?1.65:n==="heavy_shield_drone"?1.25:n==="scout_drone"?.78:.96,p=g?.74:.58,m=new Y(new ve(g?.62:.44,g?.22:.16,g?.72:.54),r);m.castShadow=!0;const M=new Y(new ve(g?.46:.32,.09,g?.48:.36),l);M.position.set(0,g?.15:.11,-.02);const S=new Y(new tt(.01,.012,.14,8),o);S.position.set(0,g?.25:.19,-.08);const b=new Y(new tt(.055,.055,.025,12),r);b.position.set(0,g?.32:.26,-.08),i.add(m,M,S,b);for(let _=0;_<u;_++){const y=_/u*Math.PI*2+(u===4?Math.PI/4:0),P=Math.cos(y),N=Math.sin(y),$=new Y(new tt(.022,.028,p,8),r);$.rotation.z=Math.PI/2,$.rotation.y=-y,$.position.set(P*p*.52,.04,N*p*.52),i.add($);const L=P*p,W=N*p,F=new Y(new tt(.052,.058,.075,12),o);F.position.set(L,.075,W),i.add(F);const ae=new Y(new Bi(.018,6,6),P<0?h:f);if(ae.position.set(L,.015,W),i.add(ae),g||n==="striker_drone"||n==="emp_disruptor"){const Oe=new Y(new Tn(.24,.012,6,18),l);Oe.rotation.x=Math.PI/2,Oe.position.set(L,.11,W),i.add(Oe)}const I=new Dt;I.position.set(L,.12,W);const ne=new Y(new ve(.42,.008,.036),c),de=new Y(new ve(.036,.008,.42),c),he=new Y(new tt(.022,.026,.028,8),l),Pe=new Y(new wn(.21,14),new Et({color:9741240,transparent:!0,opacity:.16,side:Zt}));Pe.rotation.x=-Math.PI/2,I.add(ne,de,he,Pe),i.add(I),s.push(I)}for(const _ of[-1,1]){const y=new Y(new tt(.014,.014,.28,6),o);y.position.set(_*(g?.28:.2),-.18,.14),y.rotation.z=_*.22;const P=y.clone();P.position.z=-.14;const N=new Y(new tt(.014,.014,g?.64:.48,6),o);N.rotation.x=Math.PI/2,N.position.set(_*(g?.31:.23),-.31,0),i.add(y,P,N)}const R=new Y(new ve(.12,.12,.12),l);R.position.set(0,-.13,.18);const x=new Y(new Bi(t?.13:.095,14,14),o);x.position.set(0,-.18,.24);const C=new Y(new wn(t?.075:.055,14),d);if(C.position.set(0,-.18,.338),i.add(R,x,C),n!=="scout_drone"&&n!=="practice_target")for(const _ of[-1,1]){const y=new Y(new tt(.022,.028,t?.48:.3,8),o);y.rotation.x=Math.PI/2,y.position.set(_*(t?.22:.15),-.15,.16),i.add(y)}let A;if(t||n==="heavy_shield_drone"||n==="emp_disruptor"){const _=new Ue({color:3718648,emissive:959977,emissiveIntensity:.4,transparent:!0,opacity:.12,wireframe:!0});A=new Y(new hl(t?1.15:.78,1),_),i.add(A)}return i.scale.setScalar(v),{group:i,coreMesh:x,shieldMesh:A,rotors:s}}class hy{constructor(e,t,i,s){U(this,"canvas");U(this,"renderer");U(this,"scene");U(this,"camera");U(this,"sunLight");U(this,"hemiLight");U(this,"config");U(this,"settings");U(this,"onHudUpdate");U(this,"onMatchComplete");U(this,"weaponPivot",new Dt);U(this,"weaponModelGroup",null);U(this,"weaponBoltGroup",null);U(this,"weaponMagGroup",null);U(this,"weaponBoltRestZ",0);U(this,"weaponMagRestY",0);U(this,"weaponBasePos",new O(.27,-.27,-.58));U(this,"weaponMuzzleLocal",new O(.28,-.22,-.95));U(this,"muzzleLight",new Ja(16758605,0,5.5));U(this,"companionMesh",new Dt);U(this,"companionRotors",[]);U(this,"decoyMesh",null);U(this,"tacticalArena",null);U(this,"playerPos",new O(0,1.68,9.5));U(this,"jumpOffsetY",0);U(this,"jumpVelY",0);U(this,"isGrounded",!0);U(this,"isIndoor",!1);U(this,"moveInput",{x:0,y:0});U(this,"keysPressed",new Set);U(this,"sprinting",!1);U(this,"crouching",!1);U(this,"adsActive",!1);U(this,"adsBlend",0);U(this,"baseFov",62);U(this,"bobPhase",0);U(this,"nextFootstepMs",0);U(this,"reloadAudioStage",0);U(this,"running",!1);U(this,"rafId",0);U(this,"lastFrameMs",0);U(this,"startTimeMs",0);U(this,"lastHudPushMs",0);U(this,"fpsCounter",60);U(this,"cameraActive",!1);U(this,"arMode","estimated_vision");U(this,"coverFrame",null);U(this,"calibrated",!1);U(this,"baseYaw",null);U(this,"basePitch",null);U(this,"targetYaw",0);U(this,"targetPitch",0);U(this,"dragYaw",0);U(this,"dragPitch",0);U(this,"isDragging",!1);U(this,"lastTouchX",0);U(this,"lastTouchY",0);U(this,"hp",100);U(this,"maxHp",100);U(this,"shield",60);U(this,"maxShield",60);U(this,"lastDamagedAt",0);U(this,"damageFlashUntil",0);U(this,"hitMarkerUntil",0);U(this,"hitMarkerPrecision",!1);U(this,"flashbangUntil",0);U(this,"activeSlot","primary");U(this,"ammoMap",{primary:30,secondary:15,special:20});U(this,"paused",!1);U(this,"pausedAccumMs",0);U(this,"pauseStartedAt",0);U(this,"dynamicEventBanner","");U(this,"dynamicEventUntil",0);U(this,"nextDynamicEventAt",0);U(this,"overchargeEventUntil",0);U(this,"empHazardUntil",0);U(this,"extractionCores",0);U(this,"unsubOrient",null);U(this,"reloading",!1);U(this,"reloadStartMs",0);U(this,"reloadDurationMs",1400);U(this,"lastFireMs",0);U(this,"recoil",0);U(this,"isFiringHeld",!1);U(this,"abilityReadyAt",{});U(this,"abilityCharges",{});U(this,"tempShieldUntil",0);U(this,"scannerUntil",0);U(this,"decoyUntil",0);U(this,"companionNextShot",0);U(this,"kills",0);U(this,"deaths",0);U(this,"shotsFired",0);U(this,"shotsHit",0);U(this,"precisionHits",0);U(this,"damageDealt",0);U(this,"reloadsCompleted",0);U(this,"wave",1);U(this,"scoreAlpha",0);U(this,"scoreOmega",0);U(this,"defenseCoreHp",0);U(this,"defenseCoreMaxHp",0);U(this,"bossDefeated",!1);U(this,"timeLimitSec",180);U(this,"killFeed",[]);U(this,"myTeam","alpha");U(this,"playerScores",new Map);U(this,"entities",[]);U(this,"bolts",[]);U(this,"debris",[]);U(this,"nextNetSyncMs",0);U(this,"raycaster",new wm);U(this,"unsubSensor",null);U(this,"unsubCover",null);U(this,"unsubNet",null);U(this,"onOrientationResize",()=>{window.setTimeout(()=>this.resize(),60),window.setTimeout(()=>this.resize(),220)});U(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(240,e.width),i=Math.max(240,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.baseFov=t>i?58:66,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()});U(this,"onKeyDown",e=>{if(this.paused)return;const t=e.code;this.keysPressed.add(t),(t==="ShiftLeft"||t==="ShiftRight")&&(this.sprinting=!0),t==="KeyC"&&this.toggleCrouch(),t==="Space"&&this.triggerJump(),t==="KeyR"&&this.triggerReload(),t==="Digit1"&&this.selectWeaponSlot("primary"),t==="Digit2"&&this.selectWeaponSlot("secondary"),t==="Digit3"&&this.selectWeaponSlot("special"),t==="KeyF"&&this.setFiringHeld(!0)});U(this,"onKeyUp",e=>{const t=e.code;this.keysPressed.delete(t),(t==="ShiftLeft"||t==="ShiftRight")&&(this.sprinting=!1),t==="KeyF"&&this.setFiringHeld(!1)});U(this,"onDown",e=>{this.paused||(this.isDragging=!0,this.lastTouchX=e.clientX,this.lastTouchY=e.clientY)});U(this,"onMove",e=>{if(!this.isDragging||this.paused)return;const t=e.clientX-this.lastTouchX,i=e.clientY-this.lastTouchY;this.lastTouchX=e.clientX,this.lastTouchY=e.clientY;const s=this.adsActive?Math.max(.35,this.settings.adsSensitivity||.72):1,a=.0044*this.settings.aimSensitivity*s;this.dragYaw=this.tacticalArena?this.dragYaw-t*a:Math.max(-1.6,Math.min(1.6,this.dragYaw-t*a)),this.dragPitch=Math.max(-.85,Math.min(.85,this.dragPitch-i*a)),this.targetYaw=this.dragYaw,this.targetPitch=this.dragPitch});U(this,"onUp",()=>{this.isDragging=!1});U(this,"loop",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.loop);const t=this.settings.fpsLimit===30||this.settings.batterySaver?31:14,i=e-this.lastFrameMs;if(i<t)return;if(this.lastFrameMs=e,this.paused){this.renderer.render(this.scene,this.camera);return}const s=Math.min(.05,i/1e3);this.fpsCounter=Math.round(this.fpsCounter*.85+1e3/Math.max(1,i)*.15),this.update(s,e),this.renderer.render(this.scene,this.camera),e-this.lastHudPushMs>90&&(this.lastHudPushMs=e,this.pushHud(e))});this.canvas=e,this.config=t,this.settings=k.getSettings(),this.onHudUpdate=i,this.onMatchComplete=s;const a=this.settings.graphics!=="low"&&!this.settings.batterySaver;this.renderer=new vl({canvas:e,alpha:!0,antialias:this.settings.graphics!=="low",powerPreference:"high-performance"}),this.renderer.setClearColor(0,0);const r=this.settings.graphics==="ultra"?2:this.settings.graphics==="high"?1.75:this.settings.graphics==="medium"?1.35:1,l=Math.max(.6,Math.min(1,this.settings.resolutionScale||1));if(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,r)*l),this.renderer.toneMapping=qa,this.renderer.toneMappingExposure=1.18,a&&(this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=el),this.scene=new Ya,yl(this.renderer,this.scene),this.camera=new Gt(62,1,.1,140),this.scene.add(this.camera),this.hemiLight=new ml(13163765,2501942,.92),this.scene.add(this.hemiLight),this.sunLight=new Sn(16773596,2.2),this.sunLight.position.set(14,22,12),a){this.sunLight.castShadow=!0;const h=this.settings.graphics==="ultra"?1024:512;this.sunLight.shadow.mapSize.set(h,h),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65,this.sunLight.shadow.camera.left=-24,this.sunLight.shadow.camera.right=24,this.sunLight.shadow.camera.top=24,this.sunLight.shadow.camera.bottom=-24}this.scene.add(this.sunLight);const o=new Sn(7059432,.85);o.position.set(-12,8,-14),this.scene.add(o),this.camera.add(this.weaponPivot),this.muzzleLight.position.set(.25,-.18,-1.1),this.camera.add(this.muzzleLight);const c=k.getProfile();this.maxHp=100+((c?.armor_level||1)-1)*14,this.maxShield=60+((c?.shield_level||1)-1)*12+(c?.character_id==="aegis_titan"?15:0),this.hp=this.maxHp,this.shield=this.maxShield;const d=k.getActiveLoadout();this.ammoMap.primary=k.getWeaponStats(d.primary).ammoCapacity,this.ammoMap.secondary=k.getWeaponStats(d.secondary).ammoCapacity,this.ammoMap.special=k.getWeaponStats(d.special||d.primary).ammoCapacity;for(const h of di)this.abilityCharges[h.id]=h.maxChargesPerMatch;t.mission?(this.timeLimitSec=t.mission.timeLimitSec,t.mission.defenseCoreHp&&(this.defenseCoreHp=t.mission.defenseCoreHp,this.defenseCoreMaxHp=t.mission.defenseCoreHp)):t.customRules?this.timeLimitSec=t.customRules.timeLimitSec:t.mode==="drone_survival"||t.mode==="solo"||t.mode==="alien_invasion"||t.mode==="cyber_war"?this.timeLimitSec=600:t.mode==="capture_core"?(this.defenseCoreHp=350,this.defenseCoreMaxHp=350,this.timeLimitSec=240):t.mode==="training_ground"&&(this.timeLimitSec=300),this.rebuildFirstPersonWeapon(),this.buildCompanionDrone()}getActiveWeaponId(){const e=k.getActiveLoadout();return this.activeSlot==="primary"?e.primary:this.activeSlot==="secondary"?e.secondary:e.special||e.primary}rebuildFirstPersonWeapon(){for(;this.weaponPivot.children.length>0;)this.weaponPivot.remove(this.weaponPivot.children[0]);if(this.weaponModelGroup=null,this.weaponBoltGroup=null,this.weaponMagGroup=null,this.config.spectator)return;const e=this.getActiveWeaponId(),t=k.getWeaponCustomization(e),i=bl(e,t,!0),s=this.settings.leftHanded?-1:1;i.group.scale.setScalar(.56),this.weaponBasePos.set(s*.25,-.26,-.56),i.group.position.copy(this.weaponBasePos),i.group.rotation.set(.03,s*.06,0),this.weaponPivot.add(i.group),this.weaponModelGroup=i.group,this.weaponBoltGroup=i.boltGroup,this.weaponMagGroup=i.magazineGroup,this.weaponBoltRestZ=i.boltGroup.position.z,this.weaponMagRestY=i.magazineGroup.position.y,this.weaponMuzzleLocal.set(s*.22,-.19,-.84+i.muzzlePos.z*.35),this.muzzleLight.color=new Ce(t.energyColor||Jt(e).beamColor)}buildCompanionDrone(){const e=k.getProfile(),t=ts.find(a=>a.id===(e?.active_companion||"scout_orb"))||ts[0],{group:i,rotors:s}=Us("scout_drone",t.color,!1);i.scale.setScalar(.32),this.companionMesh=i,this.companionRotors=s,this.scene.add(this.companionMesh)}buildNonArFallbackRoom(){if(this.tacticalArena)return;const e=this.config.mapId||this.config.room?.map_id||this.config.customRules?.mapId||"urban_outpost";this.tacticalArena=dy(this.settings.graphics,e),this.scene.add(this.tacticalArena.group),this.scene.fog=new Xa(this.tacticalArena.fogColor,this.tacticalArena.fogDensity),this.renderer.setClearColor(this.tacticalArena.skyColor,1),this.sunLight.color.setHex(this.tacticalArena.sunColor),this.sunLight.intensity=this.tacticalArena.sunIntensity,this.hemiLight.intensity=this.tacticalArena.ambientIntensity,this.playerPos.set(0,1.68,e==="indoor_cqb"?11.5:9.5),this.camera.position.copy(this.playerPos)}isFriendly(e){return this.config.mode==="ffa"?!1:this.myTeam==="alpha"||this.myTeam==="omega"||this.myTeam==="delta"||this.myTeam==="bravo"?e.team===this.myTeam:!1}removeNonArFallbackRoom(){this.tacticalArena&&(this.scene.remove(this.tacticalArena.group),this.tacticalArena=null),this.scene.fog=null,this.renderer.setClearColor(0,0),this.camera.position.set(0,0,0),Je.setIndoorAcoustics(!1)}async retryCamera(){if(!await Ne.requestCameraPermission())return!1;const t=await Ne.startCamera(this.settings.cameraQuality);if(t){const i=Ne.getDeviceCapabilities();this.cameraActive=!0,this.arMode=i.recommendedArMode==="practice_fallback"?"estimated_vision":i.recommendedArMode,this.removeNonArFallbackRoom(),this.pushHud(performance.now())}return t}async start(){this.running=!0;const e=performance.now();if(this.config.matchStartedAt){const a=Date.now()-this.config.matchStartedAt,r=Math.max(0,Math.min(15e3,a));this.startTimeMs=e-r}else this.startTimeMs=e;this.lastFrameMs=e,this.nextDynamicEventAt=e+24e3;const t=k.getProfile();if(this.config.room&&t){const a=this.config.room.participants.find(r=>r.user_id===t.id);this.myTeam=a?.team||(this.config.mode==="ffa"?"ffa":"alpha"),this.playerScores.clear();for(const r of this.config.room.participants)r.team!=="spectator"&&this.playerScores.set(r.user_id,{id:r.user_id,username:r.username,kills:0,deaths:0,team:r.team})}else this.myTeam="alpha";this.settings.orientationMode!=="portrait_menu"&&Ne.setOrientationMode("gameplay_landscape"),this.resize(),window.addEventListener("resize",this.resize),window.addEventListener("orientationchange",this.onOrientationResize),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),this.unsubOrient=Ne.onOrientationChanged(()=>this.onOrientationResize()),this.bindTouchAiming();const i=Ne.getDeviceCapabilities(),s=await Ne.startCamera(this.settings.cameraQuality);this.cameraActive=s,this.arMode=s?i.recommendedArMode==="practice_fallback"?"estimated_vision":i.recommendedArMode:"practice_fallback",s?this.removeNonArFallbackRoom():this.buildNonArFallbackRoom(),this.unsubSensor=Ne.onSensor(a=>{if(!this.settings.gyroEnabled||this.paused)return;this.baseYaw===null&&(this.baseYaw=a.yaw,this.basePitch=a.pitch,this.calibrated=!0);const r=this.adsActive?Math.max(.35,this.settings.adsSensitivity||.72):1,l=this.settings.cameraSensitivity*r,o=-this.normalizeDeg(a.yaw-this.baseYaw)*(Math.PI/180)*l,c=(a.pitch-(this.basePitch||0))*(Math.PI/180)*.75*l;this.targetYaw=o+this.dragYaw,this.targetPitch=Math.max(-.85,Math.min(.85,c+this.dragPitch))}),this.unsubCover=Ne.onCoverFrame(a=>{this.coverFrame=a}),this.unsubNet=He.onCombatEvent(a=>this.handleNetEvent(a)),this.initializeEntities(),Je.startAmbientPulse(),this.pushHud(performance.now()),this.rafId=requestAnimationFrame(this.loop)}setPaused(e){if(this.paused===e)return;this.paused=e;const t=performance.now();e?(this.pauseStartedAt=t,this.isFiringHeld=!1,this.keysPressed.clear(),this.moveInput={x:0,y:0}):this.pauseStartedAt>0&&(this.pausedAccumMs+=t-this.pauseStartedAt,this.pauseStartedAt=0,this.lastFrameMs=t),this.pushHud(t)}selectWeaponSlot(e){this.config.spectator||this.paused||this.activeSlot===e||(this.reloading=!1,this.adsActive=!1,this.activeSlot=e,this.rebuildFirstPersonWeapon(),Je.playWeaponSwitch(),Ne.triggerHaptic("ui",this.settings.hapticsEnabled),this.pushHud(performance.now()))}stop(e=!1){this.running&&(this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),window.removeEventListener("orientationchange",this.onOrientationResize),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),this.unsubOrient?.(),this.unbindTouchAiming(),this.unsubSensor?.(),this.unsubCover?.(),this.unsubNet?.(),Je.stopAmbientPulse(),Je.setIndoorAcoustics(!1),Ne.stopCamera(),Ne.setOrientationMode(this.settings.orientationMode||"auto_rotate"),this.renderer.dispose())}calibrateRoom(){this.baseYaw=null,this.basePitch=null,this.dragYaw=0,this.dragPitch=0,this.targetYaw=0,this.targetPitch=0,this.calibrated=!0,Je.playUiClick(),Ne.triggerHaptic("ui",this.settings.hapticsEnabled)}bindTouchAiming(){this.canvas.addEventListener("pointerdown",this.onDown),this.canvas.addEventListener("pointermove",this.onMove),this.canvas.addEventListener("pointerup",this.onUp),this.canvas.addEventListener("pointercancel",this.onUp)}unbindTouchAiming(){this.canvas.removeEventListener("pointerdown",this.onDown),this.canvas.removeEventListener("pointermove",this.onMove),this.canvas.removeEventListener("pointerup",this.onUp),this.canvas.removeEventListener("pointercancel",this.onUp)}normalizeDeg(e){let t=e;for(;t>180;)t-=360;for(;t<-180;)t+=360;return t}setMoveInput(e,t){this.moveInput.x=Math.max(-1,Math.min(1,e)),this.moveInput.y=Math.max(-1,Math.min(1,t))}triggerJump(){this.paused||!this.isGrounded||!this.tacticalArena||(this.crouching=!1,this.isGrounded=!1,this.jumpVelY=6.2,Je.playJump())}toggleSprint(){return this.paused?this.sprinting:(this.sprinting=!this.sprinting,this.sprinting&&(this.crouching=!1,this.adsActive=!1),this.pushHud(performance.now()),this.sprinting)}toggleCrouch(){return this.paused?this.crouching:(this.crouching=!this.crouching,this.crouching&&(this.sprinting=!1),Je.playUiClick(),this.pushHud(performance.now()),this.crouching)}toggleAds(){return this.config.spectator||this.paused?this.adsActive:(this.adsActive=!this.adsActive,this.adsActive&&(this.sprinting=!1),Je.playUiClick(),this.pushHud(performance.now()),this.adsActive)}setFiringHeld(e){this.config.spectator||this.paused||(this.isFiringHeld=e,e&&(this.sprinting=!1,this.tryFire(performance.now())))}triggerReload(){if(this.config.spectator||this.paused||this.reloading)return;const e=k.getWeaponStats(this.getActiveWeaponId());this.ammoMap[this.activeSlot]>=e.ammoCapacity||(this.reloading=!0,this.adsActive=!1,this.reloadAudioStage=0,this.reloadStartMs=performance.now(),this.reloadDurationMs=e.reloadMs,Je.playMagOut(),Ne.triggerHaptic("ui",this.settings.hapticsEnabled))}swapWeapon(){if(this.config.spectator||this.paused)return;const e=["primary","secondary","special"],t=e[(e.indexOf(this.activeSlot)+1)%e.length];this.selectWeaponSlot(t)}triggerAbility(e){if(this.config.spectator)return;const t=performance.now();if((this.abilityReadyAt[e]||0)>t||(this.abilityCharges[e]||0)<=0)return;const i=di.find(s=>s.id===e);if(i)switch(this.abilityReadyAt[e]=t+i.cooldownSec*1e3,this.abilityCharges[e]-=1,Je.playAbility(),Ne.triggerHaptic("hit",this.settings.hapticsEnabled),e){case"energy_grenade":this.killFeed=["💥 Plasma Energy Grenade detonated!",...this.killFeed].slice(0,4);for(const s of[...this.entities])this.isFriendly(s)||(this.spawnExplosion3D(s.mesh.position,16739125,14),this.damageEntity(s,120,!1,t));break;case"flashbang":this.flashbangUntil=t+260,this.killFeed=["✨ Photon Flashbang blinded hostiles!",...this.killFeed].slice(0,4);for(const s of this.entities)this.isFriendly(s)||(s.stunUntil=t+i.durationSec*1e3);break;case"emp_pulse":this.killFeed=["⚡ EMP Pulse stripped all shields!",...this.killFeed].slice(0,4);for(const s of this.entities)this.isFriendly(s)||(s.shield=0,s.shieldMesh&&(s.shieldMesh.visible=!1),s.stunUntil=t+i.durationSec*1e3);break;case"shield_device":this.tempShieldUntil=t+i.durationSec*1e3,this.shield=Math.min(this.maxShield,this.shield+45),this.killFeed=["🛡️ Aegis Shield Device activated",...this.killFeed].slice(0,4);break;case"repair_module":this.hp=Math.min(this.maxHp,this.hp+48),this.shield=Math.min(this.maxShield,this.shield+30),this.killFeed=["💚 Repair Module restored +48 HP",...this.killFeed].slice(0,4);break;case"tactical_scanner":this.scannerUntil=t+i.durationSec*1e3,this.killFeed=["📡 Tactical AR Scanner active (+25% DMG)",...this.killFeed].slice(0,4);break;case"drone_disruptor":this.killFeed=["🧲 Drone Disruptor slowed targets by 65%",...this.killFeed].slice(0,4);for(const s of this.entities)this.isFriendly(s)||(s.slowUntil=t+i.durationSec*1e3);break;case"decoy_device":this.decoyUntil=t+i.durationSec*1e3,this.decoyMesh&&this.scene.remove(this.decoyMesh),this.decoyMesh=Us("virtual_opponent","#ec4899",!1).group,this.decoyMesh.position.set(2.5,-.3,-7),this.scene.add(this.decoyMesh),this.killFeed=["👤 Hologram Decoy deployed",...this.killFeed].slice(0,4);break}}finishEarly(){const e=this.config.mode==="training_ground"||this.config.mode==="solo"||this.config.mode==="drone_survival"?this.kills>=5?"win":"draw":"loss";this.finishMatch(e)}initializeEntities(){if(this.config.mode==="boss_hunt"||this.config.mode==="coop_boss_raid"||this.config.mode==="mech_battles"||this.config.mission?.bossId){const s=this.config.bossId||this.config.mission?.bossId||(this.config.mode==="mech_battles"?"plasma_leviathan":"omega_sentinel");this.spawnBoss(s),this.spawnEnemy("heavy_shield_drone"),this.spawnEnemy("scout_drone");return}if(this.config.mode==="training_ground"){for(let s=0;s<4;s++)this.spawnEnemy("practice_target");this.config.practiceBots&&this.spawnEnemy("striker_drone");return}if(this.config.mode==="mission"&&this.config.mission){const s=Math.min(4,this.config.mission.targetKills);for(let a=0;a<s;a++)this.spawnEnemy(this.config.mission.enemyTypes[a%this.config.mission.enemyTypes.length]);return}if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="daily_challenge"||this.config.mode==="special_event"||this.config.mode==="capture_core"||this.config.mode==="domination"||this.config.mode==="extraction"||this.config.mode==="cyber_war"||this.config.mode==="alien_invasion"||this.config.mode==="squad_missions"){this.spawnWave(1);return}const e=this.config.room,t=k.getProfile()?.id,i=e?.participants.filter(s=>s.user_id!==t&&s.team!=="spectator")||[];if(i.length>0)for(const s of i){const a=this.config.mode==="ffa"?"enemy":s.team==="alpha"||s.team==="omega"||s.team==="delta"||s.team==="bravo"?s.team:"omega";this.spawnEnemy("virtual_opponent",{id:s.user_id,name:s.is_bot&&!s.username.includes("[BOT]")?`[BOT] ${s.username}`:s.username,team:a,isRemote:!s.is_bot})}else if(!e||e.bots_enabled||e.transport==="local_bots")for(let s=0;s<3;s++)this.spawnEnemy("virtual_opponent",{id:`bot_${s+1}`,name:`[BOT] Striker ${s+1}`,team:this.myTeam==="alpha"?"omega":"alpha",isRemote:!1});else this.killFeed=["📡 Synced room active — waiting for friends to appear in arena...",...this.killFeed].slice(0,4)}spawnWave(e){if(this.wave=e,this.killFeed=[`🛸 WAVE ${e} — 3D DRONES DEPLOYED`,...this.killFeed].slice(0,4),e%4===0){const s=["omega_sentinel","plasma_leviathan","cyber_valkyrie"];this.spawnBoss(s[(e/4-1)%s.length])}const t=["scout_drone","striker_drone"];e>=2&&t.push("heavy_shield_drone"),e>=3&&t.push("emp_disruptor","stealth_assassin");const i=Math.min(6,2+e);for(let s=0;s<i;s++)this.spawnEnemy(t[Math.floor(Math.random()*t.length)])}spawnBoss(e){const t=Qr[e],i={omega_sentinel:"boss_omega",plasma_leviathan:"boss_leviathan",cyber_valkyrie:"boss_valkyrie"},s=Us(i[e],t.color,!0),a=this.tacticalArena?new O(0,3.6,-11.5):new O(0,.5,-13);s.group.position.copy(a),this.scene.add(s.group),this.entities.push({id:`boss_${e}_${Date.now()}`,name:t.name,type:i[e],team:"enemy",mesh:s.group,coreMesh:s.coreMesh,shieldMesh:s.shieldMesh,ringMesh:s.ringMesh,rotors:s.rotors,anchorPos:a.clone(),velocity:new O(e==="cyber_valkyrie"?2.4:1.3,.45,0),hp:t.maxHp,maxHp:t.maxHp,shield:t.maxShield,maxShield:t.maxShield,hitRadius:2.1,color:t.color,isBoss:!0,bossPhase:1,stunUntil:0,slowUntil:0,nextShotAt:performance.now()+1800,hitFlashUntil:0})}spawnEnemy(e,t){const i=Nf[this.settings.colorblindMode],s=t?.team==="alpha"?i.friendly:t?.team==="delta"?"#f59e0b":t?.team==="bravo"?"#a855f7":i.enemy,r={practice_target:{name:"Holo Target 3D",hp:55,shield:0,speed:1,color:"#00f0ff",radius:1.05},scout_drone:{name:"Recon Quadcopter",hp:70,shield:20,speed:1.7,color:"#38bdf8",radius:1},striker_drone:{name:"Tactical Surveillance UAV",hp:100,shield:40,speed:2,color:i.enemy,radius:1.1},heavy_shield_drone:{name:"Heavy Industrial Hexacopter",hp:165,shield:120,speed:.95,color:"#f97316",radius:1.35},emp_disruptor:{name:"EMP Jammer Drone",hp:115,shield:65,speed:1.85,color:"#a855f7",radius:1.1},stealth_assassin:{name:"Stealth Recon UAV",hp:95,shield:30,speed:2.5,color:"#ec4899",radius:1},virtual_opponent:{name:`Operator-${Math.floor(10+Math.random()*89)}`,hp:115,shield:55,speed:1.65,color:s,radius:1.15},boss_omega:{name:"Omega Sentinel",hp:950,shield:380,speed:1.4,color:"#ff2e63",radius:2.1},boss_leviathan:{name:"Plasma Leviathan",hp:1300,shield:520,speed:1.1,color:"#f97316",radius:2.2},boss_valkyrie:{name:"Cyber Valkyrie",hp:1100,shield:450,speed:2.2,color:"#a855f7",radius:2}}[e],l=Us(e,r.color,!1);let o;if(this.tacticalArena){const c=this.tacticalArena.spawnPoints.length>0?this.tacticalArena.spawnPoints:[[-2.2,-3],[1.2,-6.5],[-3.2,-1.2],[2.2,-10.5]],d=c[Math.floor(Math.random()*c.length)],h=(Math.random()-.5)*1.4,f=(Math.random()-.5)*1.4,g=e==="virtual_opponent"?0:2.1+Math.random()*1.9;o=new O(d[0]+h,g,d[1]+f)}else{const c=(Math.random()-.5)*1.45,d=8.5+Math.random()*6.5;o=new O(Math.sin(c)*d,(Math.random()-.5)*3+.3,-Math.cos(c)*d)}l.group.position.copy(o),this.scene.add(l.group),this.entities.push({id:t?.id||`e3d_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,name:t?.name||r.name,type:e,team:t?.team||"enemy",mesh:l.group,coreMesh:l.coreMesh,shieldMesh:l.shieldMesh,ringMesh:l.ringMesh,rotors:l.rotors,anchorPos:o.clone(),velocity:new O((Math.random()>.5?1:-1)*r.speed,e==="virtual_opponent"&&this.tacticalArena?0:(Math.random()-.5)*.7,0),hp:r.hp,maxHp:r.hp,shield:r.shield,maxShield:r.shield,hitRadius:r.radius,color:r.color,stunUntil:0,slowUntil:0,nextShotAt:performance.now()+1400+Math.random()*1800,hitFlashUntil:0,isRemotePlayer:t?.isRemote})}computeSpatialPan(e){const t=e.clone().sub(this.camera.position),i=new O(1,0,0).applyQuaternion(this.camera.quaternion),s=Math.max(.5,t.length());return Math.max(-.9,Math.min(.9,t.dot(i)/s))}tryFire(e){if(this.reloading)return;const t=this.getActiveWeaponId(),i=Jt(t),s=k.getWeaponStats(t),a=k.getWeaponCustomization(t);if(e-this.lastFireMs<s.fireRateMs)return;if(this.ammoMap[this.activeSlot]<=0){this.triggerReload();return}this.lastFireMs=e,this.ammoMap[this.activeSlot]-=1,this.shotsFired+=1,this.recoil=1,this.muzzleLight.intensity=6.5,Je.playWeaponFire(i.soundType),Ne.triggerHaptic(i.soundType==="cannon"||i.soundType==="shotgun"?"heavy_fire":"fire",this.settings.hapticsEnabled);const r=a.energyColor||i.beamColor,l=this.weaponMuzzleLocal.clone().applyMatrix4(this.camera.matrixWorld),o=(this.adsActive?.42:1)*(this.crouching?.75:1);let c=!1;for(let d=0;d<i.pellets;d++){const h=new Ze((Math.random()-.5)*i.spread*2*o,(Math.random()-.5)*i.spread*2*o);this.raycaster.setFromCamera(h,this.camera);const f=this.raycaster.ray.direction.clone().normalize(),g=new Et({color:new Ce(r)}),u=new tt(.022,.022,.95,6);u.rotateX(Math.PI/2);const v=new Y(u,g);v.position.copy(l),v.lookAt(l.clone().add(f)),this.scene.add(v),this.bolts.push({mesh:v,vel:f.clone().multiplyScalar(58),expiresAt:e+380});const p=k.getProfile();this.config.room&&p&&d===0&&He.broadcast({type:"shot",senderId:p.id,senderName:p.username,payload:{origin:[l.x,l.y,l.z],dir:[f.x,f.y,f.z],color:r},ts:Date.now()});const m=this.entities.filter(M=>!this.isFriendly(M)).sort((M,S)=>M.mesh.position.distanceTo(this.camera.position)-S.mesh.position.distanceTo(this.camera.position));for(const M of m){const S=M.mesh.position.clone();if(M.type==="virtual_opponent"&&(S.y+=1.05),this.raycaster.ray.distanceToPoint(S)<=M.hitRadius){const R=new O;M.coreMesh.getWorldPosition(R);const x=this.raycaster.ray.distanceToPoint(R)<=M.hitRadius*.45,C=e<this.scannerUntil?1.25:1,A=Math.round(s.damage*(x?s.precisionMultiplier:1)*C);c=!0,this.damageEntity(M,A,x,e),this.spawnExplosion3D(S,x?16436245:new Ce(r).getHex(),8);break}}}c&&(this.shotsHit+=1),this.ammoMap[this.activeSlot]<=0&&this.triggerReload()}damageEntity(e,t,i,s){this.damageDealt+=t,e.hitFlashUntil=s+130,this.hitMarkerUntil=s+180,this.hitMarkerPrecision=i,i&&(this.precisionHits+=1),Je.playHit(i),Ne.triggerHaptic("hit",this.settings.hapticsEnabled);let a=t;if(e.shield>0){const l=Math.min(e.shield,a);e.shield-=l,a-=l,e.shield<=0&&e.shieldMesh&&(e.shieldMesh.visible=!1)}e.hp=Math.max(0,e.hp-a);const r=k.getProfile();if(this.config.room&&r&&He.broadcast({type:"hit",senderId:r.id,senderName:r.username,payload:{targetId:e.id,damage:t,hpAfter:e.hp,shieldAfter:e.shield},ts:Date.now()}),e.isBoss&&e.hp>0){const l=e.hp/e.maxHp;l<=.66&&(e.bossPhase||1)===1?(e.bossPhase=2,e.shield=Math.round(e.maxShield*.65),e.shieldMesh&&(e.shieldMesh.visible=!0),this.killFeed=[`👑 ${e.name} entered PHASE 2!`,...this.killFeed].slice(0,4),this.spawnEnemy("striker_drone")):l<=.33&&(e.bossPhase||1)===2&&(e.bossPhase=3,e.shield=Math.round(e.maxShield*.85),e.shieldMesh&&(e.shieldMesh.visible=!0),e.velocity.multiplyScalar(1.35),this.killFeed=[`🔥 ${e.name} entered FINAL PHASE 3!`,...this.killFeed].slice(0,4),this.spawnEnemy("emp_disruptor"))}e.hp<=0&&this.handleEliminated(e,!0)}resolveMultiplayerOutcome(){const e=k.getProfile()?.id;if(this.config.mode==="ffa"){const s=Array.from(this.playerScores.values()).sort((o,c)=>c.kills-o.kills);if(s.length===0)return this.kills>this.deaths?"win":"draw";const a=s[0].kills;return(e?this.playerScores.get(e)?.kills??this.kills:this.kills)<a?"loss":s.filter(o=>o.kills===a).length>1?"draw":"win"}const t=this.myTeam==="omega"?this.scoreOmega:this.scoreAlpha,i=this.myTeam==="omega"?this.scoreAlpha:this.scoreOmega;return t>i?"win":t===i?"draw":"loss"}broadcastMatchEnd(){const e=k.getProfile();!this.config.room||!e||He.broadcast({type:"match_end",senderId:e.id,senderName:e.username,payload:{scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega,scores:Array.from(this.playerScores.values())},ts:Date.now()})}handleEliminated(e,t=!0){const i=k.getProfile();if(t){if(this.kills+=1,this.myTeam==="omega"?this.scoreOmega+=1:this.scoreAlpha+=1,i){const d=this.playerScores.get(i.id);d&&(d.kills=this.kills);const h=this.playerScores.get(e.id);h&&(h.deaths+=1)}Je.playKill(),Ne.triggerHaptic("kill",this.settings.hapticsEnabled)}this.spawnExplosion3D(e.mesh.position,new Ce(e.color).getHex(),this.settings.graphics==="low"?12:24),e.type!=="virtual_opponent"&&Je.playExplosion(this.computeSpatialPan(e.mesh.position)),this.killFeed=[`⚡ Neutralized ${e.name}`,...this.killFeed].slice(0,4),this.config.room&&i&&t&&He.broadcast({type:"kill",senderId:i.id,senderName:i.username,payload:{victimId:e.id,victimName:e.name,killerTeam:this.myTeam,killerKills:this.kills,scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega},ts:Date.now()}),e.isBoss&&(this.bossDefeated=!0);const s=!!e.isRemotePlayer,a=e.id,r=e.name,l=e.team;if(this.scene.remove(e.mesh),this.entities=this.entities.filter(d=>d.id!==e.id),(this.config.mode==="boss_hunt"||this.config.mode==="coop_boss_raid"||this.config.mode==="mech_battles")&&e.isBoss){setTimeout(()=>this.finishMatch("win"),750);return}if(this.config.mode==="extraction"){if(this.extractionCores+=1,this.killFeed=[`💾 Data Core Extracted (${this.extractionCores}/6)`,...this.killFeed].slice(0,4),this.extractionCores>=6){setTimeout(()=>this.finishMatch("win"),650);return}this.entities.length===0&&this.spawnWave(this.wave+1);return}if(this.config.mode==="capture_core"||this.config.mode==="domination"){if(this.kills>=12){setTimeout(()=>this.finishMatch("win"),650);return}this.entities.length===0&&this.spawnWave(this.wave+1);return}if(this.config.mode==="mission"&&this.config.mission){const d=this.config.mission,h=this.shotsFired>0?this.shotsHit/this.shotsFired*100:100,f=d.bossId?this.bossDefeated:this.kills>=d.targetKills,g=!d.requiredReloads||this.reloadsCompleted>=d.requiredReloads;if(f&&g){setTimeout(()=>this.finishMatch(!d.minAccuracy||h>=d.minAccuracy?"win":"loss"),700);return}d.bossId||this.spawnEnemy(d.enemyTypes[Math.floor(Math.random()*d.enemyTypes.length)]);return}if(this.config.mode==="training_ground"){this.spawnEnemy(e.type);return}if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="daily_challenge"||this.config.mode==="special_event"||this.config.mode==="cyber_war"||this.config.mode==="alien_invasion"||this.config.mode==="squad_missions"){this.entities.length===0&&this.spawnWave(this.wave+1);return}const o=this.config.customRules?.scoreLimit||15;if(this.config.mode==="ffa"?this.kills>=o:this.scoreAlpha>=o||this.scoreOmega>=o){this.broadcastMatchEnd(),setTimeout(()=>this.finishMatch(this.resolveMultiplayerOutcome()),600);return}setTimeout(()=>{this.running&&(this.entities.some(d=>d.id===a)||this.spawnEnemy("virtual_opponent",{id:a,name:r,team:l,isRemote:s}))},2200)}spawnExplosion3D(e,t,i){const s=new Et({color:t}),a=new fl(.11),r=performance.now();for(let l=0;l<i;l++){const o=new Y(a,s);o.position.copy(e),this.scene.add(o),this.debris.push({mesh:o,vel:new O((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),expiresAt:r+480+Math.random()*220})}}applyPlayerDamage(e,t){if(this.config.spectator||this.paused)return;const i=performance.now();if(i<this.decoyUntil&&Math.random()<.72)return;const s=i<this.tempShieldUntil?Math.round(e*.3):e;this.lastDamagedAt=i,this.damageFlashUntil=i+220,Je.playDamage(),Ne.triggerHaptic("damage",this.settings.hapticsEnabled);let a=s;if(this.shield>0){const r=Math.min(this.shield,a);this.shield-=r,a-=r}if(this.hp=Math.max(0,this.hp-a),this.hp<=0){this.deaths+=1,this.myTeam==="omega"?this.scoreAlpha+=1:this.scoreOmega+=1;const r=k.getProfile();if(r){const l=this.playerScores.get(r.id);l&&(l.deaths=this.deaths)}if(this.killFeed=[`💥 ${t} downed you`,...this.killFeed].slice(0,4),this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="boss_hunt"||this.config.mode==="mech_battles"||this.config.mode==="extraction"||this.config.mode==="mission")this.finishMatch("loss");else{this.hp=this.maxHp,this.shield=this.maxShield;const l=this.config.customRules?.scoreLimit||15;this.config.mode!=="ffa"&&(this.scoreAlpha>=l||this.scoreOmega>=l)&&(this.broadcastMatchEnd(),this.finishMatch(this.resolveMultiplayerOutcome()))}}}handleNetEvent(e){const t=k.getProfile()?.id;if(!(!t||e.senderId===t)){if(e.type==="state"){let i=this.entities.find(l=>l.id===e.senderId);const s=String(e.payload.team||""),a=this.config.mode==="ffa"?"enemy":s==="alpha"||s==="omega"||s==="delta"||s==="bravo"?s:"omega";if(!i&&this.config.room&&(this.spawnEnemy("virtual_opponent",{id:e.senderId,name:e.senderName,team:a,isRemote:!0}),i=this.entities.find(l=>l.id===e.senderId)),i){const l=Number(e.payload.x),o=Number(e.payload.y),c=Number(e.payload.z);Number.isFinite(l)&&Number.isFinite(o)&&Number.isFinite(c)&&(i.targetPos||(i.targetPos=new O),i.targetPos.set(l,o,c)),typeof e.payload.hp=="number"&&(i.hp=Math.max(0,e.payload.hp)),typeof e.payload.shield=="number"&&(i.shield=Math.max(0,e.payload.shield))}const r=this.playerScores.get(e.senderId)||{id:e.senderId,username:e.senderName,kills:0,deaths:0,team:String(e.payload.team||a)};typeof e.payload.kills=="number"&&(r.kills=Math.max(r.kills,e.payload.kills)),typeof e.payload.deaths=="number"&&(r.deaths=Math.max(r.deaths,e.payload.deaths)),this.playerScores.set(e.senderId,r);return}if(e.type==="shot"){const i=this.entities.find(c=>c.id===e.senderId),s=i?i.mesh.position.clone():new O(0,.5,-8),a=this.camera.position.clone().sub(s).normalize(),r=new Et({color:new Ce(String(e.payload.color||"#ff2e63"))}),l=new tt(.03,.03,.9,6);l.rotateX(Math.PI/2);const o=new Y(l,r);o.position.copy(s),o.lookAt(s.clone().add(a)),this.scene.add(o),this.bolts.push({mesh:o,vel:a.multiplyScalar(32),expiresAt:performance.now()+520});return}if(e.type==="hit"&&e.payload.targetId===t){this.applyPlayerDamage(Number(e.payload.damage||15),e.senderName);return}if(e.type==="hit"){const i=this.entities.find(s=>s.id===e.payload.targetId);i&&(i.hp=Math.max(0,Number(e.payload.hpAfter??i.hp)),i.shield=Math.max(0,Number(e.payload.shieldAfter??i.shield)),i.hp<=0&&this.handleEliminated(i,!1));return}if(e.type==="kill"){const i=this.playerScores.get(e.senderId)||{id:e.senderId,username:e.senderName,kills:0,deaths:0,team:String(e.payload.killerTeam||"ffa")};i.kills=Math.max(i.kills+1,Number(e.payload.killerKills||i.kills+1)),this.playerScores.set(e.senderId,i);const s=String(e.payload.victimId||""),a=this.playerScores.get(s);a&&(a.deaths+=1),typeof e.payload.scoreAlpha=="number"&&(this.scoreAlpha=Math.max(this.scoreAlpha,e.payload.scoreAlpha)),typeof e.payload.scoreOmega=="number"&&(this.scoreOmega=Math.max(this.scoreOmega,e.payload.scoreOmega)),this.killFeed=[`⚡ ${e.senderName} eliminated ${String(e.payload.victimName||"Target")}`,...this.killFeed].slice(0,4);return}if(e.type==="match_end"){if(typeof e.payload.scoreAlpha=="number"&&(this.scoreAlpha=Math.max(this.scoreAlpha,e.payload.scoreAlpha)),typeof e.payload.scoreOmega=="number"&&(this.scoreOmega=Math.max(this.scoreOmega,e.payload.scoreOmega)),Array.isArray(e.payload.scores))for(const i of e.payload.scores)i.id&&i.id!==t&&this.playerScores.set(i.id,i);this.finishMatch(this.resolveMultiplayerOutcome())}}}triggerRandomCombatEvent(e){const t=Math.floor(Math.random()*3);t===0?(this.overchargeEventUntil=e+12e3,this.dynamicEventBanner="⚡ DYNAMIC EVENT: OVERCHARGE SURGE (+35% Weapon Damage)"):t===1?(this.empHazardUntil=e+1e4,this.dynamicEventBanner="🌪️ HAZARD ALERT: ION STORM (Shield Recharge Halved)"):(this.dynamicEventBanner="🛸 DYNAMIC EVENT: TACTICAL SCOUT DROP INCOMING!",this.spawnEnemy("scout_drone")),this.dynamicEventUntil=e+8e3,this.nextDynamicEventAt=e+28e3,this.killFeed=[this.dynamicEventBanner,...this.killFeed].slice(0,4)}update(e,t){if((t-this.startTimeMs-this.pausedAccumMs)/1e3>=this.timeLimitSec){this.config.room?(this.broadcastMatchEnd(),this.finishMatch(this.resolveMultiplayerOutcome())):this.finishMatch(this.scoreAlpha>this.scoreOmega?"win":this.scoreAlpha===this.scoreOmega?"draw":"loss");return}this.config.mode!=="training_ground"&&!this.config.room&&t>=this.nextDynamicEventAt&&this.triggerRandomCombatEvent(t),this.camera.rotation.order="YXZ",this.camera.rotation.y+=(this.targetYaw-this.camera.rotation.y)*Math.min(1,e*14),this.camera.rotation.x+=(this.targetPitch-this.camera.rotation.x)*Math.min(1,e*14);let s=this.moveInput.x,a=this.moveInput.y;(this.keysPressed.has("KeyA")||this.keysPressed.has("ArrowLeft"))&&(s-=1),(this.keysPressed.has("KeyD")||this.keysPressed.has("ArrowRight"))&&(s+=1),(this.keysPressed.has("KeyW")||this.keysPressed.has("ArrowUp"))&&(a+=1),(this.keysPressed.has("KeyS")||this.keysPressed.has("ArrowDown"))&&(a-=1);const r=Math.hypot(s,a);r>1&&(s/=r,a/=r);const l=r>.08,o=this.sprinting&&l&&a>.15&&!this.crouching&&!this.adsActive&&!this.reloading;if(this.tacticalArena){if(l){const m=o?6.8:this.crouching?2.5:this.adsActive?2.8:4.4,M=this.camera.rotation.y,S=-Math.sin(M),b=-Math.cos(M),R=Math.cos(M),x=-Math.sin(M),C=this.playerPos.x+(S*a+R*s)*m*e,A=this.playerPos.z+(b*a+x*s)*m*e,_=dd(C,A,.52,this.tacticalArena.colliders,this.tacticalArena.mapBounds);this.playerPos.x=_.x,this.playerPos.z=_.z,this.isGrounded&&(this.bobPhase+=e*(o?13:this.crouching?6.5:9.2),t>=this.nextFootstepMs&&(this.nextFootstepMs=t+(o?330:this.crouching?620:480),Je.playFootstep(o)))}this.isGrounded||(this.jumpVelY-=18*e,this.jumpOffsetY+=this.jumpVelY*e,this.jumpOffsetY<=0&&(this.jumpOffsetY=0,this.jumpVelY=0,this.isGrounded=!0,Je.playLanding()));const u=cy(this.playerPos.x,this.playerPos.z,this.tacticalArena.indoorZones);u!==this.isIndoor&&(this.isIndoor=u,Je.setIndoorAcoustics(u));const v=this.crouching?1.08:1.68;this.playerPos.y+=(v-this.playerPos.y)*Math.min(1,e*10);const p=l&&this.isGrounded?Math.sin(this.bobPhase)*(o?.055:.028):0;this.camera.position.set(this.playerPos.x,this.playerPos.y+this.jumpOffsetY+p,this.playerPos.z),this.tacticalArena.weatherParticles.rotation.y+=e*.015}this.adsBlend+=((this.adsActive&&!this.reloading?1:0)-this.adsBlend)*Math.min(1,e*12);const c=this.baseFov-this.adsBlend*16+(o?5:0);if(Math.abs(this.camera.fov-c)>.05&&(this.camera.fov+=(c-this.camera.fov)*Math.min(1,e*12),this.camera.updateProjectionMatrix()),this.isFiringHeld&&this.tryFire(t),this.reloading){const u=Math.min(1,(t-this.reloadStartMs)/Math.max(1,this.reloadDurationMs)),v=Math.sin(u*Math.PI);if(this.weaponPivot.rotation.x=-v*.42,this.weaponPivot.rotation.z=v*.28,this.weaponPivot.position.set(0,-v*.06,0),this.weaponMagGroup)if(u<.38)this.weaponMagGroup.position.y=this.weaponMagRestY-u/.38*.38;else if(u<.72){this.reloadAudioStage<1&&(this.reloadAudioStage=1,Je.playMagIn());const p=(u-.38)/.34;this.weaponMagGroup.position.y=this.weaponMagRestY-(1-p)*.38}else this.weaponMagGroup.position.y=this.weaponMagRestY;if(this.weaponBoltGroup&&u>=.72){this.reloadAudioStage<2&&(this.reloadAudioStage=2,Je.playBoltRack());const p=(u-.72)/.28;this.weaponBoltGroup.position.z=this.weaponBoltRestZ+Math.sin(p*Math.PI)*.14}u>=1&&(this.ammoMap[this.activeSlot]=k.getWeaponStats(this.getActiveWeaponId()).ammoCapacity,this.reloading=!1,this.reloadsCompleted+=1,this.weaponPivot.rotation.set(0,0,0),this.weaponPivot.position.set(0,0,0),this.weaponMagGroup&&(this.weaponMagGroup.position.y=this.weaponMagRestY),this.weaponBoltGroup&&(this.weaponBoltGroup.position.z=this.weaponBoltRestZ))}else{this.recoil=Math.max(0,this.recoil-e*7.5),this.muzzleLight.intensity=Math.max(0,this.muzzleLight.intensity-e*48),this.weaponBoltGroup&&(this.weaponBoltGroup.position.z=this.weaponBoltRestZ+this.recoil*.11),this.weaponMagGroup&&(this.weaponMagGroup.position.y=this.weaponMagRestY);const u=this.settings.leftHanded?-1:1;this.weaponModelGroup&&(this.weaponModelGroup.position.set(oa.lerp(this.weaponBasePos.x,0,this.adsBlend),oa.lerp(this.weaponBasePos.y,-.175,this.adsBlend),oa.lerp(this.weaponBasePos.z,-.44,this.adsBlend)),this.weaponModelGroup.rotation.y=oa.lerp(u*.06,0,this.adsBlend));const v=(1-this.adsBlend*.8)*(l?o?1.8:1:.25),p=Math.cos(this.bobPhase*.5)*.016*v,m=Math.abs(Math.sin(this.bobPhase))*-.014*v;this.weaponPivot.position.set(p,m,this.recoil*(this.adsActive?.045:.085)),this.weaponPivot.rotation.set(this.recoil*(this.adsActive?.055:.11)+Math.sin(t*.0028)*.006*(1-this.adsBlend*.7)-(o?.14:0),o?-u*.22:0,o?u*.18:0)}this.decoyMesh&&t>this.decoyUntil&&(this.scene.remove(this.decoyMesh),this.decoyMesh=null);const d=k.getProfile(),h=ts.find(u=>u.id===(d?.active_companion||"scout_orb"))||ts[0];if(t-this.lastDamagedAt>3500&&this.shield<this.maxShield){const u=t<this.empHazardUntil?.5:1;this.shield=Math.min(this.maxShield,this.shield+(7+h.shieldRegenBonus*2)*u*e)}if(this.companionMesh.position.set(this.camera.position.x+Math.cos(t*.002)*2.2-1.4,this.camera.position.y+.65+Math.sin(t*.003)*.22,this.camera.position.z-4.2),this.companionMesh.rotation.y=t*.002,this.companionRotors.forEach((u,v)=>{u.rotation.y+=e*36*(v%2===0?1:-1)}),!this.config.spectator&&t>=this.companionNextShot&&this.entities.length>0){const u=this.entities.find(v=>!this.isFriendly(v));if(u){this.companionNextShot=t+h.fireIntervalMs;const v=t<this.overchargeEventUntil?1.35:1;this.damageEntity(u,Math.round(h.damagePerShot*v),!1,t)}}const f=this.config.botDifficulty||this.config.room?.bot_difficulty||"normal",g=f==="easy"?1.45:f==="hard"?.72:1;for(const u of this.entities){if(u.ringMesh&&(u.ringMesh.rotation.z+=e*2.2),u.shieldMesh&&(u.shieldMesh.rotation.y+=e*1.1),u.rotors&&u.rotors.length>0){const p=u.isBoss?26:34;u.rotors.forEach((m,M)=>{m.rotation.y+=e*p*(M%2===0?1:-1)}),Math.random()<e*.55&&u.mesh.position.distanceTo(this.camera.position)<16&&Je.playDroneRotor(this.computeSpatialPan(u.mesh.position),!!(u.isBoss||u.type==="heavy_shield_drone"))}if(u.hp<u.maxHp*.45&&u.type!=="virtual_opponent"&&(u.mesh.rotation.z=Math.sin(t*.025)*.14,Math.random()<.07&&this.spawnExplosion3D(u.mesh.position,16739125,1)),t<u.stunUntil)continue;const v=t<u.slowUntil?.35:1;if(u.isRemotePlayer&&u.targetPos)u.mesh.position.lerp(u.targetPos,Math.min(1,e*8));else{const p=u.mesh.position.x+u.velocity.x*e*v,m=u.mesh.position.y+u.velocity.y*e*v;if(this.tacticalArena){const M=dd(p,u.mesh.position.z,.7,this.tacticalArena.colliders,this.tacticalArena.mapBounds-1);(Math.abs(M.x-p)>.02||Math.abs(M.x)>10.5)&&(u.velocity.x*=-1),u.mesh.position.x=M.x,u.type!=="virtual_opponent"&&(u.mesh.position.y=m,(u.mesh.position.y>4.6||u.mesh.position.y<1.7)&&(u.velocity.y*=-1))}else u.mesh.position.x=p,u.mesh.position.y=m,Math.abs(u.mesh.position.x)>7.5&&(u.velocity.x*=-1),(u.mesh.position.y>3.2||u.mesh.position.y<-1.5)&&(u.velocity.y*=-1)}if(u.type==="virtual_opponent"&&this.tacticalArena?u.mesh.lookAt(this.camera.position.x,u.mesh.position.y,this.camera.position.z):u.mesh.lookAt(this.camera.position),u.type!=="practice_target"&&!u.isRemotePlayer&&!this.isFriendly(u)&&t>=u.nextShotAt){u.nextShotAt=t+((u.isBoss?1450:2100)+Math.random()*1400)*g;const p=u.mesh.position.clone();u.type==="virtual_opponent"&&(p.y+=1.3);const m=this.camera.position.clone().sub(p).normalize(),M=new Et({color:new Ce(u.color)}),S=new Bi(u.isBoss?.16:.08,8,8),b=new Y(S,M);if(b.position.copy(p),this.scene.add(b),this.bolts.push({mesh:b,vel:m.multiplyScalar(22),expiresAt:t+750}),this.defenseCoreMaxHp>0&&Math.random()<.45){if(this.defenseCoreHp=Math.max(0,this.defenseCoreHp-(u.isBoss?24:14)),this.defenseCoreHp<=0){this.finishMatch("loss");return}}else Je.playDamage(this.computeSpatialPan(p)),this.applyPlayerDamage(u.isBoss?18:u.type==="heavy_shield_drone"?14:9,u.name)}}if(this.bolts=this.bolts.filter(u=>t>u.expiresAt?(this.scene.remove(u.mesh),!1):(u.mesh.position.addScaledVector(u.vel,e),!0)),this.debris=this.debris.filter(u=>t>u.expiresAt?(this.scene.remove(u.mesh),!1):(u.mesh.position.addScaledVector(u.vel,e),u.mesh.rotation.x+=e*6,u.mesh.rotation.y+=e*5,!0)),this.config.room&&d&&t>=this.nextNetSyncMs){this.nextNetSyncMs=t+110;const u=this.camera.rotation.y,v=this.tacticalArena?this.playerPos.x:Math.sin(u)*5.2,p=this.tacticalArena?0:.2+this.camera.rotation.x*2,m=this.tacticalArena?this.playerPos.z:-Math.max(4.5,8.5+Math.cos(u)*2.4);He.broadcast({type:"state",senderId:d.id,senderName:d.username,payload:{x:Number(v.toFixed(2)),y:Number(p.toFixed(2)),z:Number(m.toFixed(2)),yaw:Number(this.camera.rotation.y.toFixed(3)),pitch:Number(this.camera.rotation.x.toFixed(3)),hp:Math.round(this.hp),shield:Math.round(this.shield),kills:this.kills,deaths:this.deaths,team:this.myTeam},ts:Date.now()})}}pushHud(e){const t=k.getActiveLoadout(),i=this.getActiveWeaponId(),s=Jt(i),a=k.getWeaponStats(i),r=Math.max(0,Math.ceil(this.timeLimitSec-(e-this.startTimeMs-this.pausedAccumMs)/1e3)),l=this.shotsFired>0?Math.round(this.shotsHit/this.shotsFired*100):100,o=this.entities.find(x=>x.isBoss),c={};for(const x of di)c[x.id]=Math.max(0,Math.ceil(((this.abilityReadyAt[x.id]||0)-e)/1e3));const d=[];e<this.tempShieldUntil&&d.push("🛡️ SHIELD"),e<this.scannerUntil&&d.push("📡 SCANNER"),e<this.decoyUntil&&d.push("👤 DECOY"),e<this.overchargeEventUntil&&d.push("⚡ OVERCHARGE +35%"),e<this.empHazardUntil&&d.push("🌪️ ION STORM"),this.adsActive&&d.push("🎯 ADS"),this.crouching&&d.push("🧎 CROUCH");let h=this.config.title;if(this.config.mission){const x=this.config.mission;h=x.bossId?x.objectiveText:`${x.objectiveText} (${this.kills}/${x.targetKills})`}else if(this.config.mode==="extraction")h=`EXTRACTION • DATA CORES ${this.extractionCores}/6`;else if(this.config.mode==="capture_core")h=`CAPTURE CORE • INTEGRITY ${Math.round(this.defenseCoreHp)} • ELIMS ${this.kills}/12`;else if(this.config.mode==="domination")h=`DOMINATION • SECTORS HELD • ELIMS ${this.kills}/12`;else if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="cyber_war"||this.config.mode==="alien_invasion")h=`WAVE ${this.wave} • ${this.entities.length} 3D HOSTILES`;else if(this.config.room)if(this.config.mode==="ffa"){const x=Array.from(this.playerScores.values()).sort((C,A)=>A.kills-C.kills)[0];h=x?`FFA • #1 ${x.username} (${x.kills}) • YOU: ${this.kills}`:`FFA • YOUR ELIMS: ${this.kills}`}else h=`${this.config.room.game_mode.toUpperCase()} • ALPHA ${this.scoreAlpha} - ${this.scoreOmega} OMEGA`;const f=this.arMode==="arcore_depth"?"3D ARCore + Depth":this.arMode==="arcore_planes"?"3D ARCore Planes":this.arMode==="estimated_vision"?"3D CameraX AR":"TACTICAL 3D (NON-AR)",g=this.arMode==="practice_fallback"?`${(this.tacticalArena?.mapId||"urban_outpost").replace(/_/g," ").toUpperCase()} (Non-AR)`:this.coverFrame&&this.coverFrame.centerCoverType!=="clear"?`Est. Cover: ${this.coverFrame.centerCoverType.replace(/_/g," ")}`:"Live Rear Camera",u=Math.cos(-this.camera.rotation.y),v=Math.sin(-this.camera.rotation.y),p=this.entities.map(x=>{const C=x.mesh.position.x-this.camera.position.x,A=x.mesh.position.z-this.camera.position.z,_=C*u-A*v,y=C*v+A*u;return{x:Math.max(-1,Math.min(1,_/18)),z:Math.max(-1,Math.min(1,y/18)),color:this.isFriendly(x)?"#10b981":x.isBoss?"#facc15":"#ff2e63",isBoss:x.isBoss}}),m=(Math.round(-this.camera.rotation.y*180/Math.PI)%360+360)%360;let M;const S=new O;this.camera.getWorldDirection(S);let b=.24,R=null;for(const x of this.entities){if(this.isFriendly(x)||x.isBoss)continue;const C=x.mesh.position.clone();x.type==="virtual_opponent"&&(C.y+=1.1),C.sub(this.camera.position);const A=C.length();if(A<.8||A>45)continue;const _=S.angleTo(C.normalize());_<b&&(b=_,R=x)}if(R){const x=R.mesh.position.clone();x.y+=R.type==="virtual_opponent"?2.2:1.15;const C=x.project(this.camera);if(C.z<1){const A=Math.max(14,Math.min(86,(C.x*.5+.5)*100));let _=Math.max(14,Math.min(72,(-C.y*.5+.5)*100));Math.abs(A-50)<16&&_>36&&_<62&&(_=34),M={name:R.name,hpPct:Math.max(0,Math.round(R.hp/Math.max(1,R.maxHp)*100)),shieldPct:R.maxShield>0?Math.max(0,Math.round(R.shield/R.maxShield*100)):0,screenX:Math.round(A*10)/10,screenY:Math.round(_*10)/10}}}this.onHudUpdate({hp:Math.round(this.hp),maxHp:this.maxHp,shield:Math.round(this.shield),maxShield:this.maxShield,ammo:this.ammoMap[this.activeSlot],maxAmmo:a.ammoCapacity,reloading:this.reloading,reloadProgress:this.reloading?Math.min(1,(e-this.reloadStartMs)/Math.max(1,this.reloadDurationMs)):0,weaponName:s.name,weaponId:i,activeSlot:this.activeSlot,slotNames:{primary:Jt(t.primary).name.split(" ")[0],secondary:Jt(t.secondary).name.split(" ")[0],special:Jt(t.special||t.primary).name.split(" ")[0]},kills:this.kills,deaths:this.deaths,accuracy:l,timeRemainingSec:r,objectiveBanner:h,dynamicEventBanner:e<this.dynamicEventUntil?this.dynamicEventBanner:void 0,wave:this.wave,scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega,defenseCoreHp:this.defenseCoreMaxHp>0?Math.round(this.defenseCoreHp):void 0,defenseCoreMaxHp:this.defenseCoreMaxHp>0?this.defenseCoreMaxHp:void 0,bossName:o?.name,bossHpPct:o?Math.round(o.hp/o.maxHp*100):void 0,bossShieldPct:o&&o.maxShield>0?Math.round(o.shield/o.maxShield*100):void 0,bossPhase:o?.bossPhase,abilityCooldowns:c,abilityCharges:{...this.abilityCharges},activeEffects:d,killFeed:this.killFeed,radarBlips:p,arModeLabel:f,coverStatus:g,cameraFailed:!this.cameraActive,calibrated:this.calibrated,paused:this.paused,pingMs:He.getPingMs(),fps:this.fpsCounter,hitMarker:e<this.hitMarkerUntil?this.hitMarkerPrecision?"precision":"normal":"none",damageFlash:e<this.damageFlashUntil,flashbangActive:e<this.flashbangUntil,spectator:!!this.config.spectator,crouching:this.crouching,sprinting:this.sprinting,ads:this.adsActive,isTacticalMap:!!this.tacticalArena,headingDeg:m,indoor:this.isIndoor,targetedEnemy:M})}finishMatch(e){if(!this.running)return;this.stop(!0);const t=Math.max(1,Math.round((performance.now()-this.startTimeMs-this.pausedAccumMs)/1e3)),i=this.shotsFired>0?this.shotsHit/this.shotsFired*100:0;let s=0;e==="win"&&(s=1,i>=45&&this.hp>=this.maxHp*.4&&(s=2),i>=62&&this.hp>=this.maxHp*.7&&(s=3));const a=k.getProfile()?.id,r=Array.from(this.playerScores.values()).filter(l=>l.id!==a).sort((l,o)=>o.kills-l.kills);this.onMatchComplete({config:this.config,outcome:e,duration_seconds:t,kills:this.kills,deaths:this.deaths,shots_fired:this.shotsFired,shots_hit:this.shotsHit,precision_hits:this.precisionHits,damage_dealt:this.damageDealt,reloads_completed:this.reloadsCompleted,waves_cleared:this.config.mode==="solo"||this.config.mode==="drone_survival"?Math.max(0,this.wave-1):0,boss_defeated:this.bossDefeated,mission_stars:s,ar_mode:this.arMode,opponents:r})}}class gu{constructor(e,t,i){U(this,"renderer");U(this,"scene");U(this,"camera");U(this,"pivot");U(this,"energyMats",[]);U(this,"boltGroup",null);U(this,"magazineGroup",null);U(this,"boltRestZ",0);U(this,"magRestY",0);U(this,"muzzleFlash");U(this,"finishMode","none");U(this,"recoil",0);U(this,"reloadTimer",0);U(this,"rotY",.65);U(this,"rotX",.12);U(this,"dragging",!1);U(this,"lastX",0);U(this,"lastY",0);U(this,"rafId",0);U(this,"running",!1);U(this,"canvas");U(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(120,e.width),i=Math.max(120,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()});U(this,"onDown",e=>{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY});U(this,"onMove",e=>{this.dragging&&(this.rotY+=(e.clientX-this.lastX)*.014,this.rotX=Math.max(-.6,Math.min(.6,this.rotX+(e.clientY-this.lastY)*.01)),this.lastX=e.clientX,this.lastY=e.clientY)});U(this,"onUp",()=>{this.dragging=!1});U(this,"animate",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.animate);const t=e*.001;this.dragging||(this.rotY+=.0055),this.recoil=Math.max(0,this.recoil-.085),this.muzzleFlash.intensity=Math.max(0,this.muzzleFlash.intensity-.5),this.boltGroup&&(this.boltGroup.position.z=this.boltRestZ+this.recoil*.11);let i=0;if(this.reloadTimer>0){this.reloadTimer=Math.max(0,this.reloadTimer-.018);const s=1-this.reloadTimer;if(i=Math.sin(s*Math.PI)*.28,this.magazineGroup&&(s<.45?this.magazineGroup.position.y=this.magRestY-s/.45*.34:s<.78?this.magazineGroup.position.y=this.magRestY-(1-(s-.45)/.33)*.34:this.magazineGroup.position.y=this.magRestY),this.boltGroup&&s>=.78){const a=(s-.78)/.22;this.boltGroup.position.z=this.boltRestZ+Math.sin(a*Math.PI)*.13}}else this.magazineGroup&&(this.magazineGroup.position.y=this.magRestY);if(this.pivot.rotation.set(this.rotX-this.recoil*.14-i*.5,this.rotY,i),this.pivot.position.z=this.recoil*.14,this.pivot.position.y=Math.sin(t*2)*.025,this.finishMode==="plasma_pulse"){const s=1.1+Math.sin(t*5.5)*.9;this.energyMats.forEach(a=>a.emissiveIntensity=s)}else if(this.finishMode==="solar_flux"){const s=t*.12%1;this.energyMats.forEach(a=>a.emissive.setHSL(.08+s*.12,1,.55))}this.renderer.render(this.scene,this.camera)});this.canvas=e,this.renderer=new vl({canvas:e,alpha:!0,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.toneMapping=qa,this.renderer.toneMappingExposure=1.24,this.scene=new Ya,yl(this.renderer,this.scene),this.camera=new Gt(36,1,.1,30),this.camera.position.set(0,.22,2.25),this.scene.add(new ml(14412542,1976635,.9));const s=new Sn(16774628,2.4);s.position.set(2.8,3.6,3.2),this.scene.add(s);const a=new Sn(3718648,1.6);a.position.set(-2.8,1.2,-2.5),this.scene.add(a);const r=new Sn(16096779,.85);r.position.set(1.5,-1.8,2),this.scene.add(r),this.muzzleFlash=new Ja(16758605,0,5),this.scene.add(this.muzzleFlash);const l=new Y(new tt(.86,.94,.05,32),new Ue({map:Qa(2),color:2238771,metalness:.78,roughness:.35}));l.position.y=-.48,this.scene.add(l);const o=new Y(new Tn(.9,.01,8,48),new Et({color:13936202,transparent:!0,opacity:.45}));o.rotation.x=Math.PI/2,o.position.y=-.44,this.scene.add(o),this.pivot=new Dt,this.scene.add(this.pivot),this.setWeapon(t,i),this.resize(),window.addEventListener("resize",this.resize),this.canvas.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),this.running=!0,this.animate(0)}setWeapon(e,t){for(;this.pivot.children.length>0;)this.pivot.remove(this.pivot.children[0]);const i=bl(e,t,!1);i.group.scale.setScalar(1.28),this.pivot.add(i.group),this.energyMats=i.energyMats,this.boltGroup=i.boltGroup,this.magazineGroup=i.magazineGroup,this.boltRestZ=i.boltGroup.position.z,this.magRestY=i.magazineGroup.position.y,this.finishMode=t?.animatedFinish||"none",this.muzzleFlash.position.copy(i.muzzlePos),t?.energyColor&&(this.muzzleFlash.color=new Ce(t.energyColor))}triggerTestFire(){this.recoil=1,this.muzzleFlash.intensity=6.5}triggerTestReload(){this.reloadTimer=1}dispose(){this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),this.canvas.removeEventListener("pointerdown",this.onDown),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose()}}function q(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function re(n,e=3e3){document.querySelectorAll(".toast").forEach(i=>i.remove());const t=document.createElement("div");t.className="toast",t.textContent=n,document.body.appendChild(t),window.setTimeout(()=>t.remove(),e)}function er(n){return Id.find(e=>e.id===n)?.emoji||"🦾"}function $t(n){const e=cs[n]||cs.common;return`<span class="pill" style="color:${e.color};background:${e.bg};border-color:${e.color};">${e.label}</span>`}function xl(n=!1){const e=k.getProfile();if(!e)return"";const t=e.diamonds??120,i=e.platinum??25;return`
    <span class="pill pill-diamond" title="Diamonds">💎 ${t}</span>
    <span class="pill pill-platinum" title="Platinum"><span class="plat-p">P</span> ${i}</span>
    ${n?"":`<span class="pill pill-pt" title="Tactical Points">⚡ ${e.coins} PT</span>`}
  `}function Qt(n,e=!0){const t=k.getProfile();return`
    <div class="top-bar">
      <div class="row">
        ${e?'<button class="btn btn-sm btn-ghost" data-nav="lobby">←</button>':""}
        <span class="top-bar-title">${q(n)}</span>
      </div>
      <div class="row" style="gap:5px;">
        ${t?`${xl(!0)}<span class="pill pill-pt">⚡ ${t.coins}</span>`:""}
      </div>
    </div>
  `}function ei(n){return`
    <nav class="bottom-nav">
      ${[{id:"lobby",icon:"🏰",label:"LOBBY"},{id:"play",icon:"⚡",label:"PLAY"},{id:"army",icon:"🔫",label:"ARMY"},{id:"factory",icon:"🏭",label:"FACTORY"},{id:"store",icon:"🛒",label:"STORE"}].map(t=>`
          <button class="nav-item ${n===t.id?"active":""}" data-nav="${t.id}">
            <span class="nav-icon">${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `).join("")}
    </nav>
  `}function Xt(){return'<div class="brand-footer"><span class="aaa-credit-gold" style="font-size:10px;letter-spacing:1.4px;">CREATED &amp; DESIGNED BY SARDAR MOBEEN</span><div class="aaa-studio-sub" style="font-size:9px;margin-top:2px;">A MOBEEN DIGITAL STUDIOS PRODUCTION</div></div>'}function Wt(n,e){n.querySelectorAll("[data-nav]").forEach(t=>{t.addEventListener("click",()=>{Je.playUiClick();const i=t.getAttribute("data-nav");i&&e(i)})})}function fy(n,e){let t="secondary",i="viper_pistol",s=null;const a=()=>{s?.dispose(),s=null},r=()=>{a();const l=k.getProfile(),o=k.getState(),c=k.getActiveLoadout(),d=Jt(i),h=k.getWeaponStats(i),f=o.inventory.filter(u=>u.item_type==="primary"||u.item_type==="secondary").length,g=t==="primary"||t==="secondary";if(n.innerHTML=`
      <div class="screen">
        ${Qt("ARMY • 3D Arsenal")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="primary"?"active":""}" data-atab="primary">Primary</button>
            <button class="tab ${t==="secondary"?"active":""}" data-atab="secondary">Secondary</button>
            <button class="tab ${t==="tactical"?"active":""}" data-atab="tactical">Tactical</button>
            <button class="tab ${t==="grenade"?"active":""}" data-atab="grenade">Grenades</button>
            <button class="tab ${t==="character"?"active":""}" data-atab="character">Character</button>
            <button class="tab ${t==="loadouts"?"active":""}" data-atab="loadouts">Loadouts</button>
          </div>

          ${g?`
              <div class="card card-neon" style="padding:10px;">
                <div class="row-between" style="margin-bottom:4px;">
                  <div>
                    <b style="font-size:15px;color:${cs[d.rarity].color};">${q(d.name)}</b>
                    <span style="margin-left:6px;">${$t(d.rarity)}</span>
                  </div>
                  <div class="row" style="gap:5px;">
                    <button id="btn-test-fire-3d" class="btn btn-sm btn-danger" style="min-height:30px;">🔥 Fire</button>
                    <button id="btn-test-reload-3d" class="btn btn-sm btn-gold" style="min-height:30px;">🔋 Reload</button>
                  </div>
                </div>
                <div style="position:relative;height:185px;border-radius:12px;background:radial-gradient(circle,#122444 0%,#060b18 80%);overflow:hidden;border:1px solid rgba(0,240,255,0.22);">
                  <canvas id="army-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
                  <div style="position:absolute;bottom:6px;left:8px;font-size:10px;color:#94a3b8;">↔ Drag to rotate 360° 3D model</div>
                  <div style="position:absolute;bottom:6px;right:8px;font-size:10px;color:#00f0ff;">Collection: ${f}/${Ht.length}</div>
                </div>
                <div class="grid-3" style="margin-top:8px;">
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${h.damage}</div><div class="stat-lbl">Damage</div></div>
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${h.accuracyStat}%</div><div class="stat-lbl">Accuracy</div></div>
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${h.ammoCapacity} • ${(h.reloadMs/1e3).toFixed(1)}s</div><div class="stat-lbl">Cap / Reload</div></div>
                </div>
              </div>
            `:""}

          ${t==="primary"||t==="secondary"?Ht.filter(u=>u.slot===t).map(u=>{const v=k.isItemUnlocked(u.slot,u.id),p=k.getInventoryItem(u.slot,u.id),m=p?.upgrade_level||1,M=(u.slot==="primary"?c.primary:c.secondary)===u.id,S=cs[u.rarity];return`
                      <div class="card" style="border-color:${i===u.id?S.color:"rgba(148,163,184,0.16)"};">
                        <div class="row-between" data-preview-w="${u.id}" style="cursor:pointer;">
                          <div>
                            <div style="font-weight:900;font-size:15px;color:${S.color};">${q(u.name)}</div>
                            <div style="font-size:11px;color:#94a3b8;">${q(u.category)} • ${v?`Upgrade LV ${m}/5 • Mastery ${p?.mastery_xp||0} XP`:`Unlock LV ${u.unlockLevel} • ⚡ ${u.unlockCost} PT`}</div>
                          </div>
                          ${$t(u.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:6px 0 8px;">${q(u.description)}</div>
                        <div class="row wrap">
                          <button class="btn btn-sm btn-ghost" data-preview-w="${u.id}">👁️ 3D Inspect</button>
                          ${v?`
                            <button class="btn btn-sm ${M?"btn-primary":"btn-emerald"}" data-eq-w="${u.slot}:${u.id}">${M?"✓ Equipped":"Equip"}</button>
                            <button class="btn btn-sm btn-gold" data-upg-w="${u.id}" ${m>=5?"disabled":""}>⬆ Upgrade (${m*220} PT)</button>
                            <button class="btn btn-sm btn-ghost" data-nav="factory">🏭 Customize</button>
                          `:`
                            <button class="btn btn-sm btn-gold" data-buy-w="${u.id}">🔓 Unlock (${u.unlockCost} PT • LV ${u.unlockLevel})</button>
                          `}
                        </div>
                      </div>
                    `}).join(""):t==="tactical"||t==="grenade"?di.filter(u=>u.kind===t).map(u=>{const v=k.isItemUnlocked(u.kind,u.id),p=(u.kind==="tactical"?c.tactical:c.grenade)===u.id;return`
                      <div class="card ${p?"card-neon":""}">
                        <div class="row-between">
                          <div style="font-weight:800;font-size:15px;color:${u.color};">${u.icon} ${q(u.name)}</div>
                          ${$t(u.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${q(u.description)}</div>
                        <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">Cooldown: ${u.cooldownSec}s • Duration: ${u.durationSec}s • Charges/Match: ${u.maxChargesPerMatch}</div>
                        ${v?`<button class="btn btn-sm ${p?"btn-primary":"btn-emerald"} btn-block" data-eq-eq="${u.kind}:${u.id}">${p?"✓ Equipped in Loadout":"Equip to Loadout"}</button>`:`<button class="btn btn-sm btn-gold btn-block" data-buy-eq="${u.id}">🔓 Unlock (${u.unlockCost} PT)</button>`}
                      </div>
                    `}).join(""):t==="character"?`
                <div class="card card-neon">
                  <div class="card-title">🧥 Operator Model, Tactical Jackets &amp; Outfits</div>
                  <div class="row" style="margin-bottom:10px;">
                    <button class="btn btn-sm ${(l.operator_gender||"male")==="male"?"btn-primary":"btn-ghost"}" style="flex:1;" data-op-gender="male">🪖 Male Operator</button>
                    <button class="btn btn-sm ${l.operator_gender==="female"?"btn-primary":"btn-ghost"}" style="flex:1;" data-op-gender="female">🪖 Female Operator</button>
                  </div>
                  <div style="font-size:11px;font-weight:800;color:#7dd3fc;margin-bottom:6px;">TACTICAL JACKETS (Separately Selectable)</div>
                  <div class="row wrap" style="margin-bottom:10px;">
                    ${qs.map(u=>{const v=u.cost===0||k.isItemUnlocked("jacket",u.id),p=(l.jacket_skin||"field_parka")===u.id;return`<button class="btn btn-sm ${p?"btn-primary":"btn-ghost"}" style="border-color:${u.color};" data-eq-jacket="${u.id}">${v?"":"🔒 "}${q(u.name)}${v?p?" ✓":"":` (${u.cost} PT)`}</button>`}).join("")}
                  </div>
                  <div style="font-size:11px;font-weight:800;color:#6ee7b7;margin-bottom:6px;">COMBAT UNIFORMS &amp; OUTFITS</div>
                  <div class="row wrap" style="margin-bottom:10px;">
                    ${Ws.map(u=>{const v=u.cost===0||k.isItemUnlocked("outfit",u.id),p=(l.outfit_skin||"urban_bdu")===u.id;return`<button class="btn btn-sm ${p?"btn-emerald":"btn-ghost"}" style="border-color:${u.pantColor};" data-eq-outfit="${u.id}">${v?"":"🔒 "}${q(u.name)}${v?p?" ✓":"":` (${u.cost} PT)`}</button>`}).join("")}
                  </div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Protective Mask / Visor</label>
                      <select class="select" id="arm-mask">
                        ${eo.map(u=>`<option value="${u.id}" ${(l.mask_skin||"ballistic_half")===u.id?"selected":""}>${q(u.name)}${u.cost>0&&!k.isItemUnlocked("mask",u.id)?` (${u.cost} PT)`:""}</option>`).join("")}
                      </select>
                    </div>
                    <div class="field">
                      <label>Tactical Backpack</label>
                      <select class="select" id="arm-pack">
                        ${to.map(u=>`<option value="${u.id}" ${(l.backpack_skin||"assault_pack")===u.id?"selected":""}>${q(u.name)}${u.cost>0&&!k.isItemUnlocked("backpack",u.id)?` (${u.cost} PT)`:""}</option>`).join("")}
                      </select>
                    </div>
                  </div>
                </div>
                <div class="card">
                  <div class="card-title">🪖 3D Military Operators</div>
                  ${Fa.map(u=>{const v=u.unlockCost===0||k.isItemUnlocked("character",u.id),p=l.character_id===u.id;return`
                      <div class="card" style="background:rgba(6,11,24,0.85);border-color:${p?u.visorColor:"rgba(148,163,184,0.16)"};">
                        <div class="row-between">
                          <div><b style="color:${u.visorColor};">${q(u.name)}</b> <span style="font-size:11px;color:#94a3b8;">(${q(u.callsign)})</span></div>
                          ${$t(u.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${q(u.description)}</div>
                        <div style="font-size:11px;color:#34d399;margin-bottom:8px;">Perk: ${q(u.bonusText)}</div>
                        ${v?`<button class="btn btn-sm ${p?"btn-primary":"btn-ghost"} btn-block" data-eq-char="${u.id}">${p?"✓ Active 3D Character":"Select Operator"}</button>`:`<button class="btn btn-sm btn-gold btn-block" data-buy-char="${u.id}">🔓 Unlock (${u.unlockCost} PT)</button>`}
                      </div>
                    `}).join("")}
                </div>
                <div class="card">
                  <div class="card-title">🤖 Recon Drones &amp; Plate Carrier Upgrades</div>
                  <div class="grid-2" style="margin-bottom:10px;">
                    <div class="stat-box"><div class="stat-val">LV ${l.armor_level}/10</div><div class="stat-lbl">Plate Carrier</div><button id="btn-arm-upg" class="btn btn-emerald btn-sm btn-block" style="margin-top:6px;">+${l.armor_level*200} PT</button></div>
                    <div class="stat-box"><div class="stat-val">LV ${l.shield_level}/10</div><div class="stat-lbl">Energy Shield</div><button id="btn-shd-upg" class="btn btn-primary btn-sm btn-block" style="margin-top:6px;">+${l.shield_level*200} PT</button></div>
                  </div>
                  ${ts.map(u=>{const v=u.unlockCost===0||k.isItemUnlocked("companion",u.id),p=l.active_companion===u.id;return`
                      <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                        <div><b style="color:${u.color};">${q(u.name)}</b><div style="font-size:11px;color:#94a3b8;">${q(u.role)} • DMG ${u.damagePerShot} • Shield +${u.shieldRegenBonus}/s</div></div>
                        ${v?`<button class="btn btn-sm ${p?"btn-primary":"btn-ghost"}" data-eq-comp="${u.id}">${p?"✓ Active":"Deploy"}</button>`:`<button class="btn btn-sm btn-gold" data-buy-comp="${u.id}">${u.unlockCost} PT</button>`}
                      </div>
                    `}).join("")}
                </div>
              `:`
                <div class="card card-neon">
                  <div class="card-title">🎒 Custom Combat Loadouts (3 Presets • 3 Weapon Slots)</div>
                  ${o.loadouts.map((u,v)=>`
                    <div class="card ${o.activeLoadoutIndex===v?"card-neon":""}" style="background:rgba(6,11,24,0.85);">
                      <div class="row-between">
                        <b>#${v+1} ${q(u.name)}</b>
                        <button class="btn btn-sm ${o.activeLoadoutIndex===v?"btn-primary":"btn-ghost"}" data-sel-lo="${v}">${o.activeLoadoutIndex===v?"✓ Active":"Select"}</button>
                      </div>
                      <div style="font-size:11px;color:#cbd5e1;margin-top:6px;line-height:1.6;">
                        1. Primary: <b>${q(Jt(u.primary).name)}</b> &bull; 2. Secondary: <b>${q(Jt(u.secondary).name)}</b><br/>
                        3. Special Slot: <b>${q(Jt(u.special||u.primary).name)}</b><br/>
                        Tactical: <b>${q(di.find(p=>p.id===u.tactical)?.name)}</b> &bull; Grenade: <b>${q(di.find(p=>p.id===u.grenade)?.name)}</b>
                      </div>
                    </div>
                  `).join("")}
                  <div class="field" style="margin-top:8px;">
                    <label>3rd Weapon Slot (Special / Heavy Backup for Active Loadout)</label>
                    <select class="select" id="sel-special-weapon">
                      ${Ht.filter(u=>k.isItemUnlocked(u.slot,u.id)).map(u=>`<option value="${u.id}" ${(c.special||c.primary)===u.id?"selected":""}>${q(u.name)} (${u.slot.toUpperCase()})</option>`).join("")}
                    </select>
                  </div>
                </div>
              `}
          ${Xt()}
        </div>
        ${ei("army")}
      </div>
    `,Wt(n,u=>{a(),e.navigate(u)}),g){const u=n.querySelector("#army-3d-canvas");if(u)try{s=new gu(u,i,k.getWeaponCustomization(i))}catch{}n.querySelector("#btn-test-fire-3d")?.addEventListener("click",()=>{Je.playWeaponFire(d.soundType),s?.triggerTestFire()}),n.querySelector("#btn-test-reload-3d")?.addEventListener("click",()=>{Je.playMagOut(),setTimeout(()=>Je.playMagIn(),360),setTimeout(()=>Je.playBoltRack(),700),s?.triggerTestReload()})}n.querySelectorAll("[data-atab]").forEach(u=>u.addEventListener("click",()=>{t=u.getAttribute("data-atab"),t==="primary"&&(i=c.primary),t==="secondary"&&(i=c.secondary),r()})),n.querySelectorAll("[data-preview-w]").forEach(u=>u.addEventListener("click",()=>{i=u.getAttribute("data-preview-w"),r()})),n.querySelectorAll("[data-eq-w]").forEach(u=>u.addEventListener("click",()=>{const[v,p]=(u.getAttribute("data-eq-w")||"").split(":");k.updateActiveLoadout(v==="primary"?{primary:p}:{secondary:p}),re("Weapon equipped to active loadout!"),r()})),n.querySelectorAll("[data-upg-w]").forEach(u=>u.addEventListener("click",async()=>{const v=await k.upgradeWeapon(u.getAttribute("data-upg-w"));re(v.ok?"Weapon upgraded!":v.error||"Upgrade failed"),r()})),n.querySelectorAll("[data-buy-w]").forEach(u=>u.addEventListener("click",async()=>{const v=Ht.find(m=>m.id===u.getAttribute("data-buy-w"));if(!v)return;const p=await k.purchaseItem({type:v.slot,id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost,requiredLevel:v.unlockLevel});re(p.ok?`${v.name} unlocked!`:p.error||"Locked"),r()})),n.querySelectorAll("[data-eq-eq]").forEach(u=>u.addEventListener("click",()=>{const[v,p]=(u.getAttribute("data-eq-eq")||"").split(":");k.updateActiveLoadout(v==="tactical"?{tactical:p}:{grenade:p}),re("Equipment equipped!"),r()})),n.querySelectorAll("[data-buy-eq]").forEach(u=>u.addEventListener("click",async()=>{const v=di.find(m=>m.id===u.getAttribute("data-buy-eq"));if(!v)return;const p=await k.purchaseItem({type:v.kind,id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost});re(p.ok?`${v.name} unlocked!`:p.error||"Insufficient Tactical Points"),r()})),n.querySelectorAll("[data-op-gender]").forEach(u=>u.addEventListener("click",async()=>{const v=u.getAttribute("data-op-gender");await k.updateProfile({operator_gender:v}),re(`Switched to ${v==="female"?"Female":"Male"} Tactical Operator!`),r()})),n.querySelectorAll("[data-eq-jacket]").forEach(u=>u.addEventListener("click",async()=>{const v=qs.find(p=>p.id===u.getAttribute("data-eq-jacket"));if(v){if(v.cost>0&&!k.isItemUnlocked("jacket",v.id)){const p=await k.purchaseItem({type:"jacket",id:v.id,name:v.name,rarity:v.rarity,cost:v.cost});if(!p.ok)return re(p.error||"Insufficient Tactical Points")}await k.updateProfile({jacket_skin:v.id}),re(`Jacket equipped: ${v.name}`),r()}})),n.querySelectorAll("[data-eq-outfit]").forEach(u=>u.addEventListener("click",async()=>{const v=Ws.find(p=>p.id===u.getAttribute("data-eq-outfit"));if(v){if(v.cost>0&&!k.isItemUnlocked("outfit",v.id)){const p=await k.purchaseItem({type:"outfit",id:v.id,name:v.name,rarity:v.rarity,cost:v.cost});if(!p.ok)return re(p.error||"Insufficient Tactical Points")}await k.updateProfile({outfit_skin:v.id}),re(`Combat outfit equipped: ${v.name}`),r()}})),n.querySelector("#arm-mask")?.addEventListener("change",async u=>{const v=u.target.value,p=eo.find(m=>m.id===v);if(p&&p.cost>0&&!k.isItemUnlocked("mask",p.id)){const m=await k.purchaseItem({type:"mask",id:p.id,name:p.name,rarity:p.rarity,cost:p.cost});if(!m.ok){re(m.error||"Insufficient Tactical Points"),r();return}}await k.updateProfile({mask_skin:v}),re("Protective mask equipped!"),r()}),n.querySelector("#arm-pack")?.addEventListener("change",async u=>{const v=u.target.value,p=to.find(m=>m.id===v);if(p&&p.cost>0&&!k.isItemUnlocked("backpack",p.id)){const m=await k.purchaseItem({type:"backpack",id:p.id,name:p.name,rarity:p.rarity,cost:p.cost});if(!m.ok){re(m.error||"Insufficient Tactical Points"),r();return}}await k.updateProfile({backpack_skin:v}),re("Tactical backpack equipped!"),r()}),n.querySelectorAll("[data-eq-char]").forEach(u=>u.addEventListener("click",async()=>{const v=u.getAttribute("data-eq-char");k.updateActiveLoadout({character:v}),await k.updateProfile({character_id:v}),re("3D Character equipped!"),r()})),n.querySelectorAll("[data-buy-char]").forEach(u=>u.addEventListener("click",async()=>{const v=Fa.find(m=>m.id===u.getAttribute("data-buy-char"));if(!v)return;const p=await k.purchaseItem({type:"character",id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost});re(p.ok?`${v.name} unlocked!`:p.error||"Insufficient Tactical Points"),r()})),n.querySelectorAll("[data-eq-comp]").forEach(u=>u.addEventListener("click",async()=>{await k.updateProfile({active_companion:u.getAttribute("data-eq-comp")}),re("Recon drone deployed!"),r()})),n.querySelectorAll("[data-buy-comp]").forEach(u=>u.addEventListener("click",async()=>{const v=ts.find(m=>m.id===u.getAttribute("data-buy-comp"));if(!v)return;const p=await k.purchaseItem({type:"companion",id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost});re(p.ok?`${v.name} unlocked!`:p.error||"Insufficient Tactical Points"),r()})),n.querySelector("#btn-arm-upg")?.addEventListener("click",async()=>{const u=await k.upgradeSuit("armor");re(u.ok?"Plate carrier upgraded!":u.error||""),r()}),n.querySelector("#btn-shd-upg")?.addEventListener("click",async()=>{const u=await k.upgradeSuit("shield");re(u.ok?"Shield upgraded!":u.error||""),r()}),n.querySelectorAll("[data-sel-lo]").forEach(u=>u.addEventListener("click",()=>{k.selectLoadout(Number(u.getAttribute("data-sel-lo"))),re("Active loadout switched!"),r()})),n.querySelector("#sel-special-weapon")?.addEventListener("change",u=>{k.updateActiveLoadout({special:u.target.value}),re("3rd Special weapon slot updated!"),r()})};return r(),a}function py(n,e){const t=Ht.filter(l=>k.isItemUnlocked(l.slot,l.id));let i=t[0]?.id||"viper_pistol",s=null;const a=()=>{s?.dispose(),s=null},r=()=>{a();const l=k.getProfile(),o=k.getWeaponCustomization(i),c=Jt(i);n.innerHTML=`
      <div class="screen">
        ${Qt("FACTORY • 3D Skin Workshop")}
        <div class="scroll-body">
          <div class="card card-neon" style="padding:10px;">
            <div class="row-between" style="margin-bottom:6px;">
              <select class="select" id="fac-weapon" style="flex:1;min-height:36px;">
                ${t.map(h=>`<option value="${h.id}" ${h.id===i?"selected":""}>${q(h.name)} (${h.slot.toUpperCase()})</option>`).join("")}
              </select>
              <button id="fac-fire" class="btn btn-sm btn-danger">🔥 Fire</button>
              <button id="fac-reload" class="btn btn-sm btn-gold">🔋 Reload</button>
            </div>
            <div style="height:200px;border-radius:12px;background:radial-gradient(circle,#162a4d 0%,#050915 80%);border:1px solid rgba(0,240,255,0.28);overflow:hidden;">
              <canvas id="factory-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🎨 Weapon Skins & Animated Energy Finishes</div>
            <div class="row wrap" style="margin-bottom:10px;">
              ${Jr.map(h=>{const f=h.cost===0||k.isItemUnlocked("weapon_skin",h.id);return`<button class="btn btn-sm ${o.skinId===h.id?"btn-primary":"btn-ghost"}" style="border-color:${h.energy};" data-fskin="${h.id}">${f?"":"🔒 "}${q(h.name)} ${f?"":`(${h.cost} PT)`}</button>`}).join("")}
            </div>

            <div class="grid-2" style="margin-bottom:10px;">
              <div class="field"><label>Custom Chassis Colour</label><input type="color" id="fac-body-col" value="${o.primaryColor}" style="width:100%;height:38px;border-radius:8px;border:none;" /></div>
              <div class="field"><label>Energy Beam Colour</label><input type="color" id="fac-en-col" value="${o.energyColor}" style="width:100%;height:38px;border-radius:8px;border:none;" /></div>
            </div>

            <div class="field">
              <label>Animated Cosmetic Finish</label>
              <select class="select" id="fac-finish">
                <option value="none" ${o.animatedFinish==="none"?"selected":""}>Matte Military Alloy</option>
                <option value="plasma_pulse" ${o.animatedFinish==="plasma_pulse"?"selected":""}>Animated Plasma Pulse</option>
                <option value="holo_grid" ${o.animatedFinish==="holo_grid"?"selected":""}>Holographic Cyber Grid</option>
                <option value="solar_flux" ${o.animatedFinish==="solar_flux"?"selected":""}>Solar Flux Thermal Shift</option>
              </select>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🔧 3D Visual Attachments (180 PT unlock)</div>
            <div class="row wrap">
              <button class="btn btn-sm ${o.optics?"btn-primary":"btn-ghost"}" data-fatt="optics">🔭 Holo Optics Scope ${o.optics?"✓":""}</button>
              <button class="btn btn-sm ${o.energyCore?"btn-primary":"btn-ghost"}" data-fatt="energyCore">🔋 Plasma Core Coil ${o.energyCore?"✓":""}</button>
              <button class="btn btn-sm ${o.coolingVent?"btn-primary":"btn-ghost"}" data-fatt="coolingVent">❄️ Cryo Cooling Vents ${o.coolingVent?"✓":""}</button>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🤖 Drone &amp; Character Cosmetics</div>
            <div class="row wrap" style="margin-bottom:8px;">
              ${Zr.map(h=>{const f=h.cost===0||k.isItemUnlocked("drone_skin",h.id);return`<button class="btn btn-sm ${l.drone_skin===h.id?"btn-primary":"btn-ghost"}" style="border-color:${h.color};" data-dskin="${h.id}">${f?"":"🔒 "}Drone: ${q(h.name)}</button>`}).join("")}
            </div>
            <div class="row wrap" style="margin-bottom:10px;">
              ${Vs.map(h=>{const f=h.cost===0||k.isItemUnlocked("skin",h.id);return`<button class="btn btn-sm ${l.armor_skin===h.id?"btn-emerald":"btn-ghost"}" style="border-color:${h.color};" data-askin="${h.id}">${f?"":"🔒 "}Armor: ${q(h.name)}</button>`}).join("")}
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Tactical Helmet</label>
                <select class="select" id="fac-helmet">
                  <option value="vanguard_visor" ${(l.helmet_skin||"vanguard_visor")==="vanguard_visor"?"selected":""}>Vanguard Visor</option>
                  <option value="recon_optic" ${l.helmet_skin==="recon_optic"?"selected":""}>Recon Optic Hood</option>
                  <option value="titan_helm" ${l.helmet_skin==="titan_helm"?"selected":""}>Titan Assault Helm</option>
                  <option value="apex_gold_helm" ${l.helmet_skin==="apex_gold_helm"?"selected":""}>Apex Gold Crest</option>
                </select>
              </div>
              <div class="field">
                <label>Combat Gloves</label>
                <select class="select" id="fac-gloves">
                  <option value="carbon_grip" ${(l.gloves_skin||"carbon_grip")==="carbon_grip"?"selected":""}>Carbon Tactical Grip</option>
                  <option value="plasma_knuckle" ${l.gloves_skin==="plasma_knuckle"?"selected":""}>Plasma Knuckle</option>
                  <option value="stealth_weave" ${l.gloves_skin==="stealth_weave"?"selected":""}>Stealth Weave</option>
                  <option value="gold_command" ${l.gloves_skin==="gold_command"?"selected":""}>Gold Command</option>
                </select>
              </div>
              <div class="field">
                <label>Commander Emblem</label>
                <select class="select" id="fac-emblem">
                  <option value="strike_crest" ${(l.emblem||"strike_crest")==="strike_crest"?"selected":""}>⚡ Strike Crest</option>
                  <option value="cyber_falcon" ${l.emblem==="cyber_falcon"?"selected":""}>🦅 Cyber Falcon</option>
                  <option value="omega_skull" ${l.emblem==="omega_skull"?"selected":""}>👑 Omega Crown</option>
                  <option value="titan_shield" ${l.emblem==="titan_shield"?"selected":""}>🛡️ Titan Shield</option>
                </select>
              </div>
              <div class="field">
                <label>Lobby Banner</label>
                <select class="select" id="fac-banner">
                  <option value="neon_vanguard" ${(l.banner||"neon_vanguard")==="neon_vanguard"?"selected":""}>Neon Vanguard</option>
                  <option value="solar_citadel" ${l.banner==="solar_citadel"?"selected":""}>Solar Citadel</option>
                  <option value="obsidian_ops" ${l.banner==="obsidian_ops"?"selected":""}>Obsidian Ops</option>
                  <option value="gold_dynasty" ${l.banner==="gold_dynasty"?"selected":""}>Gold Dynasty</option>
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
        ${ei("factory")}
      </div>
    `,Wt(n,h=>{a(),e.navigate(h)});const d=n.querySelector("#factory-3d-canvas");if(d)try{s=new gu(d,i,o)}catch{}n.querySelector("#fac-weapon")?.addEventListener("change",h=>{i=h.target.value,r()}),n.querySelector("#fac-fire")?.addEventListener("click",()=>{Je.playWeaponFire(c.soundType),s?.triggerTestFire()}),n.querySelector("#fac-reload")?.addEventListener("click",()=>{Je.playMagOut(),setTimeout(()=>Je.playMagIn(),360),setTimeout(()=>Je.playBoltRack(),700),s?.triggerTestReload()}),n.querySelector("#fac-body-col")?.addEventListener("change",async h=>{await k.saveWeaponCustomization(i,{primaryColor:h.target.value}),r()}),n.querySelector("#fac-en-col")?.addEventListener("change",async h=>{await k.saveWeaponCustomization(i,{energyColor:h.target.value}),r()}),n.querySelector("#fac-finish")?.addEventListener("change",async h=>{await k.saveWeaponCustomization(i,{animatedFinish:h.target.value}),re("Animated finish applied!"),r()}),n.querySelectorAll("[data-fskin]").forEach(h=>h.addEventListener("click",async()=>{const f=Jr.find(g=>g.id===h.getAttribute("data-fskin"));if(f){if(f.cost>0&&!k.isItemUnlocked("weapon_skin",f.id)){const g=await k.purchaseItem({type:"weapon_skin",id:f.id,name:f.name,rarity:f.rarity,cost:f.cost});if(!g.ok)return re(g.error||"Insufficient Tactical Points")}await k.saveWeaponCustomization(i,{skinId:f.id,primaryColor:f.body,energyColor:f.energy,animatedFinish:f.finish}),re(`${f.name} skin equipped!`),r()}})),n.querySelectorAll("[data-fatt]").forEach(h=>h.addEventListener("click",async()=>{const f=h.getAttribute("data-fatt"),g=!!o[f];if(!g){const u=k.getProfile();if(u.coins<180)return re("Need 180 PT to install attachment");await k.updateProfile({coins:u.coins-180})}await k.saveWeaponCustomization(i,{[f]:!g}),re(g?"Attachment removed":"3D Attachment installed!"),r()})),n.querySelectorAll("[data-dskin]").forEach(h=>h.addEventListener("click",async()=>{const f=Zr.find(g=>g.id===h.getAttribute("data-dskin"));if(f){if(f.cost>0&&!k.isItemUnlocked("drone_skin",f.id)){const g=await k.purchaseItem({type:"drone_skin",id:f.id,name:f.name,rarity:f.rarity,cost:f.cost});if(!g.ok)return re(g.error||"Need more Tactical Points")}await k.updateProfile({drone_skin:f.id}),re(`Drone skin ${f.name} applied!`),r()}})),n.querySelectorAll("[data-askin]").forEach(h=>h.addEventListener("click",async()=>{const f=Vs.find(g=>g.id===h.getAttribute("data-askin"));if(f){if(f.cost>0&&!k.isItemUnlocked("skin",f.id)){const g=await k.purchaseItem({type:"skin",id:f.id,name:f.name,rarity:f.rarity,cost:f.cost});if(!g.ok)return re(g.error||"Need more Tactical Points")}await k.updateProfile({armor_skin:f.id}),re(`Armor skin ${f.name} applied!`),r()}})),n.querySelectorAll("#fac-helmet,#fac-gloves,#fac-emblem,#fac-banner").forEach(h=>h.addEventListener("change",async()=>{await k.updateProfile({helmet_skin:n.querySelector("#fac-helmet").value,gloves_skin:n.querySelector("#fac-gloves").value,emblem:n.querySelector("#fac-emblem").value,banner:n.querySelector("#fac-banner").value}),re("Operator gear customization saved!")}))};return r(),a}function my(n,e){let t="featured";const i=()=>{const s=k.getProfile(),a=k.getState(),r=new Date().toISOString().slice(0,10),l=s.last_daily_claim_date===r;n.innerHTML=`
      <div class="screen">
        ${Qt("Armory Store & Tactical Economy")}
        <div class="scroll-body">
          <div class="card card-neon" style="padding:10px 12px;">
            <div class="row-between" style="margin-bottom:6px;">
              <b style="font-size:12px;color:#7dd3fc;">YOUR TACTICAL VAULT</b>
              <div class="row" style="gap:5px;">${xl(!1)}</div>
            </div>
            <div style="font-size:11px;color:#94a3b8;">
              Earn <b>20 / 30 / 50 / 100 PT</b>, <b>💎 Diamonds</b>, and <b>Platinum (P)</b> from completed matches, daily streaks, and missions. Private rooms are 100% FREE.
            </div>
          </div>

          <div class="hero-card" style="padding:12px 14px;">
            <div class="row-between">
              <div>
                <div style="font-weight:900;color:#7dd3fc;">🎁 DAILY LOGIN REWARD (Day ${s.daily_login_streak})</div>
                <div style="font-size:11px;color:#cbd5e1;">Claim daily Tactical Points + Diamond bonus!</div>
              </div>
              <button id="btn-daily-claim" class="btn btn-primary btn-sm" ${l?"disabled":""}>${l?"✓ Claimed":`Claim +${150+Math.min(6,s.daily_login_streak)*50} PT`}</button>
            </div>
          </div>

          <div class="tabs">
            <button class="tab ${t==="featured"?"active":""}" data-st="featured">Bundles</button>
            <button class="tab ${t==="weapons"?"active":""}" data-st="weapons">Weapons</button>
            <button class="tab ${t==="outfits"?"active":""}" data-st="outfits">Jackets &amp; Outfits</button>
            <button class="tab ${t==="tactical"?"active":""}" data-st="tactical">Equipment</button>
            <button class="tab ${t==="skins"?"active":""}" data-st="skins">Skins &amp; Drones</button>
            <button class="tab ${t==="history"?"active":""}" data-st="history">History</button>
          </div>

          ${t==="featured"?`
                ${Ld.map(o=>`
                  <div class="card card-neon">
                    <div class="row-between"><b>${q(o.name)}</b>${$t(o.rarity)}</div>
                    <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${q(o.description)}</div>
                    <div class="row-between">
                      <div><s style="color:#64748b;font-size:11px;">${o.originalCost} PT</s> <b style="color:#6ee7b7;font-size:15px;">⚡ ${o.cost} PT</b></div>
                      <button class="btn btn-primary btn-sm" data-buy-bundle="${o.id}">Acquire Bundle</button>
                    </div>
                  </div>
                `).join("")}
                <div class="card">
                  <div class="card-title">💎 Fair-Play Currency &amp; Reward Policy</div>
                  <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
                    All core weapons, jackets, outfits, tactical equipment, and the Season 1 Battle Pass are earnable through completed matches using Tactical Points (PT), Diamonds (💎), and Platinum (P). Real-money billing is never faked; private multiplayer rooms are always 100% free.
                  </div>
                </div>
              `:t==="weapons"?Ht.filter(o=>o.unlockCost>0).map(o=>{const c=k.isItemUnlocked(o.slot,o.id);return`
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;color:${cs[o.rarity].color};">${q(o.name)} ${$t(o.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${o.slot.toUpperCase()} • DMG ${o.damage} • ACC ${o.accuracyStat}% • Req LV ${o.unlockLevel}</div>
                        </div>
                        ${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-primary btn-sm" data-st-buy="${o.slot}:${o.id}:${o.unlockCost}:${o.rarity}:${o.unlockLevel}:${q(o.name)}">⚡ ${o.unlockCost} PT</button>`}
                      </div>
                    `}).join(""):t==="outfits"?`
                <div style="font-size:11px;font-weight:800;color:#7dd3fc;margin:4px 0 6px;">🧥 TACTICAL JACKETS</div>
                ${qs.filter(o=>o.cost>0).map(o=>{const c=k.isItemUnlocked("jacket",o.id);return`<div class="card row-between"><div><b style="color:${o.color};">${q(o.name)}</b> ${$t(o.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-primary btn-sm" data-st-buy="jacket:${o.id}:${o.cost}:${o.rarity}:1:${q(o.name)}">⚡ ${o.cost} PT</button>`}</div>`}).join("")}
                <div style="font-size:11px;font-weight:800;color:#6ee7b7;margin:8px 0 6px;">🪖 COMBAT UNIFORMS &amp; OUTFITS</div>
                ${Ws.filter(o=>o.cost>0).map(o=>{const c=k.isItemUnlocked("outfit",o.id);return`<div class="card row-between"><div><b style="color:${o.pantColor};">${q(o.name)}</b> ${$t(o.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-primary btn-sm" data-st-buy="outfit:${o.id}:${o.cost}:${o.rarity}:1:${q(o.name)}">⚡ ${o.cost} PT</button>`}</div>`}).join("")}
                <div style="font-size:11px;font-weight:800;color:#e0f2fe;margin:8px 0 6px;">🎭 MASKS &amp; 🎒 BACKPACKS</div>
                ${eo.filter(o=>o.cost>0).map(o=>{const c=k.isItemUnlocked("mask",o.id);return`<div class="card row-between"><div><b>${q(o.name)}</b> (Mask) ${$t(o.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-primary btn-sm" data-st-buy="mask:${o.id}:${o.cost}:${o.rarity}:1:${q(o.name)}">⚡ ${o.cost} PT</button>`}</div>`}).join("")}
                ${to.filter(o=>o.cost>0).map(o=>{const c=k.isItemUnlocked("backpack",o.id);return`<div class="card row-between"><div><b>${q(o.name)}</b> (Backpack) ${$t(o.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-primary btn-sm" data-st-buy="backpack:${o.id}:${o.cost}:${o.rarity}:1:${q(o.name)}">⚡ ${o.cost} PT</button>`}</div>`}).join("")}
              `:t==="tactical"?di.filter(o=>o.unlockCost>0).map(o=>{const c=k.isItemUnlocked(o.kind,o.id);return`
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;">${o.icon} ${q(o.name)} ${$t(o.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${q(o.description)}</div>
                        </div>
                        ${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-primary btn-sm" data-st-buy="${o.kind}:${o.id}:${o.unlockCost}:${o.rarity}:1:${q(o.name)}">⚡ ${o.unlockCost} PT</button>`}
                      </div>
                    `}).join(""):t==="skins"?`
                ${Jr.filter(o=>o.cost>0).map(o=>{const c=k.isItemUnlocked("weapon_skin",o.id);return`<div class="card row-between"><div><b style="color:${o.energy};">${q(o.name)}</b> (Weapon Skin) ${$t(o.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-primary btn-sm" data-st-buy="weapon_skin:${o.id}:${o.cost}:${o.rarity}:1:${q(o.name)}">⚡ ${o.cost} PT</button>`}</div>`}).join("")}
                ${Vs.filter(o=>o.cost>0).map(o=>{const c=k.isItemUnlocked("skin",o.id);return`<div class="card row-between"><div><b style="color:${o.color};">${q(o.name)}</b> (Armor Skin) ${$t(o.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-primary btn-sm" data-st-buy="skin:${o.id}:${o.cost}:${o.rarity}:1:${q(o.name)}">⚡ ${o.cost} PT</button>`}</div>`}).join("")}
                ${Zr.filter(o=>o.cost>0).map(o=>{const c=k.isItemUnlocked("drone_skin",o.id);return`<div class="card row-between"><div><b style="color:${o.color};">${q(o.name)}</b> (Drone Cosmetic) ${$t(o.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-primary btn-sm" data-st-buy="drone_skin:${o.id}:${o.cost}:${o.rarity}:1:${q(o.name)}">⚡ ${o.cost} PT</button>`}</div>`}).join("")}
              `:`
                <div class="card">
                  <div class="card-title">🧾 Transaction History</div>
                  ${a.transactions.length>0?a.transactions.map(o=>`<div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                              <div><b>${q(o.item_name)}</b><div style="font-size:10px;color:#94a3b8;">${new Date(o.created_at).toLocaleString()}</div></div>
                              <span style="color:${o.coins_earned>0?"#10b981":"#7dd3fc"};font-weight:800;">${o.coins_earned>0?`+${o.coins_earned}`:`-${o.coins_spent}`} PT</span>
                            </div>`).join(""):'<div class="empty-state">No store transactions yet.</div>'}
                </div>
              `}
          ${Xt()}
        </div>
        ${ei("store")}
      </div>
    `,Wt(n,e.navigate),n.querySelectorAll("[data-st]").forEach(o=>o.addEventListener("click",()=>{t=o.getAttribute("data-st"),i()})),n.querySelector("#btn-daily-claim")?.addEventListener("click",async()=>{const o=await k.claimDailyLoginReward();re(o.ok?`Claimed +${o.coins} Tactical Points!`:o.error||"Already claimed"),i()}),n.querySelectorAll("[data-buy-bundle]").forEach(o=>o.addEventListener("click",async()=>{if(!window.confirm("Confirm bundle acquisition with your Tactical Points?"))return;const c=await k.purchaseBundle(o.getAttribute("data-buy-bundle")||"");re(c.ok?"Bundle unlocked & added to your Army!":c.error||"Purchase failed"),i()})),n.querySelectorAll("[data-st-buy]").forEach(o=>o.addEventListener("click",async()=>{const[c,d,h,f,g,u]=(o.getAttribute("data-st-buy")||"").split(":");if(!window.confirm(`Unlock ${u} for ${h} Tactical Points?`))return;const v=await k.purchaseItem({type:c,id:d,name:u,rarity:f,cost:Number(h),requiredLevel:Number(g)});re(v.ok?`Unlocked ${u}!`:v.error||"Purchase failed"),i()}))};i()}function gy(n,e){const t=()=>{const i=k.getProfile(),s=k.getState(),a=Math.round(i.battle_pass_xp%450/450*100);n.innerHTML=`
      <div class="screen">
        ${Qt("Season 1 Battle Pass (FREE)")}
        <div class="scroll-body">
          <div class="hero-card">
            <div class="row-between"><span class="pill pill-emerald">100% FREE TRACK</span><span class="pill pill-diamond">Tier ${i.battle_pass_tier} / 15</span></div>
            <h3 style="margin:6px 0 4px;">SEASON 1: CYBER VANGUARD</h3>
            <div class="bar-track" style="margin:8px 0 4px;"><div class="bar-fill bar-fill-gold" style="width:${a}%"></div></div>
            <div style="font-size:11px;color:#cbd5e1;">Pass XP: ${i.battle_pass_xp} • Next Tier at ${i.battle_pass_tier*450} XP</div>
          </div>

          <div class="card">
            <div class="card-title">🎁 Milestone Rewards (Unlock Onyx Pistol at Tier 7!)</div>
            ${Dd.map(r=>{const l=i.battle_pass_tier>=r.tier,o=s.claimedBattlePassTiers.includes(r.tier);return`
                <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                  <div>
                    <span class="pill" style="margin-right:6px;">T${r.tier}</span>
                    <b>${r.icon} ${q(r.title)}</b> ${$t(r.rarity)}
                  </div>
                  ${o?'<span class="pill pill-emerald">✓ Claimed</span>':l?`<button class="btn btn-primary btn-sm" data-bp-claim="${r.tier}">Claim</button>`:`<span style="font-size:11px;color:#64748b;">🔒 T${r.tier}</span>`}
                </div>
              `}).join("")}
          </div>

          <div class="card">
            <div class="card-title">📋 Daily, Weekly &amp; Collection Missions</div>
            ${s.challenges.map(r=>{const l=r.progress>=r.target&&!r.claimed;return`
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <b>${q(r.title)}</b> <span style="font-size:10px;color:#94a3b8;">(${r.progress}/${r.target})</span>
                      <div style="font-size:11px;color:#94a3b8;">${q(r.description)}</div>
                    </div>
                    ${r.claimed?'<span class="pill pill-emerald">Done</span>':l?`<button class="btn btn-primary btn-sm" data-ch-claim="${r.id}">+${r.coinReward} PT</button>`:`<span class="pill">+${r.xpReward} XP</span>`}
                  </div>
                `}).join("")}
          </div>
          ${Xt()}
        </div>
        ${ei("lobby")}
      </div>
    `,Wt(n,e.navigate),n.querySelectorAll("[data-bp-claim]").forEach(r=>r.addEventListener("click",async()=>{const l=await k.claimBattlePassTier(Number(r.getAttribute("data-bp-claim")));re(l.ok?l.message||"Claimed!":l.error||"Locked"),t()})),n.querySelectorAll("[data-ch-claim]").forEach(r=>r.addEventListener("click",()=>{const l=k.claimChallenge(r.getAttribute("data-ch-claim")||"");re(l.ok?"Challenge reward claimed!":l.error||""),t()}))};t()}function vy(n,e,t){const i=k.getSettings(),s=k.getActiveLoadout(),a=di.find(x=>x.id===s.tactical)||di[3],r=di.find(x=>x.id===s.grenade)||di[0];n.innerHTML=`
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

      <!-- Target-Locked Enemy Nameplate & Mini HP Bar (Floating ABOVE targeted enemy only — NEVER in center reticle) -->
      <div id="hud-enemy-tag" class="hud-enemy-tag" style="display:none;left:50%;top:28%;">
        <div class="row-between" style="font-size:10px;font-weight:800;color:#fda4af;margin-bottom:3px;gap:6px;">
          <span id="hud-enemy-name" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">TARGET</span>
          <span id="hud-enemy-pct">100%</span>
        </div>
        <div class="bar-track" style="height:4px;margin-bottom:2px;"><div class="bar-fill bar-fill-danger" id="hud-enemy-hp" style="width:100%"></div></div>
        <div class="bar-track" id="hud-enemy-shd-wrap" style="height:3px;display:none;"><div class="bar-fill" id="hud-enemy-shd" style="width:100%"></div></div>
      </div>

      <div class="hud-layer" style="z-index:5;opacity:${i.hudOpacity};">
        <div class="hud-top">
          <div class="hud-pill-bar">
            <div style="font-size:11px;font-weight:900;color:#00f0ff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" id="hud-obj">${q(e.title)}</div>
            <div class="row" style="gap:5px;flex-shrink:0;">
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-cal" style="min-height:26px;padding:2px 7px;font-size:10px;">🧭 AR</button>
              <span class="pill" id="hud-timer">03:00</span>
              <button class="btn btn-sm btn-gold hud-interactive" id="hud-pause" style="min-height:26px;padding:2px 8px;font-size:10px;">⏸ PAUSE</button>
            </div>
          </div>

          <!-- Tactical Compass Strip -->
          <div id="hud-compass" class="hud-compass">
            <span id="hud-compass-dir">N • 000°</span>
            <span style="opacity:0.45;">|</span>
            <span id="hud-acoustics" style="color:#7dd3fc;">OUTDOOR</span>
          </div>

          <div class="row-between" style="font-size:10px;padding:0 4px;align-items:flex-start;">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div class="row" style="gap:4px;">
                <span class="pill" id="hud-ar-mode">3D AR Initializing...</span>
                <span class="pill pill-gold" id="hud-cover">Scanning...</span>
                <span class="pill" id="hud-net">60 FPS</span>
              </div>
              <div id="hud-cam-fallback" class="row hud-interactive" style="display:none;gap:6px;align-items:center;">
                <span class="pill pill-magenta" style="font-size:10px;">⚠️ NON-AR TACTICAL MAP (CAMERA OFF)</span>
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
          <div id="hud-effects" class="row wrap" style="justify-content:flex-start;padding-left:2px;"></div>

          <div class="hud-controls ${i.leftHanded?"left-handed":""}">
            <div class="hud-interactive" style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;">
              <!-- Bottom-Left Segmented Player Health Pod (Heart + Numerical % + 10 Segmented Pips — NO CENTER HEALTH LINE!) -->
              <div id="hud-health-pod" class="hud-health-pod">
                <div class="row-between" style="font-size:11px;font-weight:900;">
                  <span style="color:#34d399;">❤️ <b id="hud-hp-pct">100%</b></span>
                  <span style="font-size:10px;color:#7dd3fc;">🛡️ <b id="hud-shd">60</b></span>
                  <span style="font-size:10px;color:#cbd5e1;">K:<b id="hud-kills">0</b> &bull; <b id="hud-acc">100%</b></span>
                </div>
                <div id="hud-hp-segs" class="hp-segs" aria-label="Health Segments">
                  ${Array.from({length:10},()=>'<span class="hp-seg on"></span>').join("")}
                </div>
                <div id="hud-shd-segs" class="shd-segs" aria-label="Shield Segments">
                  ${Array.from({length:6},()=>'<span class="shd-seg on"></span>').join("")}
                </div>
                <div id="hud-team-score" style="display:none;font-size:10px;color:#facc15;font-weight:800;">A:0 - O:0</div>
              </div>

              <div class="row" style="align-items:flex-end;gap:10px;">
                <!-- Virtual FPS Movement Thumbstick (Active in Tactical 3D Maps; unobtrusive in AR) -->
                <div id="hud-joystick" class="hud-joystick" aria-label="Move Joystick" style="display:none;">
                  <div id="hud-joystick-knob" class="hud-joystick-knob"></div>
                </div>

                <div style="display:flex;flex-direction:column;gap:5px;">
                  <!-- 3-Weapon-Slot Tactical Switcher -->
                  <div class="row" style="gap:4px;">
                    <button class="slot-pill active" id="slot-primary" data-wslot="primary">1: PRI</button>
                    <button class="slot-pill" id="slot-secondary" data-wslot="secondary">2: SEC</button>
                    <button class="slot-pill" id="slot-special" data-wslot="special">3: SPC</button>
                  </div>
                  <div class="row" style="gap:5px;">
                    <button class="ability-btn" data-ab="${a.id}" title="${q(a.name)}">
                      <span>${a.icon}</span>
                      <span style="font-size:9px;color:#00f0ff;" id="ab-ch-${a.id}">x${a.maxChargesPerMatch}</span>
                      <span class="ability-cd" id="ab-cd-${a.id}" style="display:none;">0</span>
                    </button>
                    <button class="ability-btn" data-ab="${r.id}" title="${q(r.name)}">
                      <span>${r.icon}</span>
                      <span style="font-size:9px;color:#facc15;" id="ab-ch-${r.id}">x${r.maxChargesPerMatch}</span>
                      <span class="ability-cd" id="ab-cd-${r.id}" style="display:none;">0</span>
                    </button>
                    <button class="btn btn-sm btn-ghost" id="hud-swap" style="min-height:42px;padding:4px 8px;" title="Switch Weapon">🔄</button>
                    <button class="btn btn-sm btn-gold" id="hud-reload" style="min-height:42px;padding:4px 8px;" title="Reload Magazine">🔋</button>
                  </div>
                  <div style="font-size:11px;font-weight:800;color:#00f0ff;text-shadow:0 1px 4px #000;" id="hud-ammo">30 / 30</div>
                </div>
              </div>
            </div>

            ${e.spectator?'<div class="pill pill-gold hud-interactive" style="padding:10px 14px;">👁️ SPECTATOR</div>':`
                <div class="hud-interactive" style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                  <div class="row" style="gap:5px;">
                    <button class="stance-btn" id="hud-jump" title="Jump (Space)">⬆</button>
                    <button class="stance-btn" id="hud-sprint" title="Toggle Sprint (Shift)">🏃</button>
                    <button class="stance-btn" id="hud-crouch" title="Toggle Crouch (C)">🧎</button>
                    <button class="stance-btn" id="hud-ads" title="Aim Down Sights">🎯 ADS</button>
                  </div>
                  <button class="fire-btn" id="hud-fire">FIRE</button>
                </div>
                `}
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
  `;const l=["N","NE","E","SE","S","SW","W","NW"],o=n.querySelector("#ar-canvas"),c=new hy(o,e,x=>{const C=Math.floor(x.timeRemainingSec/60),A=String(x.timeRemainingSec%60).padStart(2,"0"),_=(ee,V)=>{const te=n.querySelector(`#${ee}`);te&&(te.textContent=V)};_("hud-obj",x.objectiveBanner),_("hud-timer",`${C}:${A}`),_("hud-ar-mode",x.arModeLabel),_("hud-cover",x.coverStatus),_("hud-net",`${x.fps} FPS${x.pingMs>0?` • ${x.pingMs}ms`:""}`);const y=Math.max(0,Math.min(100,Math.round(x.hp/Math.max(1,x.maxHp)*100)));_("hud-hp-pct",`${y}%`),_("hud-shd",`${x.shield}`),_("hud-acc",`${x.accuracy}%`),_("hud-kills",String(x.kills)),_("hud-ammo",x.reloading?`${x.weaponName} • RELOAD ${Math.round(x.reloadProgress*100)}%`:`${x.weaponName} • ${x.ammo}/${x.maxAmmo}`);const P=Math.round(x.headingDeg/45)%8;_("hud-compass-dir",`${l[P]} • ${String(x.headingDeg).padStart(3,"0")}°`),_("hud-acoustics",x.isTacticalMap?x.indoor?"INDOOR ECHO":"OUTDOOR":"AR LIVE");const N=Math.ceil(y/100*10),$=y<=30?"crit":y<=60?"warn":"on";n.querySelectorAll("#hud-hp-segs .hp-seg").forEach((ee,V)=>{ee.className=V<N?`hp-seg ${$}`:"hp-seg"});const L=Math.ceil(x.shield/Math.max(1,x.maxShield)*6);n.querySelectorAll("#hud-shd-segs .shd-seg").forEach((ee,V)=>{ee.className=V<L?"shd-seg on":"shd-seg"});const W=n.querySelector("#hud-enemy-tag");if(W)if(x.targetedEnemy){W.style.display="block",W.style.left=`${x.targetedEnemy.screenX}%`,W.style.top=`${x.targetedEnemy.screenY}%`,_("hud-enemy-name",x.targetedEnemy.name),_("hud-enemy-pct",`${x.targetedEnemy.hpPct}%`);const ee=n.querySelector("#hud-enemy-hp");ee&&(ee.style.width=`${x.targetedEnemy.hpPct}%`);const V=n.querySelector("#hud-enemy-shd-wrap"),te=n.querySelector("#hud-enemy-shd");V&&te&&(V.style.display=x.targetedEnemy.shieldPct>0?"block":"none",te.style.width=`${x.targetedEnemy.shieldPct}%`)}else W.style.display="none";const F=n.querySelector("#hud-team-score");F&&(e.room||x.scoreAlpha>0||x.scoreOmega>0?(F.style.display="block",F.textContent=`ALPHA ${x.scoreAlpha}  —  ${x.scoreOmega} OMEGA`):F.style.display="none"),["primary","secondary","special"].forEach((ee,V)=>{const te=n.querySelector(`#slot-${ee}`);te&&(te.classList.toggle("active",x.activeSlot===ee),te.textContent=`${V+1}: ${x.slotNames[ee].split(" ")[0]}`)});const ae=n.querySelector("#hud-joystick");ae&&(ae.style.display=x.isTacticalMap&&!x.spectator?"block":"none"),n.querySelector("#hud-ads")?.classList.toggle("active",x.ads),n.querySelector("#hud-crouch")?.classList.toggle("active",x.crouching),n.querySelector("#hud-sprint")?.classList.toggle("active",x.sprinting);const I=n.querySelector("#hud-cam-fallback");I&&(I.style.display=x.cameraFailed?"flex":"none");const ne=n.querySelector("#hud-event-banner");ne&&(x.dynamicEventBanner?(ne.style.display="inline-flex",ne.textContent=`⚡ ${x.dynamicEventBanner}`):ne.style.display="none");const de=n.querySelector("#hud-radar-blips");de&&(de.innerHTML=x.radarBlips.map(ee=>{const V=Math.max(8,Math.min(92,50+ee.x*42)),te=Math.max(8,Math.min(92,50+ee.z*42)),ue=ee.isBoss?8:5;return`<span style="position:absolute;left:${V.toFixed(1)}%;top:${te.toFixed(1)}%;width:${ue}px;height:${ue}px;border-radius:50%;background:${ee.color};transform:translate(-50%,-50%);box-shadow:0 0 6px ${ee.color};"></span>`}).join(""));const he=n.querySelector("#hud-hitx");he&&he.setAttribute("opacity",x.hitMarker==="none"?"0":"1");const Pe=n.querySelector("#hud-vignette");Pe&&(Pe.style.boxShadow=x.damageFlash?"inset 0 0 65px rgba(255,46,99,0.75)":"none",Pe.style.background=x.flashbangActive?"rgba(255,255,255,0.45)":"transparent");const Oe=n.querySelector("#hud-boss-bar");if(Oe)if(x.bossName){Oe.style.display="flex",_("hud-boss-name",`👑 ${x.bossName}`),_("hud-boss-phase",`PHASE ${x.bossPhase||1}/3`);const ee=n.querySelector("#hud-boss-hp");ee&&(ee.style.width=`${x.bossHpPct??0}%`);const V=n.querySelector("#hud-boss-shd");V&&(V.style.width=`${x.bossShieldPct??0}%`)}else Oe.style.display="none";const Q=n.querySelector("#hud-killfeed");Q&&(Q.innerHTML=x.killFeed.map(ee=>`<div>${q(ee)}</div>`).join(""));const oe=n.querySelector("#hud-effects");oe&&(oe.innerHTML=x.activeEffects.map(ee=>`<span class="pill">${q(ee)}</span>`).join(""));for(const ee of[a.id,r.id]){const V=n.querySelector(`#ab-cd-${ee}`),te=x.abilityCooldowns[ee]||0;V&&(V.style.display=te>0?"flex":"none",V.textContent=`${te}s`),_(`ab-ch-${ee}`,`x${x.abilityCharges[ee]??0}`)}},t);c.start();const d=n.querySelector("#hud-joystick"),h=n.querySelector("#hud-joystick-knob");let f=null;const g=(x,C)=>{if(!d||!h)return;const A=d.getBoundingClientRect(),_=A.left+A.width/2,y=A.top+A.height/2,P=A.width*.36;let N=x-_,$=C-y;const L=Math.hypot(N,$);L>P&&L>0&&(N=N/L*P,$=$/L*P),h.style.transform=`translate(${N.toFixed(1)}px, ${$.toFixed(1)}px)`,c.setMoveInput(N/P,-$/P)},u=()=>{f=null,h&&(h.style.transform="translate(0px, 0px)"),c.setMoveInput(0,0)};d?.addEventListener("pointerdown",x=>{x.preventDefault(),x.stopPropagation(),f=x.pointerId,d.setPointerCapture?.(x.pointerId),g(x.clientX,x.clientY)}),d?.addEventListener("pointermove",x=>{f===x.pointerId&&(x.preventDefault(),g(x.clientX,x.clientY))}),d?.addEventListener("pointerup",x=>{f===x.pointerId&&u()}),d?.addEventListener("pointercancel",x=>{f===x.pointerId&&u()});const v=n.querySelector("#hud-fire");v?.addEventListener("pointerdown",x=>{x.preventDefault(),c.setFiringHeld(!0)}),v?.addEventListener("pointerup",()=>c.setFiringHeld(!1)),v?.addEventListener("pointercancel",()=>c.setFiringHeld(!1)),v?.addEventListener("pointerleave",()=>c.setFiringHeld(!1)),n.querySelector("#hud-jump")?.addEventListener("click",()=>c.triggerJump()),n.querySelector("#hud-ads")?.addEventListener("click",()=>c.toggleAds()),n.querySelector("#hud-crouch")?.addEventListener("click",()=>c.toggleCrouch()),n.querySelector("#hud-sprint")?.addEventListener("click",()=>c.toggleSprint()),n.querySelector("#hud-reload")?.addEventListener("click",()=>c.triggerReload()),n.querySelector("#hud-swap")?.addEventListener("click",()=>c.swapWeapon()),n.querySelectorAll("[data-wslot]").forEach(x=>x.addEventListener("click",()=>c.selectWeaponSlot(x.getAttribute("data-wslot")))),n.querySelector("#hud-cal")?.addEventListener("click",()=>{c.calibrateRoom(),re("AR Horizon Calibrated!")}),n.querySelector("#btn-retry-cam")?.addEventListener("click",async()=>{const x=await c.retryCamera();re(x?"Live Rear Camera AR Activated!":"Camera permission denied — staying in Non-AR Tactical Map.")}),n.querySelectorAll("[data-ab]").forEach(x=>x.addEventListener("click",()=>c.triggerAbility(x.getAttribute("data-ab"))));const p=n.querySelector("#hud-pause-modal"),m=n.querySelector("#pause-main-actions"),M=n.querySelector("#pause-quit-confirm");let S=i.masterVolume===0;const b=()=>{c.setPaused(!0),p&&(p.style.display="flex"),m&&(m.style.display="flex"),M&&(M.style.display="none")},R=()=>{p&&(p.style.display="none"),c.setPaused(!1)};return n.querySelector("#hud-pause")?.addEventListener("click",b),n.querySelector("#btn-pause-resume")?.addEventListener("click",R),n.querySelector("#btn-pause-cal")?.addEventListener("click",()=>{c.calibrateRoom(),re("AR Horizon Calibrated!"),R()}),n.querySelector("#btn-pause-mute")?.addEventListener("click",()=>{S=!S,Je.configure(S?0:i.masterVolume||.85,i.sfxVolume,i.musicVolume,i.voiceVolume),re(S?"Audio Muted":"Audio Unmuted")}),n.querySelector("#btn-pause-quit-ask")?.addEventListener("click",()=>{m&&(m.style.display="none"),M&&(M.style.display="flex")}),n.querySelector("#btn-quit-cancel")?.addEventListener("click",()=>{M&&(M.style.display="none"),m&&(m.style.display="flex")}),n.querySelector("#btn-quit-confirm")?.addEventListener("click",()=>{p&&(p.style.display="none"),c.setPaused(!1),c.finishEarly()}),c}class vu{constructor(e,t){U(this,"renderer");U(this,"scene");U(this,"camera");U(this,"characterGroup");U(this,"patrolDrones",[]);U(this,"holoRing1");U(this,"holoRing2");U(this,"particles");U(this,"rafId",0);U(this,"running",!1);U(this,"userRotY",0);U(this,"dragging",!1);U(this,"lastX",0);U(this,"canvas");U(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(120,e.width),i=Math.max(120,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()});U(this,"onDown",e=>{this.dragging=!0,this.lastX=e.clientX});U(this,"onMove",e=>{this.dragging&&(this.userRotY+=(e.clientX-this.lastX)*.012,this.lastX=e.clientX)});U(this,"onUp",()=>{this.dragging=!1});U(this,"animate",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.animate);const t=e*.001;this.characterGroup.rotation.y=this.userRotY+Math.sin(t*.55)*.18,this.characterGroup.position.y=.02+Math.sin(t*1.9)*.014,this.holoRing1.rotation.z=t*.35,this.holoRing2.rotation.z=-t*.25,this.particles.rotation.y=t*.04;for(const i of this.patrolDrones)i.angle+=.007*i.speed,i.group.position.set(Math.cos(i.angle)*i.radius,i.height+Math.sin(t*2+i.angle)*.1,Math.sin(i.angle)*i.radius-1.3),i.group.lookAt(0,1.3,0),i.rotors.forEach((s,a)=>{s.rotation.y+=a%2===0?.55:-.55});this.renderer.render(this.scene,this.camera)});this.canvas=e;const i=t.graphics!=="low";this.renderer=new vl({canvas:e,alpha:!0,antialias:i,powerPreference:"high-performance"}),this.renderer.setPixelRatio(t.graphics==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),this.renderer.toneMapping=qa,this.renderer.toneMappingExposure=1.18,i&&(this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=el),this.scene=new Ya,this.scene.fog=new Xa(593688,.068),yl(this.renderer,this.scene),this.camera=new Gt(42,1,.1,60),this.camera.position.set(0,1.52,4.05),this.camera.lookAt(0,1.05,0),this.scene.add(new ml(10467544,1712169,.72));const s=new Sn(16773334,2.3);s.position.set(3.5,6.2,4.2),i&&(s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=1,s.shadow.camera.far=18),this.scene.add(s);const a=new Sn(3718648,1.65);a.position.set(-4.2,3.2,-3.5),this.scene.add(a);const r=new Ja(16096779,1.9,10);r.position.set(2.4,2.6,-2.5),this.scene.add(r);const l=Qa(6),o=Na("#47505c",2),c=new Ue({map:l,color:3884112,metalness:.58,roughness:.48}),d=new Y(new hi(24,24),c);d.rotation.x=-Math.PI/2,d.position.y=-.02,d.receiveShadow=i,this.scene.add(d);const h=new Ue({map:l,color:2502459,metalness:.78,roughness:.32}),f=new Y(new tt(1.06,1.24,.12,28),h);f.position.y=-.05,f.receiveShadow=i,this.scene.add(f);const g=new Et({color:3718648,transparent:!0,opacity:.55});this.holoRing1=new Y(new Tn(1.16,.014,8,48),g),this.holoRing1.rotation.x=Math.PI/2,this.holoRing1.position.y=.025,this.scene.add(this.holoRing1);const u=new Et({color:6333946,transparent:!0,opacity:.42});this.holoRing2=new Y(new Tn(1.48,.01,8,48),u),this.holoRing2.rotation.x=Math.PI/2,this.holoRing2.position.y=.03,this.scene.add(this.holoRing2);const v=new Ue({map:o,roughness:.82,metalness:.12}),p=new Ue({color:1844013,metalness:.75,roughness:.35}),m=new Et({color:16639626}),M=new Y(new ve(14,5.5,.4),v);M.position.set(0,2.75,-5.2),M.receiveShadow=i,this.scene.add(M);for(const y of[-3.6,-1.9,1.9,3.6]){const P=new Y(new ve(.46,5,.58),v);P.position.set(y,2.4,-3.9),P.castShadow=i;const N=new Y(new ve(.54,.18,.64),p);N.position.set(y,.08,-3.9);const $=new Y(new ve(.05,1.6,.04),m);$.position.set(y,3.2,-3.59),this.scene.add(P,N,$)}const S=new Ue({color:3884085,map:l,roughness:.62,metalness:.35}),b=[[-2.45,.36,-1.5,.85,.72,.85],[-2.85,.28,-.6,.68,.56,.68],[2.55,.38,-1.6,.92,.76,.82],[2.5,.98,-1.65,.64,.48,.62]];for(const[y,P,N,$,L,W]of b){const F=new Y(new ve($,L,W),S);F.position.set(y,P,N),F.rotation.y=y<0?.28:-.34,F.castShadow=i,F.receiveShadow=i,this.scene.add(F)}this.characterGroup=mu(t.characterId,t.armorColor,t.weaponId,t.outfit),this.characterGroup.position.set(0,.02,0),this.characterGroup.traverse(y=>{y.isMesh&&(y.castShadow=i,y.receiveShadow=i)}),this.scene.add(this.characterGroup);const R=[{type:"scout_drone",color:"#38bdf8",radius:2.75,height:2.25,speed:.48,angle:.4},{type:"striker_drone",color:"#f59e0b",radius:3.4,height:2.65,speed:-.35,angle:2.9}];for(const y of R){const{group:P,rotors:N}=Us(y.type,y.color,!1);P.scale.setScalar(.55),this.scene.add(P),this.patrolDrones.push({group:P,rotors:N,angle:y.angle,radius:y.radius,height:y.height,speed:y.speed})}const x=t.graphics==="low"?50:120,C=new Float32Array(x*3);for(let y=0;y<x;y++)C[y*3]=(Math.random()-.5)*8.5,C[y*3+1]=.2+Math.random()*4.2,C[y*3+2]=(Math.random()-.5)*6.5;const A=new jt;A.setAttribute("position",new ui(C,3));const _=new ul({color:14870768,size:.028,transparent:!0,opacity:.42});this.particles=new au(A,_),this.scene.add(this.particles),this.resize(),window.addEventListener("resize",this.resize),this.canvas.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),this.running=!0,this.animate(0)}dispose(){this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),this.canvas.removeEventListener("pointerdown",this.onDown),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose()}}function _y(n,e){n.innerHTML=`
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
  `;const t=n.querySelector("#splash-3d-canvas");let i=null;if(t)try{i=new vu(t,{characterId:"vanguard_ops",armorColor:"#00f0ff",weaponId:"vanguard_plasma",graphics:k.getSettings().graphics==="ultra"?"high":k.getSettings().graphics})}catch{}let s=!1;const a=()=>{s||(s=!0,Je.playStartupChord(),e())},r=n.querySelector("#splash-progress"),l=n.querySelector("#splash-status"),o=window.setTimeout(()=>{r&&(r.style.width="64%"),l&&(l.textContent="CALIBRATING AR SENSORS & MULTIPLAYER SYNC...")},420),c=window.setTimeout(()=>{r&&(r.style.width="100%"),l&&(l.textContent="SYSTEMS ONLINE — READY TO DEPLOY")},1050);return n.querySelector("#btn-enter-battlefield")?.addEventListener("click",a),()=>{window.clearTimeout(o),window.clearTimeout(c),i?.dispose()}}function yy(n,e,t=""){let i="login",s="",a="",r="";const l=()=>{const o=t.trim().toUpperCase();n.innerHTML=`
      <div class="screen">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="hero-card" style="text-align:center;border-color:rgba(250,204,21,0.34);">
            <div class="aaa-subtitle" style="font-size:10px;margin-bottom:4px;">TACTICAL COMBAT &bull; NEXT GENERATION</div>
            <h1 class="aaa-title" style="margin:0;font-size:26px;">MOBEEN STRIKE AR</h1>
            <div class="aaa-tagline" style="margin-top:4px;font-size:11px;">Immersive 3D Combat. Real-World AR. Ultimate Multiplayer.</div>
            <div style="margin-top:8px;">
              <span class="pill pill-emerald">☁️ Dedicated Mobeen Strike AR Auth</span>
            </div>
            <div style="margin-top:8px;">
              <div class="aaa-credit-gold" style="font-size:10px;letter-spacing:1.8px;">CREATED &amp; DESIGNED BY SARDAR MOBEEN</div>
              <div class="aaa-studio-sub" style="font-size:9px;margin-top:2px;">A MOBEEN DIGITAL STUDIOS PRODUCTION</div>
            </div>
          </div>

          ${o?`<div class="card card-neon" style="border-color:#10b981;background:rgba(16,185,129,0.09);">
                  <div class="row-between" style="margin-bottom:6px;">
                    <b style="color:#10b981;font-size:13px;">📲 FREE PRIVATE ROOM INVITATION</b>
                    <span class="pill pill-gold">CODE: ${q(o)}</span>
                  </div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:10px;">
                    You were invited to join <b>Mobeen Strike AR</b> Room <b>${q(o)}</b>. Open directly in the installed Android app or sign in below to join on web.
                  </div>
                  <div class="grid-2">
                    <a href="com.sardarmobeen.mobeenstrikear://room/${q(o)}" class="btn btn-emerald btn-sm" style="text-decoration:none;">🎮 Open Mobeen Strike AR</a>
                    <a href="https://github.com/Sardar980/mobeen-strike-ar/raw/main/release/mobeen-strike-ar-latest-signed.apk" class="btn btn-ghost btn-sm" style="text-decoration:none;">⬇ Get Android APK</a>
                  </div>
                </div>`:""}

          <div class="card card-neon">
            <button id="btn-google" class="btn btn-google btn-block" style="margin-bottom:10px;">
              Continue with Google / Gmail
            </button>
            <button id="btn-guest" class="btn btn-emerald btn-block" style="margin-bottom:12px;">
              🕶️ Play Offline Guest Mode (Zero Internet Needed)
            </button>
            <div style="font-size:11px;color:#94a3b8;text-align:center;margin-bottom:12px;">
              Offline Guest progress (Tactical Points, XP, Weapons &amp; Missions) safely merges once when you link Google or Email later.
            </div>

            <div class="tabs">
              <button class="tab ${i==="login"?"active":""}" data-at="login">Email Login</button>
              <button class="tab ${i==="signup"?"active":""}" data-at="signup">Create Account</button>
              <button class="tab ${i==="forgot"?"active":""}" data-at="forgot">Forgot Password</button>
            </div>

            ${i==="login"?`<form id="form-login">
                    <div class="field"><label>Email</label><input class="input" type="email" id="l-email" required placeholder="commander@gmail.com" /></div>
                    <div class="field"><label>Password</label><input class="input" type="password" id="l-pass" required placeholder="••••••••" /></div>
                    <button type="submit" class="btn btn-primary btn-block">ENTER THE BATTLEFIELD</button>
                    <div style="text-align:right;margin-top:8px;">
                      <button type="button" id="btn-go-forgot" class="btn btn-sm btn-ghost" style="min-height:28px;font-size:11px;">Forgot Password?</button>
                    </div>
                  </form>`:i==="signup"?`<form id="form-signup">
                    <div class="field"><label>Callsign / Username (3-20 chars)</label><input class="input" id="s-user" required minlength="3" maxlength="20" placeholder="SardarMobeen" /></div>
                    <div class="field"><label>Email</label><input class="input" type="email" id="s-email" value="${q(a)}" required placeholder="commander@gmail.com" /></div>
                    <div class="field"><label>Password (6+ chars)</label><input class="input" type="password" id="s-pass" required minlength="6" placeholder="••••••••" /></div>
                    <div class="field"><label>Confirm Password</label><input class="input" type="password" id="s-pass2" required minlength="6" placeholder="Re-enter password" /></div>
                    <button type="submit" class="btn btn-primary btn-block">Create Permanent Account</button>
                  </form>
                  ${r?`<div class="card" style="margin-top:10px;border-color:#00f0ff;background:rgba(0,240,255,0.08);">
                          <div style="font-size:12px;color:#e2e8f0;margin-bottom:8px;">${q(r)}</div>
                          <button type="button" id="btn-resend-verify" class="btn btn-sm btn-ghost btn-block">📧 Resend Verification Email (60s cooldown)</button>
                        </div>`:""}`:`<form id="form-forgot">
                    <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">
                      Enter your registered email to receive an official Mobeen Strike AR password-reset link. Opening the link opens the dedicated Password Reset screen.
                    </div>
                    <div class="field"><label>Registered Email</label><input class="input" type="email" id="f-email" required placeholder="commander@gmail.com" /></div>
                    ${s?`<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${q(s)}</div>`:""}
                    <button type="submit" class="btn btn-gold btn-block">Send Password Reset Email</button>
                  </form>`}
          </div>

          <div class="card">
            <div class="card-title">🛡️ Safe Play &amp; Privacy</div>
            <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
              Stand comfortably in a clear area. Your rear camera feed remains 100% on-device for 3D AR gameplay and is never recorded or uploaded.
            </div>
          </div>
        </div>
      </div>
    `,n.querySelectorAll("[data-at]").forEach(c=>{c.addEventListener("click",()=>{i=c.getAttribute("data-at"),l()})}),n.querySelector("#btn-go-forgot")?.addEventListener("click",()=>{i="forgot",l()}),n.querySelector("#btn-google")?.addEventListener("click",async()=>{const c=await k.signInWithGoogle();re(c.ok?c.message||"Launching Google Sign-In...":c.error||"Google sign-in error")}),n.querySelector("#btn-guest")?.addEventListener("click",async()=>{const c=await k.signInGuest();re(c.message||"Entered Offline Guest Mode!"),e.navigate("lobby")}),n.querySelector("#form-login")?.addEventListener("submit",async c=>{c.preventDefault();const d=await k.signInEmail(n.querySelector("#l-email").value,n.querySelector("#l-pass").value);d.ok?(re("Signed in successfully!"),e.navigate("lobby")):re(d.error||"Invalid email or password")}),n.querySelector("#form-signup")?.addEventListener("submit",async c=>{c.preventDefault();const d=n.querySelector("#s-pass").value,h=n.querySelector("#s-pass2").value,f=n.querySelector("#s-email").value.trim();if(d!==h){re("Passwords do not match. Please confirm your password.");return}const g=await k.signUpEmail(f,d,n.querySelector("#s-user").value);re(g.ok?g.message||"Account created!":g.error||"Sign up failed"),g.ok&&k.getProfile()?e.navigate("lobby"):g.ok&&(a=f,r=g.message||"Verification email sent! Check your inbox and tap Confirm to activate your Mobeen Strike AR account.",l())}),n.querySelector("#btn-resend-verify")?.addEventListener("click",async()=>{const c=a||n.querySelector("#s-email")?.value||"",d=await k.resendVerificationEmail(c);r=d.ok?d.message||"Verification email re-sent!":d.error||"Could not resend.",re(r),l()}),n.querySelector("#form-forgot")?.addEventListener("submit",async c=>{c.preventDefault();const d=await k.resetPassword(n.querySelector("#f-email").value);d.ok?(s="Reset link sent! You can resend again after 60 seconds if needed.",re(d.message||"Reset email sent!")):(s=d.error||"Could not send reset email.",re(d.error||"Reset failed")),l()})};l()}function by(n,e){let t="";const i=()=>{const s=k.emailConfirmationStatus,a=s.ok?"":s.message,r=s.ok;n.innerHTML=`
      <div class="screen">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="hero-card" style="text-align:center;border-color:${r?"#10b981":"#ff2e63"};">
            <div class="aaa-subtitle" style="font-size:10px;">MOBEEN STRIKE AR &bull; ACCOUNT VERIFICATION</div>
            <div style="font-size:40px;margin:8px 0 4px;">${r?"✅":"⚠️"}</div>
            <h2 class="aaa-title" style="margin:4px 0;font-size:22px;">${r?"EMAIL VERIFIED":"VERIFICATION EXPIRED"}</h2>
            <div class="aaa-studio-sub" style="font-size:9px;">A MOBEEN DIGITAL STUDIOS PRODUCTION</div>
          </div>

          ${r?`<div class="card card-neon" style="text-align:center;">
                  <div style="font-size:13px;color:#e2e8f0;line-height:1.55;margin-bottom:14px;">
                    Your <b>Mobeen Strike AR</b> email account has been verified successfully! Return to the Android app — your session will refresh automatically — or continue right here in the Web Portal.
                  </div>
                  <a href="com.sardarmobeen.mobeenstrikear://auth/callback" class="btn btn-emerald btn-block" style="text-decoration:none;margin-bottom:10px;">
                    🚀 Open Mobeen Strike AR
                  </a>
                  <button id="btn-confirm-continue" class="btn btn-primary btn-block">
                    Continue to Game Lobby / Sign In
                  </button>
                </div>`:`<div class="card" style="border-color:#ff2e63;">
                  <div class="card-title" style="color:#ff2e63;">Confirmation Link Expired or Invalid</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:12px;">${q(a||"This confirmation link has already been used or expired. Request a fresh verification email below.")}</div>
                  <form id="form-resend-conf">
                    <div class="field"><label>Your Email</label><input class="input" type="email" id="rc-email" required placeholder="commander@gmail.com" /></div>
                    ${t?`<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${q(t)}</div>`:""}
                    <button type="submit" class="btn btn-gold btn-block" style="margin-bottom:8px;">Resend Confirmation Email</button>
                  </form>
                  <button id="btn-confirm-continue" class="btn btn-ghost btn-block btn-sm">Back to Sign In</button>
                </div>`}
          ${Xt()}
        </div>
      </div>
    `,n.querySelector("#btn-confirm-continue")?.addEventListener("click",()=>{k.clearEmailConfirmation(),e.navigate(k.getProfile()?"lobby":"auth")}),n.querySelector("#form-resend-conf")?.addEventListener("submit",async l=>{l.preventDefault();const o=await k.resendVerificationEmail(n.querySelector("#rc-email").value);t=o.ok?o.message||"Fresh confirmation email sent!":o.error||"Could not resend.",re(t),i()})};i()}function xy(n,e){let t="",i="";const s=()=>{const a=k.recoveryError;n.innerHTML=`
      <div class="screen">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="hero-card" style="text-align:center;border-color:rgba(250,204,21,0.4);">
            <div class="aaa-subtitle" style="font-size:10px;">ACCOUNT SECURITY &bull; RECOVERY</div>
            <h2 class="aaa-title" style="margin:4px 0;font-size:22px;">RESET PASSWORD</h2>
            <div class="aaa-studio-sub" style="font-size:9px;">MOBEEN STRIKE AR &bull; DEDICATED AUTH</div>
          </div>

          ${t?`<div class="card card-neon" style="text-align:center;">
                  <div style="font-size:32px;margin-bottom:6px;">✅</div>
                  <div style="font-weight:900;color:#10b981;font-size:16px;margin-bottom:6px;">Password Updated!</div>
                  <div style="font-size:12px;color:#cbd5e1;margin-bottom:14px;">${q(t)}</div>
                  <a href="com.sardarmobeen.mobeenstrikear://auth/callback" class="btn btn-emerald btn-block" style="text-decoration:none;margin-bottom:8px;">🚀 Open Mobeen Strike AR</a>
                  <button id="btn-back-login" class="btn btn-primary btn-block">Return to Login</button>
                </div>`:a?`<div class="card" style="border-color:#ff2e63;">
                  <div class="card-title" style="color:#ff2e63;">⚠️ Expired or Invalid Reset Link</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:12px;">${q(a)}</div>
                  <form id="form-resend-rec">
                    <div class="field"><label>Request a Fresh Reset Link</label><input class="input" type="email" id="rr-email" required placeholder="commander@gmail.com" /></div>
                    ${i?`<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${q(i)}</div>`:""}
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
    `,n.querySelector("#btn-back-login")?.addEventListener("click",()=>{k.clearPasswordRecovery(),e.navigate("auth")}),n.querySelector("#form-resend-rec")?.addEventListener("submit",async r=>{r.preventDefault();const l=await k.resetPassword(n.querySelector("#rr-email").value);i=l.ok?l.message||"New reset email sent!":l.error||"Could not resend.",re(i),s()}),n.querySelector("#form-new-pass")?.addEventListener("submit",async r=>{r.preventDefault();const l=n.querySelector("#np-1").value,o=n.querySelector("#np-2").value;if(l!==o){re("Passwords do not match.");return}const c=await k.updatePassword(l);c.ok?(t="Your password has been saved securely. You can now sign in to Mobeen Strike AR with your new password.",re("Password updated successfully!"),s()):re(c.error||"Failed to update password. Request a fresh link.")})};s()}function ud(n,e){const t=k.getProfile(),i=k.getState(),s=k.getSettings(),a=k.getActiveLoadout(),r=Vs.find(m=>m.id===t.armor_skin)||Vs[0],l=qs.find(m=>m.id===(t.jacket_skin||"field_parka"))||qs[0],o=Ws.find(m=>m.id===(t.outfit_skin||"urban_bdu"))||Ws[0],c=Math.pow(t.level,2)*180,d=Math.min(100,Math.round(t.xp/Math.max(1,c)*100)),h=i.notifications.filter(m=>!m.is_read).length,f=i.friends.filter(m=>m.status==="accepted"&&m.online_status==="online").length,g=new Date().toISOString().slice(0,10),u=t.last_daily_claim_date!==g;n.innerHTML=`
    <div class="screen" style="position:relative;">
      <!-- Fullscreen Live Animated Three.js 3D Military Base + Drones + Operator -->
      <canvas id="lobby-3d-canvas" style="position:absolute;inset:0;width:100%;height:100%;z-index:0;"></canvas>

      <div style="position:relative;z-index:2;display:flex;flex-direction:column;height:100%;pointer-events:none;">
        <!-- Top Military Command HUD Bar -->
        <div class="top-bar" style="pointer-events:auto;background:rgba(5,10,24,0.82);">
          <div class="row" data-nav="profile" style="cursor:pointer;">
            <div style="width:40px;height:40px;border-radius:10px;border:1.5px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:20px;">
              ${er(t.avatar_id)}
            </div>
            <div>
              <div style="font-weight:900;font-size:13px;letter-spacing:0.4px;">
                ${t.squad_tag?`<span style="color:#facc15;">[${q(t.squad_tag)}]</span> `:""}${q(t.display_name)}
              </div>
              <div style="font-size:10px;color:#00f0ff;">${q(t.rank_tier)} • LV ${t.level} • ${q(t.player_code)}</div>
            </div>
          </div>

          <div class="row" style="gap:5px;">
            <div class="row" data-nav="store" style="cursor:pointer;gap:4px;">${xl(!0)}</div>
            <button class="btn btn-sm btn-ghost" data-nav="notifications" style="position:relative;min-height:34px;padding:4px 8px;">
              🔔${h>0?`<span style="position:absolute;top:-4px;right:-4px;background:#ff2e63;color:#fff;font-size:9px;border-radius:99px;padding:1px 5px;">${h}</span>`:""}
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="settings" style="min-height:34px;padding:4px 8px;">⚙️</button>
          </div>
        </div>

        <!-- XP & AAA Studio Branding Strip -->
        <div style="padding:6px 12px;pointer-events:auto;background:linear-gradient(180deg,rgba(5,10,24,0.82),transparent);">
          <div class="bar-track" style="height:5px;margin-bottom:4px;"><div class="bar-fill" style="width:${d}%"></div></div>
          <div class="row-between" style="font-size:10px;color:#cbd5e1;">
            <span>XP ${t.xp}/${c} &bull; Pass T${t.battle_pass_tier}/15</span>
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
              👥 Friends (${f})
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="compatibility" style="justify-content:flex-start;">
              📱 AR Check
            </button>
          </div>

          <!-- Right Status Pills -->
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;pointer-events:auto;">
            <span class="pill ${t.is_guest?"pill-gold":"pill-emerald"}">${t.is_guest?"🕶️ Offline Guest":"☁️ Cloud Linked"}</span>
            ${u?'<button id="btn-lobby-daily" class="btn btn-primary btn-sm">🎁 Daily Bonus</button>':""}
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
            <button class="btn btn-sm btn-primary" data-nav="store">🛒 Store</button>
          </div>
        </div>
      </div>

      ${ei("lobby")}
    </div>
  `,Wt(n,e.navigate);const v=n.querySelector("#lobby-3d-canvas");let p=null;try{p=new vu(v,{characterId:t.character_id,armorColor:r.color,weaponId:a.primary,graphics:s.graphics==="ultra"?"high":s.graphics,outfit:{gender:t.operator_gender||"male",jacketColor:l.color,pantColor:o.pantColor,bootColor:o.bootColor}})}catch{}return n.querySelector("#btn-instant-solo")?.addEventListener("click",()=>{e.launchMatch({mode:"solo",title:"SOLO 3D AR DRONE BATTLE"})}),n.querySelector("#btn-lobby-daily")?.addEventListener("click",async()=>{const m=await k.claimDailyLoginReward();re(m.ok?`Claimed +${m.coins} Tactical Points!`:m.error||"Already claimed"),e.refresh()}),()=>p?.dispose()}function wy(n,e,t=""){let i=t||He.getPendingApproval()?"ffa":"solo",s="urban_outpost",a="normal",r=[],l=null,o=null,c=t.toUpperCase(),d=!1;const h=()=>{o!==null&&(window.clearInterval(o),o=null),l=null},f=(b,R)=>{const x=He.getRoom(),C=k.getProfile();!x||!C||d||(h(),l=3,S(),o=window.setInterval(()=>{if(d||l===null){h();return}if(l-=1,l<=0){h();const A=He.getRoom()||x,_=A.participants.find(y=>y.user_id===C.id);m(),e.launchMatch({mode:A.game_mode,title:`${A.room_name} (${A.room_code})`,mapId:A.map_id||A.custom_rules?.mapId||s,botDifficulty:A.bot_difficulty||A.custom_rules?.botDifficulty||a,isRanked:A.game_mode==="ranked",room:A,matchId:b||A.match_id,matchStartedAt:R||A.match_started_at||Date.now(),spectator:_?.team==="spectator",customRules:A.custom_rules})}else S()},700))},g=Ne.onLanRooms(b=>{r=b,d||S()}),u=He.subscribe(()=>{d||S()}),v=He.onCombatEvent(b=>{d||b.type==="start"&&(re("Host started the match! Deploying squad..."),f(String(b.payload.matchId||""),Number(b.payload.matchStartedAt||Date.now())))}),p=window.setInterval(async()=>{if(d)return;const b=He.getRoom(),R=k.getProfile();if(b&&R&&b.transport==="supabase_realtime"&&b.host_id===R.id)await He.syncRoomStateFromServer();else if(!b&&He.getPendingApproval()){const x=await He.checkPendingApprovalAndJoin();x.ok&&!x.pendingApproval?(re("Host approved your request! Entering room..."),S()):x.rejected&&(re(x.error||"Join request declined by host."),S())}},3500),m=()=>{d||(d=!0,h(),window.clearInterval(p),g(),u(),v())},M=(b,R)=>{if(R&&R>=2&&R<=24)return R;switch(b){case"1v1":return 2;case"2v2":return 4;case"2v3":return 5;case"3v3":case"2v2v2":return 6;case"4v4":case"3v3v2":case"squad_missions":case"coop_boss_raid":return 8;case"5v5":return 10;case"6v6":return 12;case"8v8":return 16;case"10v10":return 20;case"12v12":return 24;default:return 8}},S=()=>{if(d)return;const b=He.getRoom(),R=He.getPendingApproval(),x=k.getProfile(),C=k.getState();if(b){const _=b.participants.find(I=>I.user_id===x.id),y=b.host_id===x.id||b.transport==="local_bots",P=b.game_mode==="ffa",N=P?["ffa"]:["alpha","omega","delta","bravo"].slice(0,Math.max(2,Math.min(4,b.team_count||(b.game_mode==="2v2v2"||b.game_mode==="3v3v2"?3:2)))),$=He.getChat(),L=C.friends.filter(I=>I.status==="accepted"),W=b.pending_requests||[],F=b.participants.filter(I=>!I.is_bot).length,ae=b.participants.filter(I=>I.is_bot).length;n.innerHTML=`
        <div class="screen">
          ${Qt(`FREE Room • ${b.room_code}`)}
          <div class="scroll-body">
            <div class="card card-neon">
              <div class="row-between">
                <div>
                  <div style="font-weight:900;font-size:16px;color:#00f0ff;">${q(b.room_name)}</div>
                  <div style="font-size:11px;color:#cbd5e1;">
                    <span style="color:#10b981;font-weight:800;">FREE ROOM</span> &bull;
                    <b>${P?"FREE-FOR-ALL (INDIVIDUAL)":`${q(b.game_mode.toUpperCase())} (${N.length} Teams)`}</b> &bull;
                    Map: <b>${q((b.map_id||"urban_outpost").replace(/_/g," ").toUpperCase())}</b> &bull;
                    ${q(b.transport.replace(/_/g," "))}${b.require_host_approval?" &bull; Host Approval ON":""}
                  </div>
                </div>
                <div style="text-align:right;">
                  <div class="pill pill-gold">CODE: ${q(b.room_code)}</div>
                  <div style="font-size:10px;color:#34d399;margin-top:4px;">Ping ${He.getPingMs()}ms &bull; ${q(He.getConnectionState())}</div>
                </div>
              </div>
              ${b.lan_ip?`<div style="margin-top:8px;font-size:12px;color:#facc15;">📶 Wi-Fi/Hotspot IP: <b>${q(b.lan_ip)}:${b.lan_port}</b></div>`:""}
              ${b.expires_at?`<div style="margin-top:4px;font-size:10px;color:#94a3b8;">Active until ${new Date(b.expires_at).toLocaleTimeString()} &bull; Reconnect, Host Transfer &amp; Rematch supported</div>`:""}
              <div class="row wrap" style="margin-top:10px;">
                <button id="btn-share-wa" class="btn btn-sm btn-emerald">📲 Share via WhatsApp</button>
                <button id="btn-share-link" class="btn btn-sm btn-primary">🔗 Copy / Share Invite</button>
              </div>
              <div class="row wrap" style="margin-top:8px;">
                <button id="btn-ready" class="btn btn-sm ${_?.is_ready?"btn-emerald":"btn-gold"}">${_?.is_ready?"✓ READY":"Mark Ready"}</button>
                ${P?`<button class="btn btn-sm ${_?.team==="ffa"?"btn-primary":"btn-ghost"}" data-team="ffa">⚔️ Compete (FFA)</button>`:N.map(I=>`<button class="btn btn-sm ${_?.team===I?I==="alpha"?"btn-emerald":I==="omega"?"btn-danger":I==="delta"?"btn-gold":"btn-primary":"btn-ghost"}" data-team="${I}">Team ${I.charAt(0).toUpperCase()+I.slice(1)}</button>`).join("")}
                <button class="btn btn-sm ${_?.team==="spectator"?"btn-gold":"btn-ghost"}" data-team="spectator">👁️ Spectate</button>
                <button id="btn-leave-room" class="btn btn-sm btn-danger">Leave</button>
              </div>
              ${y&&b.transport!=="local_bots"?`<label class="row" style="font-size:11px;margin-top:8px;color:#cbd5e1;">
                      <input type="checkbox" id="chk-room-bots" ${b.bots_enabled?"checked":""} />
                      Optional: Fill empty slots with clearly labelled [BOT] AI opponents (${ae} bots active)
                    </label>`:""}
            </div>

            ${y&&b.transport==="supabase_realtime"&&(b.require_host_approval||W.length>0)?`<div class="card" style="border-color:#facc15;">
                    <div class="card-title">
                      <span>🛡️ Host Join Requests (${W.length})</span>
                      <button id="btn-refresh-req" class="btn btn-sm btn-ghost">↻ Refresh</button>
                    </div>
                    ${W.length>0?W.map(I=>`
                            <div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                              <div><b>${q(I.requester_name)}</b> <span style="font-size:10px;color:#94a3b8;">(${q(I.requester_code)}) wants to join</span></div>
                              <div class="row">
                                <button class="btn btn-sm btn-emerald" data-req-ok="${I.id}">Accept</button>
                                <button class="btn btn-sm btn-danger" data-req-no="${I.id}">Reject</button>
                              </div>
                            </div>
                          `).join(""):'<div style="font-size:11px;color:#94a3b8;">Auto-checking every 3.5s. Share your WhatsApp invite and approve friends right here.</div>'}
                  </div>`:""}

            <div class="card">
              <div class="card-title">
                <span>Players (${b.participants.length} / ${b.max_players} • ${F} Friends${ae>0?`, ${ae} Bots`:""})</span>
                ${b.rematch_votes.length>0?`<span class="pill pill-gold">Rematch Votes: ${b.rematch_votes.length}</span>`:""}
              </div>
              ${b.participants.map(I=>`
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row" style="gap:7px;">
                      <span style="font-size:18px;">${er(I.avatar_id||"cyber_striker")}</span>
                      <div>
                        <div>
                          <span class="status-dot ${I.is_connected?"dot-online":"dot-offline"}"></span>
                          <b style="margin-left:4px;">${q(I.username)}</b>
                          ${I.user_id===b.host_id?'<span class="pill pill-gold" style="font-size:9px;padding:1px 5px;margin-left:4px;">HOST</span>':""}
                          ${I.is_bot?'<span class="pill" style="font-size:9px;padding:1px 5px;margin-left:4px;">AI BOT</span>':""}
                        </div>
                        <div style="font-size:10px;color:#94a3b8;">${q(I.player_code)} &bull; ${I.is_connected?"Online":"Reconnecting"}</div>
                      </div>
                    </div>
                    <div class="row">
                      <span class="pill ${I.team==="alpha"?"pill-emerald":I.team==="omega"?"pill-magenta":I.team==="delta"?"pill-gold":I.team==="bravo"?"pill-diamond":I.team==="ffa"?"pill":"pill-gold"}">${I.team==="ffa"?"FFA":q(I.team.toUpperCase())}</span>
                      <span class="pill ${I.is_ready?"pill-emerald":""}">${I.is_ready?"READY":"NOT READY"}</span>
                    </div>
                  </div>
                `).join("")}
            </div>

            ${L.length>0?`<div class="card"><div class="card-title">Invite In-Game Friends</div><div class="row wrap">${L.map(I=>`<button class="btn btn-sm btn-ghost" data-inv="${I.user_id}">➕ ${q(I.username)}</button>`).join("")}</div></div>`:""}

            <div class="card">
              <div class="card-title">💬 Safe Match Lobby Chat</div>
              <div class="chat-box">${$.map(I=>`<div><b style="color:#00f0ff;">${q(I.sender_name)}:</b> ${q(I.body)}</div>`).join("")}</div>
              <form id="form-lchat" class="row">
                <input class="input" id="lchat-in" placeholder="Type message..." style="flex:1;min-height:36px;" maxlength="180" />
                <button type="submit" class="btn btn-primary btn-sm">Send</button>
              </form>
            </div>

            ${l!==null?`<div class="hero-card" style="text-align:center;font-size:26px;font-weight:900;color:#facc15;">SYNCED DEPLOY IN ${l}...</div>`:y?'<button id="btn-start-mp" class="btn btn-primary btn-block">⚡ START MATCH FOR ALL FRIENDS</button>':'<div class="card" style="text-align:center;color:#94a3b8;">Mark Ready — Waiting for Host to launch match (auto-syncs immediately)...</div>'}
          </div>
          ${ei("play")}
        </div>
      `,Wt(n,I=>{m(),e.navigate(I)}),n.querySelector("#btn-share-wa")?.addEventListener("click",()=>{const I=He.buildWhatsAppInviteMessage();Ne.shareInvite(I,!0),re("Opening WhatsApp invite composer...")}),n.querySelector("#btn-share-link")?.addEventListener("click",async()=>{const I=He.buildWhatsAppInviteMessage();if(navigator.clipboard?.writeText)try{await navigator.clipboard.writeText(I)}catch{}Ne.shareInvite(I,!1),re(`Invite link copied for FREE Room ${b.room_code}!`)}),n.querySelector("#chk-room-bots")?.addEventListener("change",I=>{He.setBotsEnabled(I.target.checked)}),n.querySelector("#btn-refresh-req")?.addEventListener("click",async()=>{await He.refreshPendingJoinRequests(),S()}),n.querySelectorAll("[data-req-ok]").forEach(I=>I.addEventListener("click",async()=>{const ne=await He.respondJoinRequest(Number(I.getAttribute("data-req-ok")),!0);re(ne.ok?"Friend approved & added to room!":ne.error||"Error"),S()})),n.querySelectorAll("[data-req-no]").forEach(I=>I.addEventListener("click",async()=>{const ne=await He.respondJoinRequest(Number(I.getAttribute("data-req-no")),!1);re(ne.ok?"Join request declined.":ne.error||"Error"),S()})),n.querySelector("#btn-ready")?.addEventListener("click",()=>{He.toggleReady()}),n.querySelectorAll("[data-team]").forEach(I=>I.addEventListener("click",()=>{He.switchTeam(I.getAttribute("data-team"))})),n.querySelectorAll("[data-inv]").forEach(I=>I.addEventListener("click",async()=>{const ne=await k.sendRoomInvite(b.id,I.getAttribute("data-inv")||"");re(ne.ok?"Friend invite sent!":ne.error||"Error")})),n.querySelector("#form-lchat")?.addEventListener("submit",I=>{I.preventDefault();const ne=n.querySelector("#lchat-in");ne.value.trim()&&(He.sendChatMessage(ne.value),ne.value="")}),n.querySelector("#btn-leave-room")?.addEventListener("click",async()=>{await He.leaveRoom(),S()}),n.querySelector("#btn-start-mp")?.addEventListener("click",async()=>{const{matchId:I,matchStartedAt:ne}=await He.startMatchBroadcast();f(I,ne)});return}const A=`
      <div class="card" style="padding:10px 12px;">
        <div class="card-title" style="margin-bottom:6px;">🗺️ 6 Playable 3D Combat Maps &amp; AI Difficulty</div>
        <div class="grid-2">
          <div class="field" style="margin-bottom:0;">
            <label>Tactical Map (Non-AR / Practice)</label>
            <select class="select" id="sel-play-map">
              ${Of.map(_=>`<option value="${_.id}" ${s===_.id?"selected":""}>${q(_.name)} (${q(_.environment)})</option>`).join("")}
            </select>
          </div>
          <div class="field" style="margin-bottom:0;">
            <label>Bot / Drone Difficulty</label>
            <select class="select" id="sel-play-diff">
              <option value="easy" ${a==="easy"?"selected":""}>Easy (Recruit)</option>
              <option value="normal" ${a==="normal"?"selected":""}>Normal (Tactical)</option>
              <option value="hard" ${a==="hard"?"selected":""}>Hard (Veteran)</option>
            </select>
          </div>
        </div>
      </div>
    `;n.innerHTML=`
      <div class="screen">
        ${Qt("Play & Free Private Rooms")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${i==="solo"?"active":""}" data-pt="solo">SOLO &amp; OPS</button>
            <button class="tab ${i==="ffa"?"active":""}" data-pt="ffa">FREE ROOMS / FFA</button>
            <button class="tab ${i==="teams"?"active":""}" data-pt="teams">TEAMS (2–4 TEAMS)</button>
            <button class="tab ${i==="missions"?"active":""}" data-pt="missions">CAMPAIGN</button>
          </div>

          ${R?`<div class="card" style="border-color:#facc15;background:rgba(250,204,21,0.08);">
                  <div class="card-title" style="color:#facc15;">⏳ Waiting for Host Approval • Room ${q(R.roomCode)}</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:8px;">${q(R.message)} Auto-checking every 3.5 seconds...</div>
                  <div class="row">
                    <button id="btn-check-approval" class="btn btn-sm btn-emerald" style="flex:1;">Check Approval / Join Now</button>
                    <button id="btn-cancel-approval" class="btn btn-sm btn-ghost">Cancel</button>
                  </div>
                </div>`:""}

          ${i!=="missions"?A:""}

          ${i==="solo"?`
              <div class="hero-card">
                <div class="row-between"><span class="pill pill-emerald">📷 Real Camera 3D AR</span><span class="pill pill-gold">Auto-Landscape Ready</span></div>
                <h3 style="margin:8px 0 4px;">SOLO 3D AR OPERATION</h3>
                <div style="font-size:12px;color:#cbd5e1;margin-bottom:12px;">
                  Activate your sharp HD rear camera immediately. Battle realistic multi-rotor Recon Quadcopters, Surveillance UAVs, Heavy Hexacopters &amp; Boss Drones right inside your room.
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
                  <span class="mode-tile-sub">Bonus XP, PT &amp; Diamonds</span>
                </button>
                <button class="mode-tile" data-quick-mode="special_event" data-quick-title="SEASON 1: CYBER VANGUARD EVENT">
                  <span class="mode-tile-icon">🌟</span>
                  <span class="mode-tile-title">Special Event</span>
                  <span class="mode-tile-sub">Season 1 Cyber Vanguard Raid</span>
                </button>
              </div>

              <div class="card">
                <div class="card-title">👑 BOSS HUNT — 3D Multi-Phase Encounters</div>
                ${Object.values(Qr).map(_=>`
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <div style="font-weight:800;color:${_.color};">${q(_.name)}</div>
                      <div style="font-size:11px;color:#94a3b8;">${q(_.subtitle)} &bull; +${_.xpReward} XP &bull; +${_.coinReward} PT</div>
                    </div>
                    <button class="btn btn-danger btn-sm" data-boss="${_.id}">Hunt</button>
                  </div>
                `).join("")}
              </div>
            `:i==="ffa"?`
              <div class="card" style="border-color:#10b981;background:rgba(16,185,129,0.08);padding:10px 12px;">
                <div style="font-weight:900;color:#10b981;font-size:12px;">🆓 100% FREE PRIVATE ROOMS — NO POINTS, PASS, OR SUBSCRIPTION NEEDED</div>
                <div style="font-size:11px;color:#cbd5e1;margin-top:3px;">Play 2, 3, 5, 7, 8 or up to 24 friends in Free-for-All (every player individually) or Multi-Team Battles. Share verified App Links via WhatsApp!</div>
              </div>

              <div class="card card-neon">
                <div class="card-title">🔑 JOIN NOW — Enter Friend's Room Code</div>
                <form id="form-join-code" class="row">
                  <input class="input" id="j-code" value="${q(c)}" placeholder="Enter 6-char code" style="flex:1.4;text-transform:uppercase;" required />
                  <input class="input" id="j-pass" type="password" placeholder="Pass (opt)" style="flex:1;" />
                  <button type="submit" class="btn btn-emerald btn-sm">JOIN NOW</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title">⚔️ CREATE FREE PRIVATE ROOM (Free-for-All • 2–24 Friends)</div>
                <form id="form-ffa">
                  <div class="field"><label>Room Name</label><input class="input" id="ffa-name" value="${q(x.username)}'s Free-for-All" /></div>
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
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="7">7P</button>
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
                <div style="font-size:11px;color:#94a3b8;margin-bottom:6px;">Your IP: <b>${q(Ne.getLocalIp())}</b></div>
                ${r.map(_=>`<div class="row-between" style="padding:5px 0;"><span>📡 ${q(_.serviceName)} (${q(_.ip)}:${_.port})</span><button class="btn btn-sm btn-emerald" data-jlan="${_.ip}:${_.port}:${_.serviceName}">Join</button></div>`).join("")}
                <form id="form-lan-join" class="row" style="margin-top:6px;">
                  <input class="input" id="lj-ip" placeholder="Host IP" style="flex:2;min-height:36px;" />
                  <input class="input" id="lj-port" type="number" placeholder="Port" style="flex:1;min-height:36px;" />
                  <button type="submit" class="btn btn-gold btn-sm">Connect</button>
                </form>
              </div>
            `:i==="teams"?`
              <div class="card card-neon">
                <div class="card-title">🛡️ CREATE FREE MULTI-TEAM BATTLE (1v1, 2v2, 3v3, 2v2v2, 2v3, 3v3v2 &amp; Custom)</div>
                <form id="form-teams">
                  <div class="field"><label>Match Name</label><input class="input" id="tm-name" value="${q(x.squad_name||x.username+" Squad")} Battle" /></div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Team Size / Format</label>
                      <select class="select" id="tm-mode">
                        <option value="1v1">1v1 Duel (2 Players • 2 Teams)</option>
                        <option value="2v2" selected>2v2 Tactical (4 Players • 2 Teams)</option>
                        <option value="2v3">2v3 Asymmetric (5 Players • 2 Teams)</option>
                        <option value="3v3">3v3 Strike (6 Players • 2 Teams)</option>
                        <option value="2v2v2">2v2v2 Tri-Squad (6 Players • 3 Teams)</option>
                        <option value="4v4">4v4 Squad War (8 Players • 2 Teams)</option>
                        <option value="3v3v2">3v3v2 Tri-Assault (8 Players • 3 Teams)</option>
                        <option value="custom_teams">Custom Multi-Team (2–4 Teams)</option>
                        <option value="5v5">5v5 Tactical (10 Players)</option>
                        <option value="6v6">6v6 Full Arena (12 Players)</option>
                        <option value="8v8">8v8 Platoon (16 Players)</option>
                        <option value="10v10">10v10 Brigade (20 Players)</option>
                        <option value="12v12">12v12 Grand War (24 Players)</option>
                        <option value="tdm">Team Deathmatch</option>
                        <option value="capture_core">Capture the Core (Team)</option>
                        <option value="domination">Domination (Team)</option>
                        <option value="coop_boss_raid">Co-op Boss Raid</option>
                        <option value="extraction">Extraction Squad</option>
                        <option value="ranked">Ranked Competitive</option>
                        <option value="casual">Casual Team Match</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Number of Teams</label>
                      <select class="select" id="tm-count">
                        <option value="2" selected>2 Teams (Alpha vs Omega)</option>
                        <option value="3">3 Teams (Alpha / Omega / Delta)</option>
                        <option value="4">4 Teams (Alpha / Omega / Delta / Bravo)</option>
                      </select>
                    </div>
                  </div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Connection</label>
                      <select class="select" id="tm-net">
                        <option value="supabase_realtime">Online Cloud (FREE Room Code)</option>
                        <option value="lan_wifi">Local Wi-Fi / Hotspot LAN</option>
                        <option value="local_bots">Practice Team vs [BOT] AI</option>
                      </select>
                    </div>
                    <div class="field"><label>Custom Max Players (2–24)</label><input class="input" type="number" id="tm-custom-max" min="2" max="24" placeholder="Auto by mode" /></div>
                  </div>
                  <div class="field"><label>Optional Password</label><input class="input" type="password" id="tm-pass" placeholder="Leave empty for code only" /></div>
                  <label class="row" style="font-size:12px;margin-bottom:6px;"><input type="checkbox" id="tm-approve" checked /> Require Host Approval (Accept/Reject joiners)</label>
                  <label class="row" style="font-size:12px;margin-bottom:10px;"><input type="checkbox" id="tm-bots" /> Optional: Fill empty slots with clearly labelled [BOT] AI</label>
                  <button type="submit" class="btn btn-primary btn-block">⚔️ CREATE FREE TEAM ROOM &amp; WHATSAPP LINK</button>
                </form>
              </div>
              <div class="card">
                <div class="card-title">🤝 Manage Your Squad</div>
                <div class="row-between">
                  <div>Current Squad: <b>${q(x.squad_name||"None")}</b></div>
                  <button class="btn btn-sm btn-ghost" data-nav="squads">Open Squads</button>
                </div>
              </div>
            `:`
              ${Ql.map(_=>{const y=C.missions[_.id],P=x.level>=_.requiredLevel,N=y?.stars||0;return`
                  <div class="card ${y?.completed?"card-neon":""}">
                    <div class="row-between">
                      <div style="font-weight:800;">${q(_.title)}</div>
                      <span class="pill ${_.difficulty==="Boss"?"pill-magenta":""}">${q(_.difficulty)}</span>
                    </div>
                    <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${q(_.description)}</div>
                    <div class="row-between" style="margin-top:6px;">
                      <span>${"⭐".repeat(N)}${"☆".repeat(3-N)} <span style="font-size:11px;color:#6ee7b7;">+${_.xpReward} XP &bull; +${_.coinReward} PT</span></span>
                      <button class="btn btn-sm ${P?"btn-primary":"btn-ghost"}" data-mis="${_.id}" ${P?"":"disabled"}>${P?"▶ Play":`🔒 LV ${_.requiredLevel}`}</button>
                    </div>
                  </div>
                `}).join("")}
            `}
          ${Xt()}
        </div>
        ${ei("play")}
      </div>
    `,Wt(n,_=>{m(),e.navigate(_)}),n.querySelectorAll("[data-pt]").forEach(_=>_.addEventListener("click",()=>{i=_.getAttribute("data-pt"),S()})),n.querySelector("#sel-play-map")?.addEventListener("change",_=>{s=_.target.value}),n.querySelector("#sel-play-diff")?.addEventListener("change",_=>{a=_.target.value}),n.querySelector("#tm-mode")?.addEventListener("change",_=>{const y=_.target.value,P=n.querySelector("#tm-count");P&&(y==="2v2v2"||y==="3v3v2")&&(P.value="3")}),n.querySelector("#btn-check-approval")?.addEventListener("click",async()=>{const _=await He.checkPendingApprovalAndJoin();_.ok&&!_.pendingApproval?re("Approved! Joined room!"):re(_.message||_.error||"Still waiting for host approval..."),S()}),n.querySelector("#btn-cancel-approval")?.addEventListener("click",()=>{He.clearPendingApproval(),S()}),n.querySelectorAll("[data-ffamax]").forEach(_=>_.addEventListener("click",()=>{const y=n.querySelector("#ffa-max");y&&(y.value=_.getAttribute("data-ffamax")||"5")})),n.querySelector("#btn-solo-go")?.addEventListener("click",()=>{m(),e.launchMatch({mode:"solo",title:"SOLO 3D AR DRONE BATTLE",mapId:s,botDifficulty:a})}),n.querySelectorAll("[data-quick-mode]").forEach(_=>_.addEventListener("click",()=>{const y=_.getAttribute("data-quick-mode"),P=_.getAttribute("data-quick-title")||y.toUpperCase();m(),e.launchMatch({mode:y,title:P,mapId:s,botDifficulty:a,practiceBots:y==="training_ground",bossId:y==="coop_boss_raid"||y==="mech_battles"?"omega_sentinel":y==="alien_invasion"?"plasma_leviathan":y==="special_event"?"cyber_valkyrie":void 0})})),n.querySelectorAll("[data-boss]").forEach(_=>_.addEventListener("click",()=>{const y=_.getAttribute("data-boss");m(),e.launchMatch({mode:"boss_hunt",title:`BOSS HUNT: ${Qr[y].name}`,bossId:y,mapId:s,botDifficulty:a})})),n.querySelectorAll("[data-mis]").forEach(_=>_.addEventListener("click",()=>{const y=Ql.find(P=>P.id===_.getAttribute("data-mis"));y&&(m(),e.launchMatch({mode:"mission",title:y.title,mission:y,bossId:y.bossId,mapId:s,botDifficulty:a}))})),n.querySelector("#form-ffa")?.addEventListener("submit",async _=>{_.preventDefault();const y=Math.max(2,Math.min(24,Number(n.querySelector("#ffa-max").value)||5)),P=await He.createRoom({roomName:n.querySelector("#ffa-name").value,gameMode:"ffa",mapId:s,botDifficulty:a,isPrivate:!0,requireHostApproval:n.querySelector("#ffa-approve").checked,botsEnabled:n.querySelector("#ffa-bots").checked,password:n.querySelector("#ffa-pass").value,maxPlayers:y,allowSpectators:!0,transport:n.querySelector("#ffa-net").value,customRules:{scoreLimit:15,timeLimitSec:180,friendlyFire:!1,abilitiesEnabled:!0,mapId:s,botDifficulty:a}});re(P.ok?`FREE FFA Room ${P.room?.room_code} (Max ${y}P) created!`:P.error||"Error"),S()}),n.querySelector("#form-teams")?.addEventListener("submit",async _=>{_.preventDefault();const y=n.querySelector("#tm-mode").value,P=Number(n.querySelector("#tm-count").value)||2,N=Number(n.querySelector("#tm-custom-max").value)||void 0,$=await He.createRoom({roomName:n.querySelector("#tm-name").value,gameMode:y,mapId:s,teamCount:P,teamSizes:y,botDifficulty:a,isPrivate:!0,requireHostApproval:n.querySelector("#tm-approve").checked,botsEnabled:n.querySelector("#tm-bots").checked,password:n.querySelector("#tm-pass").value,maxPlayers:M(y,N),allowSpectators:!0,transport:n.querySelector("#tm-net").value,customRules:{scoreLimit:20,timeLimitSec:210,friendlyFire:!1,abilitiesEnabled:!0,mapId:s,teamCount:P,botDifficulty:a}});re($.ok?`FREE ${P}-Team Room ${$.room?.room_code} created!`:$.error||"Error"),S()}),n.querySelector("#form-join-code")?.addEventListener("submit",async _=>{_.preventDefault(),c=n.querySelector("#j-code").value.trim().toUpperCase();const y=await He.joinRoomByCode(c,n.querySelector("#j-pass").value);y.pendingApproval?re(y.message||"Join request sent — waiting for host approval."):re(y.ok?"Joined FREE room!":y.error||"Join failed"),S()}),n.querySelector("#btn-lan-scan")?.addEventListener("click",()=>{Ne.startLanDiscovery(),re("Scanning Wi-Fi LAN...")}),n.querySelectorAll("[data-jlan]").forEach(_=>_.addEventListener("click",()=>{const[y,P,N]=(_.getAttribute("data-jlan")||"").split(":"),$=He.joinLanRoom(y,Number(P),N);re($.ok?"Connected to LAN!":$.error||"Failed"),S()})),n.querySelector("#form-lan-join")?.addEventListener("submit",_=>{_.preventDefault();const y=He.joinLanRoom(n.querySelector("#lj-ip").value,Number(n.querySelector("#lj-port").value),"LAN");re(y.ok?"Connected to LAN!":y.error||"Failed"),S()})};return S(),m}function _u(n,e){const t=k.getState().notifications;n.innerHTML=`
    <div class="screen">
      ${Qt("Command Notifications")}
      <div class="scroll-body">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12px;color:#94a3b8;">${t.length} notifications</span>
          <button id="btn-mark-read" class="btn btn-sm btn-ghost">Mark All Read</button>
        </div>
        ${t.map(i=>`
          <div class="card ${i.is_read?"":"card-neon"}">
            <div class="row-between"><b>${q(i.title)}</b><span class="pill">${q(i.category.replace(/_/g," "))}</span></div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">${q(i.body)}</div>
          </div>
        `).join("")}
        ${Xt()}
      </div>
      ${ei("lobby")}
    </div>
  `,Wt(n,e.navigate),n.querySelector("#btn-mark-read")?.addEventListener("click",()=>{k.markAllNotificationsRead(),_u(n,e)})}function yu(n,e){const t=Ne.getDeviceCapabilities(),i=Ne.hasCameraPermission();n.innerHTML=`
    <div class="screen">
      ${Qt("AR & Device Compatibility")}
      <div class="scroll-body">
        <div class="card card-neon">
          <div class="card-title"><span>📱 Hardware Diagnostic</span><span class="pill ${t.arCoreSupported?"pill-emerald":"pill-gold"}">${q(t.recommendedArMode.toUpperCase())}</span></div>
          <div style="font-size:13px;color:#e2e8f0;line-height:1.5;margin-bottom:10px;">${q(t.modeExplanation)}</div>
          <div class="row wrap">
            <button id="btn-cam-perm" class="btn btn-primary btn-sm">📷 ${i?"Camera Ready":"Grant Camera Permission"}</button>
            <button id="btn-apply-opt" class="btn btn-emerald btn-sm">Apply Optimal (${t.recommendedGraphics.toUpperCase()} / ${t.recommendedFps} FPS)</button>
          </div>
        </div>
        <div class="card">
          <div class="grid-2">
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${q(t.manufacturer)} ${q(t.model)}</div><div class="stat-lbl">Device</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">Android ${q(t.androidVersion)} (API ${t.sdkInt})</div><div class="stat-lbl">OS (12–16 Target)</div></div>
            <div class="stat-box"><div class="stat-val">${t.totalRamMb} MB</div><div class="stat-lbl">RAM</div></div>
            <div class="stat-box"><div class="stat-val">${t.cpuCores} Cores</div><div class="stat-lbl">CPU</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${t.arCoreSupported?"Supported":"Compat Mode"}</div><div class="stat-lbl">ARCore (${q(t.arCoreStatus)})</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${t.depthSupported?"Confirmed":"Unavailable"}</div><div class="stat-lbl">Depth API</div></div>
          </div>
        </div>
        ${Xt()}
      </div>
      ${ei("lobby")}
    </div>
  `,Wt(n,e.navigate),n.querySelector("#btn-cam-perm")?.addEventListener("click",async()=>{const s=await Ne.requestCameraPermission();re(s?"Camera granted!":"Camera declined — 3D Tactical Map fallback active."),yu(n,e)}),n.querySelector("#btn-apply-opt")?.addEventListener("click",()=>{k.updateSettings({graphics:t.recommendedGraphics,fpsLimit:t.recommendedFps,batterySaver:t.isLowRamDevice,cameraQuality:t.isLowRamDevice?"low":"medium"}),re("Optimal hardware preset applied!")})}function Sy(n,e,t,i){const s=e.outcome==="win"?"#10b981":e.outcome==="draw"?"#facc15":"#ff2e63",a=He.getRoom();n.innerHTML=`
    <div class="screen">
      ${Qt("Match Debrief",!1)}
      <div class="scroll-body">
        <div class="hero-card" style="text-align:center;border-color:${s};">
          <div style="font-size:36px;">${e.outcome==="win"?"🏆":e.outcome==="draw"?"🤝":"💥"}</div>
          <h2 style="margin:6px 0 2px;font-size:26px;color:${s};">${e.outcome.toUpperCase()}</h2>
          <div style="font-size:13px;color:#cbd5e1;">${q(e.config.title)}</div>
          ${e.config.mission?`<div style="font-size:26px;margin-top:6px;">${"⭐".repeat(e.mission_stars)}${"☆".repeat(3-e.mission_stars)}</div>`:""}
          <div style="margin-top:8px;"><span class="pill ${t.server_validated?"pill-emerald":"pill-gold"}">${t.server_validated?"✅ Server-Validated & Anti-Cheat Verified":"💾 Saved Locally (Offline Mode)"}</span></div>
        </div>
        <div class="card">
          <div class="grid-3">
            <div class="stat-box"><div class="stat-val">${e.kills}</div><div class="stat-lbl">Elims</div></div>
            <div class="stat-box"><div class="stat-val">${e.deaths}</div><div class="stat-lbl">Deaths</div></div>
            <div class="stat-box"><div class="stat-val">${t.accuracy}%</div><div class="stat-lbl">Accuracy</div></div>
            <div class="stat-box"><div class="stat-val">+${t.xp_earned}</div><div class="stat-lbl">XP</div></div>
            <div class="stat-box"><div class="stat-val" style="color:#6ee7b7;">+${t.coins_earned} PT</div><div class="stat-lbl">Match Reward</div></div>
            <div class="stat-box"><div class="stat-val" style="color:#7dd3fc;">+${t.diamonds_earned||0} 💎 / +${t.platinum_earned||0} P</div><div class="stat-lbl">Diamonds / Plat</div></div>
          </div>
        </div>
        ${e.opponents.length>0?`<div class="card">
                <div class="card-title">📊 Match Standings</div>
                ${e.opponents.map(r=>`<div class="row-between" style="padding:5px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                      <b>${q(r.username)}</b>
                      <span class="pill">${q(r.team.toUpperCase())} &bull; K:${r.kills} / D:${r.deaths}</span>
                    </div>`).join("")}
              </div>`:""}
        <div class="row" style="margin-bottom:10px;">
          ${a?`<button id="btn-room-rematch" class="btn btn-emerald" style="flex:1;">🔁 Vote Rematch (Room ${q(a.room_code)})</button>`:'<button id="btn-replay" class="btn btn-primary" style="flex:1;">🔁 Rematch</button>'}
          <button class="btn btn-ghost" data-nav="lobby" style="flex:1;">🏰 Return to Lobby</button>
        </div>
        ${Xt()}
      </div>
    </div>
  `,Wt(n,i.navigate),n.querySelector("#btn-replay")?.addEventListener("click",()=>i.launchMatch(e.config)),n.querySelector("#btn-room-rematch")?.addEventListener("click",()=>{He.voteRematch(),re("Rematch vote sent! Returning to Room Lobby..."),i.navigate("play")})}function My(n,e){let t="world",i=!1,s=[],a=[];const r=async()=>{const[o,c]=await Promise.all([k.fetchWorldLeaderboard(),k.fetchPublicSquads()]);i=o.live,s=o.rows,a=c,l()},l=()=>{const o=k.getProfile(),c=new Set(k.getState().friends.filter(h=>h.status==="accepted").map(h=>h.user_id)),d=t==="friends"?s.filter(h=>h.id===o.id||c.has(String(h.id))):t==="country"?s.filter(h=>String(h.country_code||"PK")===o.country_code):s;n.innerHTML=`
      <div class="screen">
        ${Qt("Standing & Leaderboards")}
        <div class="scroll-body">
          <div class="card" style="padding:10px 12px;">
            <div class="row-between">
              <span class="pill ${i?"pill-emerald":"pill-gold"}">${i?"☁️ Live Cloud Rankings":"📱 Local Player Data (Sign in for Live World Rankings)"}</span>
              <span class="pill">${q(o.rank_tier)} • ${o.rank_points} RP</span>
            </div>
          </div>

          <div class="tabs">
            <button class="tab ${t==="world"?"active":""}" data-lt="world">World</button>
            <button class="tab ${t==="friends"?"active":""}" data-lt="friends">Friends</button>
            <button class="tab ${t==="country"?"active":""}" data-lt="country">Country (${q(o.country_code)})</button>
            <button class="tab ${t==="squad"?"active":""}" data-lt="squad">Squads</button>
            <button class="tab ${t==="weekly"?"active":""}" data-lt="weekly">Weekly</button>
            <button class="tab ${t==="seasonal"?"active":""}" data-lt="seasonal">Season 1</button>
          </div>

          <div class="card">
            ${t==="squad"?a.length>0?a.map((h,f)=>`
                    <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                      <div><span class="pill pill-gold">#${f+1}</span> <b style="margin-left:6px;">[${q(h.tag)}] ${q(h.name)}</b><div style="font-size:10px;color:#94a3b8;">Members: ${h.member_count} • Wins: ${h.total_wins}</div></div>
                      <b style="color:#00f0ff;">${h.total_xp} XP</b>
                    </div>
                  `).join(""):'<div class="empty-state">No squads ranked yet. Create a Squad in the Squads hub!</div>':d.length>0?d.map((h,f)=>`
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row">
                      <span class="pill ${f===0?"pill-gold":""}">#${f+1}</span>
                      <span style="font-size:18px;">${er(String(h.avatar_id||"cyber_striker"))}</span>
                      <div>
                        <div style="font-weight:800;">${q(h.display_name||h.username)} ${h.squad_tag?`<span style="color:#facc15;font-size:11px;">[${q(h.squad_tag)}]</span>`:""}</div>
                        <div style="font-size:10px;color:#94a3b8;">${q(h.rank_tier)} • LV ${h.level} • ${h.wins}W • ${h.accuracy}% ACC • ${q(h.country_code||"PK")}</div>
                      </div>
                    </div>
                    <b style="color:#00f0ff;">${h.rank_points} RP</b>
                  </div>
                `).join(""):'<div class="empty-state">No players in this ranking filter yet.</div>'}
          </div>
          ${Xt()}
        </div>
        ${ei("lobby")}
      </div>
    `,Wt(n,e.navigate),n.querySelectorAll("[data-lt]").forEach(h=>h.addEventListener("click",()=>{t=h.getAttribute("data-lt"),l()}))};l(),r()}function Ey(n,e){let t=[];const i=async()=>{t=await k.fetchPublicSquads(),s()},s=()=>{const a=k.getProfile(),r=k.getState().mySquad;n.innerHTML=`
      <div class="screen">
        ${Qt("Squads & Clans")}
        <div class="scroll-body">
          ${r?`
              <div class="card card-neon">
                <div class="row-between">
                  <div>
                    <div style="font-size:18px;font-weight:900;color:#00f0ff;">[${q(r.tag)}] ${q(r.name)}</div>
                    <div style="font-size:11px;color:#94a3b8;">${q(r.description)}</div>
                  </div>
                  <button id="btn-leave-sq" class="btn btn-danger btn-sm">Leave</button>
                </div>
                <div class="grid-3" style="margin-top:10px;">
                  <div class="stat-box"><div class="stat-val">${r.total_xp}</div><div class="stat-lbl">Squad XP</div></div>
                  <div class="stat-box"><div class="stat-val">${r.total_wins}</div><div class="stat-lbl">Wins</div></div>
                  <div class="stat-box"><div class="stat-val">${r.member_count}</div><div class="stat-lbl">Members</div></div>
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
            ${t.length>0?t.map(l=>`
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div><b>[${q(l.tag)}] ${q(l.name)}</b><div style="font-size:10px;color:#94a3b8;">${l.total_xp} XP • ${l.total_wins} Wins • ${l.member_count} Members</div></div>
                    ${a.squad_id===l.id?'<span class="pill pill-emerald">Joined</span>':`<button class="btn btn-sm btn-emerald" data-join-sq="${l.id}">Join</button>`}
                  </div>
                `).join(""):'<div class="empty-state">No public squads yet. Be the first to found one!</div>'}
          </div>
          ${Xt()}
        </div>
        ${ei("lobby")}
      </div>
    `,Wt(n,e.navigate),n.querySelector("#form-create-sq")?.addEventListener("submit",async l=>{l.preventDefault();const o=await k.createSquad(n.querySelector("#sq-name").value,n.querySelector("#sq-tag").value,"shield_apex");re(o.ok?"Squad created!":o.error||"Error"),i()}),n.querySelector("#btn-leave-sq")?.addEventListener("click",async()=>{await k.leaveSquad(),re("Left squad"),i()}),n.querySelectorAll("[data-join-sq]").forEach(l=>l.addEventListener("click",async()=>{const o=t.find(d=>d.id===l.getAttribute("data-join-sq"));if(!o)return;const c=await k.joinSquad(o);re(c.ok?`Joined [${o.tag}] ${o.name}!`:c.error||"Error"),i()}))};s(),i()}function Ay(n,e){let t="friends",i=[];k.loadFriends().catch(()=>{});const s=()=>{const a=k.getState(),r=a.friends.filter(o=>o.status==="accepted"),l=a.friends.filter(o=>o.status==="pending_incoming");n.innerHTML=`
      <div class="screen">
        ${Qt("Friends & Invites")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="friends"?"active":""}" data-ft="friends">Friends (${r.length})</button>
            <button class="tab ${t==="requests"?"active":""}" data-ft="requests">Requests (${l.length})</button>
            <button class="tab ${t==="search"?"active":""}" data-ft="search">Find Player</button>
          </div>
          ${t==="friends"?r.length>0?r.map(o=>`<div class="card">
                    <div class="row-between">
                      <div><span class="status-dot ${o.online_status==="online"?"dot-online":"dot-offline"}"></span> <b>${q(o.username)}</b> <span style="font-size:11px;color:#94a3b8;">(${q(o.player_code)})</span></div>
                      <span class="pill">${q(o.online_status)}</span>
                    </div>
                    <div class="row wrap" style="margin-top:8px;">
                      <button class="btn btn-sm btn-primary" data-inv="${o.user_id}">⚔️ Invite Match</button>
                      <button class="btn btn-sm btn-ghost" data-rem="${o.friendship_id}">Remove</button>
                      <button class="btn btn-sm btn-danger" data-blk="${o.user_id}:${q(o.username)}">Block & Report</button>
                    </div>
                  </div>`).join(""):'<div class="card empty-state">No friends added yet. Search by username or Player ID (MS-XXXXXX).</div>':t==="requests"?l.length>0?l.map(o=>`<div class="card row-between"><div><b>${q(o.username)}</b> (${q(o.player_code)})</div><div class="row"><button class="btn btn-sm btn-emerald" data-acc="${o.friendship_id}">Accept</button><button class="btn btn-sm btn-danger" data-rej="${o.friendship_id}">Reject</button></div></div>`).join(""):'<div class="card empty-state">No incoming requests.</div>':`<div class="card card-neon">
                  <form id="form-fsearch" class="row">
                    <input class="input" id="fq" placeholder="Username or MS-XXXXXX" style="flex:1;" required />
                    <button type="submit" class="btn btn-primary">Search</button>
                  </form>
                  ${k.isSignedInCloud?"":'<div style="font-size:11px;color:#facc15;margin-top:8px;">Sign in with Google or Email to search & add online friends.</div>'}
                </div>
                ${i.map(o=>`<div class="card row-between"><div><b>${q(o.username)}</b> • ${q(o.player_code)} • LV ${o.level}</div><button class="btn btn-sm btn-emerald" data-add="${o.id}">➕ Add</button></div>`).join("")}`}
          ${Xt()}
        </div>
        ${ei("lobby")}
      </div>
    `,Wt(n,e.navigate),n.querySelectorAll("[data-ft]").forEach(o=>o.addEventListener("click",()=>{t=o.getAttribute("data-ft"),s()})),n.querySelector("#form-fsearch")?.addEventListener("submit",async o=>{o.preventDefault(),i=await k.searchPlayers(n.querySelector("#fq").value),i.length===0&&re("No players found."),s()}),n.querySelectorAll("[data-add]").forEach(o=>o.addEventListener("click",async()=>{const c=await k.sendFriendRequest(o.getAttribute("data-add")||"");re(c.ok?"Request sent!":c.error||""),s()})),n.querySelectorAll("[data-acc]").forEach(o=>o.addEventListener("click",async()=>{await k.respondFriendRequest(o.getAttribute("data-acc")||"",!0),s()})),n.querySelectorAll("[data-rej]").forEach(o=>o.addEventListener("click",async()=>{await k.respondFriendRequest(o.getAttribute("data-rej")||"",!1),s()})),n.querySelectorAll("[data-rem]").forEach(o=>o.addEventListener("click",async()=>{await k.removeFriend(o.getAttribute("data-rem")||""),s()})),n.querySelectorAll("[data-inv]").forEach(o=>o.addEventListener("click",async()=>{const c=He.getRoom();if(!c){re("Create a FFA or Team room in PLAY first!"),e.navigate("play");return}const d=await k.sendRoomInvite(c.id,o.getAttribute("data-inv")||"");re(d.ok?"Match invite sent!":d.error||"")})),n.querySelectorAll("[data-blk]").forEach(o=>o.addEventListener("click",async()=>{const[c,d]=(o.getAttribute("data-blk")||"").split(":");await k.blockPlayer(c),await k.reportPlayer(c,"unsportsmanlike",`Reported ${d}`),re(`${d} blocked & reported.`),s()}))};s()}function Ty(n,e){let t="stats";const i=()=>{const s=k.getProfile(),a=k.getState(),r=k.getActiveLoadout(),l=s.shots_fired>0?(s.shots_hit/s.shots_fired*100).toFixed(1):"0.0",o=(s.kills/Math.max(1,s.deaths)).toFixed(2);n.innerHTML=`
      <div class="screen">
        ${Qt("Commander Profile")}
        <div class="scroll-body">
          <div class="card card-neon">
            <div class="row-between">
              <div class="row">
                <div style="width:52px;height:52px;border-radius:14px;border:2px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:26px;">${er(s.avatar_id)}</div>
                <div>
                  <div style="font-weight:900;font-size:17px;">${q(s.display_name)}</div>
                  <div style="font-size:12px;color:#00f0ff;">${q(s.title)} • ${q(s.rank_tier)} (${s.rank_points} RP)</div>
                  <div style="font-size:11px;color:#94a3b8;">ID: <b>${q(s.player_code)}</b> • Squad: <b>${q(s.squad_name||"None")}</b></div>
                </div>
              </div>
              <span class="pill pill-gold">LV ${s.level}</span>
            </div>
          </div>

          ${s.is_guest?`<div class="card" style="border-color:#facc15;">
                  <div class="card-title">🔗 Link Guest Progress to Permanent Cloud Account</div>
                  <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">All your earned Coins (${s.coins}), XP (${s.xp}), Weapons, and Mission Stars will transfer automatically!</div>
                  <div class="row">
                    <button id="btn-link-google" class="btn btn-google btn-sm" style="flex:1;">🔵 Link Google</button>
                    <button class="btn btn-gold btn-sm" data-nav="settings" style="flex:1;">📧 Link Email</button>
                  </div>
                </div>`:""}

          <div class="tabs">
            <button class="tab ${t==="stats"?"active":""}" data-pt="stats">Stats & Gear</button>
            <button class="tab ${t==="history"?"active":""}" data-pt="history">Matches (${a.matches.length})</button>
            <button class="tab ${t==="edit"?"active":""}" data-pt="edit">Customize</button>
          </div>

          ${t==="stats"?`
                <div class="grid-3" style="margin-bottom:10px;">
                  <div class="stat-box"><div class="stat-val">${s.wins}</div><div class="stat-lbl">Wins</div></div>
                  <div class="stat-box"><div class="stat-val">${s.losses}</div><div class="stat-lbl">Losses</div></div>
                  <div class="stat-box"><div class="stat-val">${l}%</div><div class="stat-lbl">Accuracy</div></div>
                  <div class="stat-box"><div class="stat-val">${s.kills}</div><div class="stat-lbl">Kills</div></div>
                  <div class="stat-box"><div class="stat-val">${o}</div><div class="stat-lbl">K/D Ratio</div></div>
                  <div class="stat-box"><div class="stat-val">🔥 ${s.best_win_streak}</div><div class="stat-lbl">Best Streak</div></div>
                </div>
                <div class="card">
                  <div class="card-title">🔫 Favourite Active Weapons</div>
                  <div style="font-size:12px;color:#cbd5e1;">Primary: <b>${q(Jt(r.primary).name)}</b> • Secondary: <b>${q(Jt(r.secondary).name)}</b></div>
                </div>
              `:t==="history"?a.matches.length>0?a.matches.map(c=>`<div class="card">
                    <div class="row-between"><b style="color:${c.outcome==="win"?"#10b981":"#ff2e63"};">${c.outcome.toUpperCase()} • ${q(c.game_mode.toUpperCase())}</b><span class="pill">${c.server_validated?"Verified":"Local"}</span></div>
                    <div style="font-size:12px;color:#cbd5e1;margin:5px 0;">K/D: ${c.kills}/${c.deaths} • Acc: ${c.accuracy}% • +${c.xp_earned} XP • +${c.coins_earned}🪙</div>
                    <div class="row-between" style="font-size:10px;color:#94a3b8;"><span>${new Date(c.created_at).toLocaleString()}</span><button class="btn btn-sm btn-ghost" data-rep="${q(c.game_mode)}">🔁 Rematch</button></div>
                  </div>`).join(""):'<div class="card empty-state">No matches played yet.</div>':`<div class="card">
                  <form id="form-ep">
                    <div class="field"><label>Display Name</label><input class="input" id="ep-name" value="${q(s.display_name)}" maxlength="30" required /></div>
                    <div class="grid-2">
                      <div class="field"><label>Country Code</label><input class="input" id="ep-cc" value="${q(s.country_code)}" maxlength="3" /></div>
                      <div class="field"><label>Title</label><select class="select" id="ep-title">${Df.map(c=>`<option value="${q(c)}" ${s.title===c?"selected":""}>${q(c)}</option>`).join("")}</select></div>
                    </div>
                    <div class="field"><label>Badge</label><select class="select" id="ep-badge">${Uf.map(c=>`<option value="${c.id}" ${s.badge===c.id?"selected":""}>${c.icon} ${q(c.label)}</option>`).join("")}</select></div>
                    <div class="field"><label>Avatar</label><div class="grid-3">${Id.map(c=>`<button type="button" class="btn btn-sm ${s.avatar_id===c.id?"btn-primary":"btn-ghost"}" data-av="${c.id}">${c.emoji} ${q(c.label.split(" ")[0])}</button>`).join("")}</div></div>
                    <button type="submit" class="btn btn-primary btn-block">Save Profile</button>
                  </form>
                </div>`}
          ${Xt()}
        </div>
        ${ei("lobby")}
      </div>
    `,Wt(n,e.navigate),n.querySelectorAll("[data-pt]").forEach(c=>c.addEventListener("click",()=>{t=c.getAttribute("data-pt"),i()})),n.querySelector("#btn-link-google")?.addEventListener("click",async()=>{const c=await k.signInWithGoogle();re(c.ok?"Linking Google...":c.error||"")}),n.querySelectorAll("[data-av]").forEach(c=>c.addEventListener("click",async()=>{await k.updateProfile({avatar_id:c.getAttribute("data-av")||"cyber_striker"}),i()})),n.querySelector("#form-ep")?.addEventListener("submit",async c=>{c.preventDefault(),await k.updateProfile({display_name:n.querySelector("#ep-name").value.trim(),country_code:n.querySelector("#ep-cc").value.trim().toUpperCase()||"PK",title:n.querySelector("#ep-title").value,badge:n.querySelector("#ep-badge").value}),re("Profile updated!"),i()}),n.querySelectorAll("[data-rep]").forEach(c=>c.addEventListener("click",()=>e.launchMatch({mode:c.getAttribute("data-rep")||"solo",title:"Rematch"})))};i()}function Ry(n,e){let t="game",i=null;const s=()=>{const a=k.getSettings(),r=k.getProfile(),l=k.getState().blockedIds;n.innerHTML=`
      <div class="screen">
        ${Qt("Settings")}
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
                  Username: <b>@${q(r.username)}</b> &bull; Player ID: <b>${q(r.player_code)}</b><br/>
                  Email: <b>${q(r.email||"Not linked (Offline Guest)")}</b><br/>
                  Google Account: <b>${r.google_linked?"Linked ✓":"Not linked"}</b>
                </div>
                ${r.is_guest?`<form id="form-link-email" style="margin-bottom:10px;">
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
                <label class="row" style="font-size:12px;margin-bottom:10px;"><input type="checkbox" id="saf-parent" ${r.privacy_settings.safePlayParentalLock?"checked":""} /> Safe Play Mode (restrict public invites &amp; chat)</label>
                <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;">Blocked Players: <b>${l.length}</b></div>
                <div style="font-size:11px;color:#cbd5e1;line-height:1.5;">No physical home address is collected or exposed. All weapons are 100% fictional energy laser-tag equipment.</div>
              </div>
            `:t==="game"?`
              <div class="card card-neon">
                <div class="card-title">🎮 Graphics, Orientation, Controls &amp; Audio</div>
                <div class="grid-2">
                  <div class="field"><label>Graphics Preset</label><select class="select" id="g-gfx"><option value="low" ${a.graphics==="low"?"selected":""}>Low (Infinix Smart 9)</option><option value="medium" ${a.graphics==="medium"?"selected":""}>Medium</option><option value="high" ${a.graphics==="high"?"selected":""}>High</option><option value="ultra" ${a.graphics==="ultra"?"selected":""}>Ultra (3D Max)</option></select></div>
                  <div class="field"><label>Frame Rate</label><select class="select" id="g-fps"><option value="30" ${a.fpsLimit===30?"selected":""}>30 FPS</option><option value="60" ${a.fpsLimit===60?"selected":""}>60 FPS</option></select></div>
                  <div class="field"><label>Texture Quality</label><select class="select" id="g-tex"><option value="low" ${a.textureQuality==="low"?"selected":""}>Low</option><option value="medium" ${a.textureQuality==="medium"?"selected":""}>Medium</option><option value="high" ${a.textureQuality==="high"?"selected":""}>High</option></select></div>
                  <div class="field"><label>Shadow Quality</label><select class="select" id="g-shd"><option value="off" ${a.shadowQuality==="off"?"selected":""}>Off</option><option value="low" ${a.shadowQuality==="low"?"selected":""}>Low</option><option value="high" ${a.shadowQuality==="high"?"selected":""}>High</option></select></div>
                  <div class="field"><label>Effects Quality</label><select class="select" id="g-fx"><option value="low" ${a.effectsQuality==="low"?"selected":""}>Low</option><option value="medium" ${a.effectsQuality==="medium"?"selected":""}>Medium</option><option value="high" ${a.effectsQuality==="high"?"selected":""}>High</option></select></div>
                  <div class="field"><label>Camera Quality</label><select class="select" id="g-cam"><option value="low" ${a.cameraQuality==="low"?"selected":""}>Low (540p Sharp)</option><option value="medium" ${a.cameraQuality==="medium"?"selected":""}>Medium (720p HD)</option><option value="high" ${a.cameraQuality==="high"?"selected":""}>High (1080p Full HD)</option></select></div>
                  <div class="field"><label>Orientation Mode</label><select class="select" id="g-orient"><option value="auto_rotate" ${a.orientationMode==="auto_rotate"?"selected":""}>Auto Rotate</option><option value="landscape_lock" ${a.orientationMode==="landscape_lock"?"selected":""}>Landscape Lock</option><option value="portrait_menu" ${a.orientationMode==="portrait_menu"?"selected":""}>Portrait Menu</option></select></div>
                  <div class="field"><label>HUD Layout</label><select class="select" id="g-hudl"><option value="standard" ${a.hudLayout==="standard"?"selected":""}>Standard</option><option value="compact" ${a.hudLayout==="compact"?"selected":""}>Compact</option><option value="claw" ${a.hudLayout==="claw"?"selected":""}>4-Finger Claw</option></select></div>
                  <div class="field"><label>Crosshair</label><select class="select" id="g-xh"><option value="tactical_cross" ${a.crosshairStyle==="tactical_cross"?"selected":""}>Tactical Cross</option><option value="cyber_dot" ${a.crosshairStyle==="cyber_dot"?"selected":""}>Cyber Dot</option><option value="ring_pulse" ${a.crosshairStyle==="ring_pulse"?"selected":""}>Ring Pulse</option><option value="chevron" ${a.crosshairStyle==="chevron"?"selected":""}>Chevron</option></select></div>
                  <div class="field"><label>Colorblind Mode</label><select class="select" id="g-cb"><option value="default" ${a.colorblindMode==="default"?"selected":""}>Default</option><option value="protanopia" ${a.colorblindMode==="protanopia"?"selected":""}>Protanopia</option><option value="deuteranopia" ${a.colorblindMode==="deuteranopia"?"selected":""}>Deuteranopia</option><option value="tritanopia" ${a.colorblindMode==="tritanopia"?"selected":""}>Tritanopia</option></select></div>
                  <div class="field"><label>Voice Chat</label><select class="select" id="g-vc"><option value="muted" ${a.voiceChatMode==="muted"?"selected":""}>Muted (No Mic Needed)</option><option value="ptt" ${a.voiceChatMode==="ptt"?"selected":""}>Push-to-Talk Ready</option><option value="open" ${a.voiceChatMode==="open"?"selected":""}>Squad Open Ready</option></select></div>
                  <div class="field"><label>Language</label><select class="select" id="g-lang"><option value="en" ${a.language==="en"?"selected":""}>English</option><option value="ur" ${a.language==="ur"?"selected":""}>اردو</option><option value="ar" ${a.language==="ar"?"selected":""}>العربية</option><option value="es" ${a.language==="es"?"selected":""}>Español</option></select></div>
                </div>
                <div class="field"><label>Resolution Scale (${Math.round(a.resolutionScale*100)}%)</label><input type="range" id="g-res" min="0.6" max="1" step="0.05" value="${a.resolutionScale}" style="width:100%;" /></div>
                <div class="field"><label>Camera Sensitivity (${a.cameraSensitivity.toFixed(1)}x)</label><input type="range" id="g-csens" min="0.4" max="2.5" step="0.1" value="${a.cameraSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>Aim Sensitivity (${a.aimSensitivity.toFixed(1)}x)</label><input type="range" id="g-asens" min="0.4" max="2.5" step="0.1" value="${a.aimSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>ADS Sensitivity (${a.adsSensitivity.toFixed(1)}x)</label><input type="range" id="g-adssens" min="0.3" max="2.0" step="0.1" value="${a.adsSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>HUD Opacity (${Math.round(a.hudOpacity*100)}%)</label><input type="range" id="g-hud" min="0.4" max="1" step="0.05" value="${a.hudOpacity}" style="width:100%;" /></div>
                <div class="card" style="background:rgba(6,11,24,0.75);margin:8px 0;">
                  <div class="row-between" style="margin-bottom:6px;">
                    <b style="font-size:12px;color:#00f0ff;">🔊 Audio Mixer (Spatial SFX • Independent Music)</b>
                    <button type="button" id="btn-mute-all" class="btn btn-sm ${a.masterVolume===0?"btn-danger":"btn-ghost"}" style="min-height:28px;">${a.masterVolume===0?"🔇 Unmute All":"🔊 Mute All"}</button>
                  </div>
                  <div class="field"><label>Master Volume (${Math.round(a.masterVolume*100)}%)</label><input type="range" id="g-vol" min="0" max="1" step="0.05" value="${a.masterVolume}" style="width:100%;" /></div>
                  <div class="field"><label>Weapon &amp; Combat Effects (${Math.round(a.sfxVolume*100)}%)</label><input type="range" id="g-sfx" min="0" max="1" step="0.05" value="${a.sfxVolume}" style="width:100%;" /></div>
                  <div class="field"><label>Music &amp; Ambience (${Math.round(a.musicVolume*100)}%)</label><input type="range" id="g-mus" min="0" max="1" step="0.05" value="${a.musicVolume}" style="width:100%;" /></div>
                  <div class="field" style="margin-bottom:0;"><label>Voice Volume (${Math.round((a.voiceVolume??.85)*100)}%)</label><input type="range" id="g-vvol" min="0" max="1" step="0.05" value="${a.voiceVolume??.85}" style="width:100%;" /></div>
                </div>
                <div class="row wrap" style="font-size:12px;">
                  <label class="row"><input type="checkbox" id="g-gyro" ${a.gyroEnabled?"checked":""} /> Gyroscope Aim</label>
                  <label class="row"><input type="checkbox" id="g-dynres" ${a.dynamicResolution?"checked":""} /> Dynamic Res</label>
                  <label class="row"><input type="checkbox" id="g-vib" ${a.hapticsEnabled?"checked":""} /> Vibration</label>
                  <label class="row"><input type="checkbox" id="g-rot" ${a.autoRotation?"checked":""} /> Auto-Rotation</label>
                  <label class="row"><input type="checkbox" id="g-lh" ${a.leftHanded?"checked":""} /> Left-Handed</label>
                  <label class="row"><input type="checkbox" id="g-batt" ${a.batterySaver?"checked":""} /> Battery Saver</label>
                </div>
                <div class="grid-2" style="margin-top:10px;">
                  <button class="btn btn-ghost btn-sm" data-nav="compatibility">📱 AR Calibration</button>
                  <button id="btn-net-diag" class="btn btn-primary btn-sm">📡 Network Test</button>
                </div>
                ${i?`<div class="card" style="margin-top:10px;background:rgba(6,11,24,0.85);font-size:11px;">
                        <b>Live Network Diagnostics:</b><br/>
                        Cloud Server: <b style="color:${i.cloudReachable?"#10b981":"#ff2e63"};">${i.cloudReachable?"REACHABLE ✓":"OFFLINE / UNREACHABLE"}</b> &bull; RTT: <b>${i.latencyMs} ms</b><br/>
                        Local Wi-Fi IP: <b>${q(i.localIp)}</b> &bull; Device Online: <b>${i.online?"Yes":"No"}</b>
                      </div>`:""}
              </div>
            `:t==="alerts"?`
              <div class="card">
                <div class="card-title">🔔 Notification Alerts</div>
                <div style="display:flex;flex-direction:column;gap:10px;font-size:13px;">
                  <label class="row"><input type="checkbox" id="al-inv" ${r.alert_settings.matchInvites?"checked":""} /> Match Invitations</label>
                  <label class="row"><input type="checkbox" id="al-fr" ${r.alert_settings.friendRequests?"checked":""} /> Friend Requests</label>
                  <label class="row"><input type="checkbox" id="al-day" ${r.alert_settings.dailyRewards?"checked":""} /> Daily Rewards</label>
                  <label class="row"><input type="checkbox" id="al-mis" ${r.alert_settings.missionReminders?"checked":""} /> Mission Reminders</label>
                  <label class="row"><input type="checkbox" id="al-sq" ${r.alert_settings.squadAlerts?"checked":""} /> Squad Notifications</label>
                  <label class="row"><input type="checkbox" id="al-ev" ${r.alert_settings.events?"checked":""} /> Special Events</label>
                </div>
              </div>
            `:`
              <div class="card">
                <div class="card-title">🔒 Privacy &amp; Data Controls</div>
                <div class="field">
                  <label>Profile Visibility</label>
                  <select class="select" id="pr-vis">
                    <option value="public" ${r.privacy_settings.profileVisibility==="public"?"selected":""}>Public</option>
                    <option value="friends" ${r.privacy_settings.profileVisibility==="friends"?"selected":""}>Friends Only</option>
                    <option value="private" ${r.privacy_settings.profileVisibility==="private"?"selected":""}>Private</option>
                  </select>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;margin-bottom:12px;">
                  <label class="row"><input type="checkbox" id="pr-onl" ${r.privacy_settings.showOnline?"checked":""} /> Show Online Status</label>
                  <label class="row"><input type="checkbox" id="pr-fr" ${r.privacy_settings.allowFriendRequests?"checked":""} /> Allow Friend Requests</label>
                  <label class="row"><input type="checkbox" id="pr-mh" ${r.privacy_settings.showMatchHistory?"checked":""} /> Show Match History</label>
                </div>
                <button id="btn-clr-cache" class="btn btn-ghost btn-sm btn-block">🧹 Clear Local Cache</button>
              </div>
            `}
          ${Xt()}
        </div>
        ${ei("lobby")}
      </div>
    `,Wt(n,e.navigate),n.querySelectorAll("[data-sc]").forEach(o=>o.addEventListener("click",()=>{t=o.getAttribute("data-sc"),s()})),n.querySelector("#form-link-email")?.addEventListener("submit",async o=>{o.preventDefault();const c=await k.linkGuestWithEmail(n.querySelector("#le-email").value,n.querySelector("#le-pass").value);re(c.ok?c.message||"Account linked!":c.error||"Error")}),n.querySelector("#btn-set-google")?.addEventListener("click",async()=>{const o=await k.signInWithGoogle();re(o.ok?"Opening Google...":o.error||"")}),n.querySelector("#form-chpass")?.addEventListener("submit",async o=>{o.preventDefault();const c=await k.updatePassword(n.querySelector("#np-pass").value);re(c.ok?"Password updated!":c.error||"Error")}),n.querySelector("#form-chemail")?.addEventListener("submit",async o=>{o.preventDefault();const c=await k.updateEmail(n.querySelector("#ne-email").value);re(c.ok?c.message||"Verification sent!":c.error||"Error")}),n.querySelector("#btn-revoke-all")?.addEventListener("click",async()=>{if(!window.confirm("Sign out of all active devices and revoke all cloud sessions?"))return;const o=await k.revokeAllSessions();re(o.ok?"All sessions revoked.":o.error||"Error"),e.navigate("auth")}),n.querySelector("#btn-s-logout")?.addEventListener("click",async()=>{await k.signOut(),re("Logged out."),e.navigate("auth")}),n.querySelector("#btn-s-delete")?.addEventListener("click",async()=>{if(!window.confirm("Delete your Mobeen Strike AR profile & game data permanently?"))return;const o=await k.deleteAccount();re(o.ok?"Profile deleted.":o.error||"Error"),o.ok&&e.navigate("auth")}),n.querySelector("#btn-mute-all")?.addEventListener("click",()=>{const c=k.getSettings().masterVolume===0?.85:0,d=k.updateSettings({masterVolume:c});Je.configure(d.masterVolume,d.sfxVolume,d.musicVolume,d.voiceVolume),re(c===0?"All Audio Muted":"Audio Unmuted"),s()}),n.querySelectorAll("#g-gfx,#g-fps,#g-tex,#g-shd,#g-fx,#g-cam,#g-orient,#g-hudl,#g-xh,#g-cb,#g-vc,#g-lang,#g-res,#g-csens,#g-asens,#g-adssens,#g-hud,#g-vol,#g-sfx,#g-mus,#g-vvol,#g-gyro,#g-dynres,#g-vib,#g-rot,#g-lh,#g-batt").forEach(o=>o.addEventListener("change",()=>{const c=k.updateSettings({graphics:n.querySelector("#g-gfx").value,fpsLimit:Number(n.querySelector("#g-fps").value),textureQuality:n.querySelector("#g-tex").value,shadowQuality:n.querySelector("#g-shd").value,effectsQuality:n.querySelector("#g-fx").value,cameraQuality:n.querySelector("#g-cam").value,orientationMode:n.querySelector("#g-orient").value,hudLayout:n.querySelector("#g-hudl").value,crosshairStyle:n.querySelector("#g-xh").value,colorblindMode:n.querySelector("#g-cb").value,voiceChatMode:n.querySelector("#g-vc").value,language:n.querySelector("#g-lang").value,resolutionScale:Number(n.querySelector("#g-res").value),cameraSensitivity:Number(n.querySelector("#g-csens").value),aimSensitivity:Number(n.querySelector("#g-asens").value),adsSensitivity:Number(n.querySelector("#g-adssens").value),hudOpacity:Number(n.querySelector("#g-hud").value),masterVolume:Number(n.querySelector("#g-vol").value),sfxVolume:Number(n.querySelector("#g-sfx").value),musicVolume:Number(n.querySelector("#g-mus").value),voiceVolume:Number(n.querySelector("#g-vvol").value),gyroEnabled:n.querySelector("#g-gyro").checked,dynamicResolution:n.querySelector("#g-dynres").checked,hapticsEnabled:n.querySelector("#g-vib").checked,autoRotation:n.querySelector("#g-rot").checked,leftHanded:n.querySelector("#g-lh").checked,batterySaver:n.querySelector("#g-batt").checked});Je.configure(c.masterVolume,c.sfxVolume,c.musicVolume,c.voiceVolume),Ne.setCameraQuality(c.cameraQuality),Ne.setOrientationMode(c.orientationMode),re("Game settings saved!"),s()})),n.querySelector("#btn-net-diag")?.addEventListener("click",async()=>{re("Testing cloud & LAN connectivity..."),i=await k.runNetworkDiagnostics(),s()}),n.querySelectorAll("#al-inv,#al-fr,#al-day,#al-mis,#al-sq,#al-ev").forEach(o=>o.addEventListener("change",async()=>{await k.updateProfile({alert_settings:{matchInvites:n.querySelector("#al-inv").checked,friendRequests:n.querySelector("#al-fr").checked,dailyRewards:n.querySelector("#al-day").checked,missionReminders:n.querySelector("#al-mis").checked,squadAlerts:n.querySelector("#al-sq").checked,events:n.querySelector("#al-ev").checked}}),re("Alert preferences saved!")})),n.querySelector("#saf-parent")?.addEventListener("change",async o=>{await k.updateProfile({privacy_settings:{...r.privacy_settings,safePlayParentalLock:o.target.checked}}),re("Safety control updated!")}),n.querySelectorAll("#pr-vis,#pr-onl,#pr-fr,#pr-mh").forEach(o=>o.addEventListener("change",async()=>{await k.updateProfile({privacy_settings:{...r.privacy_settings,profileVisibility:n.querySelector("#pr-vis").value,showOnline:n.querySelector("#pr-onl").checked,allowFriendRequests:n.querySelector("#pr-fr").checked,showMatchHistory:n.querySelector("#pr-mh").checked}}),re("Privacy settings saved!")})),n.querySelector("#btn-clr-cache")?.addEventListener("click",()=>{k.clearAllCache(),re("Cache cleared."),s()})};s()}const Mt=document.getElementById("app");let ft="splash",Hs=null,Ui=null,qo=null,Wo=null,Zi="",hd=!1;function jo(){Hs&&(Hs.stop(!0),Hs=null),Ui&&(Ui(),Ui=null)}const Pt={navigate(n){jo(),ft=n,li()},launchMatch(n){jo(),ft="battle",Hs=vy(Mt,n,async e=>{Hs=null,qo=e,Wo=await k.submitMatchResult({room_id:e.config.room?.id||null,game_mode:e.config.mode,is_multiplayer:!!e.config.room,is_ranked:!!e.config.isRanked,ar_mode:e.ar_mode,duration_seconds:e.duration_seconds,outcome:e.outcome,kills:e.kills,deaths:e.deaths,shots_fired:e.shots_fired,shots_hit:e.shots_hit,precision_hits:e.precision_hits,damage_dealt:e.damage_dealt,mission_id:e.config.mission?.id||null,mission_stars:e.mission_stars,waves_cleared:e.waves_cleared,boss_defeated:e.boss_defeated,opponents:e.opponents}),ft="results",li()})},refresh(){li()}};function Cy(){k.isPasswordRecoveryActive?ft="reset_password":k.emailConfirmationStatus.active?ft="email_confirm":k.getProfile()?ft=Zi?"play":"lobby":ft="auth",li()}function li(){switch(jo(),ft!=="splash"&&ft!=="auth"&&ft!=="email_confirm"&&ft!=="reset_password"&&!k.getProfile()&&(ft="auth"),ft){case"splash":Ui=_y(Mt,()=>Cy());break;case"auth":yy(Mt,Pt,Zi);break;case"email_confirm":by(Mt,Pt);break;case"reset_password":xy(Mt,Pt);break;case"lobby":Ui=ud(Mt,Pt);break;case"play":{const n=Zi;Zi="",Ui=wy(Mt,Pt,n);break}case"army":Ui=fy(Mt,Pt);break;case"factory":Ui=py(Mt,Pt);break;case"store":my(Mt,Pt);break;case"battlepass":gy(Mt,Pt);break;case"standing":My(Mt,Pt);break;case"squads":Ey(Mt,Pt);break;case"friends":Ay(Mt,Pt);break;case"profile":Ty(Mt,Pt);break;case"settings":Ry(Mt,Pt);break;case"compatibility":yu(Mt,Pt);break;case"notifications":_u(Mt,Pt);break;case"results":qo&&Wo?Sy(Mt,qo,Wo,Pt):(ft="lobby",Ui=ud(Mt,Pt));break}}async function Py(){const n=k.getSettings();Je.configure(n.masterVolume,n.sfxVolume,n.musicVolume),Ne.setOrientationMode(n.orientationMode||"auto_rotate");try{const e=window.location.pathname||"/",t=new URLSearchParams(window.location.search),i=t.get("join")||(e.startsWith("/room/")?e.split("/")[2]:null);i&&i.trim().length>=4&&(Zi=i.trim().toUpperCase()),(e.startsWith("/auth/")||t.get("type")==="recovery"||t.get("type")==="signup"||t.get("token_hash")||t.get("code")||window.location.hash.includes("type=recovery")||window.location.hash.includes("access_token=")||t.get("error_description"))&&await k.handleOAuthCallbackUrl(window.location.href)}catch{}Ne.onRoomInvite(e=>{Zi=e.trim().toUpperCase(),re(`Room Invite received: ${Zi}`),k.getProfile()?(ft="play",li()):ft==="auth"&&li()}),ft=k.isPasswordRecoveryActive?"reset_password":k.emailConfirmationStatus.active?"email_confirm":"splash",li(),await k.restoreSession(),hd=!0,k.isPasswordRecoveryActive&&ft!=="reset_password"?(ft="reset_password",li()):k.emailConfirmationStatus.active&&ft!=="email_confirm"&&(ft="email_confirm",li()),k.subscribe(()=>{if(k.isPasswordRecoveryActive&&ft!=="reset_password"){ft="reset_password",li();return}if(k.emailConfirmationStatus.active&&ft!=="email_confirm"){ft="email_confirm",li();return}hd&&ft==="auth"&&k.getProfile()&&(re("Signed in successfully!"),ft=Zi?"play":"lobby",li())})}Py();export{Nu as g};
