var _u=Object.defineProperty;var yu=(n,e,t)=>e in n?_u(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var U=(n,e,t)=>yu(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();class bu{constructor(){U(this,"ctx",null);U(this,"masterVolume",.8);U(this,"sfxVolume",.85);U(this,"musicVolume",.35);U(this,"musicTimer",null);U(this,"musicStep",0)}configure(e,t,i){this.masterVolume=Math.max(0,Math.min(1,e)),this.sfxVolume=Math.max(0,Math.min(1,t)),this.musicVolume=Math.max(0,Math.min(1,i))}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}gain(){return this.masterVolume*this.sfxVolume}connectOutput(e,t,i=0){if(typeof e.createStereoPanner=="function"&&Math.abs(i)>.02){const s=e.createStereoPanner();s.pan.setValueAtTime(Math.max(-1,Math.min(1,i)),e.currentTime),t.connect(s),s.connect(e.destination)}else t.connect(e.destination)}playNoiseBurst(e,t,i,s=0,a=0){const r=this.ensureContext(),o=this.gain()*i;if(!r||o<=.005)return;const l=r.currentTime+a,c=Math.max(256,Math.floor(r.sampleRate*e)),u=r.createBuffer(1,c,r.sampleRate),h=u.getChannelData(0);for(let v=0;v<c;v++)h[v]=(Math.random()*2-1)*Math.exp(-v/(c*.38));const d=r.createBufferSource();d.buffer=u;const f=r.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(t,l),f.Q.setValueAtTime(1.2,l);const p=r.createGain();p.gain.setValueAtTime(o,l),p.gain.exponentialRampToValueAtTime(8e-4,l+e),d.connect(f),f.connect(p),this.connectOutput(r,p,s),d.start(l),d.stop(l+e+.01)}playWeaponFire(e,t=0){const i=this.ensureContext(),s=this.gain();if(!i||s<=.01)return;const a=i.currentTime,r=i.createOscillator(),o=i.createGain();switch(r.connect(o),this.connectOutput(i,o,t),e){case"pistol":r.type="triangle",r.frequency.setValueAtTime(520,a),r.frequency.exponentialRampToValueAtTime(110,a+.085),o.gain.setValueAtTime(.28*s,a),o.gain.exponentialRampToValueAtTime(.001,a+.095),r.start(a),r.stop(a+.1),this.playNoiseBurst(.08,1650,.32,t);break;case"rifle":r.type="sawtooth",r.frequency.setValueAtTime(340,a),r.frequency.exponentialRampToValueAtTime(78,a+.11),o.gain.setValueAtTime(.26*s,a),o.gain.exponentialRampToValueAtTime(.001,a+.12),r.start(a),r.stop(a+.13),this.playNoiseBurst(.11,1300,.38,t);break;case"smg":r.type="square",r.frequency.setValueAtTime(640,a),r.frequency.exponentialRampToValueAtTime(190,a+.055),o.gain.setValueAtTime(.16*s,a),o.gain.exponentialRampToValueAtTime(.001,a+.06),r.start(a),r.stop(a+.065),this.playNoiseBurst(.055,2200,.25,t);break;case"shotgun":r.type="sawtooth",r.frequency.setValueAtTime(210,a),r.frequency.exponentialRampToValueAtTime(42,a+.24),o.gain.setValueAtTime(.42*s,a),o.gain.exponentialRampToValueAtTime(.001,a+.26),r.start(a),r.stop(a+.27),this.playNoiseBurst(.22,680,.55,t);break;case"sniper":r.type="sawtooth",r.frequency.setValueAtTime(480,a),r.frequency.exponentialRampToValueAtTime(65,a+.28),o.gain.setValueAtTime(.38*s,a),o.gain.exponentialRampToValueAtTime(.001,a+.3),r.start(a),r.stop(a+.31),this.playNoiseBurst(.25,1900,.48,t);break;case"cannon":r.type="sawtooth",r.frequency.setValueAtTime(160,a),r.frequency.exponentialRampToValueAtTime(36,a+.34),o.gain.setValueAtTime(.45*s,a),o.gain.exponentialRampToValueAtTime(.001,a+.36),r.start(a),r.stop(a+.37),this.playNoiseBurst(.3,520,.58,t);break;case"dual":r.type="triangle",r.frequency.setValueAtTime(590,a),r.frequency.exponentialRampToValueAtTime(140,a+.075),o.gain.setValueAtTime(.22*s,a),o.gain.exponentialRampToValueAtTime(.001,a+.08),r.start(a),r.stop(a+.09),this.playNoiseBurst(.07,1850,.28,t);break}}playFootstep(e){this.playNoiseBurst(e?.075:.06,e?480:340,e?.16:.09)}playMagOut(){this.playNoiseBurst(.06,2600,.18)}playMagIn(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,s=e.createOscillator(),a=e.createGain();s.connect(a),a.connect(e.destination),s.type="triangle",s.frequency.setValueAtTime(240,i),s.frequency.exponentialRampToValueAtTime(480,i+.045),a.gain.setValueAtTime(.2*t,i),a.gain.exponentialRampToValueAtTime(.001,i+.055),s.start(i),s.stop(i+.06),this.playNoiseBurst(.05,1900,.22)}playBoltRack(){this.playNoiseBurst(.065,3200,.22,0,0),this.playNoiseBurst(.055,2500,.24,0,.085)}playHit(e,t=0){const i=this.ensureContext(),s=this.gain();if(!i||s<=.01)return;const a=i.currentTime,r=i.createOscillator(),o=i.createGain();r.connect(o),this.connectOutput(i,o,t),r.type="sine",r.frequency.setValueAtTime(e?1560:980,a),r.frequency.exponentialRampToValueAtTime(e?2200:1220,a+.07),o.gain.setValueAtTime(.22*s,a),o.gain.exponentialRampToValueAtTime(.001,a+.085),r.start(a),r.stop(a+.09)}playKill(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime;[520,780,1040].forEach((s,a)=>{const r=e.createOscillator(),o=e.createGain();r.connect(o),o.connect(e.destination),r.type="triangle",r.frequency.setValueAtTime(s,i+a*.055),o.gain.setValueAtTime(.18*t,i+a*.055),o.gain.exponentialRampToValueAtTime(.001,i+a*.055+.14),r.start(i+a*.055),r.stop(i+a*.055+.15)})}playReload(){this.playMagOut()}playAbility(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,s=e.createOscillator(),a=e.createGain();s.connect(a),a.connect(e.destination),s.type="sine",s.frequency.setValueAtTime(420,i),s.frequency.exponentialRampToValueAtTime(1280,i+.26),a.gain.setValueAtTime(.24*t,i),a.gain.exponentialRampToValueAtTime(.001,i+.3),s.start(i),s.stop(i+.32)}playDamage(e=0){const t=this.ensureContext(),i=this.gain();if(!t||i<=.01)return;const s=t.currentTime,a=t.createOscillator(),r=t.createGain();a.connect(r),this.connectOutput(t,r,e),a.type="sawtooth",a.frequency.setValueAtTime(160,s),a.frequency.exponentialRampToValueAtTime(70,s+.18),r.gain.setValueAtTime(.28*i,s),r.gain.exponentialRampToValueAtTime(.001,s+.2),a.start(s),a.stop(s+.21)}playUiClick(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,s=e.createOscillator(),a=e.createGain();s.connect(a),a.connect(e.destination),s.type="sine",s.frequency.setValueAtTime(720,i),s.frequency.exponentialRampToValueAtTime(980,i+.035),a.gain.setValueAtTime(.09*t,i),a.gain.exponentialRampToValueAtTime(.001,i+.045),s.start(i),s.stop(i+.05)}playStartupChord(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime;[130.81,196,261.63,329.63,523.25].forEach((s,a)=>{const r=e.createOscillator(),o=e.createGain();r.connect(o),o.connect(e.destination),r.type=a<2?"sawtooth":"triangle",r.frequency.setValueAtTime(s,i+a*.06),o.gain.setValueAtTime(.001,i+a*.06),o.gain.linearRampToValueAtTime(.09*t,i+a*.06+.14),o.gain.exponentialRampToValueAtTime(8e-4,i+a*.06+1.15),r.start(i+a*.06),r.stop(i+a*.06+1.2)})}startAmbientPulse(){if(this.musicTimer!==null)return;const e=[82.41,98,110,98,87.31,82.41];this.musicTimer=window.setInterval(()=>{const t=this.masterVolume*this.musicVolume;if(t<=.02||!this.ctx||this.ctx.state!=="running")return;const i=this.ctx.currentTime,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.connect(a),a.connect(this.ctx.destination),s.type="sine",s.frequency.setValueAtTime(e[this.musicStep%e.length],i),a.gain.setValueAtTime(.032*t,i),a.gain.exponentialRampToValueAtTime(5e-4,i+.72),s.start(i),s.stop(i+.75),this.musicStep++},950)}stopAmbientPulse(){this.musicTimer!==null&&(clearInterval(this.musicTimer),this.musicTimer=null)}}const ct=new bu,xu="modulepreload",wu=function(n,e){return new URL(n,e).href},wl={},os=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){const r=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=Promise.allSettled(t.map(c=>{if(c=wu(c,i),c in wl)return;wl[c]=!0;const u=c.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(!!i)for(let p=r.length-1;p>=0;p--){const v=r[p];if(v.href===c&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":xu,u||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((p,v)=>{f.addEventListener("load",p),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return s.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})},Su=n=>{let e;return n?e=n:typeof fetch>"u"?e=(...t)=>os(async()=>{const{default:i}=await Promise.resolve().then(()=>vs);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)};class $o extends Error{constructor(e,t="FunctionsError",i){super(e),this.name=t,this.context=i}}class Mu extends $o{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class Eu extends $o{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class Au extends $o{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var Fr;(function(n){n.Any="any",n.ApNortheast1="ap-northeast-1",n.ApNortheast2="ap-northeast-2",n.ApSouth1="ap-south-1",n.ApSoutheast1="ap-southeast-1",n.ApSoutheast2="ap-southeast-2",n.CaCentral1="ca-central-1",n.EuCentral1="eu-central-1",n.EuWest1="eu-west-1",n.EuWest2="eu-west-2",n.EuWest3="eu-west-3",n.SaEast1="sa-east-1",n.UsEast1="us-east-1",n.UsWest1="us-west-1",n.UsWest2="us-west-2"})(Fr||(Fr={}));var Tu=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function o(u){try{c(i.next(u))}catch(h){r(h)}}function l(u){try{c(i.throw(u))}catch(h){r(h)}}function c(u){u.done?a(u.value):s(u.value).then(o,l)}c((i=i.apply(n,e||[])).next())})};class Ru{constructor(e,{headers:t={},customFetch:i,region:s=Fr.Any}={}){this.url=e,this.headers=t,this.region=s,this.fetch=Su(i)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var i;return Tu(this,void 0,void 0,function*(){try{const{headers:s,method:a,body:r}=t;let o={},{region:l}=t;l||(l=this.region),l&&l!=="any"&&(o["x-region"]=l);let c;r&&(s&&!Object.prototype.hasOwnProperty.call(s,"Content-Type")||!s)&&(typeof Blob<"u"&&r instanceof Blob||r instanceof ArrayBuffer?(o["Content-Type"]="application/octet-stream",c=r):typeof r=="string"?(o["Content-Type"]="text/plain",c=r):typeof FormData<"u"&&r instanceof FormData?c=r:(o["Content-Type"]="application/json",c=JSON.stringify(r)));const u=yield this.fetch(`${this.url}/${e}`,{method:a||"POST",headers:Object.assign(Object.assign(Object.assign({},o),this.headers),s),body:c}).catch(p=>{throw new Mu(p)}),h=u.headers.get("x-relay-error");if(h&&h==="true")throw new Eu(u);if(!u.ok)throw new Au(u);let d=((i=u.headers.get("Content-Type"))!==null&&i!==void 0?i:"text/plain").split(";")[0].trim(),f;return d==="application/json"?f=yield u.json():d==="application/octet-stream"?f=yield u.blob():d==="text/event-stream"?f=u:d==="multipart/form-data"?f=yield u.formData():f=yield u.text(),{data:f,error:null}}catch(s){return{data:null,error:s}}})}}function Cu(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}function Pu(n){if(n.__esModule)return n;var e=n.default;if(typeof e=="function"){var t=function i(){return this instanceof i?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};t.prototype=e.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(n).forEach(function(i){var s=Object.getOwnPropertyDescriptor(n,i);Object.defineProperty(t,i,s.get?s:{enumerable:!0,get:function(){return n[i]}})}),t}var Tt={},Cn={},Pn={},Ln={},kn={},In={},Lu=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},ls=Lu();const ku=ls.fetch,rd=ls.fetch.bind(ls),od=ls.Headers,Iu=ls.Request,Du=ls.Response,vs=Object.freeze(Object.defineProperty({__proto__:null,Headers:od,Request:Iu,Response:Du,default:rd,fetch:ku},Symbol.toStringTag,{value:"Module"})),Uu=Pu(vs);var Zs={},Sl;function ld(){if(Sl)return Zs;Sl=1,Object.defineProperty(Zs,"__esModule",{value:!0});class n extends Error{constructor(t){super(t.message),this.name="PostgrestError",this.details=t.details,this.hint=t.hint,this.code=t.code}}return Zs.default=n,Zs}var Ml;function cd(){if(Ml)return In;Ml=1;var n=In&&In.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(In,"__esModule",{value:!0});const e=n(Uu),t=n(ld());class i{constructor(a){this.shouldThrowOnError=!1,this.method=a.method,this.url=a.url,this.headers=a.headers,this.schema=a.schema,this.body=a.body,this.shouldThrowOnError=a.shouldThrowOnError,this.signal=a.signal,this.isMaybeSingle=a.isMaybeSingle,a.fetch?this.fetch=a.fetch:typeof fetch>"u"?this.fetch=e.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(a,r){return this.headers=Object.assign({},this.headers),this.headers[a]=r,this}then(a,r){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),this.method!=="GET"&&this.method!=="HEAD"&&(this.headers["Content-Type"]="application/json");const o=this.fetch;let l=o(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async c=>{var u,h,d;let f=null,p=null,v=null,g=c.status,m=c.statusText;if(c.ok){if(this.method!=="HEAD"){const A=await c.text();A===""||(this.headers.Accept==="text/csv"||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?p=A:p=JSON.parse(A))}const S=(u=this.headers.Prefer)===null||u===void 0?void 0:u.match(/count=(exact|planned|estimated)/),w=(h=c.headers.get("content-range"))===null||h===void 0?void 0:h.split("/");S&&w&&w.length>1&&(v=parseInt(w[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(p)&&(p.length>1?(f={code:"PGRST116",details:`Results contain ${p.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},p=null,v=null,g=406,m="Not Acceptable"):p.length===1?p=p[0]:p=null)}else{const S=await c.text();try{f=JSON.parse(S),Array.isArray(f)&&c.status===404&&(p=[],f=null,g=200,m="OK")}catch{c.status===404&&S===""?(g=204,m="No Content"):f={message:S}}if(f&&this.isMaybeSingle&&(!((d=f?.details)===null||d===void 0)&&d.includes("0 rows"))&&(f=null,g=200,m="OK"),f&&this.shouldThrowOnError)throw new t.default(f)}return{error:f,data:p,count:v,status:g,statusText:m}});return this.shouldThrowOnError||(l=l.catch(c=>{var u,h,d;return{error:{message:`${(u=c?.name)!==null&&u!==void 0?u:"FetchError"}: ${c?.message}`,details:`${(h=c?.stack)!==null&&h!==void 0?h:""}`,hint:"",code:`${(d=c?.code)!==null&&d!==void 0?d:""}`},data:null,count:null,status:0,statusText:""}})),l.then(a,r)}returns(){return this}overrideTypes(){return this}}return In.default=i,In}var El;function dd(){if(El)return kn;El=1;var n=kn&&kn.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(kn,"__esModule",{value:!0});const e=n(cd());class t extends e.default{select(s){let a=!1;const r=(s??"*").split("").map(o=>/\s/.test(o)&&!a?"":(o==='"'&&(a=!a),o)).join("");return this.url.searchParams.set("select",r),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(s,{ascending:a=!0,nullsFirst:r,foreignTable:o,referencedTable:l=o}={}){const c=l?`${l}.order`:"order",u=this.url.searchParams.get(c);return this.url.searchParams.set(c,`${u?`${u},`:""}${s}.${a?"asc":"desc"}${r===void 0?"":r?".nullsfirst":".nullslast"}`),this}limit(s,{foreignTable:a,referencedTable:r=a}={}){const o=typeof r>"u"?"limit":`${r}.limit`;return this.url.searchParams.set(o,`${s}`),this}range(s,a,{foreignTable:r,referencedTable:o=r}={}){const l=typeof o>"u"?"offset":`${o}.offset`,c=typeof o>"u"?"limit":`${o}.limit`;return this.url.searchParams.set(l,`${s}`),this.url.searchParams.set(c,`${a-s+1}`),this}abortSignal(s){return this.signal=s,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return this.method==="GET"?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:s=!1,verbose:a=!1,settings:r=!1,buffers:o=!1,wal:l=!1,format:c="text"}={}){var u;const h=[s?"analyze":null,a?"verbose":null,r?"settings":null,o?"buffers":null,l?"wal":null].filter(Boolean).join("|"),d=(u=this.headers.Accept)!==null&&u!==void 0?u:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${c}; for="${d}"; options=${h};`,c==="json"?this:this}rollback(){var s;return((s=this.headers.Prefer)!==null&&s!==void 0?s:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}}return kn.default=t,kn}var Al;function Ho(){if(Al)return Ln;Al=1;var n=Ln&&Ln.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Ln,"__esModule",{value:!0});const e=n(dd());class t extends e.default{eq(s,a){return this.url.searchParams.append(s,`eq.${a}`),this}neq(s,a){return this.url.searchParams.append(s,`neq.${a}`),this}gt(s,a){return this.url.searchParams.append(s,`gt.${a}`),this}gte(s,a){return this.url.searchParams.append(s,`gte.${a}`),this}lt(s,a){return this.url.searchParams.append(s,`lt.${a}`),this}lte(s,a){return this.url.searchParams.append(s,`lte.${a}`),this}like(s,a){return this.url.searchParams.append(s,`like.${a}`),this}likeAllOf(s,a){return this.url.searchParams.append(s,`like(all).{${a.join(",")}}`),this}likeAnyOf(s,a){return this.url.searchParams.append(s,`like(any).{${a.join(",")}}`),this}ilike(s,a){return this.url.searchParams.append(s,`ilike.${a}`),this}ilikeAllOf(s,a){return this.url.searchParams.append(s,`ilike(all).{${a.join(",")}}`),this}ilikeAnyOf(s,a){return this.url.searchParams.append(s,`ilike(any).{${a.join(",")}}`),this}is(s,a){return this.url.searchParams.append(s,`is.${a}`),this}in(s,a){const r=Array.from(new Set(a)).map(o=>typeof o=="string"&&new RegExp("[,()]").test(o)?`"${o}"`:`${o}`).join(",");return this.url.searchParams.append(s,`in.(${r})`),this}contains(s,a){return typeof a=="string"?this.url.searchParams.append(s,`cs.${a}`):Array.isArray(a)?this.url.searchParams.append(s,`cs.{${a.join(",")}}`):this.url.searchParams.append(s,`cs.${JSON.stringify(a)}`),this}containedBy(s,a){return typeof a=="string"?this.url.searchParams.append(s,`cd.${a}`):Array.isArray(a)?this.url.searchParams.append(s,`cd.{${a.join(",")}}`):this.url.searchParams.append(s,`cd.${JSON.stringify(a)}`),this}rangeGt(s,a){return this.url.searchParams.append(s,`sr.${a}`),this}rangeGte(s,a){return this.url.searchParams.append(s,`nxl.${a}`),this}rangeLt(s,a){return this.url.searchParams.append(s,`sl.${a}`),this}rangeLte(s,a){return this.url.searchParams.append(s,`nxr.${a}`),this}rangeAdjacent(s,a){return this.url.searchParams.append(s,`adj.${a}`),this}overlaps(s,a){return typeof a=="string"?this.url.searchParams.append(s,`ov.${a}`):this.url.searchParams.append(s,`ov.{${a.join(",")}}`),this}textSearch(s,a,{config:r,type:o}={}){let l="";o==="plain"?l="pl":o==="phrase"?l="ph":o==="websearch"&&(l="w");const c=r===void 0?"":`(${r})`;return this.url.searchParams.append(s,`${l}fts${c}.${a}`),this}match(s){return Object.entries(s).forEach(([a,r])=>{this.url.searchParams.append(a,`eq.${r}`)}),this}not(s,a,r){return this.url.searchParams.append(s,`not.${a}.${r}`),this}or(s,{foreignTable:a,referencedTable:r=a}={}){const o=r?`${r}.or`:"or";return this.url.searchParams.append(o,`(${s})`),this}filter(s,a,r){return this.url.searchParams.append(s,`${a}.${r}`),this}}return Ln.default=t,Ln}var Tl;function ud(){if(Tl)return Pn;Tl=1;var n=Pn&&Pn.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Pn,"__esModule",{value:!0});const e=n(Ho());class t{constructor(s,{headers:a={},schema:r,fetch:o}){this.url=s,this.headers=a,this.schema=r,this.fetch=o}select(s,{head:a=!1,count:r}={}){const o=a?"HEAD":"GET";let l=!1;const c=(s??"*").split("").map(u=>/\s/.test(u)&&!l?"":(u==='"'&&(l=!l),u)).join("");return this.url.searchParams.set("select",c),r&&(this.headers.Prefer=`count=${r}`),new e.default({method:o,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(s,{count:a,defaultToNull:r=!0}={}){const o="POST",l=[];if(this.headers.Prefer&&l.push(this.headers.Prefer),a&&l.push(`count=${a}`),r||l.push("missing=default"),this.headers.Prefer=l.join(","),Array.isArray(s)){const c=s.reduce((u,h)=>u.concat(Object.keys(h)),[]);if(c.length>0){const u=[...new Set(c)].map(h=>`"${h}"`);this.url.searchParams.set("columns",u.join(","))}}return new e.default({method:o,url:this.url,headers:this.headers,schema:this.schema,body:s,fetch:this.fetch,allowEmpty:!1})}upsert(s,{onConflict:a,ignoreDuplicates:r=!1,count:o,defaultToNull:l=!0}={}){const c="POST",u=[`resolution=${r?"ignore":"merge"}-duplicates`];if(a!==void 0&&this.url.searchParams.set("on_conflict",a),this.headers.Prefer&&u.push(this.headers.Prefer),o&&u.push(`count=${o}`),l||u.push("missing=default"),this.headers.Prefer=u.join(","),Array.isArray(s)){const h=s.reduce((d,f)=>d.concat(Object.keys(f)),[]);if(h.length>0){const d=[...new Set(h)].map(f=>`"${f}"`);this.url.searchParams.set("columns",d.join(","))}}return new e.default({method:c,url:this.url,headers:this.headers,schema:this.schema,body:s,fetch:this.fetch,allowEmpty:!1})}update(s,{count:a}={}){const r="PATCH",o=[];return this.headers.Prefer&&o.push(this.headers.Prefer),a&&o.push(`count=${a}`),this.headers.Prefer=o.join(","),new e.default({method:r,url:this.url,headers:this.headers,schema:this.schema,body:s,fetch:this.fetch,allowEmpty:!1})}delete({count:s}={}){const a="DELETE",r=[];return s&&r.push(`count=${s}`),this.headers.Prefer&&r.unshift(this.headers.Prefer),this.headers.Prefer=r.join(","),new e.default({method:a,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}}return Pn.default=t,Pn}var Ms={},Es={},Rl;function Nu(){return Rl||(Rl=1,Object.defineProperty(Es,"__esModule",{value:!0}),Es.version=void 0,Es.version="0.0.0-automated"),Es}var Cl;function Ou(){if(Cl)return Ms;Cl=1,Object.defineProperty(Ms,"__esModule",{value:!0}),Ms.DEFAULT_HEADERS=void 0;const n=Nu();return Ms.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${n.version}`},Ms}var Pl;function Fu(){if(Pl)return Cn;Pl=1;var n=Cn&&Cn.__importDefault||function(a){return a&&a.__esModule?a:{default:a}};Object.defineProperty(Cn,"__esModule",{value:!0});const e=n(ud()),t=n(Ho()),i=Ou();class s{constructor(r,{headers:o={},schema:l,fetch:c}={}){this.url=r,this.headers=Object.assign(Object.assign({},i.DEFAULT_HEADERS),o),this.schemaName=l,this.fetch=c}from(r){const o=new URL(`${this.url}/${r}`);return new e.default(o,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(r){return new s(this.url,{headers:this.headers,schema:r,fetch:this.fetch})}rpc(r,o={},{head:l=!1,get:c=!1,count:u}={}){let h;const d=new URL(`${this.url}/rpc/${r}`);let f;l||c?(h=l?"HEAD":"GET",Object.entries(o).filter(([v,g])=>g!==void 0).map(([v,g])=>[v,Array.isArray(g)?`{${g.join(",")}}`:`${g}`]).forEach(([v,g])=>{d.searchParams.append(v,g)})):(h="POST",f=o);const p=Object.assign({},this.headers);return u&&(p.Prefer=`count=${u}`),new t.default({method:h,url:d,headers:p,schema:this.schemaName,body:f,fetch:this.fetch,allowEmpty:!1})}}return Cn.default=s,Cn}var Ll;function Bu(){if(Ll)return Tt;Ll=1;var n=Tt&&Tt.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(Tt,"__esModule",{value:!0}),Tt.PostgrestError=Tt.PostgrestBuilder=Tt.PostgrestTransformBuilder=Tt.PostgrestFilterBuilder=Tt.PostgrestQueryBuilder=Tt.PostgrestClient=void 0;const e=n(Fu());Tt.PostgrestClient=e.default;const t=n(ud());Tt.PostgrestQueryBuilder=t.default;const i=n(Ho());Tt.PostgrestFilterBuilder=i.default;const s=n(dd());Tt.PostgrestTransformBuilder=s.default;const a=n(cd());Tt.PostgrestBuilder=a.default;const r=n(ld());return Tt.PostgrestError=r.default,Tt.default={PostgrestClient:e.default,PostgrestQueryBuilder:t.default,PostgrestFilterBuilder:i.default,PostgrestTransformBuilder:s.default,PostgrestBuilder:a.default,PostgrestError:r.default},Tt}var zu=Bu();const $u=Cu(zu),{PostgrestClient:Hu,PostgrestQueryBuilder:wy,PostgrestFilterBuilder:Sy,PostgrestTransformBuilder:My,PostgrestBuilder:Ey,PostgrestError:Ay}=$u,Vu="2.11.2",Gu={"X-Client-Info":`realtime-js/${Vu}`},qu="1.0.0",hd=1e4,Wu=1e3;var is;(function(n){n[n.connecting=0]="connecting",n[n.open=1]="open",n[n.closing=2]="closing",n[n.closed=3]="closed"})(is||(is={}));var ii;(function(n){n.closed="closed",n.errored="errored",n.joined="joined",n.joining="joining",n.leaving="leaving"})(ii||(ii={}));var gi;(function(n){n.close="phx_close",n.error="phx_error",n.join="phx_join",n.reply="phx_reply",n.leave="phx_leave",n.access_token="access_token"})(gi||(gi={}));var Br;(function(n){n.websocket="websocket"})(Br||(Br={}));var vn;(function(n){n.Connecting="connecting",n.Open="open",n.Closing="closing",n.Closed="closed"})(vn||(vn={}));class ju{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{})}_binaryDecode(e){const t=new DataView(e),i=new TextDecoder;return this._decodeBroadcast(e,t,i)}_decodeBroadcast(e,t,i){const s=t.getUint8(1),a=t.getUint8(2);let r=this.HEADER_LENGTH+2;const o=i.decode(e.slice(r,r+s));r=r+s;const l=i.decode(e.slice(r,r+a));r=r+a;const c=JSON.parse(i.decode(e.slice(r,e.byteLength)));return{ref:null,topic:o,event:l,payload:c}}}class fd{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}}var mt;(function(n){n.abstime="abstime",n.bool="bool",n.date="date",n.daterange="daterange",n.float4="float4",n.float8="float8",n.int2="int2",n.int4="int4",n.int4range="int4range",n.int8="int8",n.int8range="int8range",n.json="json",n.jsonb="jsonb",n.money="money",n.numeric="numeric",n.oid="oid",n.reltime="reltime",n.text="text",n.time="time",n.timestamp="timestamp",n.timestamptz="timestamptz",n.timetz="timetz",n.tsrange="tsrange",n.tstzrange="tstzrange"})(mt||(mt={}));const kl=(n,e,t={})=>{var i;const s=(i=t.skipTypes)!==null&&i!==void 0?i:[];return Object.keys(e).reduce((a,r)=>(a[r]=Xu(r,n,e,s),a),{})},Xu=(n,e,t,i)=>{const s=e.find(o=>o.name===n),a=s?.type,r=t[n];return a&&!i.includes(a)?pd(a,r):zr(r)},pd=(n,e)=>{if(n.charAt(0)==="_"){const t=n.slice(1,n.length);return Zu(e,t)}switch(n){case mt.bool:return Yu(e);case mt.float4:case mt.float8:case mt.int2:case mt.int4:case mt.int8:case mt.numeric:case mt.oid:return Ku(e);case mt.json:case mt.jsonb:return Ju(e);case mt.timestamp:return Qu(e);case mt.abstime:case mt.date:case mt.daterange:case mt.int4range:case mt.int8range:case mt.money:case mt.reltime:case mt.text:case mt.time:case mt.timestamptz:case mt.timetz:case mt.tsrange:case mt.tstzrange:return zr(e);default:return zr(e)}},zr=n=>n,Yu=n=>{switch(n){case"t":return!0;case"f":return!1;default:return n}},Ku=n=>{if(typeof n=="string"){const e=parseFloat(n);if(!Number.isNaN(e))return e}return n},Ju=n=>{if(typeof n=="string")try{return JSON.parse(n)}catch(e){return console.log(`JSON parse error: ${e}`),n}return n},Zu=(n,e)=>{if(typeof n!="string")return n;const t=n.length-1,i=n[t];if(n[0]==="{"&&i==="}"){let a;const r=n.slice(1,t);try{a=JSON.parse("["+r+"]")}catch{a=r?r.split(","):[]}return a.map(o=>pd(e,o))}return n},Qu=n=>typeof n=="string"?n.replace(" ","T"):n,md=n=>{let e=n;return e=e.replace(/^ws/i,"http"),e=e.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),e.replace(/\/+$/,"")};class Qa{constructor(e,t,i={},s=hd){this.channel=e,this.event=t,this.payload=i,this.timeout=s,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var i;return this._hasReceived(e)&&t((i=this.receivedResp)===null||i===void 0?void 0:i.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);const e=t=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)};this.channel._on(this.refEvent,{},e),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter(i=>i.status===e).forEach(i=>i.callback(t))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}}var Il;(function(n){n.SYNC="sync",n.JOIN="join",n.LEAVE="leave"})(Il||(Il={}));class Us{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};const i=t?.events||{state:"presence_state",diff:"presence_diff"};this.channel._on(i.state,{},s=>{const{onJoin:a,onLeave:r,onSync:o}=this.caller;this.joinRef=this.channel._joinRef(),this.state=Us.syncState(this.state,s,a,r),this.pendingDiffs.forEach(l=>{this.state=Us.syncDiff(this.state,l,a,r)}),this.pendingDiffs=[],o()}),this.channel._on(i.diff,{},s=>{const{onJoin:a,onLeave:r,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=Us.syncDiff(this.state,s,a,r),o())}),this.onJoin((s,a,r)=>{this.channel._trigger("presence",{event:"join",key:s,currentPresences:a,newPresences:r})}),this.onLeave((s,a,r)=>{this.channel._trigger("presence",{event:"leave",key:s,currentPresences:a,leftPresences:r})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(e,t,i,s){const a=this.cloneDeep(e),r=this.transformState(t),o={},l={};return this.map(a,(c,u)=>{r[c]||(l[c]=u)}),this.map(r,(c,u)=>{const h=a[c];if(h){const d=u.map(g=>g.presence_ref),f=h.map(g=>g.presence_ref),p=u.filter(g=>f.indexOf(g.presence_ref)<0),v=h.filter(g=>d.indexOf(g.presence_ref)<0);p.length>0&&(o[c]=p),v.length>0&&(l[c]=v)}else o[c]=u}),this.syncDiff(a,{joins:o,leaves:l},i,s)}static syncDiff(e,t,i,s){const{joins:a,leaves:r}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return i||(i=()=>{}),s||(s=()=>{}),this.map(a,(o,l)=>{var c;const u=(c=e[o])!==null&&c!==void 0?c:[];if(e[o]=this.cloneDeep(l),u.length>0){const h=e[o].map(f=>f.presence_ref),d=u.filter(f=>h.indexOf(f.presence_ref)<0);e[o].unshift(...d)}i(o,u,l)}),this.map(r,(o,l)=>{let c=e[o];if(!c)return;const u=l.map(h=>h.presence_ref);c=c.filter(h=>u.indexOf(h.presence_ref)<0),e[o]=c,s(o,c,l),c.length===0&&delete e[o]}),e}static map(e,t){return Object.getOwnPropertyNames(e).map(i=>t(i,e[i]))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,i)=>{const s=e[i];return"metas"in s?t[i]=s.metas.map(a=>(a.presence_ref=a.phx_ref,delete a.phx_ref,delete a.phx_ref_prev,a)):t[i]=s,t},{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}}var Dl;(function(n){n.ALL="*",n.INSERT="INSERT",n.UPDATE="UPDATE",n.DELETE="DELETE"})(Dl||(Dl={}));var Ul;(function(n){n.BROADCAST="broadcast",n.PRESENCE="presence",n.POSTGRES_CHANGES="postgres_changes",n.SYSTEM="system"})(Ul||(Ul={}));var Ii;(function(n){n.SUBSCRIBED="SUBSCRIBED",n.TIMED_OUT="TIMED_OUT",n.CLOSED="CLOSED",n.CHANNEL_ERROR="CHANNEL_ERROR"})(Ii||(Ii={}));class Vo{constructor(e,t={config:{}},i){this.topic=e,this.params=t,this.socket=i,this.bindings={},this.state=ii.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new Qa(this,gi.join,this.params,this.timeout),this.rejoinTimer=new fd(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=ii.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(s=>s.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=ii.closed,this.socket._remove(this)}),this._onError(s=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,s),this.state=ii.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=ii.errored,this.rejoinTimer.scheduleTimeout())}),this._on(gi.reply,{},(s,a)=>{this._trigger(this._replyEventName(a),s)}),this.presence=new Us(this),this.broadcastEndpointURL=md(this.socket.endPoint)+"/api/broadcast",this.private=this.params.config.private||!1}subscribe(e,t=this.timeout){var i,s;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{const{config:{broadcast:a,presence:r,private:o}}=this.params;this._onError(u=>e?.(Ii.CHANNEL_ERROR,u)),this._onClose(()=>e?.(Ii.CLOSED));const l={},c={broadcast:a,presence:r,postgres_changes:(s=(i=this.bindings.postgres_changes)===null||i===void 0?void 0:i.map(u=>u.filter))!==null&&s!==void 0?s:[],private:o};this.socket.accessTokenValue&&(l.access_token=this.socket.accessTokenValue),this.updateJoinPayload(Object.assign({config:c},l)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",async({postgres_changes:u})=>{var h;if(this.socket.setAuth(),u===void 0){e?.(Ii.SUBSCRIBED);return}else{const d=this.bindings.postgres_changes,f=(h=d?.length)!==null&&h!==void 0?h:0,p=[];for(let v=0;v<f;v++){const g=d[v],{filter:{event:m,schema:b,table:S,filter:w}}=g,A=u&&u[v];if(A&&A.event===m&&A.schema===b&&A.table===S&&A.filter===w)p.push(Object.assign(Object.assign({},g),{id:A.id}));else{this.unsubscribe(),e?.(Ii.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=p,e&&e(Ii.SUBSCRIBED);return}}).receive("error",u=>{e?.(Ii.CHANNEL_ERROR,new Error(JSON.stringify(Object.values(u).join(", ")||"error")))}).receive("timeout",()=>{e?.(Ii.TIMED_OUT)})}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,i){return this._on(e,t,i)}async send(e,t={}){var i,s;if(!this._canPush()&&e.type==="broadcast"){const{event:a,payload:r}=e,l={method:"POST",headers:{Authorization:this.socket.accessTokenValue?`Bearer ${this.socket.accessTokenValue}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:a,payload:r,private:this.private}]})};try{const c=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(i=t.timeout)!==null&&i!==void 0?i:this.timeout);return await((s=c.body)===null||s===void 0?void 0:s.cancel()),c.ok?"ok":"error"}catch(c){return c.name==="AbortError"?"timed out":"error"}}else return new Promise(a=>{var r,o,l;const c=this._push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((l=(o=(r=this.params)===null||r===void 0?void 0:r.config)===null||o===void 0?void 0:o.broadcast)===null||l===void 0)&&l.ack)&&a("ok"),c.receive("ok",()=>a("ok")),c.receive("error",()=>a("error")),c.receive("timeout",()=>a("timed out"))})}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=ii.leaving;const t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(gi.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise(i=>{const s=new Qa(this,gi.leave,{},e);s.receive("ok",()=>{t(),i("ok")}).receive("timeout",()=>{t(),i("timed out")}).receive("error",()=>{i("error")}),s.send(),this._canPush()||s.trigger("ok",{})})}async _fetchWithTimeout(e,t,i){const s=new AbortController,a=setTimeout(()=>s.abort(),i),r=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:s.signal}));return clearTimeout(a),r}_push(e,t,i=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let s=new Qa(this,e,t,i);return this._canPush()?s.send():(s.startTimeout(),this.pushBuffer.push(s)),s}_onMessage(e,t,i){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,i){var s,a;const r=e.toLocaleLowerCase(),{close:o,error:l,leave:c,join:u}=gi;if(i&&[o,l,c,u].indexOf(r)>=0&&i!==this._joinRef())return;let d=this._onMessage(r,t,i);if(t&&!d)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(r)?(s=this.bindings.postgres_changes)===null||s===void 0||s.filter(f=>{var p,v,g;return((p=f.filter)===null||p===void 0?void 0:p.event)==="*"||((g=(v=f.filter)===null||v===void 0?void 0:v.event)===null||g===void 0?void 0:g.toLocaleLowerCase())===r}).map(f=>f.callback(d,i)):(a=this.bindings[r])===null||a===void 0||a.filter(f=>{var p,v,g,m,b,S;if(["broadcast","presence","postgres_changes"].includes(r))if("id"in f){const w=f.id,A=(p=f.filter)===null||p===void 0?void 0:p.event;return w&&((v=t.ids)===null||v===void 0?void 0:v.includes(w))&&(A==="*"||A?.toLocaleLowerCase()===((g=t.data)===null||g===void 0?void 0:g.type.toLocaleLowerCase()))}else{const w=(b=(m=f?.filter)===null||m===void 0?void 0:m.event)===null||b===void 0?void 0:b.toLocaleLowerCase();return w==="*"||w===((S=t?.event)===null||S===void 0?void 0:S.toLocaleLowerCase())}else return f.type.toLocaleLowerCase()===r}).map(f=>{if(typeof d=="object"&&"ids"in d){const p=d.data,{schema:v,table:g,commit_timestamp:m,type:b,errors:S}=p;d=Object.assign(Object.assign({},{schema:v,table:g,commit_timestamp:m,eventType:b,new:{},old:{},errors:S}),this._getPayloadRecords(p))}f.callback(d,i)})}_isClosed(){return this.state===ii.closed}_isJoined(){return this.state===ii.joined}_isJoining(){return this.state===ii.joining}_isLeaving(){return this.state===ii.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,i){const s=e.toLocaleLowerCase(),a={type:s,filter:t,callback:i};return this.bindings[s]?this.bindings[s].push(a):this.bindings[s]=[a],this}_off(e,t){const i=e.toLocaleLowerCase();return this.bindings[i]=this.bindings[i].filter(s=>{var a;return!(((a=s.type)===null||a===void 0?void 0:a.toLocaleLowerCase())===i&&Vo.isEqual(s.filter,t))}),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const i in e)if(e[i]!==t[i])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(gi.close,{},e)}_onError(e){this._on(gi.error,{},t=>e(t))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=ii.joining,this.joinPush.resend(e))}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=kl(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=kl(e.columns,e.old_record)),t}}const eh=()=>{},th=typeof WebSocket<"u",ih=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class nh{constructor(e,t){var i;this.accessTokenValue=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=Gu,this.params={},this.timeout=hd,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=eh,this.conn=null,this.sendBuffer=[],this.serializer=new ju,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.accessToken=null,this._resolveFetch=a=>{let r;return a?r=a:typeof fetch>"u"?r=(...o)=>os(async()=>{const{default:l}=await Promise.resolve().then(()=>vs);return{default:l}},void 0,import.meta.url).then(({default:l})=>l(...o)):r=fetch,(...o)=>r(...o)},this.endPoint=`${e}/${Br.websocket}`,this.httpEndpoint=md(e),t?.transport?this.transport=t.transport:this.transport=null,t?.params&&(this.params=t.params),t?.headers&&(this.headers=Object.assign(Object.assign({},this.headers),t.headers)),t?.timeout&&(this.timeout=t.timeout),t?.logger&&(this.logger=t.logger),t?.heartbeatIntervalMs&&(this.heartbeatIntervalMs=t.heartbeatIntervalMs);const s=(i=t?.params)===null||i===void 0?void 0:i.apikey;if(s&&(this.accessTokenValue=s,this.apiKey=s),this.reconnectAfterMs=t?.reconnectAfterMs?t.reconnectAfterMs:a=>[1e3,2e3,5e3,1e4][a-1]||1e4,this.encode=t?.encode?t.encode:(a,r)=>r(JSON.stringify(a)),this.decode=t?.decode?t.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new fd(async()=>{this.disconnect(),this.connect()},this.reconnectAfterMs),this.fetch=this._resolveFetch(t?.fetch),t?.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.worker=t?.worker||!1,this.workerUrl=t?.workerUrl}this.accessToken=t?.accessToken||null}connect(){if(!this.conn){if(this.transport){this.conn=new this.transport(this.endpointURL(),void 0,{headers:this.headers});return}if(th){this.conn=new WebSocket(this.endpointURL()),this.setupConnection();return}this.conn=new sh(this.endpointURL(),void 0,{close:()=>{this.conn=null}}),os(async()=>{const{default:e}=await import("./browser-QPszyvkT.js").then(t=>t.b);return{default:e}},[],import.meta.url).then(({default:e})=>{this.conn=new e(this.endpointURL(),void 0,{headers:this.headers}),this.setupConnection()})}}endpointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:qu}))}disconnect(e,t){this.conn&&(this.conn.onclose=function(){},e?this.conn.close(e,t??""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){const e=await Promise.all(this.channels.map(t=>t.unsubscribe()));return this.disconnect(),e}log(e,t,i){this.logger(e,t,i)}connectionState(){switch(this.conn&&this.conn.readyState){case is.connecting:return vn.Connecting;case is.open:return vn.Open;case is.closing:return vn.Closing;default:return vn.Closed}}isConnected(){return this.connectionState()===vn.Open}channel(e,t={config:{}}){const i=new Vo(`realtime:${e}`,t,this);return this.channels.push(i),i}push(e){const{topic:t,event:i,payload:s,ref:a}=e,r=()=>{this.encode(e,o=>{var l;(l=this.conn)===null||l===void 0||l.send(o)})};this.log("push",`${t} ${i} (${a})`,s),this.isConnected()?r():this.sendBuffer.push(r)}async setAuth(e=null){let t=e||this.accessToken&&await this.accessToken()||this.accessTokenValue;if(t){let i=null;try{i=JSON.parse(atob(t.split(".")[1]))}catch{}if(i&&i.exp&&!(Math.floor(Date.now()/1e3)-i.exp<0))return this.log("auth",`InvalidJWTToken: Invalid value for JWT claim "exp" with value ${i.exp}`),Promise.reject(`InvalidJWTToken: Invalid value for JWT claim "exp" with value ${i.exp}`);this.accessTokenValue=t,this.channels.forEach(s=>{t&&s.updateJoinPayload({access_token:t}),s.joinedOnce&&s._isJoined()&&s._push(gi.access_token,{access_token:t})})}}async sendHeartbeat(){var e;if(this.isConnected()){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),(e=this.conn)===null||e===void 0||e.close(Wu,"hearbeat timeout");return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth()}}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find(i=>i.topic===e&&(i._isJoined()||i._isJoining()));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter(t=>t._joinRef()!==e._joinRef())}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_onConnMessage(e){this.decode(e.data,t=>{let{topic:i,event:s,payload:a,ref:r}=t;r&&r===this.pendingHeartbeatRef&&(this.pendingHeartbeatRef=null),this.log("receive",`${a.status||""} ${i} ${s} ${r&&"("+r+")"||""}`,a),this.channels.filter(o=>o._isMember(i)).forEach(o=>o._trigger(s,a,r)),this.stateChangeCallbacks.message.forEach(o=>o(t))})}async _onConnOpen(){if(this.log("transport",`connected to ${this.endpointURL()}`),this.flushSendBuffer(),this.reconnectTimer.reset(),!this.worker)this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this.sendHeartbeat(),this.heartbeatIntervalMs);else{this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this.workerRef.terminate()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}this.stateChangeCallbacks.open.forEach(e=>e())}_onConnClose(e){this.log("transport","close",e),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach(t=>t(e))}_onConnError(e){this.log("transport",e.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach(t=>t(e))}_triggerChanError(){this.channels.forEach(e=>e._trigger(gi.error))}_appendParams(e,t){if(Object.keys(t).length===0)return e;const i=e.match(/\?/)?"&":"?",s=new URLSearchParams(t);return`${e}${i}${s}`}_workerObjectUrl(e){let t;if(e)t=e;else{const i=new Blob([ih],{type:"application/javascript"});t=URL.createObjectURL(i)}return t}}class sh{constructor(e,t,i){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=is.connecting,this.send=()=>{},this.url=null,this.url=e,this.close=i.close}}class Go extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}}function Ct(n){return typeof n=="object"&&n!==null&&"__isStorageError"in n}class ah extends Go{constructor(e,t){super(e),this.name="StorageApiError",this.status=t}toJSON(){return{name:this.name,message:this.message,status:this.status}}}class $r extends Go{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}}var rh=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function o(u){try{c(i.next(u))}catch(h){r(h)}}function l(u){try{c(i.throw(u))}catch(h){r(h)}}function c(u){u.done?a(u.value):s(u.value).then(o,l)}c((i=i.apply(n,e||[])).next())})};const gd=n=>{let e;return n?e=n:typeof fetch>"u"?e=(...t)=>os(async()=>{const{default:i}=await Promise.resolve().then(()=>vs);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)},oh=()=>rh(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield os(()=>Promise.resolve().then(()=>vs),void 0,import.meta.url)).Response:Response}),Hr=n=>{if(Array.isArray(n))return n.map(t=>Hr(t));if(typeof n=="function"||n!==Object(n))return n;const e={};return Object.entries(n).forEach(([t,i])=>{const s=t.replace(/([-_][a-z])/gi,a=>a.toUpperCase().replace(/[-_]/g,""));e[s]=Hr(i)}),e};var Tn=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function o(u){try{c(i.next(u))}catch(h){r(h)}}function l(u){try{c(i.throw(u))}catch(h){r(h)}}function c(u){u.done?a(u.value):s(u.value).then(o,l)}c((i=i.apply(n,e||[])).next())})};const er=n=>n.msg||n.message||n.error_description||n.error||JSON.stringify(n),lh=(n,e,t)=>Tn(void 0,void 0,void 0,function*(){const i=yield oh();n instanceof i&&!t?.noResolveJson?n.json().then(s=>{e(new ah(er(s),n.status||500))}).catch(s=>{e(new $r(er(s),s))}):e(new $r(er(n),n))}),ch=(n,e,t,i)=>{const s={method:n,headers:e?.headers||{}};return n==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json"},e?.headers),i&&(s.body=JSON.stringify(i)),Object.assign(Object.assign({},s),t))};function Ws(n,e,t,i,s,a){return Tn(this,void 0,void 0,function*(){return new Promise((r,o)=>{n(t,ch(e,i,s,a)).then(l=>{if(!l.ok)throw l;return i?.noResolveJson?l:l.json()}).then(l=>r(l)).catch(l=>lh(l,o,i))})})}function Da(n,e,t,i){return Tn(this,void 0,void 0,function*(){return Ws(n,"GET",e,t,i)})}function Xi(n,e,t,i,s){return Tn(this,void 0,void 0,function*(){return Ws(n,"POST",e,i,s,t)})}function dh(n,e,t,i,s){return Tn(this,void 0,void 0,function*(){return Ws(n,"PUT",e,i,s,t)})}function uh(n,e,t,i){return Tn(this,void 0,void 0,function*(){return Ws(n,"HEAD",e,Object.assign(Object.assign({},t),{noResolveJson:!0}),i)})}function vd(n,e,t,i,s){return Tn(this,void 0,void 0,function*(){return Ws(n,"DELETE",e,i,s,t)})}var Xt=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function o(u){try{c(i.next(u))}catch(h){r(h)}}function l(u){try{c(i.throw(u))}catch(h){r(h)}}function c(u){u.done?a(u.value):s(u.value).then(o,l)}c((i=i.apply(n,e||[])).next())})};const hh={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Nl={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};class fh{constructor(e,t={},i,s){this.url=e,this.headers=t,this.bucketId=i,this.fetch=gd(s)}uploadOrUpdate(e,t,i,s){return Xt(this,void 0,void 0,function*(){try{let a;const r=Object.assign(Object.assign({},Nl),s);let o=Object.assign(Object.assign({},this.headers),e==="POST"&&{"x-upsert":String(r.upsert)});const l=r.metadata;typeof Blob<"u"&&i instanceof Blob?(a=new FormData,a.append("cacheControl",r.cacheControl),l&&a.append("metadata",this.encodeMetadata(l)),a.append("",i)):typeof FormData<"u"&&i instanceof FormData?(a=i,a.append("cacheControl",r.cacheControl),l&&a.append("metadata",this.encodeMetadata(l))):(a=i,o["cache-control"]=`max-age=${r.cacheControl}`,o["content-type"]=r.contentType,l&&(o["x-metadata"]=this.toBase64(this.encodeMetadata(l)))),s?.headers&&(o=Object.assign(Object.assign({},o),s.headers));const c=this._removeEmptyFolders(t),u=this._getFinalPath(c),h=yield this.fetch(`${this.url}/object/${u}`,Object.assign({method:e,body:a,headers:o},r?.duplex?{duplex:r.duplex}:{})),d=yield h.json();return h.ok?{data:{path:c,id:d.Id,fullPath:d.Key},error:null}:{data:null,error:d}}catch(a){if(Ct(a))return{data:null,error:a};throw a}})}upload(e,t,i){return Xt(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",e,t,i)})}uploadToSignedUrl(e,t,i,s){return Xt(this,void 0,void 0,function*(){const a=this._removeEmptyFolders(e),r=this._getFinalPath(a),o=new URL(this.url+`/object/upload/sign/${r}`);o.searchParams.set("token",t);try{let l;const c=Object.assign({upsert:Nl.upsert},s),u=Object.assign(Object.assign({},this.headers),{"x-upsert":String(c.upsert)});typeof Blob<"u"&&i instanceof Blob?(l=new FormData,l.append("cacheControl",c.cacheControl),l.append("",i)):typeof FormData<"u"&&i instanceof FormData?(l=i,l.append("cacheControl",c.cacheControl)):(l=i,u["cache-control"]=`max-age=${c.cacheControl}`,u["content-type"]=c.contentType);const h=yield this.fetch(o.toString(),{method:"PUT",body:l,headers:u}),d=yield h.json();return h.ok?{data:{path:a,fullPath:d.Key},error:null}:{data:null,error:d}}catch(l){if(Ct(l))return{data:null,error:l};throw l}})}createSignedUploadUrl(e,t){return Xt(this,void 0,void 0,function*(){try{let i=this._getFinalPath(e);const s=Object.assign({},this.headers);t?.upsert&&(s["x-upsert"]="true");const a=yield Xi(this.fetch,`${this.url}/object/upload/sign/${i}`,{},{headers:s}),r=new URL(this.url+a.url),o=r.searchParams.get("token");if(!o)throw new Go("No token returned by API");return{data:{signedUrl:r.toString(),path:e,token:o},error:null}}catch(i){if(Ct(i))return{data:null,error:i};throw i}})}update(e,t,i){return Xt(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",e,t,i)})}move(e,t,i){return Xt(this,void 0,void 0,function*(){try{return{data:yield Xi(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i?.destinationBucket},{headers:this.headers}),error:null}}catch(s){if(Ct(s))return{data:null,error:s};throw s}})}copy(e,t,i){return Xt(this,void 0,void 0,function*(){try{return{data:{path:(yield Xi(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i?.destinationBucket},{headers:this.headers})).Key},error:null}}catch(s){if(Ct(s))return{data:null,error:s};throw s}})}createSignedUrl(e,t,i){return Xt(this,void 0,void 0,function*(){try{let s=this._getFinalPath(e),a=yield Xi(this.fetch,`${this.url}/object/sign/${s}`,Object.assign({expiresIn:t},i?.transform?{transform:i.transform}:{}),{headers:this.headers});const r=i?.download?`&download=${i.download===!0?"":i.download}`:"";return a={signedUrl:encodeURI(`${this.url}${a.signedURL}${r}`)},{data:a,error:null}}catch(s){if(Ct(s))return{data:null,error:s};throw s}})}createSignedUrls(e,t,i){return Xt(this,void 0,void 0,function*(){try{const s=yield Xi(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),a=i?.download?`&download=${i.download===!0?"":i.download}`:"";return{data:s.map(r=>Object.assign(Object.assign({},r),{signedUrl:r.signedURL?encodeURI(`${this.url}${r.signedURL}${a}`):null})),error:null}}catch(s){if(Ct(s))return{data:null,error:s};throw s}})}download(e,t){return Xt(this,void 0,void 0,function*(){const s=typeof t?.transform<"u"?"render/image/authenticated":"object",a=this.transformOptsToQueryString(t?.transform||{}),r=a?`?${a}`:"";try{const o=this._getFinalPath(e);return{data:yield(yield Da(this.fetch,`${this.url}/${s}/${o}${r}`,{headers:this.headers,noResolveJson:!0})).blob(),error:null}}catch(o){if(Ct(o))return{data:null,error:o};throw o}})}info(e){return Xt(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{const i=yield Da(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:Hr(i),error:null}}catch(i){if(Ct(i))return{data:null,error:i};throw i}})}exists(e){return Xt(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{return yield uh(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(i){if(Ct(i)&&i instanceof $r){const s=i.originalError;if([400,404].includes(s?.status))return{data:!1,error:i}}throw i}})}getPublicUrl(e,t){const i=this._getFinalPath(e),s=[],a=t?.download?`download=${t.download===!0?"":t.download}`:"";a!==""&&s.push(a);const o=typeof t?.transform<"u"?"render/image":"object",l=this.transformOptsToQueryString(t?.transform||{});l!==""&&s.push(l);let c=s.join("&");return c!==""&&(c=`?${c}`),{data:{publicUrl:encodeURI(`${this.url}/${o}/public/${i}${c}`)}}}remove(e){return Xt(this,void 0,void 0,function*(){try{return{data:yield vd(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(t){if(Ct(t))return{data:null,error:t};throw t}})}list(e,t,i){return Xt(this,void 0,void 0,function*(){try{const s=Object.assign(Object.assign(Object.assign({},hh),t),{prefix:e||""});return{data:yield Xi(this.fetch,`${this.url}/object/list/${this.bucketId}`,s,{headers:this.headers},i),error:null}}catch(s){if(Ct(s))return{data:null,error:s};throw s}})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){const t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}}const ph="2.7.1",mh={"X-Client-Info":`storage-js/${ph}`};var Dn=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function o(u){try{c(i.next(u))}catch(h){r(h)}}function l(u){try{c(i.throw(u))}catch(h){r(h)}}function c(u){u.done?a(u.value):s(u.value).then(o,l)}c((i=i.apply(n,e||[])).next())})};class gh{constructor(e,t={},i){this.url=e,this.headers=Object.assign(Object.assign({},mh),t),this.fetch=gd(i)}listBuckets(){return Dn(this,void 0,void 0,function*(){try{return{data:yield Da(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(Ct(e))return{data:null,error:e};throw e}})}getBucket(e){return Dn(this,void 0,void 0,function*(){try{return{data:yield Da(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(t){if(Ct(t))return{data:null,error:t};throw t}})}createBucket(e,t={public:!1}){return Dn(this,void 0,void 0,function*(){try{return{data:yield Xi(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(i){if(Ct(i))return{data:null,error:i};throw i}})}updateBucket(e,t){return Dn(this,void 0,void 0,function*(){try{return{data:yield dh(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(i){if(Ct(i))return{data:null,error:i};throw i}})}emptyBucket(e){return Dn(this,void 0,void 0,function*(){try{return{data:yield Xi(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(t){if(Ct(t))return{data:null,error:t};throw t}})}deleteBucket(e){return Dn(this,void 0,void 0,function*(){try{return{data:yield vd(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(t){if(Ct(t))return{data:null,error:t};throw t}})}}class vh extends gh{constructor(e,t={},i){super(e,t,i)}from(e){return new fh(this.url,this.headers,e,this.fetch)}}const _h="2.49.4";let ks="";typeof Deno<"u"?ks="deno":typeof document<"u"?ks="web":typeof navigator<"u"&&navigator.product==="ReactNative"?ks="react-native":ks="node";const yh={"X-Client-Info":`supabase-js-${ks}/${_h}`},bh={headers:yh},xh={schema:"public"},wh={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},Sh={};var Mh=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function o(u){try{c(i.next(u))}catch(h){r(h)}}function l(u){try{c(i.throw(u))}catch(h){r(h)}}function c(u){u.done?a(u.value):s(u.value).then(o,l)}c((i=i.apply(n,e||[])).next())})};const Eh=n=>{let e;return n?e=n:typeof fetch>"u"?e=rd:e=fetch,(...t)=>e(...t)},Ah=()=>typeof Headers>"u"?od:Headers,Th=(n,e,t)=>{const i=Eh(t),s=Ah();return(a,r)=>Mh(void 0,void 0,void 0,function*(){var o;const l=(o=yield e())!==null&&o!==void 0?o:n;let c=new s(r?.headers);return c.has("apikey")||c.set("apikey",n),c.has("Authorization")||c.set("Authorization",`Bearer ${l}`),i(a,Object.assign(Object.assign({},r),{headers:c}))})};var Rh=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function o(u){try{c(i.next(u))}catch(h){r(h)}}function l(u){try{c(i.throw(u))}catch(h){r(h)}}function c(u){u.done?a(u.value):s(u.value).then(o,l)}c((i=i.apply(n,e||[])).next())})};function Ch(n){return n.replace(/\/$/,"")}function Ph(n,e){const{db:t,auth:i,realtime:s,global:a}=n,{db:r,auth:o,realtime:l,global:c}=e,u={db:Object.assign(Object.assign({},r),t),auth:Object.assign(Object.assign({},o),i),realtime:Object.assign(Object.assign({},l),s),global:Object.assign(Object.assign({},c),a),accessToken:()=>Rh(this,void 0,void 0,function*(){return""})};return n.accessToken?u.accessToken=n.accessToken:delete u.accessToken,u}const _d="2.69.1",Jn=30*1e3,Vr=3,tr=Vr*Jn,Lh="http://localhost:9999",kh="supabase.auth.token",Ih={"X-Client-Info":`gotrue-js/${_d}`},Gr="X-Supabase-Api-Version",yd={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},Dh=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Uh=6e5;class qo extends Error{constructor(e,t,i){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=i}}function We(n){return typeof n=="object"&&n!==null&&"__isAuthError"in n}class Nh extends qo{constructor(e,t,i){super(e,t,i),this.name="AuthApiError",this.status=t,this.code=i}}function Oh(n){return We(n)&&n.name==="AuthApiError"}class bd extends qo{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class sn extends qo{constructor(e,t,i,s){super(e,i,s),this.name=t,this.status=i}}class Wi extends sn{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function Fh(n){return We(n)&&n.name==="AuthSessionMissingError"}class ir extends sn{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class Qs extends sn{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class ea extends sn{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}function Bh(n){return We(n)&&n.name==="AuthImplicitGrantRedirectError"}class Ol extends sn{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class qr extends sn{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function nr(n){return We(n)&&n.name==="AuthRetryableFetchError"}class Fl extends sn{constructor(e,t,i){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=i}}class Ns extends sn{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const Bl="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),zl=` 	
\r=`.split(""),zh=(()=>{const n=new Array(128);for(let e=0;e<n.length;e+=1)n[e]=-1;for(let e=0;e<zl.length;e+=1)n[zl[e].charCodeAt(0)]=-2;for(let e=0;e<Bl.length;e+=1)n[Bl[e].charCodeAt(0)]=e;return n})();function xd(n,e,t){const i=zh[n];if(i>-1)for(e.queue=e.queue<<6|i,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(i===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(n)}"`)}}function $l(n){const e=[],t=r=>{e.push(String.fromCodePoint(r))},i={utf8seq:0,codepoint:0},s={queue:0,queuedBits:0},a=r=>{Vh(r,i,t)};for(let r=0;r<n.length;r+=1)xd(n.charCodeAt(r),s,a);return e.join("")}function $h(n,e){if(n<=127){e(n);return}else if(n<=2047){e(192|n>>6),e(128|n&63);return}else if(n<=65535){e(224|n>>12),e(128|n>>6&63),e(128|n&63);return}else if(n<=1114111){e(240|n>>18),e(128|n>>12&63),e(128|n>>6&63),e(128|n&63);return}throw new Error(`Unrecognized Unicode codepoint: ${n.toString(16)}`)}function Hh(n,e){for(let t=0;t<n.length;t+=1){let i=n.charCodeAt(t);if(i>55295&&i<=56319){const s=(i-55296)*1024&65535;i=(n.charCodeAt(t+1)-56320&65535|s)+65536,t+=1}$h(i,e)}}function Vh(n,e,t){if(e.utf8seq===0){if(n<=127){t(n);return}for(let i=1;i<6;i+=1)if(!(n>>7-i&1)){e.utf8seq=i;break}if(e.utf8seq===2)e.codepoint=n&31;else if(e.utf8seq===3)e.codepoint=n&15;else if(e.utf8seq===4)e.codepoint=n&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(n<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|n&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function Gh(n){const e=[],t={queue:0,queuedBits:0},i=s=>{e.push(s)};for(let s=0;s<n.length;s+=1)xd(n.charCodeAt(s),t,i);return new Uint8Array(e)}function qh(n){const e=[];return Hh(n,t=>e.push(t)),new Uint8Array(e)}function Wh(n){return Math.round(Date.now()/1e3)+n}function jh(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(n){const e=Math.random()*16|0;return(n=="x"?e:e&3|8).toString(16)})}const xi=()=>typeof window<"u"&&typeof document<"u",on={tested:!1,writable:!1},Os=()=>{if(!xi())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(on.tested)return on.writable;const n=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(n,n),globalThis.localStorage.removeItem(n),on.tested=!0,on.writable=!0}catch{on.tested=!0,on.writable=!1}return on.writable};function Xh(n){const e={},t=new URL(n);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((s,a)=>{e[a]=s})}catch{}return t.searchParams.forEach((i,s)=>{e[s]=i}),e}const wd=n=>{let e;return n?e=n:typeof fetch>"u"?e=(...t)=>os(async()=>{const{default:i}=await Promise.resolve().then(()=>vs);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)},Yh=n=>typeof n=="object"&&n!==null&&"status"in n&&"ok"in n&&"json"in n&&typeof n.json=="function",Sd=async(n,e,t)=>{await n.setItem(e,JSON.stringify(t))},ta=async(n,e)=>{const t=await n.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return t}},ia=async(n,e)=>{await n.removeItem(e)};class za{constructor(){this.promise=new za.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}za.promiseConstructor=Promise;function sr(n){const e=n.split(".");if(e.length!==3)throw new Ns("Invalid JWT structure");for(let i=0;i<e.length;i++)if(!Dh.test(e[i]))throw new Ns("JWT not in base64url format");return{header:JSON.parse($l(e[0])),payload:JSON.parse($l(e[1])),signature:Gh(e[2]),raw:{header:e[0],payload:e[1]}}}async function Kh(n){return await new Promise(e=>{setTimeout(()=>e(null),n)})}function Jh(n,e){return new Promise((i,s)=>{(async()=>{for(let a=0;a<1/0;a++)try{const r=await n(a);if(!e(a,null,r)){i(r);return}}catch(r){if(!e(a,r)){s(r);return}}})()})}function Zh(n){return("0"+n.toString(16)).substr(-2)}function Qh(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",i=t.length;let s="";for(let a=0;a<56;a++)s+=t.charAt(Math.floor(Math.random()*i));return s}return crypto.getRandomValues(e),Array.from(e,Zh).join("")}async function ef(n){const t=new TextEncoder().encode(n),i=await crypto.subtle.digest("SHA-256",t),s=new Uint8Array(i);return Array.from(s).map(a=>String.fromCharCode(a)).join("")}async function tf(n){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),n;const t=await ef(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function Un(n,e,t=!1){const i=Qh();let s=i;t&&(s+="/PASSWORD_RECOVERY"),await Sd(n,`${e}-code-verifier`,s);const a=await tf(i);return[a,i===a?"plain":"s256"]}const nf=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function sf(n){const e=n.headers.get(Gr);if(!e||!e.match(nf))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function af(n){if(!n)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(n<=e)throw new Error("JWT has expired")}function rf(n){switch(n){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}var of=function(n,e){var t={};for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&e.indexOf(i)<0&&(t[i]=n[i]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,i=Object.getOwnPropertySymbols(n);s<i.length;s++)e.indexOf(i[s])<0&&Object.prototype.propertyIsEnumerable.call(n,i[s])&&(t[i[s]]=n[i[s]]);return t};const pn=n=>n.msg||n.message||n.error_description||n.error||JSON.stringify(n),lf=[502,503,504];async function Hl(n){var e;if(!Yh(n))throw new qr(pn(n),0);if(lf.includes(n.status))throw new qr(pn(n),n.status);let t;try{t=await n.json()}catch(a){throw new bd(pn(a),a)}let i;const s=sf(n);if(s&&s.getTime()>=yd["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?i=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(i=t.error_code),i){if(i==="weak_password")throw new Fl(pn(t),n.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(i==="session_not_found")throw new Wi}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((a,r)=>a&&typeof r=="string",!0))throw new Fl(pn(t),n.status,t.weak_password.reasons);throw new Nh(pn(t),n.status||500,i)}const cf=(n,e,t,i)=>{const s={method:n,headers:e?.headers||{}};return n==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),s.body=JSON.stringify(i),Object.assign(Object.assign({},s),t))};async function et(n,e,t,i){var s;const a=Object.assign({},i?.headers);a[Gr]||(a[Gr]=yd["2024-01-01"].name),i?.jwt&&(a.Authorization=`Bearer ${i.jwt}`);const r=(s=i?.query)!==null&&s!==void 0?s:{};i?.redirectTo&&(r.redirect_to=i.redirectTo);const o=Object.keys(r).length?"?"+new URLSearchParams(r).toString():"",l=await df(n,e,t+o,{headers:a,noResolveJson:i?.noResolveJson},{},i?.body);return i?.xform?i?.xform(l):{data:Object.assign({},l),error:null}}async function df(n,e,t,i,s,a){const r=cf(e,i,s,a);let o;try{o=await n(t,Object.assign({},r))}catch(l){throw console.error(l),new qr(pn(l),0)}if(o.ok||await Hl(o),i?.noResolveJson)return o;try{return await o.json()}catch(l){await Hl(l)}}function ji(n){var e;let t=null;pf(n)&&(t=Object.assign({},n),n.expires_at||(t.expires_at=Wh(n.expires_in)));const i=(e=n.user)!==null&&e!==void 0?e:n;return{data:{session:t,user:i},error:null}}function Vl(n){const e=ji(n);return!e.error&&n.weak_password&&typeof n.weak_password=="object"&&Array.isArray(n.weak_password.reasons)&&n.weak_password.reasons.length&&n.weak_password.message&&typeof n.weak_password.message=="string"&&n.weak_password.reasons.reduce((t,i)=>t&&typeof i=="string",!0)&&(e.data.weak_password=n.weak_password),e}function Yi(n){var e;return{data:{user:(e=n.user)!==null&&e!==void 0?e:n},error:null}}function uf(n){return{data:n,error:null}}function hf(n){const{action_link:e,email_otp:t,hashed_token:i,redirect_to:s,verification_type:a}=n,r=of(n,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:i,redirect_to:s,verification_type:a},l=Object.assign({},r);return{data:{properties:o,user:l},error:null}}function ff(n){return n}function pf(n){return n.access_token&&n.refresh_token&&n.expires_in}var mf=function(n,e){var t={};for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&e.indexOf(i)<0&&(t[i]=n[i]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,i=Object.getOwnPropertySymbols(n);s<i.length;s++)e.indexOf(i[s])<0&&Object.prototype.propertyIsEnumerable.call(n,i[s])&&(t[i[s]]=n[i[s]]);return t};class gf{constructor({url:e="",headers:t={},fetch:i}){this.url=e,this.headers=t,this.fetch=wd(i),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t="global"){try{return await et(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(i){if(We(i))return{data:null,error:i};throw i}}async inviteUserByEmail(e,t={}){try{return await et(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:Yi})}catch(i){if(We(i))return{data:{user:null},error:i};throw i}}async generateLink(e){try{const{options:t}=e,i=mf(e,["options"]),s=Object.assign(Object.assign({},i),t);return"newEmail"in i&&(s.new_email=i?.newEmail,delete s.newEmail),await et(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:s,headers:this.headers,xform:hf,redirectTo:t?.redirectTo})}catch(t){if(We(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await et(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:Yi})}catch(t){if(We(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,i,s,a,r,o,l;try{const c={nextPage:null,lastPage:0,total:0},u=await et(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(i=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(a=(s=e?.perPage)===null||s===void 0?void 0:s.toString())!==null&&a!==void 0?a:""},xform:ff});if(u.error)throw u.error;const h=await u.json(),d=(r=u.headers.get("x-total-count"))!==null&&r!==void 0?r:0,f=(l=(o=u.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&l!==void 0?l:[];return f.length>0&&(f.forEach(p=>{const v=parseInt(p.split(";")[0].split("=")[1].substring(0,1)),g=JSON.parse(p.split(";")[1].split("=")[1]);c[`${g}Page`]=v}),c.total=parseInt(d)),{data:Object.assign(Object.assign({},h),c),error:null}}catch(c){if(We(c))return{data:{users:[]},error:c};throw c}}async getUserById(e){try{return await et(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:Yi})}catch(t){if(We(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){try{return await et(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:Yi})}catch(i){if(We(i))return{data:{user:null},error:i};throw i}}async deleteUser(e,t=!1){try{return await et(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:Yi})}catch(i){if(We(i))return{data:{user:null},error:i};throw i}}async _listFactors(e){try{const{data:t,error:i}=await et(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:s=>({data:{factors:s},error:null})});return{data:t,error:i}}catch(t){if(We(t))return{data:null,error:t};throw t}}async _deleteFactor(e){try{return{data:await et(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(We(t))return{data:null,error:t};throw t}}}const vf={getItem:n=>Os()?globalThis.localStorage.getItem(n):null,setItem:(n,e)=>{Os()&&globalThis.localStorage.setItem(n,e)},removeItem:n=>{Os()&&globalThis.localStorage.removeItem(n)}};function Gl(n={}){return{getItem:e=>n[e]||null,setItem:(e,t)=>{n[e]=t},removeItem:e=>{delete n[e]}}}function _f(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}const Nn={debug:!!(globalThis&&Os()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")};class Md extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}class yf extends Md{}async function bf(n,e,t){Nn.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",n,e);const i=new globalThis.AbortController;return e>0&&setTimeout(()=>{i.abort(),Nn.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",n)},e),await Promise.resolve().then(()=>globalThis.navigator.locks.request(n,e===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:i.signal},async s=>{if(s){Nn.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",n,s.name);try{return await t()}finally{Nn.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",n,s.name)}}else{if(e===0)throw Nn.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",n),new yf(`Acquiring an exclusive Navigator LockManager lock "${n}" immediately failed`);if(Nn.debug)try{const a=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(a,null,"  "))}catch(a){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",a)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}}))}_f();const xf={url:Lh,storageKey:kh,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:Ih,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1};async function ql(n,e,t){return await t()}class Hs{constructor(e){var t,i;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=Hs.nextInstanceID,Hs.nextInstanceID+=1,this.instanceID>0&&xi()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");const s=Object.assign(Object.assign({},xf),e);if(this.logDebugMessages=!!s.debug,typeof s.debug=="function"&&(this.logger=s.debug),this.persistSession=s.persistSession,this.storageKey=s.storageKey,this.autoRefreshToken=s.autoRefreshToken,this.admin=new gf({url:s.url,headers:s.headers,fetch:s.fetch}),this.url=s.url,this.headers=s.headers,this.fetch=wd(s.fetch),this.lock=s.lock||ql,this.detectSessionInUrl=s.detectSessionInUrl,this.flowType=s.flowType,this.hasCustomAuthorizationHeader=s.hasCustomAuthorizationHeader,s.lock?this.lock=s.lock:xi()&&(!((t=globalThis?.navigator)===null||t===void 0)&&t.locks)?this.lock=bf:this.lock=ql,this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?s.storage?this.storage=s.storage:Os()?this.storage=vf:(this.memoryStorage={},this.storage=Gl(this.memoryStorage)):(this.memoryStorage={},this.storage=Gl(this.memoryStorage)),xi()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(a){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",a)}(i=this.broadcastChannel)===null||i===void 0||i.addEventListener("message",async a=>{this._debug("received broadcast notification from other tab or client",a),await this._notifyAllSubscribers(a.data.event,a.data.session,!1)})}this.initialize()}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${_d}) ${new Date().toISOString()}`,...e),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){var e;try{const t=Xh(window.location.href);let i="none";if(this._isImplicitGrantCallback(t)?i="implicit":await this._isPKCECallback(t)&&(i="pkce"),xi()&&this.detectSessionInUrl&&i!=="none"){const{data:s,error:a}=await this._getSessionFromURL(t,i);if(a){if(this._debug("#_initialize()","error detecting session from URL",a),Bh(a)){const l=(e=a.details)===null||e===void 0?void 0:e.code;if(l==="identity_already_exists"||l==="identity_not_found"||l==="single_identity_not_deletable")return{error:a}}return await this._removeSession(),{error:a}}const{session:r,redirectType:o}=s;return this._debug("#_initialize()","detected session in URL",r,"redirect type",o),await this._saveSession(r),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",r):await this._notifyAllSubscribers("SIGNED_IN",r)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return We(t)?{error:t}:{error:new bd("Unexpected error during initialization",t)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,i,s;try{const a=await et(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(i=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&i!==void 0?i:{},gotrue_meta_security:{captcha_token:(s=e?.options)===null||s===void 0?void 0:s.captchaToken}},xform:ji}),{data:r,error:o}=a;if(o||!r)return{data:{user:null,session:null},error:o};const l=r.session,c=r.user;return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(a){if(We(a))return{data:{user:null,session:null},error:a};throw a}}async signUp(e){var t,i,s;try{let a;if("email"in e){const{email:u,password:h,options:d}=e;let f=null,p=null;this.flowType==="pkce"&&([f,p]=await Un(this.storage,this.storageKey)),a=await et(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:d?.emailRedirectTo,body:{email:u,password:h,data:(t=d?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:d?.captchaToken},code_challenge:f,code_challenge_method:p},xform:ji})}else if("phone"in e){const{phone:u,password:h,options:d}=e;a=await et(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:u,password:h,data:(i=d?.data)!==null&&i!==void 0?i:{},channel:(s=d?.channel)!==null&&s!==void 0?s:"sms",gotrue_meta_security:{captcha_token:d?.captchaToken}},xform:ji})}else throw new Qs("You must provide either an email or phone number and a password");const{data:r,error:o}=a;if(o||!r)return{data:{user:null,session:null},error:o};const l=r.session,c=r.user;return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(a){if(We(a))return{data:{user:null,session:null},error:a};throw a}}async signInWithPassword(e){try{let t;if("email"in e){const{email:a,password:r,options:o}=e;t=await et(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:a,password:r,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Vl})}else if("phone"in e){const{phone:a,password:r,options:o}=e;t=await et(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:a,password:r,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Vl})}else throw new Qs("You must provide either an email or phone number and a password");const{data:i,error:s}=t;return s?{data:{user:null,session:null},error:s}:!i||!i.session||!i.user?{data:{user:null,session:null},error:new ir}:(i.session&&(await this._saveSession(i.session),await this._notifyAllSubscribers("SIGNED_IN",i.session)),{data:Object.assign({user:i.user,session:i.session},i.weak_password?{weakPassword:i.weak_password}:null),error:s})}catch(t){if(We(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOAuth(e){var t,i,s,a;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(i=e.options)===null||i===void 0?void 0:i.scopes,queryParams:(s=e.options)===null||s===void 0?void 0:s.queryParams,skipBrowserRedirect:(a=e.options)===null||a===void 0?void 0:a.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}async _exchangeCodeForSession(e){const t=await ta(this.storage,`${this.storageKey}-code-verifier`),[i,s]=(t??"").split("/");try{const{data:a,error:r}=await et(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:i},xform:ji});if(await ia(this.storage,`${this.storageKey}-code-verifier`),r)throw r;return!a||!a.session||!a.user?{data:{user:null,session:null,redirectType:null},error:new ir}:(a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",a.session)),{data:Object.assign(Object.assign({},a),{redirectType:s??null}),error:r})}catch(a){if(We(a))return{data:{user:null,session:null,redirectType:null},error:a};throw a}}async signInWithIdToken(e){try{const{options:t,provider:i,token:s,access_token:a,nonce:r}=e,o=await et(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:i,id_token:s,access_token:a,nonce:r,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:ji}),{data:l,error:c}=o;return c?{data:{user:null,session:null},error:c}:!l||!l.session||!l.user?{data:{user:null,session:null},error:new ir}:(l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers("SIGNED_IN",l.session)),{data:l,error:c})}catch(t){if(We(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOtp(e){var t,i,s,a,r;try{if("email"in e){const{email:o,options:l}=e;let c=null,u=null;this.flowType==="pkce"&&([c,u]=await Un(this.storage,this.storageKey));const{error:h}=await et(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:o,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(i=l?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:c,code_challenge_method:u},redirectTo:l?.emailRedirectTo});return{data:{user:null,session:null},error:h}}if("phone"in e){const{phone:o,options:l}=e,{data:c,error:u}=await et(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:o,data:(s=l?.data)!==null&&s!==void 0?s:{},create_user:(a=l?.shouldCreateUser)!==null&&a!==void 0?a:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(r=l?.channel)!==null&&r!==void 0?r:"sms"}});return{data:{user:null,session:null,messageId:c?.message_id},error:u}}throw new Qs("You must provide either an email or phone number.")}catch(o){if(We(o))return{data:{user:null,session:null},error:o};throw o}}async verifyOtp(e){var t,i;try{let s,a;"options"in e&&(s=(t=e.options)===null||t===void 0?void 0:t.redirectTo,a=(i=e.options)===null||i===void 0?void 0:i.captchaToken);const{data:r,error:o}=await et(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:a}}),redirectTo:s,xform:ji});if(o)throw o;if(!r)throw new Error("An error occurred on token verification.");const l=r.session,c=r.user;return l?.access_token&&(await this._saveSession(l),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(s){if(We(s))return{data:{user:null,session:null},error:s};throw s}}async signInWithSSO(e){var t,i,s;try{let a=null,r=null;return this.flowType==="pkce"&&([a,r]=await Un(this.storage,this.storageKey)),await et(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:(i=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&i!==void 0?i:void 0}),!((s=e?.options)===null||s===void 0)&&s.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:a,code_challenge_method:r}),headers:this.headers,xform:uf})}catch(a){if(We(a))return{data:null,error:a};throw a}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:i}=e;if(i)throw i;if(!t)throw new Wi;const{error:s}=await et(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:s}})}catch(e){if(We(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{const t=`${this.url}/resend`;if("email"in e){const{email:i,type:s,options:a}=e,{error:r}=await et(this.fetch,"POST",t,{headers:this.headers,body:{email:i,type:s,gotrue_meta_security:{captcha_token:a?.captchaToken}},redirectTo:a?.emailRedirectTo});return{data:{user:null,session:null},error:r}}else if("phone"in e){const{phone:i,type:s,options:a}=e,{data:r,error:o}=await et(this.fetch,"POST",t,{headers:this.headers,body:{phone:i,type:s,gotrue_meta_security:{captcha_token:a?.captchaToken}}});return{data:{user:null,session:null,messageId:r?.message_id},error:o}}throw new Qs("You must provide either an email or phone number and a type")}catch(t){if(We(t))return{data:{user:null,session:null},error:t};throw t}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const i=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),s=(async()=>(await i,await t()))();return this.pendingInLock.push((async()=>{try{await s}catch{}})()),s}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const i=t();for(this.pendingInLock.push((async()=>{try{await i}catch{}})()),await i;this.pendingInLock.length;){const s=[...this.pendingInLock];await Promise.all(s),this.pendingInLock.splice(0,s.length)}return await i}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await ta(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const i=e.expires_at?e.expires_at*1e3-Date.now()<tr:!1;if(this._debug("#__loadSession()",`session has${i?"":" not"} expired`,"expires_at",e.expires_at),!i){if(this.storage.isServer){let r=this.suppressGetSessionWarning;e=new Proxy(e,{get:(l,c,u)=>(!r&&c==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),r=!0,this.suppressGetSessionWarning=!0),Reflect.get(l,c,u))})}return{data:{session:e},error:null}}const{session:s,error:a}=await this._callRefreshToken(e.refresh_token);return a?{data:{session:null},error:a}:{data:{session:s},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(e){try{return e?await et(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:Yi}):await this._useSession(async t=>{var i,s,a;const{data:r,error:o}=t;if(o)throw o;return!(!((i=r.session)===null||i===void 0)&&i.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new Wi}:await et(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(a=(s=r.session)===null||s===void 0?void 0:s.access_token)!==null&&a!==void 0?a:void 0,xform:Yi})})}catch(t){if(We(t))return Fh(t)&&(await this._removeSession(),await ia(this.storage,`${this.storageKey}-code-verifier`)),{data:{user:null},error:t};throw t}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async i=>{const{data:s,error:a}=i;if(a)throw a;if(!s.session)throw new Wi;const r=s.session;let o=null,l=null;this.flowType==="pkce"&&e.email!=null&&([o,l]=await Un(this.storage,this.storageKey));const{data:c,error:u}=await et(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:t?.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:o,code_challenge_method:l}),jwt:r.access_token,xform:Yi});if(u)throw u;return r.user=c.user,await this._saveSession(r),await this._notifyAllSubscribers("USER_UPDATED",r),{data:{user:r.user},error:null}})}catch(i){if(We(i))return{data:{user:null},error:i};throw i}}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new Wi;const t=Date.now()/1e3;let i=t,s=!0,a=null;const{payload:r}=sr(e.access_token);if(r.exp&&(i=r.exp,s=i<=t),s){const{session:o,error:l}=await this._callRefreshToken(e.refresh_token);if(l)return{data:{user:null,session:null},error:l};if(!o)return{data:{user:null,session:null},error:null};a=o}else{const{data:o,error:l}=await this._getUser(e.access_token);if(l)throw l;a={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:i-t,expires_at:i},await this._saveSession(a),await this._notifyAllSubscribers("SIGNED_IN",a)}return{data:{user:a.user,session:a},error:null}}catch(t){if(We(t))return{data:{session:null,user:null},error:t};throw t}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{var i;if(!e){const{data:r,error:o}=t;if(o)throw o;e=(i=r.session)!==null&&i!==void 0?i:void 0}if(!e?.refresh_token)throw new Wi;const{session:s,error:a}=await this._callRefreshToken(e.refresh_token);return a?{data:{user:null,session:null},error:a}:s?{data:{user:s.user,session:s},error:null}:{data:{user:null,session:null},error:null}})}catch(t){if(We(t))return{data:{user:null,session:null},error:t};throw t}}async _getSessionFromURL(e,t){try{if(!xi())throw new ea("No browser detected.");if(e.error||e.error_description||e.error_code)throw new ea(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new Ol("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new ea("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Ol("No code detected.");const{data:b,error:S}=await this._exchangeCodeForSession(e.code);if(S)throw S;const w=new URL(window.location.href);return w.searchParams.delete("code"),window.history.replaceState(window.history.state,"",w.toString()),{data:{session:b.session,redirectType:null},error:null}}const{provider_token:i,provider_refresh_token:s,access_token:a,refresh_token:r,expires_in:o,expires_at:l,token_type:c}=e;if(!a||!o||!r||!c)throw new ea("No session defined in URL");const u=Math.round(Date.now()/1e3),h=parseInt(o);let d=u+h;l&&(d=parseInt(l));const f=d-u;f*1e3<=Jn&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${h}s`);const p=d-h;u-p>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",p,d,u):u-p<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",p,d,u);const{data:v,error:g}=await this._getUser(a);if(g)throw g;const m={provider_token:i,provider_refresh_token:s,access_token:a,expires_in:h,expires_at:d,refresh_token:r,token_type:c,user:v.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:m,redirectType:e.type},error:null}}catch(i){if(We(i))return{data:{session:null,redirectType:null},error:i};throw i}}_isImplicitGrantCallback(e){return!!(e.access_token||e.error_description)}async _isPKCECallback(e){const t=await ta(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:"global"}){return await this._useSession(async t=>{var i;const{data:s,error:a}=t;if(a)return{error:a};const r=(i=s.session)===null||i===void 0?void 0:i.access_token;if(r){const{error:o}=await this.admin.signOut(r,e);if(o&&!(Oh(o)&&(o.status===404||o.status===401||o.status===403)))return{error:o}}return e!=="others"&&(await this._removeSession(),await ia(this.storage,`${this.storageKey}-code-verifier`)),{error:null}})}onAuthStateChange(e){const t=jh(),i={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,i),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(t)})))(),{data:{subscription:i}}}async _emitInitialSession(e){return await this._useSession(async t=>{var i,s;try{const{data:{session:a},error:r}=t;if(r)throw r;await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",a)),this._debug("INITIAL_SESSION","callback id",e,"session",a)}catch(a){await((s=this.stateChangeEmitters.get(e))===null||s===void 0?void 0:s.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",a),console.error(a)}})}async resetPasswordForEmail(e,t={}){let i=null,s=null;this.flowType==="pkce"&&([i,s]=await Un(this.storage,this.storageKey,!0));try{return await et(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:i,code_challenge_method:s,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(a){if(We(a))return{data:null,error:a};throw a}}async getUserIdentities(){var e;try{const{data:t,error:i}=await this.getUser();if(i)throw i;return{data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null}}catch(t){if(We(t))return{data:null,error:t};throw t}}async linkIdentity(e){var t;try{const{data:i,error:s}=await this._useSession(async a=>{var r,o,l,c,u;const{data:h,error:d}=a;if(d)throw d;const f=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(r=e.options)===null||r===void 0?void 0:r.redirectTo,scopes:(o=e.options)===null||o===void 0?void 0:o.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return await et(this.fetch,"GET",f,{headers:this.headers,jwt:(u=(c=h.session)===null||c===void 0?void 0:c.access_token)!==null&&u!==void 0?u:void 0})});if(s)throw s;return xi()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(i?.url),{data:{provider:e.provider,url:i?.url},error:null}}catch(i){if(We(i))return{data:{provider:e.provider,url:null},error:i};throw i}}async unlinkIdentity(e){try{return await this._useSession(async t=>{var i,s;const{data:a,error:r}=t;if(r)throw r;return await et(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(s=(i=a.session)===null||i===void 0?void 0:i.access_token)!==null&&s!==void 0?s:void 0})})}catch(t){if(We(t))return{data:null,error:t};throw t}}async _refreshAccessToken(e){const t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{const i=Date.now();return await Jh(async s=>(s>0&&await Kh(200*Math.pow(2,s-1)),this._debug(t,"refreshing attempt",s),await et(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:ji})),(s,a)=>{const r=200*Math.pow(2,s);return a&&nr(a)&&Date.now()+r-i<Jn})}catch(i){if(this._debug(t,"error",i),We(i))return{data:{session:null,user:null},error:i};throw i}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const i=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",i),xi()&&!t.skipBrowserRedirect&&window.location.assign(i),{data:{provider:e,url:i},error:null}}async _recoverAndRefresh(){var e;const t="#_recoverAndRefresh()";this._debug(t,"begin");try{const i=await ta(this.storage,this.storageKey);if(this._debug(t,"session from storage",i),!this._isValidSession(i)){this._debug(t,"session is not valid"),i!==null&&await this._removeSession();return}const s=((e=i.expires_at)!==null&&e!==void 0?e:1/0)*1e3-Date.now()<tr;if(this._debug(t,`session has${s?"":" not"} expired with margin of ${tr}s`),s){if(this.autoRefreshToken&&i.refresh_token){const{error:a}=await this._callRefreshToken(i.refresh_token);a&&(console.error(a),nr(a)||(this._debug(t,"refresh failed with a non-retryable error, removing the session",a),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",i)}catch(i){this._debug(t,"error",i),console.error(i);return}finally{this._debug(t,"end")}}async _callRefreshToken(e){var t,i;if(!e)throw new Wi;if(this.refreshingDeferred)return this.refreshingDeferred.promise;const s=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(s,"begin");try{this.refreshingDeferred=new za;const{data:a,error:r}=await this._refreshAccessToken(e);if(r)throw r;if(!a.session)throw new Wi;await this._saveSession(a.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",a.session);const o={session:a.session,error:null};return this.refreshingDeferred.resolve(o),o}catch(a){if(this._debug(s,"error",a),We(a)){const r={session:null,error:a};return nr(a)||await this._removeSession(),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(r),r}throw(i=this.refreshingDeferred)===null||i===void 0||i.reject(a),a}finally{this.refreshingDeferred=null,this._debug(s,"end")}}async _notifyAllSubscribers(e,t,i=!0){const s=`#_notifyAllSubscribers(${e})`;this._debug(s,"begin",t,`broadcast = ${i}`);try{this.broadcastChannel&&i&&this.broadcastChannel.postMessage({event:e,session:t});const a=[],r=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(l){a.push(l)}});if(await Promise.all(r),a.length>0){for(let o=0;o<a.length;o+=1)console.error(a[o]);throw a[0]}}finally{this._debug(s,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0,await Sd(this.storage,this.storageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await ia(this.storage,this.storageKey),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&xi()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),Jn);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:i}}=t;if(!i||!i.refresh_token||!i.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const s=Math.floor((i.expires_at*1e3-e)/Jn);this._debug("#_autoRefreshTokenTick()",`access token expires in ${s} ticks, a tick lasts ${Jn}ms, refresh threshold is ${Vr} ticks`),s<=Vr&&await this._callRefreshToken(i.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e.isAcquireTimeout||e instanceof Md)this._debug("auto refresh token tick lock not available");else throw e}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!xi()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,i){const s=[`provider=${encodeURIComponent(t)}`];if(i?.redirectTo&&s.push(`redirect_to=${encodeURIComponent(i.redirectTo)}`),i?.scopes&&s.push(`scopes=${encodeURIComponent(i.scopes)}`),this.flowType==="pkce"){const[a,r]=await Un(this.storage,this.storageKey),o=new URLSearchParams({code_challenge:`${encodeURIComponent(a)}`,code_challenge_method:`${encodeURIComponent(r)}`});s.push(o.toString())}if(i?.queryParams){const a=new URLSearchParams(i.queryParams);s.push(a.toString())}return i?.skipBrowserRedirect&&s.push(`skip_http_redirect=${i.skipBrowserRedirect}`),`${e}?${s.join("&")}`}async _unenroll(e){try{return await this._useSession(async t=>{var i;const{data:s,error:a}=t;return a?{data:null,error:a}:await et(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(i=s?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if(We(t))return{data:null,error:t};throw t}}async _enroll(e){try{return await this._useSession(async t=>{var i,s;const{data:a,error:r}=t;if(r)return{data:null,error:r};const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:{issuer:e.issuer}),{data:l,error:c}=await et(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(i=a?.session)===null||i===void 0?void 0:i.access_token});return c?{data:null,error:c}:(e.factorType==="totp"&&(!((s=l?.totp)===null||s===void 0)&&s.qr_code)&&(l.totp.qr_code=`data:image/svg+xml;utf-8,${l.totp.qr_code}`),{data:l,error:null})})}catch(t){if(We(t))return{data:null,error:t};throw t}}async _verify(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var i;const{data:s,error:a}=t;if(a)return{data:null,error:a};const{data:r,error:o}=await et(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:(i=s?.session)===null||i===void 0?void 0:i.access_token});return o?{data:null,error:o}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+r.expires_in},r)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",r),{data:r,error:o})})}catch(t){if(We(t))return{data:null,error:t};throw t}})}async _challenge(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var i;const{data:s,error:a}=t;return a?{data:null,error:a}:await et(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:(i=s?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if(We(t))return{data:null,error:t};throw t}})}async _challengeAndVerify(e){const{data:t,error:i}=await this._challenge({factorId:e.factorId});return i?{data:null,error:i}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){const{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};const i=e?.factors||[],s=i.filter(r=>r.factor_type==="totp"&&r.status==="verified"),a=i.filter(r=>r.factor_type==="phone"&&r.status==="verified");return{data:{all:i,totp:s,phone:a},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async e=>{var t,i;const{data:{session:s},error:a}=e;if(a)return{data:null,error:a};if(!s)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:r}=sr(s.access_token);let o=null;r.aal&&(o=r.aal);let l=o;((i=(t=s.user.factors)===null||t===void 0?void 0:t.filter(h=>h.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(l="aal2");const u=r.amr||[];return{data:{currentLevel:o,nextLevel:l,currentAuthenticationMethods:u},error:null}}))}async fetchJwk(e,t={keys:[]}){let i=t.keys.find(r=>r.kid===e);if(i||(i=this.jwks.keys.find(r=>r.kid===e),i&&this.jwks_cached_at+Uh>Date.now()))return i;const{data:s,error:a}=await et(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;if(!s.keys||s.keys.length===0)throw new Ns("JWKS is empty");if(this.jwks=s,this.jwks_cached_at=Date.now(),i=s.keys.find(r=>r.kid===e),!i)throw new Ns("No matching signing key found in JWKS");return i}async getClaims(e,t={keys:[]}){try{let i=e;if(!i){const{data:f,error:p}=await this.getSession();if(p||!f.session)return{data:null,error:p};i=f.session.access_token}const{header:s,payload:a,signature:r,raw:{header:o,payload:l}}=sr(i);if(af(a.exp),!s.kid||s.alg==="HS256"||!("crypto"in globalThis&&"subtle"in globalThis.crypto)){const{error:f}=await this.getUser(i);if(f)throw f;return{data:{claims:a,header:s,signature:r},error:null}}const c=rf(s.alg),u=await this.fetchJwk(s.kid,t),h=await crypto.subtle.importKey("jwk",u,c,!0,["verify"]);if(!await crypto.subtle.verify(c,h,r,qh(`${o}.${l}`)))throw new Ns("Invalid JWT signature");return{data:{claims:a,header:s,signature:r},error:null}}catch(i){if(We(i))return{data:null,error:i};throw i}}}Hs.nextInstanceID=0;const wf=Hs;class Sf extends wf{constructor(e){super(e)}}var Mf=function(n,e,t,i){function s(a){return a instanceof t?a:new t(function(r){r(a)})}return new(t||(t=Promise))(function(a,r){function o(u){try{c(i.next(u))}catch(h){r(h)}}function l(u){try{c(i.throw(u))}catch(h){r(h)}}function c(u){u.done?a(u.value):s(u.value).then(o,l)}c((i=i.apply(n,e||[])).next())})};class Ef{constructor(e,t,i){var s,a,r;if(this.supabaseUrl=e,this.supabaseKey=t,!e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supabaseKey is required.");const o=Ch(e);this.realtimeUrl=`${o}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${o}/auth/v1`,this.storageUrl=`${o}/storage/v1`,this.functionsUrl=`${o}/functions/v1`;const l=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,c={db:xh,realtime:Sh,auth:Object.assign(Object.assign({},wh),{storageKey:l}),global:bh},u=Ph(i??{},c);this.storageKey=(s=u.auth.storageKey)!==null&&s!==void 0?s:"",this.headers=(a=u.global.headers)!==null&&a!==void 0?a:{},u.accessToken?(this.accessToken=u.accessToken,this.auth=new Proxy({},{get:(h,d)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(d)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((r=u.auth)!==null&&r!==void 0?r:{},this.headers,u.global.fetch),this.fetch=Th(t,this._getAccessToken.bind(this),u.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers,accessToken:this._getAccessToken.bind(this)},u.realtime)),this.rest=new Hu(`${o}/rest/v1`,{headers:this.headers,schema:u.db.schema,fetch:this.fetch}),u.accessToken||this._listenForAuthEvents()}get functions(){return new Ru(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new vh(this.storageUrl,this.headers,this.fetch)}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},i={}){return this.rest.rpc(e,t,i)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return Mf(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();const{data:i}=yield this.auth.getSession();return(t=(e=i.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:null})}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:s,storageKey:a,flowType:r,lock:o,debug:l},c,u){const h={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new Sf({url:this.authUrl,headers:Object.assign(Object.assign({},h),c),storageKey:a,autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:s,flowType:r,lock:o,debug:l,fetch:u,hasCustomAuthorizationHeader:"Authorization"in this.headers})}_initRealtimeClient(e){return new nh(this.realtimeUrl,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,i)=>{this._handleTokenChanged(t,"CLIENT",i?.access_token)})}_handleTokenChanged(e,t,i){(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==i?this.changedAccessToken=i:e==="SIGNED_OUT"&&(this.realtime.setAuth(),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}}const Af=(n,e,t)=>new Ef(n,e,t),cs={common:{label:"COMMON",color:"#94a3b8",bg:"rgba(148,163,184,0.16)",glow:"rgba(148,163,184,0.35)"},uncommon:{label:"UNCOMMON",color:"#22c55e",bg:"rgba(34,197,94,0.16)",glow:"rgba(34,197,94,0.4)"},rare:{label:"RARE",color:"#38bdf8",bg:"rgba(56,189,248,0.18)",glow:"rgba(56,189,248,0.45)"},epic:{label:"EPIC",color:"#a855f7",bg:"rgba(168,85,247,0.2)",glow:"rgba(168,85,247,0.5)"},legendary:{label:"LEGENDARY",color:"#facc15",bg:"rgba(250,204,21,0.2)",glow:"rgba(250,204,21,0.55)"},mythic:{label:"MYTHIC",color:"#ff2e63",bg:"rgba(255,46,99,0.22)",glow:"rgba(255,46,99,0.6)"}},$t=[{id:"viper_pistol",name:"Viper Pistol",slot:"secondary",category:"Tactical Sidearm",rarity:"common",description:"Standard-issue Mobeen Strike AR laser sidearm. Crisp recoil control, fast energy cell swap, and pinpoint close-range accuracy.",damage:25,accuracyStat:84,fireRateMs:250,ammoCapacity:15,reloadMs:1050,rangeMeters:35,pellets:1,spread:.014,precisionMultiplier:1.8,beamColor:"#00f0ff",bodyColor:"#1e293b",accentColor:"#00f0ff",unlockLevel:1,unlockCost:0,soundType:"pistol",modelShape:"pistol"},{id:"gaper",name:"Gaper",slot:"secondary",category:"High-Impact Sidearm",rarity:"uncommon",description:"Twin-capacitor heavy energy pistol built to punch through drone shields with wider plasma impact.",damage:36,accuracyStat:78,fireRateMs:340,ammoCapacity:12,reloadMs:1250,rangeMeters:40,pellets:1,spread:.02,precisionMultiplier:1.9,beamColor:"#22c55e",bodyColor:"#17261f",accentColor:"#22c55e",unlockLevel:2,unlockCost:420,soundType:"pistol",modelShape:"heavy_pistol"},{id:"onyx",name:"Onyx",slot:"secondary",category:"Stealth Precision Pistol",rarity:"rare",description:"Carbon-obsidian silenced rail pistol delivering high-velocity core-piercing bolts with minimal bloom.",damage:44,accuracyStat:92,fireRateMs:310,ammoCapacity:10,reloadMs:1180,rangeMeters:52,pellets:1,spread:.008,precisionMultiplier:2.15,beamColor:"#38bdf8",bodyColor:"#090d16",accentColor:"#38bdf8",unlockLevel:3,unlockCost:750,soundType:"pistol",modelShape:"heavy_pistol"},{id:"phantom_9",name:"Phantom-9 Burst",slot:"secondary",category:"Auto-Burst Pistol",rarity:"epic",description:"Rapid triple-diode sidearm engineered for aggressive close-quarters arena flanks.",damage:22,accuracyStat:80,fireRateMs:145,ammoCapacity:24,reloadMs:1300,rangeMeters:34,pellets:1,spread:.028,precisionMultiplier:1.65,beamColor:"#a855f7",bodyColor:"#1e1035",accentColor:"#c084fc",unlockLevel:5,unlockCost:1150,soundType:"smg",modelShape:"pistol"},{id:"solaris_sidearm",name:"Solaris Gold-X",slot:"secondary",category:"Legendary Hand Cannon",rarity:"legendary",description:"Superheated gold-alloy thermal emitter that melts boss armor plates on precision hits.",damage:62,accuracyStat:90,fireRateMs:420,ammoCapacity:8,reloadMs:1400,rangeMeters:58,pellets:1,spread:.01,precisionMultiplier:2.3,beamColor:"#facc15",bodyColor:"#29200b",accentColor:"#facc15",unlockLevel:7,unlockCost:1850,soundType:"sniper",modelShape:"heavy_pistol"},{id:"mythic_eclipse",name:"Eclipse Nova Mk-IX",slot:"secondary",category:"Mythic Plasma Sidearm",rarity:"mythic",description:"Experimental crimson-core dual-beam pistol forged in the Mobeen Factory with zero thermal falloff.",damage:42,accuracyStat:95,fireRateMs:210,ammoCapacity:18,reloadMs:1100,rangeMeters:62,pellets:2,spread:.014,precisionMultiplier:2.2,beamColor:"#ff2e63",bodyColor:"#240814",accentColor:"#ff2e63",unlockLevel:10,unlockCost:3200,soundType:"dual",modelShape:"heavy_pistol"},{id:"vanguard_plasma",name:"Vanguard Plasma Rifle",slot:"primary",category:"Assault Blaster",rarity:"common",description:"Balanced military-grade magnetic rail rifle tuned for mid-range AR skirmishes and drone waves.",damage:29,accuracyStat:83,fireRateMs:165,ammoCapacity:30,reloadMs:1500,rangeMeters:60,pellets:1,spread:.02,precisionMultiplier:1.7,beamColor:"#00ffd5",bodyColor:"#132238",accentColor:"#00ffd5",unlockLevel:1,unlockCost:0,soundType:"rifle",modelShape:"rifle"},{id:"hyperion_smg",name:"Hyperion Laser SMG",slot:"primary",category:"Rapid Photon SMG",rarity:"uncommon",description:"Ultra-high fire-rate photon carbine that saturates fast-moving scout drones and arena opponents.",damage:18,accuracyStat:74,fireRateMs:88,ammoCapacity:42,reloadMs:1320,rangeMeters:34,pellets:1,spread:.038,precisionMultiplier:1.48,beamColor:"#ff2e93",bodyColor:"#25122b",accentColor:"#ff2e93",unlockLevel:2,unlockCost:480,soundType:"smg",modelShape:"smg"},{id:"nova_scatter",name:"Nova Scatter Blaster",slot:"primary",category:"CQB Energy Shotgun",rarity:"rare",description:"Six-beam wide plasma burst emitter devastating against close-range drone swarms.",damage:17,accuracyStat:66,fireRateMs:650,ammoCapacity:8,reloadMs:1850,rangeMeters:24,pellets:6,spread:.09,precisionMultiplier:1.38,beamColor:"#f97316",bodyColor:"#29170b",accentColor:"#f97316",unlockLevel:3,unlockCost:720,soundType:"shotgun",modelShape:"shotgun"},{id:"helios_carbine",name:"Helios Tactical Carbine",slot:"primary",category:"Precision Pulse Rifle",rarity:"rare",description:"Stabilized burst-capable military laser carbine with integrated holographic optics.",damage:35,accuracyStat:89,fireRateMs:185,ammoCapacity:26,reloadMs:1420,rangeMeters:72,pellets:1,spread:.012,precisionMultiplier:1.9,beamColor:"#38bdf8",bodyColor:"#102138",accentColor:"#38bdf8",unlockLevel:4,unlockCost:960,soundType:"rifle",modelShape:"rifle"},{id:"spectre_precision",name:"Spectre Precision Rail",slot:"primary",category:"Marksman Rail Blaster",rarity:"epic",description:"Long-barrel coherent plasma railgun built for massive critical core multiplier strikes.",damage:86,accuracyStat:97,fireRateMs:880,ammoCapacity:6,reloadMs:2050,rangeMeters:110,pellets:1,spread:.004,precisionMultiplier:2.45,beamColor:"#a855f7",bodyColor:"#19112b",accentColor:"#c084fc",unlockLevel:5,unlockCost:1350,soundType:"sniper",modelShape:"sniper"},{id:"gemini_dual",name:"Gemini Dual Blasters",slot:"primary",category:"Synchronized Akimbo",rarity:"legendary",description:"Paired left/right twin photon blasters alternating relentless dual energy arcs.",damage:23,accuracyStat:79,fireRateMs:110,ammoCapacity:38,reloadMs:1620,rangeMeters:42,pellets:2,spread:.04,precisionMultiplier:1.55,beamColor:"#facc15",bodyColor:"#26210c",accentColor:"#facc15",unlockLevel:6,unlockCost:1950,soundType:"dual",modelShape:"dual"},{id:"titan_cannon",name:"Titan Ion Cannon",slot:"primary",category:"Mythic Heavy Siege",rarity:"mythic",description:"Apex heavy ion accelerator engineered to shatter multi-phase Boss Drone shields.",damage:112,accuracyStat:85,fireRateMs:1080,ammoCapacity:5,reloadMs:2350,rangeMeters:85,pellets:1,spread:.015,precisionMultiplier:1.75,beamColor:"#ff2e63",bodyColor:"#260b14",accentColor:"#ff2e63",unlockLevel:8,unlockCost:2800,soundType:"cannon",modelShape:"cannon"}];function Yt(n){return $t.find(e=>e.id===n)||$t.find(e=>e.id==="vanguard_plasma")}const li=[{id:"energy_grenade",name:"Energy Grenade",kind:"grenade",rarity:"common",icon:"💥",description:"Virtual plasma charge triggering a 3D shockwave dealing heavy AoE damage to nearby drones.",cooldownSec:12,durationSec:1.2,maxChargesPerMatch:5,unlockCost:0,color:"#ff6b35"},{id:"flashbang",name:"Photon Flashbang",kind:"grenade",rarity:"uncommon",icon:"✨",description:"Blinding holographic flashburst that disorients enemy drones and interrupts incoming fire for 3.5s.",cooldownSec:13,durationSec:3.5,maxChargesPerMatch:5,unlockCost:280,color:"#fef08a"},{id:"emp_pulse",name:"EMP Pulse",kind:"grenade",rarity:"rare",icon:"⚡",description:"Electromagnetic shockwave that strips enemy shields instantly and stuns drones for 4.5s.",cooldownSec:15,durationSec:4.5,maxChargesPerMatch:4,unlockCost:450,color:"#38bdf8"},{id:"shield_device",name:"Shield Device",kind:"tactical",rarity:"common",icon:"🛡️",description:"Projects a hexagonal frontal holographic barrier reducing incoming virtual blasts by 70% for 6s.",cooldownSec:14,durationSec:6,maxChargesPerMatch:6,unlockCost:0,color:"#00f0ff"},{id:"repair_module",name:"Healing / Repair Module",kind:"tactical",rarity:"uncommon",icon:"💚",description:"Suit nanobots immediately restore +48 HP and +30 Shield energy during intense waves.",cooldownSec:16,durationSec:2,maxChargesPerMatch:5,unlockCost:340,color:"#10b981"},{id:"tactical_scanner",name:"Tactical Scanner",kind:"tactical",rarity:"rare",icon:"📡",description:"Sweeps the room with 3D AR pulse highlighting stealth drones, piercing cover, and granting +25% damage.",cooldownSec:14,durationSec:7,maxChargesPerMatch:6,unlockCost:480,color:"#a855f7"},{id:"drone_disruptor",name:"Drone Disruptor",kind:"tactical",rarity:"epic",icon:"🧲",description:"Hacks hostile drone navigation, slowing all targets by 65% and exposing critical cores for 6s.",cooldownSec:17,durationSec:6,maxChargesPerMatch:4,unlockCost:650,color:"#facc15"},{id:"decoy_device",name:"Decoy Device",kind:"tactical",rarity:"epic",icon:"👤",description:"Deploys a 3D holographic operator decoy that attracts hostile laser fire away from you for 6.5s.",cooldownSec:15,durationSec:6.5,maxChargesPerMatch:5,unlockCost:560,color:"#ec4899"}],Ua=[{id:"vanguard_ops",name:"Commander Vanguard",callsign:"UNIT-01",rarity:"common",description:"Frontline futuristic military operator outfitted in balanced titanium-composite AR armor.",primaryColor:"#1e3a5f",visorColor:"#00f0ff",unlockCost:0,bonusText:"+5% Reload Stability"},{id:"ghost_recon",name:"Spectre Recon",callsign:"GHOST-7",rarity:"rare",description:"Stealth cyber-infiltrator with optical HUD visor and lightweight carbon exosuit.",primaryColor:"#23163b",visorColor:"#a855f7",unlockCost:750,bonusText:"+8% Precision Core Bonus"},{id:"aegis_titan",name:"Aegis Heavy",callsign:"TITAN-4",rarity:"epic",description:"Reinforced defense specialist engineered for prolonged Drone Survival & Boss Hunt raids.",primaryColor:"#0f3329",visorColor:"#10b981",unlockCost:1100,bonusText:"+15 Max Shield Capacity"},{id:"valkyrie_prime",name:"Valkyrie Prime",callsign:"APEX-9",rarity:"legendary",description:"Elite gold-and-crimson tactical commander forged for Ranked Season champions.",primaryColor:"#36101e",visorColor:"#facc15",unlockCost:1800,bonusText:"+10% Match XP Boost"}],es=[{id:"scout_orb",name:"Scout Orb Mk-I",role:"Recon Assist",rarity:"common",description:"Orbits your 3D AR field and fires automated pulse tags every 2.2 seconds.",damagePerShot:14,fireIntervalMs:2200,shieldRegenBonus:1,unlockCost:0,color:"#00f0ff"},{id:"aegis_drone",name:"Aegis Guardian",role:"Shield Support",rarity:"rare",description:"Reinforces suit shield recharge and intercepts hostile drone volleys.",damagePerShot:12,fireIntervalMs:2400,shieldRegenBonus:4,unlockCost:650,color:"#10b981"},{id:"striker_wasp",name:"Striker Wasp X",role:"Heavy Offense",rarity:"epic",description:"Twin-emitter autonomous combat drone locking onto elite & boss weakpoints.",damagePerShot:24,fireIntervalMs:1450,shieldRegenBonus:1,unlockCost:980,color:"#f97316"}],Vs=[{id:"obsidian_neon",name:"Obsidian Neon",color:"#00f0ff",body:"#0f172a",rarity:"common",cost:0},{id:"crimson_vanguard",name:"Crimson Vanguard",color:"#ff2e63",body:"#2a0c16",rarity:"rare",cost:450},{id:"emerald_phantom",name:"Emerald Phantom",color:"#10b981",body:"#09241d",rarity:"rare",cost:520},{id:"quantum_violet",name:"Quantum Violet",color:"#a855f7",body:"#1f1038",rarity:"epic",cost:800},{id:"solar_apex",name:"Solar Apex Gold",color:"#facc15",body:"#2b2009",rarity:"legendary",cost:1200}],Wr=[{id:"tactical_alloy",name:"Tactical Alloy",body:"#1e293b",energy:"#00f0ff",finish:"none",rarity:"common",cost:0},{id:"cyber_magenta",name:"Cyber Magenta",body:"#2b0f26",energy:"#ff2e93",finish:"plasma_pulse",rarity:"rare",cost:350},{id:"aurora_emerald",name:"Aurora Matrix",body:"#0c2620",energy:"#00ffd5",finish:"holo_grid",rarity:"epic",cost:550},{id:"solar_forge",name:"Solar Forge",body:"#2b1e08",energy:"#facc15",finish:"solar_flux",rarity:"legendary",cost:900},{id:"crimson_myth",name:"Crimson Overdrive",body:"#290710",energy:"#ff2e63",finish:"plasma_pulse",rarity:"mythic",cost:1450}],jr=[{id:"factory_steel",name:"Military Alloy",color:"#00f0ff",rarity:"common",cost:0},{id:"stealth_carbon",name:"Stealth Carbon",color:"#a855f7",rarity:"rare",cost:420},{id:"golden_sentinel",name:"Golden Sentinel",color:"#facc15",rarity:"legendary",cost:880}],Ed=[{id:"bundle_viper_elite",name:"Viper & Gaper Recon Pack",rarity:"rare",description:"Unlocks Gaper Sidearm + Cyber Magenta Skin + EMP Pulse at 25% discount.",items:["gaper","cyber_magenta","emp_pulse"],cost:890,originalCost:1220},{id:"bundle_onyx_ops",name:"Onyx Stealth Operations Pack",rarity:"epic",description:"Unlocks Onyx Pistol + Spectre Recon Character + Tactical Scanner.",items:["onyx","ghost_recon","tactical_scanner"],cost:1490,originalCost:1980}],Ad=[{id:"cyber_striker",label:"Cyber Striker",emoji:"🦾",color:"#00f0ff"},{id:"neon_recon",label:"Neon Recon",emoji:"🕶️",color:"#a855f7"},{id:"aegis_titan",label:"Aegis Titan",emoji:"🛡️",color:"#10b981"},{id:"plasma_ace",label:"Plasma Ace",emoji:"⚡",color:"#facc15"},{id:"valkyrie_op",label:"Valkyrie Op",emoji:"🎯",color:"#ff2e63"},{id:"drone_master",label:"Drone Master",emoji:"🤖",color:"#38bdf8"}],Tf=["Rookie Striker","Viper Specialist","Onyx Sharpshooter","AR Drone Hunter","Boss Slayer","Squad Commander","Season 1 Legend"],Rf=[{id:"starter_bolt",label:"Starter Bolt",icon:"⚡"},{id:"precision_eye",label:"Precision Eye",icon:"🎯"},{id:"shield_wall",label:"Aegis Wall",icon:"🛡️"},{id:"boss_crown",label:"Boss Crown",icon:"👑"},{id:"streak_flame",label:"Streak Flame",icon:"🔥"},{id:"squad_star",label:"Squad Alpha",icon:"🌟"}],Td=[{tier:1,title:"200 Arena Coins",type:"coins",value:200,rarity:"common",icon:"🪙"},{tier:2,title:"Title: Viper Specialist",type:"title",value:"Viper Specialist",rarity:"uncommon",icon:"🏷️"},{tier:3,title:"350 Arena Coins",type:"coins",value:350,rarity:"uncommon",icon:"🪙"},{tier:4,title:"Skin: Cyber Magenta",type:"skin",value:"cyber_magenta",rarity:"rare",icon:"🎨"},{tier:5,title:"Drone Skin: Stealth Carbon",type:"drone_skin",value:"stealth_carbon",rarity:"rare",icon:"🤖"},{tier:6,title:"500 Arena Coins",type:"coins",value:500,rarity:"rare",icon:"🪙"},{tier:7,title:"Weapon: Onyx Pistol",type:"weapon",value:"onyx",rarity:"rare",icon:"🔫"},{tier:8,title:"Badge: Boss Crown",type:"badge",value:"boss_crown",rarity:"epic",icon:"👑"},{tier:9,title:"Skin: Aurora Matrix",type:"skin",value:"aurora_emerald",rarity:"epic",icon:"✨"},{tier:10,title:"750 Arena Coins",type:"coins",value:750,rarity:"epic",icon:"🪙"},{tier:11,title:"Drone Skin: Golden Sentinel",type:"drone_skin",value:"golden_sentinel",rarity:"legendary",icon:"🛸"},{tier:12,title:"Skin: Solar Forge",type:"skin",value:"solar_forge",rarity:"legendary",icon:"🔥"},{tier:13,title:"1000 Arena Coins",type:"coins",value:1e3,rarity:"legendary",icon:"🪙"},{tier:14,title:"Title: Season 1 Legend",type:"title",value:"Season 1 Legend",rarity:"mythic",icon:"🏆"},{tier:15,title:"Skin: Crimson Overdrive",type:"skin",value:"crimson_myth",rarity:"mythic",icon:"💎"}],Xr={omega_sentinel:{id:"omega_sentinel",name:"OMEGA SENTINEL MK-IV",subtitle:"Tri-Phase Orbital Command Core",maxHp:950,maxShield:380,phases:3,color:"#ff2e63",xpReward:460,coinReward:290,description:"Cycles through Plasma Barrage, Rotating 3D Holo-Shield, and Overdrive Drone Summon phases."},plasma_leviathan:{id:"plasma_leviathan",name:"PLASMA LEVIATHAN",subtitle:"Heavy Siege Dreadnought",maxHp:1300,maxShield:520,phases:3,color:"#f97316",xpReward:600,coinReward:380,description:"Armored 3D dreadnought with exposed thermal vents and EMP shockwave pulses."},cyber_valkyrie:{id:"cyber_valkyrie",name:"CYBER VALKYRIE APEX",subtitle:"High-Mobility Stealth Commander",maxHp:1100,maxShield:450,phases:3,color:"#a855f7",xpReward:680,coinReward:440,description:"Rapid lateral dashes, optical stealth cloaking intervals, and precision laser volleys."}},Wl=[{id:"m01_basic_training",order:1,title:"01. AR Room Calibration & First Contact",category:"training",difficulty:"Beginner",description:"Calibrate your real-world 3D AR room view and neutralize 6 scout drones.",objectiveText:"Eliminate 6 3D Scout Drones",requiredLevel:1,targetKills:6,timeLimitSec:90,enemyTypes:["practice_target","scout_drone"],xpReward:130,coinReward:90},{id:"m02_aim_calibration",order:2,title:"02. Precision Aim Training",category:"aim",difficulty:"Beginner",description:"Track fast-strafing 3D drones across your room using device gyro or touch.",objectiveText:"Destroy 10 moving targets",requiredLevel:1,targetKills:10,timeLimitSec:80,enemyTypes:["practice_target","scout_drone"],xpReward:160,coinReward:110},{id:"m03_accuracy_trial",order:3,title:"03. Viper Marksman Accuracy Trial",category:"accuracy",difficulty:"Standard",description:"Neutralize 8 drones while maintaining at least 55% accuracy.",objectiveText:"8 Eliminations with >= 55% Accuracy",requiredLevel:1,targetKills:8,timeLimitSec:90,minAccuracy:55,enemyTypes:["scout_drone","striker_drone"],xpReward:195,coinReward:135},{id:"m04_reload_drill",order:4,title:"04. Tactical Reload Mastery",category:"reload",difficulty:"Standard",description:"Perform 3 tactical reloads under pressure and eliminate 10 drones.",objectiveText:"10 Kills + 3 Tactical Reloads",requiredLevel:1,targetKills:10,timeLimitSec:100,requiredReloads:3,enemyTypes:["scout_drone","striker_drone"],xpReward:210,coinReward:145},{id:"m05_drone_sweep",order:5,title:"05. Sector Alpha Drone Sweep",category:"elimination",difficulty:"Standard",description:"Clear a mixed Scout and Striker drone squad invading your room.",objectiveText:"Eliminate 14 Hostile Drones",requiredLevel:2,targetKills:14,timeLimitSec:110,enemyTypes:["scout_drone","striker_drone"],xpReward:240,coinReward:165},{id:"m06_relay_defense",order:6,title:"06. Relay Core Defense",category:"defense",difficulty:"Standard",description:"Defend the 3D holographic Relay Core from striker and heavy waves.",objectiveText:"Defend Core & Eliminate 15 Drones",requiredLevel:2,targetKills:15,timeLimitSec:120,defenseCoreHp:320,enemyTypes:["scout_drone","striker_drone","heavy_shield_drone"],xpReward:275,coinReward:190},{id:"m07_shield_breakers",order:7,title:"07. Heavy Shield Breakers",category:"elimination",difficulty:"Hard",description:"Armored Heavy Shield Drones deployed! Use EMP Pulse or core hits.",objectiveText:"Destroy 12 Heavy & Striker Drones",requiredLevel:3,targetKills:12,timeLimitSec:120,enemyTypes:["heavy_shield_drone","striker_drone"],xpReward:310,coinReward:220},{id:"m08_blitz_timer",order:8,title:"08. 60-Second Blitz Challenge",category:"timed",difficulty:"Hard",description:"High-speed arena blitz: clear 12 drones before the countdown hits zero.",objectiveText:"12 Eliminations within 60 seconds",requiredLevel:3,targetKills:12,timeLimitSec:60,enemyTypes:["scout_drone","striker_drone"],xpReward:330,coinReward:235},{id:"m09_boss_omega",order:9,title:"09. BOSS HUNT: Omega Sentinel",category:"boss",difficulty:"Boss",description:"Confront the 3D Omega Sentinel Mk-IV across 3 combat phases.",objectiveText:"Defeat Omega Sentinel Mk-IV",requiredLevel:4,targetKills:1,timeLimitSec:180,bossId:"omega_sentinel",enemyTypes:["boss_omega","scout_drone"],xpReward:500,coinReward:340},{id:"m10_boss_leviathan",order:10,title:"10. BOSS HUNT: Plasma Leviathan",category:"boss",difficulty:"Boss",description:"Shatter the siege shield of the Plasma Leviathan Dreadnought.",objectiveText:"Defeat Plasma Leviathan",requiredLevel:5,targetKills:1,timeLimitSec:200,bossId:"plasma_leviathan",enemyTypes:["boss_leviathan","heavy_shield_drone"],xpReward:650,coinReward:430},{id:"m11_boss_valkyrie",order:11,title:"11. APEX BOSS: Cyber Valkyrie",category:"boss",difficulty:"Boss",description:"Defeat the fastest cloaked 3D drone commander in Mobeen Strike AR.",objectiveText:"Defeat Cyber Valkyrie Apex",requiredLevel:6,targetKills:1,timeLimitSec:210,bossId:"cyber_valkyrie",enemyTypes:["boss_valkyrie","stealth_assassin"],xpReward:820,coinReward:560}],jl=[{id:"daily_elim_15",type:"daily",title:"Daily AR Sweep",description:"Score 15 eliminations in any 3D AR mode today.",progress:0,target:15,xpReward:180,coinReward:140,claimed:!1},{id:"daily_precision_5",type:"daily",title:"Core Precision",description:"Land 5 critical core hits today.",progress:0,target:5,xpReward:150,coinReward:110,claimed:!1},{id:"daily_mission_1",type:"daily",title:"Solo Operation",description:"Complete 1 Solo AR or Mission run.",progress:0,target:1,xpReward:160,coinReward:120,claimed:!1},{id:"weekly_wins_5",type:"weekly",title:"Weekly Champion",description:"Win 5 matches across Solo, FFA, Teams, or Boss Hunt.",progress:0,target:5,xpReward:500,coinReward:380,claimed:!1},{id:"weekly_kills_60",type:"weekly",title:"Drone Terminator",description:"Reach 60 eliminations this week.",progress:0,target:60,xpReward:540,coinReward:420,claimed:!1},{id:"event_neon_surge",type:"event",title:"Special Event: Cyber Vanguard",description:"Defeat any 3D Boss Drone during Season 1.",progress:0,target:1,xpReward:700,coinReward:550,claimed:!1},{id:"col_weapons_4",type:"collection",title:"Arsenal Collector",description:"Unlock 4 weapons in your Army collection.",progress:2,target:4,xpReward:400,coinReward:320,claimed:!1},{id:"ach_first_blood",type:"achievement",title:"First Contact",description:"Complete your first 3D AR combat match.",progress:0,target:1,xpReward:140,coinReward:110,claimed:!1},{id:"ach_boss_slayer",type:"achievement",title:"Apex Boss Slayer",description:"Defeat 3 Boss Drones.",progress:0,target:3,xpReward:650,coinReward:500,claimed:!1}],Cf={default:{hit:"#00f0ff",precision:"#facc15",damage:"#ff2e63",friendly:"#10b981",enemy:"#ff2e63"},protanopia:{hit:"#38bdf8",precision:"#fde047",damage:"#f97316",friendly:"#06b6d4",enemy:"#eab308"},deuteranopia:{hit:"#60a5fa",precision:"#facc15",damage:"#ec4899",friendly:"#38bdf8",enemy:"#f97316"},tritanopia:{hit:"#22d3ee",precision:"#fb7185",damage:"#ef4444",friendly:"#2dd4bf",enemy:"#f43f5e"}},Xl={};class Pf{constructor(){U(this,"webVideoEl",null);U(this,"webStream",null);U(this,"cameraActive",!1)}get isAndroid(){return typeof window<"u"&&!!window.MobeenNative?.isNativeAndroid?.()}getAppInfo(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getAppInfo())}catch{}return{appName:"Mobeen Strike AR",packageName:"com.sardarmobeen.mobeenstrikear",versionName:"3.0.0",versionCode:5,creator:"Created & Developed by Sardar Mobeen"}}getBuildSupabaseConfig(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getBuildSupabaseConfig())}catch{return{url:"",anonKey:""}}return{url:Xl?.VITE_SUPABASE_URL||"",anonKey:Xl?.VITE_SUPABASE_ANON_KEY||""}}getDeviceCapabilities(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getDeviceCapabilities())}catch{}const e=typeof navigator<"u"?navigator:{},t=!!(e.mediaDevices&&e.mediaDevices.getUserMedia),i=e.hardwareConcurrency||4,s=(e.deviceMemory||4)*1024,a=s<=4096||i<=4;return{manufacturer:"Web Preview",model:"Browser Runtime",device:"web",androidVersion:"N/A (Install APK on Android 12-16 for CameraX & ARCore)",sdkInt:0,totalRamMb:s,availableRamMb:Math.round(s*.55),isLowRamDevice:a,cpuCores:i,hasCamera:t,hasBackCamera:t,cameraHardwareLevel:t?"WEB_MEDIA_DEVICES":"NONE",hasGyroscope:typeof DeviceOrientationEvent<"u",hasRotationVector:typeof DeviceOrientationEvent<"u",hasAccelerometer:typeof DeviceMotionEvent<"u",arCoreSupported:!1,arCoreStatus:"ANDROID_APK_REQUIRED",depthSupported:!1,recommendedArMode:t?"estimated_vision":"practice_fallback",modeExplanation:t?"Browser preview mode: real CameraX and Google ARCore activate automatically inside the Android APK.":"No camera detected. Running Non-AR Practice Arena fallback.",recommendedGraphics:a?"low":"medium",recommendedFps:a?30:60,android12Plus:!1}}hasCameraPermission(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.hasCameraPermission():this.cameraActive}requestCameraPermission(){return this.isAndroid&&window.MobeenNative?new Promise(e=>{const t=i=>{window.removeEventListener("native:cameraPermission",t);const s=i.detail;e(!!s?.granted)};window.addEventListener("native:cameraPermission",t),window.MobeenNative.requestCameraPermission()}):this.startCamera("medium")}async startCamera(e){if(typeof document<"u"&&(document.documentElement.classList.add("ar-camera-active"),document.body.classList.add("ar-camera-active")),this.isAndroid&&window.MobeenNative){const t=await new Promise(i=>{let s=!1;const a=c=>{s||(s=!0,window.removeEventListener("native:cameraState",r),window.removeEventListener("native:cameraPermission",o),window.clearTimeout(l),i(c))},r=c=>{const u=c.detail?.state;u==="active"?a(!0):(u==="error"||u==="permission_denied")&&a(!1)},o=c=>{c.detail?.granted===!1&&a(!1)},l=window.setTimeout(()=>{a(!!window.MobeenNative?.hasCameraPermission?.())},3500);window.addEventListener("native:cameraState",r),window.addEventListener("native:cameraPermission",o),window.MobeenNative.startCamera(e),window.MobeenNative.startSensors()});return this.cameraActive=t,!t&&typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),t}if(typeof navigator<"u"&&navigator.mediaDevices?.getUserMedia)try{const t=e==="low"?{width:640,height:480}:e==="high"?{width:1280,height:720}:{width:960,height:540};return this.webStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},...t},audio:!1}),this.webVideoEl||(this.webVideoEl=document.createElement("video"),this.webVideoEl.id="web-camera-bg",this.webVideoEl.autoplay=!0,this.webVideoEl.muted=!0,this.webVideoEl.playsInline=!0,document.body.prepend(this.webVideoEl)),this.webVideoEl.srcObject=this.webStream,await this.webVideoEl.play(),this.cameraActive=!0,!0}catch{return this.cameraActive=!1,typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),!1}return typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),!1}stopCamera(){if(typeof document<"u"&&(document.documentElement.classList.remove("ar-camera-active"),document.body.classList.remove("ar-camera-active")),this.cameraActive=!1,this.isAndroid&&window.MobeenNative){window.MobeenNative.stopCamera(),window.MobeenNative.stopSensors();return}this.webStream&&(this.webStream.getTracks().forEach(e=>e.stop()),this.webStream=null),this.webVideoEl&&(this.webVideoEl.remove(),this.webVideoEl=null)}setCameraQuality(e){this.isAndroid&&window.MobeenNative&&window.MobeenNative.setCameraQuality(e)}triggerHaptic(e,t){if(t){if(this.isAndroid&&window.MobeenNative)window.MobeenNative.triggerHaptic(e);else if(typeof navigator<"u"&&navigator.vibrate){const i=e==="heavy_fire"?35:e==="damage"?[40,30,50]:18;navigator.vibrate(i)}}}openExternalAuthUrl(e){this.isAndroid&&window.MobeenNative?window.MobeenNative.openExternalAuthUrl(e):window.location.href=e}getLocalIp(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.getLocalIp():"192.168.1.100"}startLanHost(e,t,i){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.startLanHost(e,t,i))}catch(s){return{ok:!1,error:s.message}}return{ok:!1,error:"LAN Wi-Fi/Hotspot hosting requires the Android APK"}}connectLanHost(e,t){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.connectLanHost(e,t))}catch(i){return{ok:!1,error:i.message}}return{ok:!1,error:"LAN Wi-Fi connection requires the Android APK"}}sendLanMessage(e){return this.isAndroid&&window.MobeenNative?window.MobeenNative.sendLanMessage(JSON.stringify(e)):!1}startLanDiscovery(){this.isAndroid&&window.MobeenNative&&window.MobeenNative.startLanDiscovery()}stopLan(){this.isAndroid&&window.MobeenNative&&window.MobeenNative.stopLan()}clearCache(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.clearAppCache():!0}setOrientationMode(e){if(this.isAndroid&&window.MobeenNative){window.MobeenNative.setOrientationMode(e);return}typeof screen<"u"&&screen.orientation?.lock&&(e==="gameplay_landscape"||e==="landscape_lock"?screen.orientation.lock("landscape").catch(()=>{}):e==="portrait_menu"?screen.orientation.lock("portrait").catch(()=>{}):screen.orientation.unlock?.())}async shareInvite(e,t=!0){if(this.isAndroid&&window.MobeenNative)return window.MobeenNative.shareInvite(e,t),!0;if(t&&typeof window<"u")return window.open(`https://wa.me/?text=${encodeURIComponent(e)}`,"_blank","noopener"),!0;if(typeof navigator<"u"&&navigator.share)try{return await navigator.share({title:"Mobeen Strike AR Match Invite",text:e}),!0}catch{return!1}try{return await navigator.clipboard?.writeText(e),!0}catch{return!1}}onOrientationChanged(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s&&e(s)};return window.addEventListener("native:orientationChanged",t),()=>window.removeEventListener("native:orientationChanged",t)}onRoomInvite(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s?.roomCode&&e(s.roomCode)};return window.addEventListener("native:roomInvite",t),()=>window.removeEventListener("native:roomInvite",t)}onSensor(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s&&e(s)};return window.addEventListener("native:sensor",t),()=>window.removeEventListener("native:sensor",t)}onCoverFrame(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s&&e(s)};return window.addEventListener("native:coverFrame",t),()=>window.removeEventListener("native:coverFrame",t)}onOAuthCallback(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s?.url&&e(s.url)};return window.addEventListener("native:oauthCallback",t),()=>window.removeEventListener("native:oauthCallback",t)}onLanMessage(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s&&e(s)};return window.addEventListener("native:lan:message",t),()=>window.removeEventListener("native:lan:message",t)}onLanRooms(e){if(typeof window>"u")return()=>{};const t=i=>{const s=i.detail;s?.rooms&&e(s.rooms)};return window.addEventListener("native:lan:rooms",t),()=>window.removeEventListener("native:lan:rooms",t)}}const Ne=new Pf,ar="https://ecuzkxkprmjhkesczccp.supabase.co",rr="sb_publishable_Z7cA3CldyWWrf5qNMHt-pw_r1LhIQQi",Ai={cloudConfig:"msar_cloud_config_v2",localState:"msar_local_state_v2",settings:"msar_settings_v2"},Yl={graphics:"medium",fpsLimit:60,textureQuality:"medium",shadowQuality:"low",effectsQuality:"medium",resolutionScale:1,dynamicResolution:!0,batterySaver:!1,cameraQuality:"medium",masterVolume:.85,sfxVolume:.9,musicVolume:.35,voiceChatMode:"muted",hapticsEnabled:!0,crosshairStyle:"tactical_cross",crosshairColor:"#00f0ff",crosshairSize:1,cameraSensitivity:1,aimSensitivity:1,adsSensitivity:.8,gyroEnabled:!0,orientationMode:"auto_rotate",hudLayout:"standard",leftHanded:!1,autoRotation:!0,hudOpacity:.9,colorblindMode:"default",language:"en",showCoverOverlay:!0,safePlayAcknowledged:!1};function Lf(n,e){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let i=n;for(let s=0;s<e;s++)i+=t[Math.floor(Math.random()*t.length)];return i}function As(n){return Math.max(1,Math.floor(Math.sqrt(Math.max(0,n)/180))+1)}function kf(n){return n>=3200?"Apex Legend":n>=2600?"Cyber Master":n>=2100?"Diamond I":n>=1750?"Platinum I":n>=1450?"Gold I":n>=1200?"Silver I":"Bronze I"}function Kl(){return[{item_type:"primary",item_id:"vanguard_plasma",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"primary"},{item_type:"secondary",item_id:"viper_pistol",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"secondary"},{item_type:"tactical",item_id:"shield_device",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"tactical"},{item_type:"grenade",item_id:"energy_grenade",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"grenade"},{item_type:"character",item_id:"vanguard_ops",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"character"},{item_type:"skin",item_id:"obsidian_neon",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"armor_skin"},{item_type:"weapon_skin",item_id:"tactical_alloy",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{}},{item_type:"drone_skin",item_id:"factory_steel",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{}},{item_type:"companion",item_id:"scout_orb",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"companion"}]}function Jl(){return[{name:"Alpha Assault",primary:"vanguard_plasma",secondary:"viper_pistol",special:"vanguard_plasma",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"},{name:"Recon Strike",primary:"vanguard_plasma",secondary:"viper_pistol",special:"viper_pistol",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"},{name:"Boss Siege",primary:"vanguard_plasma",secondary:"viper_pistol",special:"vanguard_plasma",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"}]}function or(n,e,t=!0){const i=e||`guest_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,s=(n||`Striker_${Math.floor(1e3+Math.random()*9e3)}`).replace(/[^a-zA-Z0-9_]/g,"").slice(0,20)||"Striker01";return{id:i,player_code:Lf("MS-",6),username:s,display_name:s,country_code:"PK",avatar_id:"cyber_striker",character_id:"vanguard_ops",armor_skin:"obsidian_neon",drone_skin:"factory_steel",title:"Rookie Striker",badge:"starter_bolt",squad_id:null,squad_name:null,squad_tag:null,is_guest:t,email:null,email_verified:!1,google_linked:!1,level:1,xp:0,coins:850,battle_pass_xp:0,battle_pass_tier:1,daily_login_streak:1,last_daily_claim_date:null,rank_points:1e3,rank_tier:"Bronze I",wins:0,losses:0,draws:0,matches_played:0,kills:0,deaths:0,shots_fired:0,shots_hit:0,precision_hits:0,win_streak:0,best_win_streak:0,total_play_seconds:0,armor_level:1,shield_level:1,active_companion:"scout_orb",online_status:"online",privacy_settings:{profileVisibility:"public",showOnline:!0,allowFriendRequests:!0,allowInvites:!0,showMatchHistory:!0,safePlayParentalLock:!1},alert_settings:{matchInvites:!0,friendRequests:!0,dailyRewards:!0,missionReminders:!0,squadAlerts:!0,events:!0}}}class If{constructor(){U(this,"supabase",null);U(this,"cloudConfig",{url:ar,anonKey:rr});U(this,"state");U(this,"settings");U(this,"listeners",new Set);U(this,"passwordRecoveryMode",!1);U(this,"passwordRecoveryError",null);U(this,"lastResetSentMs",0);this.settings=this.loadSettings(),this.state=this.loadLocalState(),this.initCloudClient(),this.bindOAuthDeepLink()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){this.saveLocalState(),this.listeners.forEach(e=>e())}get client(){return this.supabase}get isCloudConnected(){return this.supabase!==null}get isSignedInCloud(){return this.supabase!==null&&!!(this.state.profile&&!this.state.profile.is_guest)}getCloudConfig(){return{...this.cloudConfig}}setCloudConfig(e,t){const i=e.trim().replace(/\/+$/,""),s=t.trim();return!i||!s?(localStorage.removeItem(Ai.cloudConfig),this.cloudConfig={url:ar,anonKey:rr},this.initCloudClient(),this.emit(),{ok:!0}):i.startsWith("https://")?s.includes("service_role")||s.startsWith("sb_secret_")?{ok:!1,error:"Security block: never enter a service_role or secret key in the client app."}:(this.cloudConfig={url:i,anonKey:s},localStorage.setItem(Ai.cloudConfig,JSON.stringify(this.cloudConfig)),this.initCloudClient(),this.emit(),{ok:!0}):{ok:!1,error:"Supabase URL must start with https://"}}initCloudClient(){const e=Ne.getBuildSupabaseConfig();let t={};try{const a=localStorage.getItem(Ai.cloudConfig);a&&(t=JSON.parse(a))}catch{}const i=t.url||e.url||ar,s=t.anonKey||e.anonKey||rr;this.cloudConfig={url:i,anonKey:s},this.supabase=Af(i,s,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,flowType:"pkce"},realtime:{params:{eventsPerSecond:20}}})}bindOAuthDeepLink(){Ne.onOAuthCallback(async e=>{await this.handleOAuthCallbackUrl(e)})}get isPasswordRecoveryActive(){return this.passwordRecoveryMode}get recoveryError(){return this.passwordRecoveryError}clearPasswordRecovery(){this.passwordRecoveryMode=!1,this.passwordRecoveryError=null,this.emit()}async handleOAuthCallbackUrl(e){if(!this.supabase)return{ok:!1,error:"Cloud client unavailable"};try{const t=new URL(e),i=t.searchParams.get("code"),s=t.searchParams.get("error_description")||t.searchParams.get("error"),a=t.searchParams.get("type")==="recovery"||t.hash.includes("type=recovery")||t.pathname.includes("reset");if(s){const r=decodeURIComponent(s.replace(/\+/g," "));return(a||r.toLowerCase().includes("expired")||r.toLowerCase().includes("otp"))&&(this.passwordRecoveryMode=!0,this.passwordRecoveryError=r,this.emit()),{ok:!1,recovery:a,error:r}}if(i){const{data:r,error:o}=await this.supabase.auth.exchangeCodeForSession(i);if(o)return a&&(this.passwordRecoveryMode=!0,this.passwordRecoveryError=o.message,this.emit()),{ok:!1,recovery:a,error:o.message};if(a)return this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit(),{ok:!0,recovery:!0};if(r.user)return await this.hydrateFromCloudUser(r.user),this.emit(),{ok:!0}}if(t.hash&&t.hash.includes("access_token=")){const r=new URLSearchParams(t.hash.slice(1)),o=r.get("access_token"),l=r.get("refresh_token");if(o&&l){const{data:c,error:u}=await this.supabase.auth.setSession({access_token:o,refresh_token:l});if(u)return{ok:!1,error:u.message};if(a)return this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit(),{ok:!0,recovery:!0};if(c.user)return await this.hydrateFromCloudUser(c.user),this.emit(),{ok:!0}}}return{ok:!1,error:"Callback contained no authorization code"}}catch(t){return{ok:!1,error:t.message}}}async restoreSession(){if(this.supabase){this.supabase.auth.onAuthStateChange(e=>{e==="PASSWORD_RECOVERY"&&(this.passwordRecoveryMode=!0,this.passwordRecoveryError=null,this.emit())});try{if(typeof window<"u"&&(window.location.search.includes("code=")||window.location.hash.includes("access_token=")||window.location.search.includes("error=")||window.location.hash.includes("type=recovery"))&&(await this.handleOAuthCallbackUrl(window.location.href),this.passwordRecoveryMode))return null;const{data:e}=await this.supabase.auth.getUser();if(e.user)return await this.hydrateFromCloudUser(e.user),this.emit(),this.state.profile}catch{}}return this.state.profile}async hydrateFromCloudUser(e){if(!this.supabase)return;const t=this.state.profile?.is_guest?{...this.state.profile}:null,i=t?[...this.state.inventory]:[],{data:s}=await this.supabase.from("msar_profiles").select("*, msar_squads(name, tag)").eq("id",e.id).maybeSingle(),a=!!(e.app_metadata?.provider==="google"||e.identities?.some(h=>h.provider==="google"));if(s){const h=s.msar_squads,d=Array.isArray(s.guest_migrated_nonces)?s.guest_migrated_nonces:[],f=!!(t&&t.id&&!d.includes(t.id)&&(t.xp>0||t.coins>850)),p=f?Number(s.coins)+Math.max(0,t.coins-850):Number(s.coins),v=f?Number(s.xp)+t.xp:Number(s.xp);this.state.profile={...or(s.username,e.id,!1),...s,coins:p,xp:v,level:As(v),squad_name:h?.name||null,squad_tag:h?.tag||null,email:e.email||null,email_verified:!!e.email_confirmed_at,google_linked:a,is_guest:!1},f&&await this.supabase.from("msar_profiles").update({xp:v,coins:p,level:As(v),guest_migrated_nonces:[...d,t.id],updated_at:new Date().toISOString()}).eq("id",e.id)}else{const h=(t?.username||e.user_metadata?.username||e.user_metadata?.full_name||e.email?.split("@")[0]||"Striker").replace(/[^a-zA-Z0-9_]/g,"").slice(0,15),d=`${h.length>=3?h:"Striker"}_${e.id.slice(0,5)}`,f=or(d,e.id,!1);f.display_name=e.user_metadata?.full_name||t?.display_name||d,f.avatar_url=e.user_metadata?.avatar_url||null,f.email=e.email||null,f.email_verified=!!e.email_confirmed_at,f.google_linked=a,t&&(f.xp=t.xp,f.level=As(t.xp),f.coins=Math.max(f.coins,t.coins),f.wins=t.wins,f.kills=t.kills,f.matches_played=t.matches_played),await this.supabase.from("msar_profiles").upsert({id:e.id,player_code:f.player_code,username:f.username,display_name:f.display_name,avatar_url:f.avatar_url,country_code:f.country_code,level:f.level,xp:f.xp,coins:f.coins,wins:f.wins,kills:f.kills,matches_played:f.matches_played,guest_migrated_nonces:t?[t.id]:[],is_guest:!1,online_status:"online"}),this.state.profile=f;const p=i.length>0?i:Kl();for(const v of p)await this.supabase.from("msar_inventory").upsert({user_id:e.id,...v},{onConflict:"user_id,item_type,item_id"})}const[r,o,l,c,u]=await Promise.all([this.supabase.from("msar_inventory").select("*").eq("user_id",e.id),this.supabase.from("msar_mission_progress").select("*").eq("user_id",e.id),this.supabase.from("msar_battle_pass_claims").select("tier").eq("user_id",e.id),this.supabase.from("msar_match_participants").select("*, msar_matches(game_mode, is_multiplayer, is_ranked, ar_mode, duration_seconds, server_validated, metadata)").eq("user_id",e.id).order("created_at",{ascending:!1}).limit(25),this.supabase.from("msar_transactions").select("*").eq("user_id",e.id).order("created_at",{ascending:!1}).limit(30)]);if(r.data&&r.data.length>0&&(this.state.inventory=r.data),o.data){const h={};for(const d of o.data)h[d.mission_id]=d;this.state.missions=h}l.data&&(this.state.claimedBattlePassTiers=l.data.map(h=>Number(h.tier))),u.data&&(this.state.transactions=u.data),c.data&&(this.state.matches=c.data.map(h=>{const d=h.msar_matches||{},f=d.metadata||{};return{id:String(h.match_id||h.id),game_mode:String(d.game_mode||"solo"),is_multiplayer:!!d.is_multiplayer,is_ranked:!!d.is_ranked,ar_mode:d.ar_mode||"estimated_vision",duration_seconds:Number(d.duration_seconds||0),outcome:h.outcome||"win",kills:Number(h.kills||0),deaths:Number(h.deaths||0),shots_fired:Number(h.shots_fired||0),shots_hit:Number(h.shots_hit||0),precision_hits:Number(h.precision_hits||0),accuracy:Number(h.accuracy||0),damage_dealt:Number(h.damage_dealt||0),xp_earned:Number(h.xp_earned||0),coins_earned:Number(h.coins_earned||0),rank_delta:Number(h.rank_delta||0),server_validated:!!d.server_validated,mission_id:f.mission_id||null,waves_cleared:Number(f.waves_cleared||0),boss_defeated:!!f.boss_defeated,opponents:Array.isArray(h.opponents)?h.opponents:[],created_at:String(h.created_at||new Date().toISOString())}})),await this.supabase.from("msar_profiles").update({online_status:"online",last_seen_at:new Date().toISOString()}).eq("id",e.id),this.pushLocalNotification("system","Cloud Account Synced",`Welcome back, ${this.state.profile?.display_name}!`)}async signInWithGoogle(){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const e=Ne.isAndroid?"com.sardarmobeen.mobeenstrikear://auth/callback":window.location.origin+window.location.pathname,{data:t,error:i}=await this.supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:e,skipBrowserRedirect:Ne.isAndroid,queryParams:{prompt:"select_account",access_type:"offline"}}});return i?{ok:!1,error:i.message}:(t?.url&&Ne.isAndroid&&Ne.openExternalAuthUrl(t.url),{ok:!0,message:"Opening Google Sign-In..."})}async signInEmail(e,t){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const{data:i,error:s}=await this.supabase.auth.signInWithPassword({email:e.trim(),password:t});return s?{ok:!1,error:s.message}:(i.user&&(await this.hydrateFromCloudUser(i.user),this.emit()),{ok:!0})}async signUpEmail(e,t,i){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const s=i.trim().replace(/[^a-zA-Z0-9_]/g,"").slice(0,20);if(s.length<3)return{ok:!1,error:"Username must be at least 3 characters."};const{data:a,error:r}=await this.supabase.auth.signUp({email:e.trim(),password:t,options:{data:{username:s,full_name:s},emailRedirectTo:Ne.isAndroid?"com.sardarmobeen.mobeenstrikear://auth/callback":window.location.origin}});return r?{ok:!1,error:r.message}:a.user&&a.user.identities&&a.user.identities.length===0?{ok:!1,error:"An account with this email already exists. Try signing in or using Forgot Password."}:a.user&&a.session?(await this.hydrateFromCloudUser(a.user),this.emit(),{ok:!0,message:"Account created & signed in!"}):{ok:!0,message:"Account created! Check your email inbox to confirm your account."}}async signInGuest(e){return(!this.state.profile||!this.state.profile.is_guest)&&(this.state.profile=or(e?.trim()||void 0,void 0,!0)),this.emit(),{ok:!0,message:"Offline Guest Mode active — full Solo 3D AR, Army, Factory & Coins work offline and safely merge once when linked."}}async linkGuestWithEmail(e,t){const i=this.state.profile?.username||"Striker";return this.signUpEmail(e,t,i)}async resetPassword(e){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const t=Date.now(),i=6e4-(t-this.lastResetSentMs);if(i>0)return{ok:!1,error:`Please wait ${Math.ceil(i/1e3)}s before resending a reset link.`,cooldownSec:Math.ceil(i/1e3)};const s=Ne.isAndroid?"com.sardarmobeen.mobeenstrikear://auth/callback?type=recovery":`${window.location.origin}${window.location.pathname}?type=recovery`,{error:a}=await this.supabase.auth.resetPasswordForEmail(e.trim(),{redirectTo:s});return a?{ok:!1,error:a.message}:(this.lastResetSentMs=t,{ok:!0,message:"Password reset email sent! Open the link in your inbox to set a new password."})}async updatePassword(e){if(!this.supabase)return{ok:!1,error:"Cloud account required."};if(e.length<6)return{ok:!1,error:"Password must be at least 6 characters."};const{error:t}=await this.supabase.auth.updateUser({password:e});return t?{ok:!1,error:t.message}:(this.passwordRecoveryMode=!1,this.passwordRecoveryError=null,this.emit(),{ok:!0})}async updateEmail(e){if(!this.supabase)return{ok:!1,error:"Cloud account required."};const{error:t}=await this.supabase.auth.updateUser({email:e.trim()});return t?{ok:!1,error:t.message}:{ok:!0,message:"Confirmation links sent to verify your new email address."}}async revokeAllSessions(){if(!this.supabase)return{ok:!0};const{error:e}=await this.supabase.auth.signOut({scope:"global"});return this.state.profile=null,this.emit(),e?{ok:!1,error:e.message}:{ok:!0}}async runNetworkDiagnostics(){const e=performance.now();let t=!1;try{t=(await fetch(`${this.cloudConfig.url}/auth/v1/health`,{headers:{apikey:this.cloudConfig.anonKey}})).ok}catch{t=!1}return{cloudReachable:t,latencyMs:Math.round(performance.now()-e),localIp:Ne.getLocalIp(),online:typeof navigator<"u"?navigator.onLine:!0}}async signOut(){this.supabase&&this.state.profile&&!this.state.profile.is_guest&&(await this.supabase.from("msar_profiles").update({online_status:"offline",last_seen_at:new Date().toISOString()}).eq("id",this.state.profile.id),await this.supabase.auth.signOut()),this.state.profile=null,this.emit()}async deleteAccount(){if(this.supabase&&this.state.profile&&!this.state.profile.is_guest){const{error:e}=await this.supabase.functions.invoke("msar-delete-account",{body:{}});if(e)return{ok:!1,error:e.message};await this.supabase.auth.signOut({scope:"global"})}return localStorage.removeItem(Ai.localState),this.state=this.createEmptyState(),this.emit(),{ok:!0}}getState(){return this.state}getProfile(){return this.state.profile}getSettings(){return{...this.settings}}getActiveLoadout(){return this.state.loadouts[this.state.activeLoadoutIndex]||this.state.loadouts[0]}selectLoadout(e){e>=0&&e<this.state.loadouts.length&&(this.state.activeLoadoutIndex=e,this.emit())}updateActiveLoadout(e){const t=this.getActiveLoadout();this.state.loadouts[this.state.activeLoadoutIndex]={...t,...e},e.character&&this.state.profile&&(this.state.profile.character_id=e.character),this.isSignedInCloud&&this.state.profile&&this.supabase.from("msar_profiles").update({loadouts:this.state.loadouts,active_loadout_index:this.state.activeLoadoutIndex,character_id:this.state.profile.character_id}).eq("id",this.state.profile.id),this.emit()}updateSettings(e){return this.settings={...this.settings,...e},localStorage.setItem(Ai.settings,JSON.stringify(this.settings)),this.emit(),this.settings}async updateProfile(e){if(!this.state.profile)return{ok:!1,error:"Not signed in"};if(this.state.profile={...this.state.profile,...e},this.isSignedInCloud){const t=this.state.profile,{error:i}=await this.supabase.from("msar_profiles").update({display_name:t.display_name,country_code:t.country_code,avatar_id:t.avatar_id,character_id:t.character_id,armor_skin:t.armor_skin,title:t.title,badge:t.badge,armor_level:t.armor_level,shield_level:t.shield_level,active_companion:t.active_companion,privacy_settings:t.privacy_settings,alert_settings:t.alert_settings,updated_at:new Date().toISOString()}).eq("id",t.id);if(i)return{ok:!1,error:i.message}}return this.emit(),{ok:!0}}isItemUnlocked(e,t){return this.state.inventory.some(i=>i.item_type===e&&i.item_id===t)}getInventoryItem(e,t){return this.state.inventory.find(i=>i.item_type===e&&i.item_id===t)}getWeaponCustomization(e){const t=$t.find(a=>a.id===e)||$t[0],s=this.getInventoryItem(t.slot,e)?.custom_config||{};return{skinId:s.skinId||"tactical_alloy",primaryColor:s.primaryColor||t.bodyColor,energyColor:s.energyColor||t.beamColor,animatedFinish:s.animatedFinish||"none",optics:!!s.optics,energyCore:!!s.energyCore,coolingVent:!!s.coolingVent}}async saveWeaponCustomization(e,t){const i=$t.find(a=>a.id===e);if(!i)return;const s=this.getInventoryItem(i.slot,e);s&&(s.custom_config={...s.custom_config,...t},this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_inventory").update({custom_config:s.custom_config}).eq("user_id",this.state.profile.id).eq("item_type",i.slot).eq("item_id",e),this.emit())}async purchaseItem(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};if(this.isItemUnlocked(e.type,e.id))return{ok:!0};if(e.requiredLevel&&t.level<e.requiredLevel)return{ok:!1,error:`Requires Level ${e.requiredLevel}`};if(t.coins<e.cost)return{ok:!1,error:`Insufficient coins (need ${e.cost}, have ${t.coins})`};t.coins-=e.cost;const i={item_type:e.type,item_id:e.id,rarity:e.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}};this.state.inventory.push(i);const s={id:`tx_${Date.now()}`,item_id:e.id,item_name:e.name,category:e.type,coins_spent:e.cost,coins_earned:0,balance_after:t.coins,created_at:new Date().toISOString()};this.state.transactions=[s,...this.state.transactions].slice(0,40);const a=this.state.challenges.find(r=>r.id==="col_weapons_4");if(a&&(e.type==="primary"||e.type==="secondary")){const r=this.state.inventory.filter(o=>o.item_type==="primary"||o.item_type==="secondary").length;a.progress=Math.min(a.target,r)}return this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_profiles").update({coins:t.coins}).eq("id",t.id),this.supabase.from("msar_inventory").upsert({user_id:t.id,...i},{onConflict:"user_id,item_type,item_id"}),this.supabase.from("msar_transactions").insert({user_id:t.id,item_id:e.id,item_name:e.name,category:e.type,coins_spent:e.cost,balance_after:t.coins})]),this.emit(),{ok:!0}}async purchaseBundle(e){const t=Ed.find(a=>a.id===e),i=this.state.profile;if(!t||!i)return{ok:!1,error:"Bundle unavailable"};if(i.coins<t.cost)return{ok:!1,error:`Need ${t.cost} coins`};i.coins-=t.cost;const s={gaper:{type:"secondary",rarity:"uncommon"},onyx:{type:"secondary",rarity:"rare"},cyber_magenta:{type:"weapon_skin",rarity:"rare"},emp_pulse:{type:"grenade",rarity:"rare"},ghost_recon:{type:"character",rarity:"rare"},tactical_scanner:{type:"tactical",rarity:"rare"}};for(const a of t.items){const r=s[a];r&&!this.isItemUnlocked(r.type,a)&&this.state.inventory.push({item_type:r.type,item_id:a,rarity:r.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}})}return this.state.transactions=[{id:`tx_${Date.now()}`,item_id:t.id,item_name:t.name,category:"bundle",coins_spent:t.cost,coins_earned:0,balance_after:i.coins,created_at:new Date().toISOString()},...this.state.transactions].slice(0,40),this.isSignedInCloud&&await this.supabase.from("msar_profiles").update({coins:i.coins}).eq("id",i.id),this.emit(),{ok:!0}}async upgradeWeapon(e){const t=$t.find(r=>r.id===e),i=this.state.profile;if(!t||!i)return{ok:!1,error:"Weapon not found"};const s=this.getInventoryItem(t.slot,e);if(!s)return{ok:!1,error:"Unlock weapon first"};if(s.upgrade_level>=5)return{ok:!1,error:"Max upgrade level (5)"};const a=s.upgrade_level*220;return i.coins<a?{ok:!1,error:`Need ${a} coins`}:(i.coins-=a,s.upgrade_level+=1,this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_profiles").update({coins:i.coins}).eq("id",i.id),this.supabase.from("msar_inventory").update({upgrade_level:s.upgrade_level}).eq("user_id",i.id).eq("item_type",t.slot).eq("item_id",e)]),this.emit(),{ok:!0})}async claimDailyLoginReward(){const e=this.state.profile;if(!e)return{ok:!1,error:"Sign in required"};const t=new Date().toISOString().slice(0,10);if(e.last_daily_claim_date===t)return{ok:!1,error:"Already claimed today! Come back tomorrow."};const i=150+Math.min(6,e.daily_login_streak)*50;return e.coins+=i,e.daily_login_streak+=1,e.last_daily_claim_date=t,this.state.transactions=[{id:`daily_${Date.now()}`,item_id:"daily_login",item_name:`Day ${e.daily_login_streak} Login Bonus`,category:"daily_reward",coins_spent:0,coins_earned:i,balance_after:e.coins,created_at:new Date().toISOString()},...this.state.transactions].slice(0,40),this.isSignedInCloud&&await this.supabase.from("msar_profiles").update({coins:e.coins,daily_login_streak:e.daily_login_streak,last_daily_claim_date:t}).eq("id",e.id),this.emit(),{ok:!0,coins:i}}async claimBattlePassTier(e){const t=this.state.profile,i=Td.find(s=>s.tier===e);if(!t||!i)return{ok:!1,error:"Reward unavailable"};if(t.battle_pass_tier<e)return{ok:!1,error:`Reach Battle Pass Tier ${e} first`};if(this.state.claimedBattlePassTiers.includes(e))return{ok:!1,error:"Already claimed"};if(this.state.claimedBattlePassTiers.push(e),i.type==="coins")t.coins+=Number(i.value);else if(i.type==="skin")this.isItemUnlocked("weapon_skin",String(i.value))||this.state.inventory.push({item_type:"weapon_skin",item_id:String(i.value),rarity:i.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}});else if(i.type==="drone_skin")this.isItemUnlocked("drone_skin",String(i.value))||this.state.inventory.push({item_type:"drone_skin",item_id:String(i.value),rarity:i.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}});else if(i.type==="weapon"){const s=$t.find(a=>a.id===i.value);s&&!this.isItemUnlocked(s.slot,s.id)&&this.state.inventory.push({item_type:s.slot,item_id:s.id,rarity:s.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}})}else i.type==="title"?t.title=String(i.value):i.type==="badge"&&(t.badge=String(i.value));return this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_battle_pass_claims").upsert({user_id:t.id,season_id:"S1_CYBER_VANGUARD",tier:e},{onConflict:"user_id,season_id,tier"}),this.supabase.from("msar_profiles").update({coins:t.coins,title:t.title,badge:t.badge}).eq("id",t.id)]),this.emit(),{ok:!0,message:`Claimed Tier ${e}: ${i.title}!`}}getWeaponStats(e){const t=$t.find(r=>r.id===e)||$t[0],i=this.getInventoryItem(t.slot,e),s=i?.upgrade_level||1,a=i?.custom_config||{};return{damage:Math.round(t.damage*(1+(s-1)*.12)*(a.energyCore?1.15:1)),accuracyStat:Math.min(99,t.accuracyStat+(s-1)*2+(a.optics?6:0)),fireRateMs:Math.round(t.fireRateMs*(a.coolingVent?.88:1)),ammoCapacity:t.ammoCapacity+(s-1)*2,reloadMs:Math.round(t.reloadMs*(a.coolingVent?.85:1)),precisionMultiplier:Number((t.precisionMultiplier+(a.optics?.25:0)).toFixed(2))}}async submitMatchResult(e){const t=this.state.profile,i=e.shots_fired>0?Number((e.shots_hit/e.shots_fired*100).toFixed(1)):0,s=`msar_${Date.now()}_${Math.random().toString(36).slice(2,10)}`;let a=!1,r=(e.outcome==="win"?180:e.outcome==="draw"?95:55)+e.kills*24+e.precision_hits*12+(e.waves_cleared||0)*40+(e.boss_defeated?180:0),o=(e.outcome==="win"?95:e.outcome==="draw"?50:30)+e.kills*10+(e.waves_cleared||0)*20+(e.boss_defeated?150:0),l=Math.round(r*.65),c=e.is_ranked||e.is_multiplayer?e.outcome==="win"?30:e.outcome==="draw"?6:-16:e.outcome==="win"?10:0,u=s;if(this.isSignedInCloud&&t)try{const{data:d,error:f}=await this.supabase.functions.invoke("msar-validate-match",{body:{...e,client_match_nonce:s}});!f&&d&&!d.duplicate&&(a=!!d.validated,r=Number(d.xp_earned??r),o=Number(d.coins_earned??o),l=Number(d.bp_xp_earned??l),c=Number(d.rank_delta??c),u=String(d.match_id||u))}catch{}const h={id:u,game_mode:e.game_mode,is_multiplayer:e.is_multiplayer,is_ranked:e.is_ranked,ar_mode:e.ar_mode,duration_seconds:e.duration_seconds,outcome:e.outcome,kills:e.kills,deaths:e.deaths,shots_fired:e.shots_fired,shots_hit:e.shots_hit,precision_hits:e.precision_hits,accuracy:i,damage_dealt:e.damage_dealt,xp_earned:r,coins_earned:o,rank_delta:c,server_validated:a,mission_id:e.mission_id||null,waves_cleared:e.waves_cleared||0,boss_defeated:e.boss_defeated||!1,opponents:e.opponents||[],created_at:new Date().toISOString()};if(t){t.xp+=r,t.level=As(t.xp),t.coins+=o,t.battle_pass_xp+=l,t.battle_pass_tier=Math.min(15,Math.floor(t.battle_pass_xp/450)+1),t.rank_points=Math.max(0,t.rank_points+c),t.rank_tier=kf(t.rank_points),t.matches_played+=1,e.outcome==="win"?(t.wins+=1,t.win_streak+=1,t.best_win_streak=Math.max(t.best_win_streak,t.win_streak)):e.outcome==="loss"?(t.losses+=1,t.win_streak=0):t.draws+=1,t.kills+=e.kills,t.deaths+=e.deaths,t.shots_fired+=e.shots_fired,t.shots_hit+=e.shots_hit,t.precision_hits+=e.precision_hits,t.total_play_seconds+=e.duration_seconds;const d=this.getActiveLoadout(),f=this.getInventoryItem("primary",d.primary);f&&(f.mastery_xp=(f.mastery_xp||0)+e.kills*15+25)}if(e.mission_id){const d=this.state.missions[e.mission_id],f=e.mission_stars||(e.outcome==="win"?1:0);this.state.missions[e.mission_id]={mission_id:e.mission_id,completed:!!(d?.completed||e.outcome==="win"),stars:Math.max(d?.stars||0,f),best_score:Math.max(d?.best_score||0,e.damage_dealt+e.kills*100),best_time_seconds:e.outcome==="win"?d?.best_time_seconds?Math.min(d.best_time_seconds,e.duration_seconds):e.duration_seconds:d?.best_time_seconds||null,attempts:(d?.attempts||0)+1}}for(const d of this.state.challenges)d.id==="daily_elim_15"||d.id==="weekly_kills_60"?d.progress=Math.min(d.target,d.progress+e.kills):d.id==="daily_precision_5"?d.progress=Math.min(d.target,d.progress+e.precision_hits):(d.id==="daily_mission_1"&&e.outcome==="win"||d.id==="weekly_wins_5"&&e.outcome==="win"||(d.id==="event_neon_surge"||d.id==="ach_boss_slayer")&&e.boss_defeated||d.id==="ach_first_blood")&&(d.progress=Math.min(d.target,d.progress+1));return this.state.matches=[h,...this.state.matches].slice(0,50),this.state.rewards=[{id:`rew_${Date.now()}`,source:e.game_mode,title:`${e.game_mode.toUpperCase()} (${e.outcome.toUpperCase()})`,xp_delta:r,coins_delta:o,created_at:new Date().toISOString()},...this.state.rewards].slice(0,50),this.emit(),h}claimChallenge(e){const t=this.state.challenges.find(s=>s.id===e),i=this.state.profile;return!t||!i?{ok:!1,error:"Challenge not found"}:t.claimed?{ok:!1,error:"Already claimed"}:t.progress<t.target?{ok:!1,error:"Complete objective first"}:(t.claimed=!0,i.xp+=t.xpReward,i.coins+=t.coinReward,i.level=As(i.xp),this.isSignedInCloud&&this.supabase.from("msar_profiles").update({xp:i.xp,coins:i.coins,level:i.level}).eq("id",i.id),this.emit(),{ok:!0})}async createSquad(e,t,i){const s=this.state.profile;if(!s)return{ok:!1,error:"Sign in required"};const a=e.trim().slice(0,28),r=t.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5);if(a.length<3||r.length<2)return{ok:!1,error:"Squad name (3+ chars) and tag (2-5 chars) required."};let o=`sq_${Date.now()}`;if(this.isSignedInCloud){const{data:l,error:c}=await this.supabase.from("msar_squads").insert({name:a,tag:r,badge:i,leader_id:s.id}).select("id").single();if(c||!l)return{ok:!1,error:c?.message||"Could not create squad"};o=l.id,await Promise.all([this.supabase.from("msar_squad_members").upsert({squad_id:o,user_id:s.id,role:"leader"}),this.supabase.from("msar_profiles").update({squad_id:o}).eq("id",s.id)])}return s.squad_id=o,s.squad_name=a,s.squad_tag=r,this.state.mySquad={id:o,name:a,tag:r,badge:i,description:"Elite AR Strike Squad",leader_id:s.id,total_xp:s.xp,total_wins:s.wins,total_matches:s.matches_played,member_count:1,members:[{user_id:s.id,username:s.username,role:"leader",level:s.level}]},this.emit(),{ok:!0}}async fetchPublicSquads(){if(this.isSignedInCloud){const{data:e}=await this.supabase.from("msar_squad_leaderboard").select("*").limit(30);if(e&&e.length>0)return e}return this.state.mySquad?[this.state.mySquad]:[]}async joinSquad(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};if(this.isSignedInCloud){const{error:i}=await this.supabase.from("msar_squad_members").upsert({squad_id:e.id,user_id:t.id,role:"member"},{onConflict:"user_id"});if(i)return{ok:!1,error:i.message};await this.supabase.from("msar_profiles").update({squad_id:e.id}).eq("id",t.id)}return t.squad_id=e.id,t.squad_name=e.name,t.squad_tag=e.tag,this.state.mySquad=e,this.emit(),{ok:!0}}async leaveSquad(){const e=this.state.profile;e&&(this.isSignedInCloud&&e.squad_id&&await Promise.all([this.supabase.from("msar_squad_members").delete().eq("user_id",e.id),this.supabase.from("msar_profiles").update({squad_id:null}).eq("id",e.id)]),e.squad_id=null,e.squad_name=null,e.squad_tag=null,this.state.mySquad=null,this.emit())}async searchPlayers(e){if(!this.isSignedInCloud||!e.trim())return[];const t=e.trim(),{data:i}=await this.supabase.from("msar_profiles").select("*").or(`username.ilike.%${t}%,player_code.ilike.%${t}%`).limit(15),s=this.state.profile?.id;return(i||[]).filter(a=>a.id!==s&&!this.state.blockedIds.includes(a.id))}async loadFriends(){const e=this.state.profile;if(!this.isSignedInCloud||!e)return this.state.friends;const{data:t}=await this.supabase.from("msar_friendships").select("id, requester_id, addressee_id, status").or(`requester_id.eq.${e.id},addressee_id.eq.${e.id}`).in("status",["pending","accepted"]);if(!t||t.length===0)return this.state.friends=[],this.emit(),[];const i=t.map(r=>r.requester_id===e.id?r.addressee_id:r.requester_id),{data:s}=await this.supabase.from("msar_profiles").select("id, username, display_name, player_code, level, rank_tier, online_status").in("id",i),a=new Map((s||[]).map(r=>[r.id,r]));return this.state.friends=t.map(r=>{const o=r.requester_id===e.id?r.addressee_id:r.requester_id,l=a.get(o);return l?{friendship_id:String(r.id),user_id:o,username:l.username,display_name:l.display_name,player_code:l.player_code,level:l.level,rank_tier:l.rank_tier,online_status:l.online_status,status:r.status==="accepted"?"accepted":r.addressee_id===e.id?"pending_incoming":"pending_outgoing"}:null}).filter(r=>r!==null),this.emit(),this.state.friends}async sendFriendRequest(e){const t=this.state.profile;if(!this.isSignedInCloud||!t)return{ok:!1,error:"Sign in with Google or Email to add online friends."};const{error:i}=await this.supabase.from("msar_friendships").insert({requester_id:t.id,addressee_id:e,status:"pending"});return i?{ok:!1,error:i.message}:(await this.loadFriends(),{ok:!0})}async respondFriendRequest(e,t){this.isSignedInCloud&&(await this.supabase.from("msar_friendships").update({status:t?"accepted":"rejected"}).eq("id",Number(e)),await this.loadFriends())}async removeFriend(e){this.isSignedInCloud?(await this.supabase.from("msar_friendships").delete().eq("id",Number(e)),await this.loadFriends()):(this.state.friends=this.state.friends.filter(t=>t.friendship_id!==e),this.emit())}async blockPlayer(e){this.state.blockedIds.includes(e)||this.state.blockedIds.push(e),this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_blocked_players").upsert({blocker_id:this.state.profile.id,blocked_id:e},{onConflict:"blocker_id,blocked_id"}),this.emit()}async reportPlayer(e,t,i){this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_reports").insert({reporter_id:this.state.profile.id,reported_id:e,reason:t,details:i.slice(0,480)})}async sendRoomInvite(e,t){const i=this.state.profile;if(!this.isSignedInCloud||!i)return{ok:!1,error:"Online account required for cloud invites."};const{error:s}=await this.supabase.from("msar_room_invites").insert({room_id:e,sender_id:i.id,recipient_id:t});return s?{ok:!1,error:s.message}:{ok:!0}}async fetchWorldLeaderboard(){if(this.isSignedInCloud){const{data:i}=await this.supabase.from("msar_world_leaderboard").select("*").limit(50);if(i&&i.length>0)return{live:!0,rows:i}}const e=this.state.profile;if(!e)return{live:!1,rows:[]};const t=e.shots_fired>0?Number((e.shots_hit/e.shots_fired*100).toFixed(1)):0;return{live:!1,rows:[{id:e.id,player_code:e.player_code,username:e.username,display_name:e.display_name,country_code:e.country_code,avatar_id:e.avatar_id,level:e.level,xp:e.xp,rank_points:e.rank_points,rank_tier:e.rank_tier,wins:e.wins,kills:e.kills,squad_name:e.squad_name,accuracy:t}]}}pushLocalNotification(e,t,i){this.state.notifications=[{id:`n_${Date.now()}_${Math.random()}`,category:e,title:t,body:i,is_read:!1,created_at:new Date().toISOString()},...this.state.notifications].slice(0,25),this.emit()}markAllNotificationsRead(){this.state.notifications.forEach(e=>e.is_read=!0),this.emit()}async upgradeSuit(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};const i=e==="armor"?t.armor_level:t.shield_level;if(i>=10)return{ok:!1,error:"Already Max Level (10)"};const s=i*200;return t.coins<s?{ok:!1,error:`Need ${s} coins`}:(t.coins-=s,e==="armor"?t.armor_level+=1:t.shield_level+=1,await this.updateProfile({coins:t.coins,armor_level:t.armor_level,shield_level:t.shield_level}),{ok:!0})}clearAllCache(){Ne.clearCache(),localStorage.removeItem(Ai.settings),this.settings=this.loadSettings(),this.emit()}createEmptyState(){return{profile:null,inventory:Kl(),loadouts:Jl(),activeLoadoutIndex:0,missions:{},matches:[],rewards:[],transactions:[],claimedBattlePassTiers:[],challenges:jl.map(e=>({...e})),notifications:[{id:"welcome_1",category:"daily_reward",title:"Daily Login Bonus Ready!",body:"Claim your free Arena Coins in the Store.",is_read:!1,created_at:new Date().toISOString()},{id:"welcome_2",category:"event",title:"Season 1: Cyber Vanguard Live",body:"Earn free Battle Pass rewards including Onyx Pistol & Crimson Overdrive skin.",is_read:!1,created_at:new Date().toISOString()}],friends:[],blockedIds:[],mySquad:null}}loadLocalState(){try{const e=localStorage.getItem(Ai.localState);if(e){const t=JSON.parse(e);return{...this.createEmptyState(),...t,loadouts:t.loadouts&&t.loadouts.length>0?t.loadouts:Jl(),challenges:t.challenges&&t.challenges.length>0?t.challenges:jl.map(i=>({...i}))}}}catch{}return this.createEmptyState()}saveLocalState(){try{localStorage.setItem(Ai.localState,JSON.stringify(this.state))}catch{}}loadSettings(){try{const t=localStorage.getItem(Ai.settings);if(t)return{...Yl,...JSON.parse(t)}}catch{}const e=Ne.getDeviceCapabilities();return{...Yl,graphics:e.recommendedGraphics,fpsLimit:e.recommendedFps,cameraQuality:e.isLowRamDevice?"low":"medium",batterySaver:e.isLowRamDevice}}}const k=new If;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="171",Df=0,Zl=1,Uf=2,Rd=1,jo=2,ki=3,Qi=0,Vt=1,ni=2,Ji=0,ns=1,Ql=2,ec=3,tc=4,Nf=5,_n=100,Of=101,Ff=102,Bf=103,zf=104,$f=200,Hf=201,Vf=202,Gf=203,Yr=204,Kr=205,qf=206,Wf=207,jf=208,Xf=209,Yf=210,Kf=211,Jf=212,Zf=213,Qf=214,Jr=0,Zr=1,Qr=2,ds=3,eo=4,to=5,io=6,no=7,Cd=0,ep=1,tp=2,Zi=0,ip=1,np=2,sp=3,$a=4,ap=5,rp=6,op=7,Pd=300,us=301,hs=302,so=303,ao=304,Ha=306,Mn=1e3,bn=1001,ro=1002,bi=1003,lp=1004,na=1005,Si=1006,lr=1007,xn=1008,Bi=1009,Ld=1010,kd=1011,Gs=1012,Xo=1013,En=1014,Ni=1015,js=1016,Yo=1017,Ko=1018,fs=1020,Id=35902,Dd=1021,Ud=1022,yi=1023,Nd=1024,Od=1025,ss=1026,ps=1027,Fd=1028,Jo=1029,Bd=1030,Zo=1031,Qo=1033,Ta=33776,Ra=33777,Ca=33778,Pa=33779,oo=35840,lo=35841,co=35842,uo=35843,ho=36196,fo=37492,po=37496,mo=37808,go=37809,vo=37810,_o=37811,yo=37812,bo=37813,xo=37814,wo=37815,So=37816,Mo=37817,Eo=37818,Ao=37819,To=37820,Ro=37821,La=36492,Co=36494,Po=36495,zd=36283,Lo=36284,ko=36285,Io=36286,cp=3200,dp=3201,$d=0,up=1,Ki="",oi="srgb",ms="srgb-linear",Na="linear",ht="srgb",On=7680,ic=519,hp=512,fp=513,pp=514,Hd=515,mp=516,gp=517,vp=518,_p=519,nc=35044,sc="300 es",Oi=2e3,Oa=2001;class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ac=1234567;const Fs=Math.PI/180,qs=180/Math.PI;function ys(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function el(n,e){return(n%e+e)%e}function yp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function bp(n,e,t){return n!==e?(t-n)/(e-n):0}function Bs(n,e,t){return(1-t)*n+t*e}function xp(n,e,t,i){return Bs(n,e,1-Math.exp(-t*i))}function wp(n,e=1){return e-Math.abs(el(n,e*2)-e)}function Sp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Mp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ep(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ap(n,e){return n+Math.random()*(e-n)}function Tp(n){return n*(.5-Math.random())}function Rp(n){n!==void 0&&(ac=n);let e=ac+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cp(n){return n*Fs}function Pp(n){return n*qs}function Lp(n){return(n&n-1)===0&&n!==0}function kp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ip(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dp(n,e,t,i,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),u=r((e+i)/2),h=a((e-i)/2),d=r((e-i)/2),f=a((i-e)/2),p=r((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const sa={DEG2RAD:Fs,RAD2DEG:qs,generateUUID:ys,clamp:tt,euclideanModulo:el,mapLinear:yp,inverseLerp:bp,lerp:Bs,damp:xp,pingpong:wp,smoothstep:Sp,smootherstep:Mp,randInt:Ep,randFloat:Ap,randFloatSpread:Tp,seededRandom:Rp,degToRad:Cp,radToDeg:Pp,isPowerOfTwo:Lp,ceilPowerOfTwo:kp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Dp,normalize:Bt,denormalize:Zn};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,t,i,s,a,r,o,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],v=s[0],g=s[3],m=s[6],b=s[1],S=s[4],w=s[7],A=s[2],M=s[5],T=s[8];return a[0]=r*v+o*b+l*A,a[3]=r*g+o*S+l*M,a[6]=r*m+o*w+l*T,a[1]=c*v+u*b+h*A,a[4]=c*g+u*S+h*M,a[7]=c*m+u*w+h*T,a[2]=d*v+f*b+p*A,a[5]=d*g+f*S+p*M,a[8]=d*m+f*w+p*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*r-o*c,d=o*l-u*a,f=c*a-r*l,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*r)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*a-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cr.makeScale(e,t)),this}rotate(e){return this.premultiply(cr.makeRotation(-e)),this}translate(e,t){return this.premultiply(cr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cr=new je;function Vd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Up(){const n=Fa("canvas");return n.style.display="block",n}const rc={};function Qn(n){n in rc||(rc[n]=!0,console.warn(n))}function Np(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Op(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const oc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){const n={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ht&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ht&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},fromWorkingColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},toWorkingColorSpace:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Na:this.spaces[s].transfer},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ms]:{primaries:e,whitePoint:i,transfer:Na,toXYZ:oc,fromXYZ:lc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:oc,fromXYZ:lc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}const at=Bp();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fn;class zp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fn===void 0&&(Fn=Fa("canvas")),Fn.width=e.width,Fn.height=e.height;const i=Fn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Fi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $p=0;class Gd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(dr(s[r].image)):a.push(dr(s[r]))}else a=dr(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function dr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hp=0;class Gt extends _s{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,i=bn,s=bn,a=Si,r=xn,o=yi,l=Bi,c=Gt.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ys(),this.name="",this.source=new Gd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Pd;Gt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,w=(f+1)/2,A=(m+1)/2,M=(u+d)/4,T=(h+v)/4,C=(p+g)/4;return S>w&&S>A?S<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(S),s=M/i,a=T/i):w>A?w<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),i=M/s,a=C/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=T/a,s=C/a),this.set(i,s,a,t),this}let b=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(h-v)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vp extends _s{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Gt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Gd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends Vp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class qd extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gp extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const d=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==p){let g=1-o;const m=l*d+c*f+u*p+h*v,b=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const A=Math.sqrt(S),M=Math.atan2(A,m*b);g=Math.sin(g*M)/A,o=Math.sin(o*M)/A}const w=o*b;if(l=l*g+d*w,c=c*g+f*w,u=u*g+p*w,h=h*g+v*w,g===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(a/2),d=l(i/2),f=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,a=this._z,r=this._w;let o=r*e._w+i*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=r*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),u=2*(o*t-a*s),h=2*(a*i-r*t);return this.x=t+l*c+r*h-o*u,this.y=i+l*u+o*c-a*h,this.z=s+l*h+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ur.copy(this).projectOnVector(e),this.sub(ur)}reflect(e){return this.sub(ur.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ur=new N,cc=new Xs;class Ys{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,fi):fi.fromBufferAttribute(a,r),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),ra.subVectors(this.max,Ts),Bn.subVectors(e.a,Ts),zn.subVectors(e.b,Ts),$n.subVectors(e.c,Ts),zi.subVectors(zn,Bn),$i.subVectors($n,zn),ln.subVectors(Bn,$n);let t=[0,-zi.z,zi.y,0,-$i.z,$i.y,0,-ln.z,ln.y,zi.z,0,-zi.x,$i.z,0,-$i.x,ln.z,0,-ln.x,-zi.y,zi.x,0,-$i.y,$i.x,0,-ln.y,ln.x,0];return!hr(t,Bn,zn,$n,ra)||(t=[1,0,0,0,1,0,0,0,1],!hr(t,Bn,zn,$n,ra))?!1:(oa.crossVectors(zi,$i),t=[oa.x,oa.y,oa.z],hr(t,Bn,zn,$n,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ti=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,aa=new Ys,Bn=new N,zn=new N,$n=new N,zi=new N,$i=new N,ln=new N,Ts=new N,ra=new N,oa=new N,cn=new N;function hr(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){cn.fromArray(n,a);const o=s.x*Math.abs(cn.x)+s.y*Math.abs(cn.y)+s.z*Math.abs(cn.z),l=e.dot(cn),c=t.dot(cn),u=i.dot(cn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const qp=new Ys,Rs=new N,fr=new N;class Va{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):qp.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);const t=Rs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Rs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(fr)),this.expandByPoint(Rs.copy(e.center).sub(fr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new N,pr=new N,la=new N,Hi=new N,mr=new N,ca=new N,gr=new N;class tl{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){pr.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(pr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(la),o=Hi.dot(this.direction),l=-Hi.dot(la),c=Hi.lengthSq(),u=Math.abs(1-r*r);let h,d,f,p;if(u>0)if(h=r*l-o,d=r*o-l,p=a*u,h>=0)if(d>=-p)if(d<=p){const v=1/u;h*=v,d*=v,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-r*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(h=Math.max(0,-(r*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c);else d=r>0?-a:a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pr).addScaledVector(la,d),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);const i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,a){mr.subVectors(t,e),ca.subVectors(i,e),gr.crossVectors(mr,ca);let r=this.direction.dot(gr),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Hi.subVectors(this.origin,e);const l=o*this.direction.dot(ca.crossVectors(Hi,ca));if(l<0)return null;const c=o*this.direction.dot(mr.cross(Hi));if(c<0||l+c>r)return null;const u=-o*Hi.dot(gr);return u<0?null:this.at(u/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,i,s,a,r,o,l,c,u,h,d,f,p,v,g){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,u,h,d,f,p,v,g)}set(e,t,i,s,a,r,o,l,c,u,h,d,f,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Hn.setFromMatrixColumn(e,0).length(),a=1/Hn.setFromMatrixColumn(e,1).length(),r=1/Hn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const d=r*u,f=r*h,p=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d+v*o,t[4]=p*o-f,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d-v*o,t[4]=-r*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*u,t[9]=v-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*u,f=r*h,p=o*u,v=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=p*h+f,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-v*h}else if(e.order==="XZY"){const d=r*l,f=r*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=r*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wp,e,jp)}lookAt(e,t,i){const s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Vi.crossVectors(i,ei),Vi.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Vi.crossVectors(i,ei)),Vi.normalize(),da.crossVectors(ei,Vi),s[0]=Vi.x,s[4]=da.x,s[8]=ei.x,s[1]=Vi.y,s[5]=da.y,s[9]=ei.y,s[2]=Vi.z,s[6]=da.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],b=i[3],S=i[7],w=i[11],A=i[15],M=s[0],T=s[4],C=s[8],x=s[12],_=s[1],L=s[5],z=s[9],H=s[13],D=s[2],V=s[6],I=s[10],Q=s[14],G=s[3],se=s[7],le=s[11],ie=s[15];return a[0]=r*M+o*_+l*D+c*G,a[4]=r*T+o*L+l*V+c*se,a[8]=r*C+o*z+l*I+c*le,a[12]=r*x+o*H+l*Q+c*ie,a[1]=u*M+h*_+d*D+f*G,a[5]=u*T+h*L+d*V+f*se,a[9]=u*C+h*z+d*I+f*le,a[13]=u*x+h*H+d*Q+f*ie,a[2]=p*M+v*_+g*D+m*G,a[6]=p*T+v*L+g*V+m*se,a[10]=p*C+v*z+g*I+m*le,a[14]=p*x+v*H+g*Q+m*ie,a[3]=b*M+S*_+w*D+A*G,a[7]=b*T+S*L+w*V+A*se,a[11]=b*C+S*z+w*I+A*le,a[15]=b*x+S*H+w*Q+A*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+a*l*h-s*c*h-a*o*d+i*c*d+s*o*f-i*l*f)+v*(+t*l*f-t*c*d+a*r*d-s*r*f+s*c*u-a*l*u)+g*(+t*c*h-t*o*f-a*r*h+i*r*f+a*o*u-i*c*u)+m*(-s*o*u-t*l*h+t*o*d+s*r*h-i*r*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],b=h*g*c-v*d*c+v*l*f-o*g*f-h*l*m+o*d*m,S=p*d*c-u*g*c-p*l*f+r*g*f+u*l*m-r*d*m,w=u*v*c-p*h*c+p*o*f-r*v*f-u*o*m+r*h*m,A=p*h*l-u*v*l-p*o*d+r*v*d+u*o*g-r*h*g,M=t*b+i*S+s*w+a*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=b*T,e[1]=(v*d*a-h*g*a-v*s*f+i*g*f+h*s*m-i*d*m)*T,e[2]=(o*g*a-v*l*a+v*s*c-i*g*c-o*s*m+i*l*m)*T,e[3]=(h*l*a-o*d*a-h*s*c+i*d*c+o*s*f-i*l*f)*T,e[4]=S*T,e[5]=(u*g*a-p*d*a+p*s*f-t*g*f-u*s*m+t*d*m)*T,e[6]=(p*l*a-r*g*a-p*s*c+t*g*c+r*s*m-t*l*m)*T,e[7]=(r*d*a-u*l*a+u*s*c-t*d*c-r*s*f+t*l*f)*T,e[8]=w*T,e[9]=(p*h*a-u*v*a-p*i*f+t*v*f+u*i*m-t*h*m)*T,e[10]=(r*v*a-p*o*a+p*i*c-t*v*c-r*i*m+t*o*m)*T,e[11]=(u*o*a-r*h*a-u*i*c+t*h*c+r*i*f-t*o*f)*T,e[12]=A*T,e[13]=(u*v*s-p*h*s+p*i*d-t*v*d-u*i*g+t*h*g)*T,e[14]=(p*o*s-r*v*s-p*i*l+t*v*l+r*i*g-t*o*g)*T,e[15]=(r*h*s-u*o*s+u*i*l-t*h*l-r*i*d+t*o*d)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,h=o+o,d=a*c,f=a*u,p=a*h,v=r*u,g=r*h,m=o*h,b=l*c,S=l*u,w=l*h,A=i.x,M=i.y,T=i.z;return s[0]=(1-(v+m))*A,s[1]=(f+w)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(d+m))*M,s[6]=(g+b)*M,s[7]=0,s[8]=(p+S)*T,s[9]=(g-b)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=Hn.set(s[0],s[1],s[2]).length();const r=Hn.set(s[4],s[5],s[6]).length(),o=Hn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],pi.copy(this);const c=1/a,u=1/r,h=1/o;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),i.x=a,i.y=r,i.z=o,this}makePerspective(e,t,i,s,a,r,o=Oi){const l=this.elements,c=2*a/(t-e),u=2*a/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s);let f,p;if(o===Oi)f=-(r+a)/(r-a),p=-2*r*a/(r-a);else if(o===Oa)f=-r/(r-a),p=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Oi){const l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(r-a),d=(t+e)*c,f=(i+s)*u;let p,v;if(o===Oi)p=(r+a)*h,v=-2*h;else if(o===Oa)p=a*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Hn=new N,pi=new gt,Wp=new N(0,0,0),jp=new N(1,1,1),Vi=new N,da=new N,ei=new N,dc=new gt,uc=new Xs;class Mi{constructor(e=0,t=0,i=0,s=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class il{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xp=0;const hc=new N,Vn=new Xs,Ci=new gt,ua=new N,Cs=new N,Yp=new N,Kp=new Xs,fc=new N(1,0,0),pc=new N(0,1,0),mc=new N(0,0,1),gc={type:"added"},Jp={type:"removed"},Gn={type:"childadded",child:null},vr={type:"childremoved",child:null};class Lt extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new N,t=new Mi,i=new Xs,s=new N(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new je}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.premultiply(Vn),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return hc.copy(e).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ua.copy(e):ua.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Cs,ua,this.up):Ci.lookAt(ua,Cs,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Vn.setFromRotationMatrix(Ci),this.quaternion.premultiply(Vn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),vr.child=e,this.dispatchEvent(vr),vr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,Yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Kp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Lt.DEFAULT_UP=new N(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new N,Pi=new N,_r=new N,Li=new N,qn=new N,Wn=new N,vc=new N,yr=new N,br=new N,xr=new N,wr=new ft,Sr=new ft,Mr=new ft;class _i{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){mi.subVectors(s,t),Pi.subVectors(i,t),_r.subVectors(e,t);const r=mi.dot(mi),o=mi.dot(Pi),l=mi.dot(_r),c=Pi.dot(Pi),u=Pi.dot(_r),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,p=(r*u-o*l)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Li.x),l.addScaledVector(r,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return wr.setScalar(0),Sr.setScalar(0),Mr.setScalar(0),wr.fromBufferAttribute(e,t),Sr.fromBufferAttribute(e,i),Mr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(wr,a.x),r.addScaledVector(Sr,a.y),r.addScaledVector(Mr,a.z),r}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),Pi.subVectors(e,t),mi.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),mi.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return _i.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return _i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;qn.subVectors(s,i),Wn.subVectors(a,i),yr.subVectors(e,i);const l=qn.dot(yr),c=Wn.dot(yr);if(l<=0&&c<=0)return t.copy(i);br.subVectors(e,s);const u=qn.dot(br),h=Wn.dot(br);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(i).addScaledVector(qn,r);xr.subVectors(e,a);const f=qn.dot(xr),p=Wn.dot(xr);if(p>=0&&f<=p)return t.copy(a);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Wn,o);const g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return vc.subVectors(a,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(vc,o);const m=1/(g+v+d);return r=v*m,o=d*m,t.copy(i).addScaledVector(qn,r).addScaledVector(Wn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Er(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Le{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=el(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Er(r,a,e+1/3),this.g=Er(r,a,e),this.b=Er(r,a,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=oi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){const i=Wd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return at.fromWorkingColorSpace(Ot.copy(this),e),Math.round(tt(Ot.r*255,0,255))*65536+Math.round(tt(Ot.g*255,0,255))*256+Math.round(tt(Ot.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Ot.copy(this),t);const i=Ot.r,s=Ot.g,a=Ot.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case i:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-i)/h+2;break;case a:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=oi){at.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,s=Ot.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(ha);const i=Bs(Gi.h,ha.h,t),s=Bs(Gi.s,ha.s,t),a=Bs(Gi.l,ha.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Le;Le.NAMES=Wd;let Zp=0;class bs extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=ns,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=Kr,this.blendEquation=_n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=On,this.stencilZFail=On,this.stencilZPass=On,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yr&&(i.blendSrc=this.blendSrc),this.blendDst!==Kr&&(i.blendDst=this.blendDst),this.blendEquation!==_n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ic&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==On&&(i.stencilFail=this.stencilFail),this.stencilZFail!==On&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==On&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pt extends bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new N,fa=new Ze;class ci{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nc,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}}class jd extends ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xd extends ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class bt extends ci{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Qp=0;const ri=new gt,Ar=new Lt,jn=new N,ti=new Ys,Ps=new Ys,Rt=new N;class Wt extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?Xd:jd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Ar.lookAt(e),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jn).negate(),this.translate(jn.x,jn.y,jn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new bt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];ti.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Va);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(ti.min,Ps.min),ti.expandByPoint(Rt),Rt.addVectors(ti.max,Ps.max),ti.expandByPoint(Rt)):(ti.expandByPoint(Ps.min),ti.expandByPoint(Ps.max))}ti.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Rt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Rt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rt.fromBufferAttribute(o,c),l&&(jn.fromBufferAttribute(e,c),Rt.add(jn)),s=Math.max(s,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new N,l[C]=new N;const c=new N,u=new N,h=new N,d=new Ze,f=new Ze,p=new Ze,v=new N,g=new N;function m(C,x,_){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,x),h.fromBufferAttribute(i,_),d.fromBufferAttribute(a,C),f.fromBufferAttribute(a,x),p.fromBufferAttribute(a,_),u.sub(c),h.sub(c),f.sub(d),p.sub(d);const L=1/(f.x*p.y-p.x*f.y);isFinite(L)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(L),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(L),o[C].add(v),o[x].add(v),o[_].add(v),l[C].add(g),l[x].add(g),l[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,x=b.length;C<x;++C){const _=b[C],L=_.start,z=_.count;for(let H=L,D=L+z;H<D;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const S=new N,w=new N,A=new N,M=new N;function T(C){A.fromBufferAttribute(s,C),M.copy(A);const x=o[C];S.copy(x),S.sub(A.multiplyScalar(A.dot(x))).normalize(),w.crossVectors(M,x);const L=w.dot(l[C])<0?-1:1;r.setXYZW(C,S.x,S.y,S.z,L)}for(let C=0,x=b.length;C<x;++C){const _=b[C],L=_.start,z=_.count;for(let H=L,D=L+z;H<D;H+=3)T(e.getX(H+0)),T(e.getX(H+1)),T(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new N,a=new N,r=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new ci(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _c=new gt,dn=new tl,pa=new Va,yc=new N,ma=new N,ga=new N,va=new N,Tr=new N,_a=new N,bc=new N,ya=new N;class j extends Lt{constructor(e=new Wt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){_a.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(Tr.fromBufferAttribute(h,e),r?_a.addScaledVector(Tr,u):_a.addScaledVector(Tr.sub(t),u))}t.add(_a)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(a),dn.copy(e.ray).recast(e.near),!(pa.containsPoint(dn.origin)===!1&&(dn.intersectSphere(pa,yc)===null||dn.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(_c.copy(a).invert(),dn.copy(e.ray).applyMatrix4(_c),!(i.boundingBox!==null&&dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dn)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],b=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=b,A=S;w<A;w+=3){const M=o.getX(w),T=o.getX(w+1),C=o.getX(w+2);s=ba(this,m,e,i,c,u,h,M,T,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const b=o.getX(g),S=o.getX(g+1),w=o.getX(g+2);s=ba(this,r,e,i,c,u,h,b,S,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],b=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=b,A=S;w<A;w+=3){const M=w,T=w+1,C=w+2;s=ba(this,m,e,i,c,u,h,M,T,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const b=g,S=g+1,w=g+2;s=ba(this,r,e,i,c,u,h,b,S,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function em(n,e,t,i,s,a,r,o){let l;if(e.side===Vt?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===Qi,o),l===null)return null;ya.copy(o),ya.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ya);return c<t.near||c>t.far?null:{distance:c,point:ya.clone(),object:n}}function ba(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,ma),n.getVertexPosition(l,ga),n.getVertexPosition(c,va);const u=em(n,e,t,i,ma,ga,va,bc);if(u){const h=new N;_i.getBarycoord(bc,ma,ga,va,h),s&&(u.uv=_i.getInterpolatedAttribute(s,o,l,c,h,new Ze)),a&&(u.uv1=_i.getInterpolatedAttribute(a,o,l,c,h,new Ze)),r&&(u.normal=_i.getInterpolatedAttribute(r,o,l,c,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};_i.getNormal(ma,ga,va,d.normal),u.face=d,u.barycoord=h}return u}class ue extends Wt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,i,t,e,r,a,0),p("z","y","x",1,-1,i,t,-e,r,a,1),p("x","z","y",1,1,e,i,t,s,r,2),p("x","z","y",1,-1,e,i,-t,s,r,3),p("x","y","z",1,-1,e,t,i,s,a,4),p("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2));function p(v,g,m,b,S,w,A,M,T,C,x){const _=w/T,L=A/C,z=w/2,H=A/2,D=M/2,V=T+1,I=C+1;let Q=0,G=0;const se=new N;for(let le=0;le<I;le++){const ie=le*L-H;for(let Re=0;Re<V;Re++){const Be=Re*_-z;se[v]=Be*b,se[g]=ie*S,se[m]=D,c.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[m]=M>0?1:-1,u.push(se.x,se.y,se.z),h.push(Re/T),h.push(1-le/C),Q+=1}}for(let le=0;le<C;le++)for(let ie=0;ie<T;ie++){const Re=d+ie+V*le,Be=d+ie+V*(le+1),Z=d+(ie+1)+V*(le+1),oe=d+(ie+1)+V*le;l.push(Re,Be,oe),l.push(Be,Z,oe),G+=6}o.addGroup(f,G,x),f+=G,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ue(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function zt(n){const e={};for(let t=0;t<n.length;t++){const i=gs(n[t]);for(const s in i)e[s]=i[s]}return e}function tm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const im={clone:gs,merge:zt};var nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Kd extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new N,xc=new Ze,wc=new Ze;class Ht extends Kd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,xc,wc),t.subVectors(wc,xc)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xn=-90,Yn=1;class am extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ht(Xn,Yn,e,t);s.layers=this.layers,this.add(s);const a=new Ht(Xn,Yn,e,t);a.layers=this.layers,this.add(a);const r=new Ht(Xn,Yn,e,t);r.layers=this.layers,this.add(r);const o=new Ht(Xn,Yn,e,t);o.layers=this.layers,this.add(o);const l=new Ht(Xn,Yn,e,t);l.layers=this.layers,this.add(l);const c=new Ht(Xn,Yn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Jd extends Gt{constructor(e,t,i,s,a,r,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:us,super(e,t,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rm extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Jd(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ue(5,5,5),a=new en({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Ji});a.uniforms.tEquirect.value=t;const r=new j(s,a),o=t.minFilter;return t.minFilter===xn&&(t.minFilter=Si),new am(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class Ga{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new Ga(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qa extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Rr=new N,om=new N,lm=new je;class mn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Rr.subVectors(i,t).cross(om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Rr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||lm.getNormalMatrix(e),s=this.coplanarPoint(Rr).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const un=new Va,xa=new N;class nl{constructor(e=new mn,t=new mn,i=new mn,s=new mn,a=new mn,r=new mn){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi){const i=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],p=s[9],v=s[10],g=s[11],m=s[12],b=s[13],S=s[14],w=s[15];if(i[0].setComponents(l-a,d-c,g-f,w-m).normalize(),i[1].setComponents(l+a,d+c,g+f,w+m).normalize(),i[2].setComponents(l+r,d+u,g+p,w+b).normalize(),i[3].setComponents(l-r,d-u,g-p,w-b).normalize(),i[4].setComponents(l-o,d-h,g-v,w-S).normalize(),t===Oi)i[5].setComponents(l+o,d+h,g+v,w+S).normalize();else if(t===Oa)i[5].setComponents(o,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(un)}intersectsSprite(e){return un.center.set(0,0,0),un.radius=.7071067811865476,un.applyMatrix4(e.matrixWorld),this.intersectsSphere(un)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sl extends bs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sc=new gt,Do=new tl,wa=new Va,Sa=new N;class Zd extends Lt{constructor(e=new Wt,t=new sl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=a,e.ray.intersectsSphere(wa)===!1)return;Sc.copy(s).invert(),Do.copy(e.ray).applyMatrix4(Sc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,v=f;p<v;p++){const g=c.getX(p);Sa.fromBufferAttribute(h,g),Mc(Sa,g,l,s,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let p=d,v=f;p<v;p++)Sa.fromBufferAttribute(h,p),Mc(Sa,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Mc(n,e,t,i,s,a,r){const o=Do.distanceSqToPoint(n);if(o<t){const l=new N;Do.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Dt extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ba extends Gt{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qd extends Gt{constructor(e,t,i,s,a,r,o,l,c,u=ss){if(u!==ss&&u!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ss&&(i=En),i===void 0&&u===ps&&(i=fs),super(null,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class rs extends Wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new N,u=new Ze;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[d]/e+1)/2,u.y=(r[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class dt extends Wt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const u=[],h=[],d=[],f=[];let p=0;const v=[],g=i/2;let m=0;b(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function b(){const w=new N,A=new N;let M=0;const T=(t-e)/i;for(let C=0;C<=a;C++){const x=[],_=C/a,L=_*(t-e)+e;for(let z=0;z<=s;z++){const H=z/s,D=H*l+o,V=Math.sin(D),I=Math.cos(D);A.x=L*V,A.y=-_*i+g,A.z=L*I,h.push(A.x,A.y,A.z),w.set(V,T,I).normalize(),d.push(w.x,w.y,w.z),f.push(H,1-_),x.push(p++)}v.push(x)}for(let C=0;C<s;C++)for(let x=0;x<a;x++){const _=v[x][C],L=v[x+1][C],z=v[x+1][C+1],H=v[x][C+1];(e>0||x!==0)&&(u.push(_,L,H),M+=3),(t>0||x!==a-1)&&(u.push(L,z,H),M+=3)}c.addGroup(m,M,0),m+=M}function S(w){const A=p,M=new Ze,T=new N;let C=0;const x=w===!0?e:t,_=w===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),p++;const L=p;for(let z=0;z<=s;z++){const D=z/s*l+o,V=Math.cos(D),I=Math.sin(D);T.x=x*I,T.y=g*_,T.z=x*V,h.push(T.x,T.y,T.z),d.push(0,_,0),M.x=V*.5+.5,M.y=I*.5*_+.5,f.push(M.x,M.y),p++}for(let z=0;z<s;z++){const H=A+z,D=L+z;w===!0?u.push(D,D+1,H):u.push(D+1,D,H),C+=3}c.addGroup(m,C,w===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zs extends dt{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new zs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wa extends Wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),c(i),u(),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(a.slice(),3)),this.setAttribute("uv",new bt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const S=new N,w=new N,A=new N;for(let M=0;M<t.length;M+=3)f(t[M+0],S),f(t[M+1],w),f(t[M+2],A),l(S,w,A,b)}function l(b,S,w,A){const M=A+1,T=[];for(let C=0;C<=M;C++){T[C]=[];const x=b.clone().lerp(w,C/M),_=S.clone().lerp(w,C/M),L=M-C;for(let z=0;z<=L;z++)z===0&&C===M?T[C][z]=x:T[C][z]=x.clone().lerp(_,z/L)}for(let C=0;C<M;C++)for(let x=0;x<2*(M-C)-1;x++){const _=Math.floor(x/2);x%2===0?(d(T[C][_+1]),d(T[C+1][_]),d(T[C][_])):(d(T[C][_+1]),d(T[C+1][_+1]),d(T[C+1][_]))}}function c(b){const S=new N;for(let w=0;w<a.length;w+=3)S.x=a[w+0],S.y=a[w+1],S.z=a[w+2],S.normalize().multiplyScalar(b),a[w+0]=S.x,a[w+1]=S.y,a[w+2]=S.z}function u(){const b=new N;for(let S=0;S<a.length;S+=3){b.x=a[S+0],b.y=a[S+1],b.z=a[S+2];const w=g(b)/2/Math.PI+.5,A=m(b)/Math.PI+.5;r.push(w,1-A)}p(),h()}function h(){for(let b=0;b<r.length;b+=6){const S=r[b+0],w=r[b+2],A=r[b+4],M=Math.max(S,w,A),T=Math.min(S,w,A);M>.9&&T<.1&&(S<.2&&(r[b+0]+=1),w<.2&&(r[b+2]+=1),A<.2&&(r[b+4]+=1))}}function d(b){a.push(b.x,b.y,b.z)}function f(b,S){const w=b*3;S.x=e[w+0],S.y=e[w+1],S.z=e[w+2]}function p(){const b=new N,S=new N,w=new N,A=new N,M=new Ze,T=new Ze,C=new Ze;for(let x=0,_=0;x<a.length;x+=9,_+=6){b.set(a[x+0],a[x+1],a[x+2]),S.set(a[x+3],a[x+4],a[x+5]),w.set(a[x+6],a[x+7],a[x+8]),M.set(r[_+0],r[_+1]),T.set(r[_+2],r[_+3]),C.set(r[_+4],r[_+5]),A.copy(b).add(S).add(w).divideScalar(3);const L=g(A);v(M,_+0,b,L),v(T,_+2,S,L),v(C,_+4,w,L)}}function v(b,S,w,A){A<0&&b.x===1&&(r[S]=b.x-1),w.x===0&&w.z===0&&(r[S]=A/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.vertices,e.indices,e.radius,e.details)}}class al extends Wa{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new al(e.radius,e.detail)}}class rl extends Wa{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new rl(e.radius,e.detail)}}class di extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const b=m*d-r;for(let S=0;S<c;S++){const w=S*h-a;p.push(w,-b,0),v.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){const S=b+c*m,w=b+c*(m+1),A=b+1+c*(m+1),M=b+1+c*m;f.push(S,w,M),f.push(w,A,M)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.widthSegments,e.heightSegments)}}class tn extends Wt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new N,d=new N,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const b=[],S=m/i;let w=0;m===0&&r===0?w=.5/t:m===i&&l===Math.PI&&(w=-.5/t);for(let A=0;A<=t;A++){const M=A/t;h.x=-e*Math.cos(s+M*a)*Math.sin(r+S*o),h.y=e*Math.cos(r+S*o),h.z=e*Math.sin(s+M*a)*Math.sin(r+S*o),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(M+w,1-S),b.push(c++)}u.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){const S=u[m][b+1],w=u[m][b],A=u[m+1][b],M=u[m+1][b+1];(m!==0||r>0)&&f.push(S,w,M),(m!==i-1||l<Math.PI)&&f.push(w,A,M)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nn extends Wt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const r=[],o=[],l=[],c=[],u=new N,h=new N,d=new N;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){const v=p/s*a,g=f/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){const v=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,b=(s+1)*f+p;r.push(v,g,b),r.push(g,m,b)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ge extends bs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cm extends bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dm extends bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ol extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ll extends ol{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Cr=new gt,Ec=new N,Ac=new N;class eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ec),Ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ac),t.updateMatrixWorld(),Cr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Tc=new gt,Ls=new N,Pr=new N;class um extends eu{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ls),Pr.copy(i.position),Pr.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Pr),i.updateMatrixWorld(),s.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Tc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc)}}class ja extends ol{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class tu extends Kd{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class hm extends eu{constructor(){super(new tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sn extends ol{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new hm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fm extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Rc=new gt;class pm{constructor(e,t,i=0,s=1/0){this.ray=new tl(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rc),this}intersectObject(e,t=!0,i=[]){return Uo(e,this,i,t),i.sort(Cc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Uo(e[s],this,i,t);return i.sort(Cc),i}}function Cc(n,e){return n.distance-e.distance}function Uo(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,o=a.length;r<o;r++)Uo(a[r],e,t,!0)}}function Pc(n,e,t,i){const s=mm(i);switch(t){case Dd:return n*e;case Nd:return n*e;case Od:return n*e*2;case Fd:return n*e/s.components*s.byteLength;case Jo:return n*e/s.components*s.byteLength;case Bd:return n*e*2/s.components*s.byteLength;case Zo:return n*e*2/s.components*s.byteLength;case Ud:return n*e*3/s.components*s.byteLength;case yi:return n*e*4/s.components*s.byteLength;case Qo:return n*e*4/s.components*s.byteLength;case Ta:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lo:case uo:return Math.max(n,16)*Math.max(e,8)/4;case oo:case co:return Math.max(n,8)*Math.max(e,8)/2;case ho:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _o:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case To:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case La:case Co:case Po:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zd:case Lo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ko:case Io:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mm(n){switch(n){case Bi:case Ld:return{byteLength:1,components:1};case Gs:case kd:case js:return{byteLength:2,components:1};case Yo:case Ko:return{byteLength:2,components:4};case En:case Xo:case Ni:return{byteLength:4,components:1};case Id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function iu(){let n=null,e=!1,t=null,i=null;function s(a,r){t(a,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function gm(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){const p=h[d],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){const v=h[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`struct PhysicalMaterial {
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
}`,gg=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Iv=`#define LAMBERT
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
}`,Dv=`#define MATCAP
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
}`,Uv=`#define MATCAP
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
}`,Nv=`#define NORMAL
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
}`,Ov=`#define NORMAL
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
}`,Fv=`#define PHONG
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
}`,Bv=`#define PHONG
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
}`,zv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,Vv=`#define TOON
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
}`,Gv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Xv=`uniform float rotation;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:vm,alphahash_pars_fragment:_m,alphamap_fragment:ym,alphamap_pars_fragment:bm,alphatest_fragment:xm,alphatest_pars_fragment:wm,aomap_fragment:Sm,aomap_pars_fragment:Mm,batching_pars_vertex:Em,batching_vertex:Am,begin_vertex:Tm,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:Om,color_pars_vertex:Fm,color_vertex:Bm,common:zm,cube_uv_reflection_fragment:$m,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Gm,emissivemap_fragment:qm,emissivemap_pars_fragment:Wm,colorspace_fragment:jm,colorspace_pars_fragment:Xm,envmap_fragment:Ym,envmap_common_pars_fragment:Km,envmap_pars_fragment:Jm,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:cg,envmap_vertex:Qm,fog_vertex:eg,fog_pars_vertex:tg,fog_fragment:ig,fog_pars_fragment:ng,gradientmap_pars_fragment:sg,lightmap_pars_fragment:ag,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:lg,lights_toon_fragment:dg,lights_toon_pars_fragment:ug,lights_phong_fragment:hg,lights_phong_pars_fragment:fg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:vg,lights_fragment_end:_g,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:wg,map_fragment:Sg,map_pars_fragment:Mg,map_particle_fragment:Eg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Pg,morphnormal_vertex:Lg,morphtarget_pars_vertex:kg,morphtarget_vertex:Ig,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Og,normal_vertex:Fg,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Vg,opaque_fragment:Gg,packing:qg,premultiplied_alpha_fragment:Wg,project_vertex:jg,dithering_fragment:Xg,dithering_pars_fragment:Yg,roughnessmap_fragment:Kg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Qg,shadowmap_vertex:ev,shadowmask_pars_fragment:tv,skinbase_vertex:iv,skinning_pars_vertex:nv,skinning_vertex:sv,skinnormal_vertex:av,specularmap_fragment:rv,specularmap_pars_fragment:ov,tonemapping_fragment:lv,tonemapping_pars_fragment:cv,transmission_fragment:dv,transmission_pars_fragment:uv,uv_pars_fragment:hv,uv_pars_vertex:fv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:vv,backgroundCube_vert:_v,backgroundCube_frag:yv,cube_vert:bv,cube_frag:xv,depth_vert:wv,depth_frag:Sv,distanceRGBA_vert:Mv,distanceRGBA_frag:Ev,equirect_vert:Av,equirect_frag:Tv,linedashed_vert:Rv,linedashed_frag:Cv,meshbasic_vert:Pv,meshbasic_frag:Lv,meshlambert_vert:kv,meshlambert_frag:Iv,meshmatcap_vert:Dv,meshmatcap_frag:Uv,meshnormal_vert:Nv,meshnormal_frag:Ov,meshphong_vert:Fv,meshphong_frag:Bv,meshphysical_vert:zv,meshphysical_frag:$v,meshtoon_vert:Hv,meshtoon_frag:Vv,points_vert:Gv,points_frag:qv,shadow_vert:Wv,shadow_frag:jv,sprite_vert:Xv,sprite_frag:Yv},he={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},wi={basic:{uniforms:zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:zt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:zt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:zt([he.points,he.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:zt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:zt([he.common,he.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:zt([he.sprite,he.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:zt([he.common,he.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:zt([he.lights,he.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};wi.physical={uniforms:zt([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Ma={r:0,b:0,g:0},hn=new Mi,Kv=new gt;function Jv(n,e,t,i,s,a,r){const o=new Le(0);let l=a===!0?0:1,c,u,h=null,d=0,f=null;function p(S){let w=S.isScene===!0?S.background:null;return w&&w.isTexture&&(w=(S.backgroundBlurriness>0?t:e).get(w)),w}function v(S){let w=!1;const A=p(S);A===null?m(o,l):A&&A.isColor&&(m(A,1),w=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,w){const A=p(w);A&&(A.isCubeTexture||A.mapping===Ha)?(u===void 0&&(u=new j(new ue(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:gs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hn.copy(w.backgroundRotation),hn.x*=-1,hn.y*=-1,hn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(hn.y*=-1,hn.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(hn)),u.material.toneMapped=at.getTransfer(A.colorSpace)!==ht,(h!==A||d!==A.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new j(new di(2,2),new en({name:"BackgroundMaterial",uniforms:gs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=at.getTransfer(A.colorSpace)!==ht,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,w){S.getRGB(Ma,Yd(n)),i.buffers.color.setClear(Ma.r,Ma.g,Ma.b,w,r)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),l=w,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:v,addToRenderList:g,dispose:b}}function Zv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let a=s,r=!1;function o(_,L,z,H,D){let V=!1;const I=h(H,z,L);a!==I&&(a=I,c(a.object)),V=f(_,H,z,D),V&&p(_,H,z,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,w(_,L,z,H),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,L,z){const H=z.wireframe===!0;let D=i[_.id];D===void 0&&(D={},i[_.id]=D);let V=D[L.id];V===void 0&&(V={},D[L.id]=V);let I=V[H];return I===void 0&&(I=d(l()),V[H]=I),I}function d(_){const L=[],z=[],H=[];for(let D=0;D<t;D++)L[D]=0,z[D]=0,H[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:H,object:_,attributes:{},index:null}}function f(_,L,z,H){const D=a.attributes,V=L.attributes;let I=0;const Q=z.getAttributes();for(const G in Q)if(Q[G].location>=0){const le=D[G];let ie=V[G];if(ie===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor)),le===void 0||le.attribute!==ie||ie&&le.data!==ie.data)return!0;I++}return a.attributesNum!==I||a.index!==H}function p(_,L,z,H){const D={},V=L.attributes;let I=0;const Q=z.getAttributes();for(const G in Q)if(Q[G].location>=0){let le=V[G];le===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(le=_.instanceColor));const ie={};ie.attribute=le,le&&le.data&&(ie.data=le.data),D[G]=ie,I++}a.attributes=D,a.attributesNum=I,a.index=H}function v(){const _=a.newAttributes;for(let L=0,z=_.length;L<z;L++)_[L]=0}function g(_){m(_,0)}function m(_,L){const z=a.newAttributes,H=a.enabledAttributes,D=a.attributeDivisors;z[_]=1,H[_]===0&&(n.enableVertexAttribArray(_),H[_]=1),D[_]!==L&&(n.vertexAttribDivisor(_,L),D[_]=L)}function b(){const _=a.newAttributes,L=a.enabledAttributes;for(let z=0,H=L.length;z<H;z++)L[z]!==_[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function S(_,L,z,H,D,V,I){I===!0?n.vertexAttribIPointer(_,L,z,D,V):n.vertexAttribPointer(_,L,z,H,D,V)}function w(_,L,z,H){v();const D=H.attributes,V=z.getAttributes(),I=L.defaultAttributeValues;for(const Q in V){const G=V[Q];if(G.location>=0){let se=D[Q];if(se===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){const le=se.normalized,ie=se.itemSize,Re=e.get(se);if(Re===void 0)continue;const Be=Re.buffer,Z=Re.type,oe=Re.bytesPerElement,Me=Z===n.INT||Z===n.UNSIGNED_INT||se.gpuType===Xo;if(se.isInterleavedBufferAttribute){const ce=se.data,Ce=ce.stride,Ie=se.offset;if(ce.isInstancedInterleavedBuffer){for(let ze=0;ze<G.locationSize;ze++)m(G.location+ze,ce.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ze=0;ze<G.locationSize;ze++)g(G.location+ze);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let ze=0;ze<G.locationSize;ze++)S(G.location+ze,ie/G.locationSize,Z,le,Ce*oe,(Ie+ie/G.locationSize*ze)*oe,Me)}else{if(se.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce,se.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let ce=0;ce<G.locationSize;ce++)S(G.location+ce,ie/G.locationSize,Z,le,ie*oe,ie/G.locationSize*ce*oe,Me)}}else if(I!==void 0){const le=I[Q];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(G.location,le);break;case 3:n.vertexAttrib3fv(G.location,le);break;case 4:n.vertexAttrib4fv(G.location,le);break;default:n.vertexAttrib1fv(G.location,le)}}}}b()}function A(){C();for(const _ in i){const L=i[_];for(const z in L){const H=L[z];for(const D in H)u(H[D].object),delete H[D];delete L[z]}delete i[_]}}function M(_){if(i[_.id]===void 0)return;const L=i[_.id];for(const z in L){const H=L[z];for(const D in H)u(H[D].object),delete H[D];delete L[z]}delete i[_.id]}function T(_){for(const L in i){const z=i[L];if(z[_.id]===void 0)continue;const H=z[_.id];for(const D in H)u(H[D].object),delete H[D];delete z[_.id]}}function C(){x(),r=!0,a!==s&&(a=s,c(a.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Qv(n,e,t){let i;function s(c){i=c}function a(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function r(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)r(c[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v]*d[v];t.update(p,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function e0(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==yi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Bi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ni&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:A,maxSamples:M}}function t0(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new mn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||a&&!g)a?u(null):c();else{const b=a?0:i,S=b*4;let w=m.clippingState||null;l.value=w,w=u(p,d,S,f);for(let A=0;A!==S;++A)w[A]=t[A];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,w=f;S!==v;++S,w+=4)r.copy(h[S]).applyMatrix4(b,o),r.normal.toArray(g,w),g[w+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function i0(n){let e=new WeakMap;function t(r,o){return o===so?r.mapping=us:o===ao&&(r.mapping=hs),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===so||o===ao)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new rm(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const ts=4,Lc=[.125,.215,.35,.446,.526,.582],yn=20,Lr=new tu,kc=new Le;let kr=null,Ir=0,Dr=0,Ur=!1;const gn=(1+Math.sqrt(5))/2,Kn=1/gn,Ic=[new N(-gn,Kn,0),new N(gn,Kn,0),new N(-Kn,0,gn),new N(Kn,0,gn),new N(0,gn,-Kn),new N(0,gn,Kn),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class No{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){kr=this._renderer.getRenderTarget(),Ir=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kr,Ir,Dr),this._renderer.xr.enabled=Ur,e.scissorTest=!1,Ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kr=this._renderer.getRenderTarget(),Ir=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:js,format:yi,colorSpace:ms,depthBuffer:!1},s=Dc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(a)),this._blurMaterial=s0(a,e,t)}return s}_compileMaterial(e){const t=new j(this._lodPlanes[0],e);this._renderer.compile(t,Lr)}_sceneToCubeUV(e,t,i,s){const o=new Ht(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(kc),u.toneMapping=Zi,u.autoClear=!1;const f=new Pt({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),p=new j(new ue,f);let v=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(kc),v=!0);for(let m=0;m<6;m++){const b=m%3;b===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):b===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const S=this._cubeSize;Ea(s,b*S,m>2?S:0,S,S),u.setRenderTarget(s),v&&u.render(p,o),u.render(e,o)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===us||e.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new j(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Ea(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Lr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ic[(s-a-1)%Ic.length];this._blur(e,a-1,a,r,o)}t.autoClear=i}_blur(e,t,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",a),this._halfBlur(r,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new j(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*yn-1),v=a/p,g=isFinite(a)?1+Math.floor(u*v):yn;g>yn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yn}`);const m=[];let b=0;for(let T=0;T<yn;++T){const C=T/v,x=Math.exp(-C*C/2);m.push(x),T===0?b+=x:T<g&&(b+=2*x)}for(let T=0;T<m.length;T++)m[T]=m[T]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=p,d.mipInt.value=S-i;const w=this._sizeLods[s],A=3*w*(s>S-ts?s-S+ts:0),M=4*(this._cubeSize-w);Ea(t,A,M,3*w,2*w),l.setRenderTarget(t),l.render(h,Lr)}}function n0(n){const e=[],t=[],i=[];let s=n;const a=n-ts+1+Lc.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);t.push(o);let l=1/o;r>n-ts?l=Lc[r-n+ts-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,v=3,g=2,m=1,b=new Float32Array(v*p*f),S=new Float32Array(g*p*f),w=new Float32Array(m*p*f);for(let M=0;M<f;M++){const T=M%3*2/3-1,C=M>2?0:-1,x=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];b.set(x,v*p*M),S.set(d,g*p*M);const _=[M,M,M,M,M,M];w.set(_,m*p*M)}const A=new Wt;A.setAttribute("position",new ci(b,v)),A.setAttribute("uv",new ci(S,g)),A.setAttribute("faceIndex",new ci(w,m)),e.push(A),s>ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Dc(n,e,t){const i=new An(n,e,t);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ea(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function s0(n,e,t){const i=new Float32Array(yn),s=new N(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:yn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Uc(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Nc(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function cl(){return`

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
	`}function a0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===so||l===ao,u=l===us||l===hs;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new No(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new No(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function r0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Qn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function o0(n,e,t,i){const s={},a=new WeakMap;function r(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",r),delete s[d.id];const f=a.get(d);f&&(e.remove(f),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,p=h.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let S=0,w=b.length;S<w;S+=3){const A=b[S+0],M=b[S+1],T=b[S+2];d.push(A,M,M,T,T,A)}}else if(p!==void 0){const b=p.array;v=p.version;for(let S=0,w=b.length/3-1;S<w;S+=3){const A=S+0,M=S+1,T=S+2;d.push(A,M,M,T,T,A)}}else return;const g=new(Vd(d)?Xd:jd)(d,1);g.version=v;const m=a.get(h);m&&e.remove(m),a.set(h,g)}function u(h){const d=a.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function l0(n,e,t){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,a,d*r),t.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,a,d*r,p),t.update(f,i,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,i,1)}function h(d,f,p,v){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,a,d,0,v,0,p);let m=0;for(let b=0;b<p;b++)m+=f[b]*v[b];t.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function c0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function d0(n,e,t){const i=new WeakMap,s=new ft;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let x=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let w=o.attributes.position.count*S,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const M=new Float32Array(w*A*4*h),T=new qd(M,w,A,h);T.type=Ni,T.needsUpdate=!0;const C=S*4;for(let _=0;_<h;_++){const L=g[_],z=m[_],H=b[_],D=w*A*4*_;for(let V=0;V<L.count;V++){const I=V*C;f===!0&&(s.fromBufferAttribute(L,V),M[D+I+0]=s.x,M[D+I+1]=s.y,M[D+I+2]=s.z,M[D+I+3]=0),p===!0&&(s.fromBufferAttribute(z,V),M[D+I+4]=s.x,M[D+I+5]=s.y,M[D+I+6]=s.z,M[D+I+7]=0),v===!0&&(s.fromBufferAttribute(H,V),M[D+I+8]=s.x,M[D+I+9]=s.y,M[D+I+10]=s.z,M[D+I+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new Ze(w,A)},i.set(o,d),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function u0(n,e,t,i){let s=new WeakMap;function a(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:r}}const nu=new Gt,Oc=new Qd(1,1),su=new qd,au=new Gp,ru=new Jd,Fc=[],Bc=[],zc=new Float32Array(16),$c=new Float32Array(9),Hc=new Float32Array(4);function xs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=Fc[s];if(a===void 0&&(a=new Float32Array(s),Fc[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xa(n,e){let t=Bc[e];t===void 0&&(t=new Int32Array(e),Bc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function h0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function f0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function p0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function m0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function g0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;Hc.set(i),n.uniformMatrix2fv(this.addr,!1,Hc),At(t,i)}}function v0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;$c.set(i),n.uniformMatrix3fv(this.addr,!1,$c),At(t,i)}}function _0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;zc.set(i),n.uniformMatrix4fv(this.addr,!1,zc),At(t,i)}}function y0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function x0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function w0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function S0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function M0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function E0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function A0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function T0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Oc.compareFunction=Hd,a=Oc):a=nu,t.setTexture2D(e||a,s)}function R0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||au,s)}function C0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ru,s)}function P0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||su,s)}function L0(n){switch(n){case 5126:return h0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return v0;case 35676:return _0;case 5124:case 35670:return y0;case 35667:case 35671:return b0;case 35668:case 35672:return x0;case 35669:case 35673:return w0;case 5125:return S0;case 36294:return M0;case 36295:return E0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return P0}}function k0(n,e){n.uniform1fv(this.addr,e)}function I0(n,e){const t=xs(e,this.size,2);n.uniform2fv(this.addr,t)}function D0(n,e){const t=xs(e,this.size,3);n.uniform3fv(this.addr,t)}function U0(n,e){const t=xs(e,this.size,4);n.uniform4fv(this.addr,t)}function N0(n,e){const t=xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O0(n,e){const t=xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function F0(n,e){const t=xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B0(n,e){n.uniform1iv(this.addr,e)}function z0(n,e){n.uniform2iv(this.addr,e)}function $0(n,e){n.uniform3iv(this.addr,e)}function H0(n,e){n.uniform4iv(this.addr,e)}function V0(n,e){n.uniform1uiv(this.addr,e)}function G0(n,e){n.uniform2uiv(this.addr,e)}function q0(n,e){n.uniform3uiv(this.addr,e)}function W0(n,e){n.uniform4uiv(this.addr,e)}function j0(n,e,t){const i=this.cache,s=e.length,a=Xa(t,s);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||nu,a[r])}function X0(n,e,t){const i=this.cache,s=e.length,a=Xa(t,s);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||au,a[r])}function Y0(n,e,t){const i=this.cache,s=e.length,a=Xa(t,s);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||ru,a[r])}function K0(n,e,t){const i=this.cache,s=e.length,a=Xa(t,s);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||su,a[r])}function J0(n){switch(n){case 5126:return k0;case 35664:return I0;case 35665:return D0;case 35666:return U0;case 35674:return N0;case 35675:return O0;case 35676:return F0;case 5124:case 35670:return B0;case 35667:case 35671:return z0;case 35668:case 35672:return $0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return G0;case 36295:return q0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return K0}}class Z0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=L0(t.type)}}class Q0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J0(t.type)}}class e_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Nr=/(\w+)(\])?(\[|\.)?/g;function Vc(n,e){n.seq.push(e),n.map[e.id]=e}function t_(n,e,t){const i=n.name,s=i.length;for(Nr.lastIndex=0;;){const a=Nr.exec(i),r=Nr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Vc(t,c===void 0?new Z0(o,n,e):new Q0(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new e_(o),Vc(t,h)),t=h}}}class ka{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);t_(a,r,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Gc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const i_=37297;let n_=0;function s_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const qc=new je;function a_(n){at._getMatrix(qc,at.workingColorSpace,n);const e=`mat3( ${qc.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Na:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+s_(n.getShaderSource(e),r)}else return s}function r_(n,e){const t=a_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function o_(n,e){let t;switch(e){case ip:t="Linear";break;case np:t="Reinhard";break;case sp:t="Cineon";break;case $a:t="ACESFilmic";break;case rp:t="AgX";break;case op:t="Neutral";break;case ap:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Aa=new N;function l_(){at.getLuminanceCoefficients(Aa);const n=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function d_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function u_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Is(n){return n!==""}function jc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(n){return n.replace(h_,p_)}const f_=new Map;function p_(n,e){let t=Ye[e];if(t===void 0){const i=f_.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Oo(t)}const m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(n){return n.replace(m_,g_)}function g_(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Kc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function v_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Rd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function __(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case us:case hs:e="ENVMAP_TYPE_CUBE";break;case Ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case hs:e="ENVMAP_MODE_REFRACTION";break}return e}function b_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Cd:e="ENVMAP_BLENDING_MULTIPLY";break;case ep:e="ENVMAP_BLENDING_MIX";break;case tp:e="ENVMAP_BLENDING_ADD";break}return e}function x_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function w_(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=v_(t),c=__(t),u=y_(t),h=b_(t),d=x_(t),f=c_(t),p=d_(a),v=s.createProgram();let g,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Is).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Is).join(`
`),m.length>0&&(m+=`
`)):(g=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),m=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Zi?o_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,r_("linearToOutputTexel",t.outputColorSpace),l_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),r=Oo(r),r=jc(r,t),r=Xc(r,t),o=Oo(o),o=jc(o,t),o=Xc(o,t),r=Yc(r),o=Yc(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=b+g+r,w=b+m+o,A=Gc(s,s.VERTEX_SHADER,S),M=Gc(s,s.FRAGMENT_SHADER,w);s.attachShader(v,A),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(L){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(v).trim(),H=s.getShaderInfoLog(A).trim(),D=s.getShaderInfoLog(M).trim();let V=!0,I=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,M);else{const Q=Wc(s,A,"vertex"),G=Wc(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+Q+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||D==="")&&(I=!1);I&&(L.diagnostics={runnable:V,programLog:z,vertexShader:{log:H,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(A),s.deleteShader(M),C=new ka(s,v),x=u_(s,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,i_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=M,this}let S_=0;class M_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new E_(e),t.set(e,i)),i}}class E_{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}}function A_(n,e,t,i,s,a,r){const o=new il,l=new M_,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,_,L,z,H){const D=z.fog,V=H.geometry,I=x.isMeshStandardMaterial?z.environment:null,Q=(x.isMeshStandardMaterial?t:e).get(x.envMap||I),G=Q&&Q.mapping===Ha?Q.image.height:null,se=p[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ie=le!==void 0?le.length:0;let Re=0;V.morphAttributes.position!==void 0&&(Re=1),V.morphAttributes.normal!==void 0&&(Re=2),V.morphAttributes.color!==void 0&&(Re=3);let Be,Z,oe,Me;if(se){const lt=wi[se];Be=lt.vertexShader,Z=lt.fragmentShader}else Be=x.vertexShader,Z=x.fragmentShader,l.update(x),oe=l.getVertexShaderID(x),Me=l.getFragmentShaderID(x);const ce=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Ie=H.isInstancedMesh===!0,ze=H.isBatchedMesh===!0,ut=!!x.map,Ke=!!x.matcap,ge=!!Q,P=!!x.aoMap,He=!!x.lightMap,Ae=!!x.bumpMap,Pe=!!x.normalMap,fe=!!x.displacementMap,Qe=!!x.emissiveMap,xe=!!x.metalnessMap,R=!!x.roughnessMap,y=x.anisotropy>0,O=x.clearcoat>0,Y=x.dispersion>0,ee=x.iridescence>0,J=x.sheen>0,we=x.transmission>0,de=y&&!!x.anisotropyMap,be=O&&!!x.clearcoatMap,Je=O&&!!x.clearcoatNormalMap,re=O&&!!x.clearcoatRoughnessMap,ye=ee&&!!x.iridescenceMap,Ue=ee&&!!x.iridescenceThicknessMap,Oe=J&&!!x.sheenColorMap,Ee=J&&!!x.sheenRoughnessMap,it=!!x.specularMap,Xe=!!x.specularColorMap,pt=!!x.specularIntensityMap,F=we&&!!x.transmissionMap,pe=we&&!!x.thicknessMap,K=!!x.gradientMap,te=!!x.alphaMap,_e=x.alphaTest>0,ve=!!x.alphaHash,qe=!!x.extensions;let _t=Zi;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_t=n.toneMapping);const Ut={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:Z,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:ze,batchingColor:ze&&H._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&H.instanceColor!==null,instancingMorph:Ie&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ms,alphaToCoverage:!!x.alphaToCoverage,map:ut,matcap:Ke,envMap:ge,envMapMode:ge&&Q.mapping,envMapCubeUVHeight:G,aoMap:P,lightMap:He,bumpMap:Ae,normalMap:Pe,displacementMap:d&&fe,emissiveMap:Qe,normalMapObjectSpace:Pe&&x.normalMapType===up,normalMapTangentSpace:Pe&&x.normalMapType===$d,metalnessMap:xe,roughnessMap:R,anisotropy:y,anisotropyMap:de,clearcoat:O,clearcoatMap:be,clearcoatNormalMap:Je,clearcoatRoughnessMap:re,dispersion:Y,iridescence:ee,iridescenceMap:ye,iridescenceThicknessMap:Ue,sheen:J,sheenColorMap:Oe,sheenRoughnessMap:Ee,specularMap:it,specularColorMap:Xe,specularIntensityMap:pt,transmission:we,transmissionMap:F,thicknessMap:pe,gradientMap:K,opaque:x.transparent===!1&&x.blending===ns&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:_e,alphaHash:ve,combine:x.combine,mapUv:ut&&v(x.map.channel),aoMapUv:P&&v(x.aoMap.channel),lightMapUv:He&&v(x.lightMap.channel),bumpMapUv:Ae&&v(x.bumpMap.channel),normalMapUv:Pe&&v(x.normalMap.channel),displacementMapUv:fe&&v(x.displacementMap.channel),emissiveMapUv:Qe&&v(x.emissiveMap.channel),metalnessMapUv:xe&&v(x.metalnessMap.channel),roughnessMapUv:R&&v(x.roughnessMap.channel),anisotropyMapUv:de&&v(x.anisotropyMap.channel),clearcoatMapUv:be&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Je&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(x.sheenRoughnessMap.channel),specularMapUv:it&&v(x.specularMap.channel),specularColorMapUv:Xe&&v(x.specularColorMap.channel),specularIntensityMapUv:pt&&v(x.specularIntensityMap.channel),transmissionMapUv:F&&v(x.transmissionMap.channel),thicknessMapUv:pe&&v(x.thicknessMap.channel),alphaMapUv:te&&v(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Pe||y),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!V.attributes.uv&&(ut||te),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ce,skinning:H.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Re,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:ut&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:Qe&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ni,flipSided:x.side===Vt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qe&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&x.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function m(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)_.push(L),_.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(b(_,x),S(_,x),_.push(n.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function b(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function S(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function w(x){const _=p[x.type];let L;if(_){const z=wi[_];L=im.clone(z.uniforms)}else L=x.uniforms;return L}function A(x,_){let L;for(let z=0,H=u.length;z<H;z++){const D=u[z];if(D.cacheKey===_){L=D,++L.usedTimes;break}}return L===void 0&&(L=new w_(n,_,x,a),u.push(L)),L}function M(x){if(--x.usedTimes===0){const _=u.indexOf(x);u[_]=u[u.length-1],u.pop(),x.destroy()}}function T(x){l.remove(x)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:w,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:C}}function T_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function R_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zc(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(h,d,f,p,v,g){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},n[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),e++,m}function o(h,d,f,p,v,g){const m=r(h,d,f,p,v,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(h,d,f,p,v,g){const m=r(h,d,f,p,v,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||R_),i.length>1&&i.sort(d||Jc),s.length>1&&s.sort(d||Jc)}function u(){for(let h=e,d=n.length;h<d;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:u,sort:c}}function C_(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new Zc,n.set(i,[r])):s>=a.length?(r=new Zc,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function P_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Le};break;case"SpotLight":t={position:new N,direction:new N,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function L_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let k_=0;function I_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function D_(n){const e=new P_,t=L_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,a=new gt,r=new gt;function o(c){let u=0,h=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,b=0,S=0,w=0,A=0,M=0,T=0;c.sort(I_);for(let x=0,_=c.length;x<_;x++){const L=c[x],z=L.color,H=L.intensity,D=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=z.r*H,h+=z.g*H,d+=z.b*H;else if(L.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(L.sh.coefficients[I],H);T++}else if(L.isDirectionalLight){const I=e.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,G=t.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=L.shadow.matrix,b++}i.directional[f]=I,f++}else if(L.isSpotLight){const I=e.get(L);I.position.setFromMatrixPosition(L.matrixWorld),I.color.copy(z).multiplyScalar(H),I.distance=D,I.coneCos=Math.cos(L.angle),I.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),I.decay=L.decay,i.spot[v]=I;const Q=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,Q.updateMatrices(L),L.castShadow&&M++),i.spotLightMatrix[v]=Q.matrix,L.castShadow){const G=t.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=V,w++}v++}else if(L.isRectAreaLight){const I=e.get(L);I.color.copy(z).multiplyScalar(H),I.halfWidth.set(L.width*.5,0,0),I.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=I,g++}else if(L.isPointLight){const I=e.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),I.distance=L.distance,I.decay=L.decay,L.castShadow){const Q=L.shadow,G=t.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=L.shadow.matrix,S++}i.point[p]=I,p++}else if(L.isHemisphereLight){const I=e.get(L);I.skyColor.copy(L.color).multiplyScalar(H),I.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[m]=I,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==b||C.numPointShadows!==S||C.numSpotShadows!==w||C.numSpotMaps!==A||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=w+A-M,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,C.directionalLength=f,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=b,C.numPointShadows=S,C.numSpotShadows=w,C.numSpotMaps=A,C.numLightProbes=T,i.version=k_++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0;const g=u.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){const S=c[m];if(S.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(S.isSpotLight){const w=i.spot[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const w=i.rectArea[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),r.identity(),a.copy(S.matrixWorld),a.premultiply(g),r.extractRotation(a),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),p++}else if(S.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Qc(n){const e=new D_(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function a(u){t.push(u)}function r(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function U_(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Qc(n),e.set(s,[o])):a>=r.length?(o=new Qc(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`;function F_(n,e,t){let i=new nl;const s=new Ze,a=new Ze,r=new ft,o=new cm({depthPacking:dp}),l=new dm,c={},u=t.maxTextureSize,h={[Qi]:Vt,[Vt]:Qi,[ni]:ni},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:N_,fragmentShader:O_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Wt;p.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new j(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rd;let m=this.type;this.render=function(M,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const x=n.getRenderTarget(),_=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ji),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const H=m!==ki&&this.type===ki,D=m===ki&&this.type!==ki;for(let V=0,I=M.length;V<I;V++){const Q=M[V],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const se=G.getFrameExtents();if(s.multiply(se),a.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/se.x),s.x=a.x*se.x,G.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/se.y),s.y=a.y*se.y,G.mapSize.y=a.y)),G.map===null||H===!0||D===!0){const ie=this.type!==ki?{minFilter:bi,magFilter:bi}:{};G.map!==null&&G.map.dispose(),G.map=new An(s.x,s.y,ie),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const le=G.getViewportCount();for(let ie=0;ie<le;ie++){const Re=G.getViewport(ie);r.set(a.x*Re.x,a.y*Re.y,a.x*Re.z,a.y*Re.w),z.viewport(r),G.updateMatrices(Q,ie),i=G.getFrustum(),w(T,C,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===ki&&b(G,C),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(x,_,L)};function b(M,T){const C=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new An(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,C,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,C,f,v,null)}function S(M,T,C,x){let _=null;const L=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)_=L;else if(_=C.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const z=_.uuid,H=T.uuid;let D=c[z];D===void 0&&(D={},c[z]=D);let V=D[H];V===void 0&&(V=_.clone(),D[H]=V,T.addEventListener("dispose",A)),_=V}if(_.visible=T.visible,_.wireframe=T.wireframe,x===ki?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:h[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=n.properties.get(_);z.light=C}return _}function w(M,T,C,x,_){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&_===ki)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const H=e.update(M),D=M.material;if(Array.isArray(D)){const V=H.groups;for(let I=0,Q=V.length;I<Q;I++){const G=V[I],se=D[G.materialIndex];if(se&&se.visible){const le=S(M,se,x,_);M.onBeforeShadow(n,M,T,C,H,le,G),n.renderBufferDirect(C,null,H,le,M,G),M.onAfterShadow(n,M,T,C,H,le,G)}}}else if(D.visible){const V=S(M,D,x,_);M.onBeforeShadow(n,M,T,C,H,V,null),n.renderBufferDirect(C,null,H,V,M,null),M.onAfterShadow(n,M,T,C,H,V,null)}}const z=M.children;for(let H=0,D=z.length;H<D;H++)w(z[H],T,C,x,_)}function A(M){M.target.removeEventListener("dispose",A);for(const C in c){const x=c[C],_=M.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const B_={[Jr]:Zr,[Qr]:io,[eo]:no,[ds]:to,[Zr]:Jr,[io]:Qr,[no]:eo,[to]:ds};function z_(n,e){function t(){let F=!1;const pe=new ft;let K=null;const te=new ft(0,0,0,0);return{setMask:function(_e){K!==_e&&!F&&(n.colorMask(_e,_e,_e,_e),K=_e)},setLocked:function(_e){F=_e},setClear:function(_e,ve,qe,_t,Ut){Ut===!0&&(_e*=_t,ve*=_t,qe*=_t),pe.set(_e,ve,qe,_t),te.equals(pe)===!1&&(n.clearColor(_e,ve,qe,_t),te.copy(pe))},reset:function(){F=!1,K=null,te.set(-1,0,0,0)}}}function i(){let F=!1,pe=!1,K=null,te=null,_e=null;return{setReversed:function(ve){if(pe!==ve){const qe=e.get("EXT_clip_control");pe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const _t=_e;_e=null,this.setClear(_t)}pe=ve},getReversed:function(){return pe},setTest:function(ve){ve?ce(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(ve){K!==ve&&!F&&(n.depthMask(ve),K=ve)},setFunc:function(ve){if(pe&&(ve=B_[ve]),te!==ve){switch(ve){case Jr:n.depthFunc(n.NEVER);break;case Zr:n.depthFunc(n.ALWAYS);break;case Qr:n.depthFunc(n.LESS);break;case ds:n.depthFunc(n.LEQUAL);break;case eo:n.depthFunc(n.EQUAL);break;case to:n.depthFunc(n.GEQUAL);break;case io:n.depthFunc(n.GREATER);break;case no:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=ve}},setLocked:function(ve){F=ve},setClear:function(ve){_e!==ve&&(pe&&(ve=1-ve),n.clearDepth(ve),_e=ve)},reset:function(){F=!1,K=null,te=null,_e=null,pe=!1}}}function s(){let F=!1,pe=null,K=null,te=null,_e=null,ve=null,qe=null,_t=null,Ut=null;return{setTest:function(lt){F||(lt?ce(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!F&&(n.stencilMask(lt),pe=lt)},setFunc:function(lt,ui,Ei){(K!==lt||te!==ui||_e!==Ei)&&(n.stencilFunc(lt,ui,Ei),K=lt,te=ui,_e=Ei)},setOp:function(lt,ui,Ei){(ve!==lt||qe!==ui||_t!==Ei)&&(n.stencilOp(lt,ui,Ei),ve=lt,qe=ui,_t=Ei)},setLocked:function(lt){F=lt},setClear:function(lt){Ut!==lt&&(n.clearStencil(lt),Ut=lt)},reset:function(){F=!1,pe=null,K=null,te=null,_e=null,ve=null,qe=null,_t=null,Ut=null}}}const a=new t,r=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,b=null,S=null,w=null,A=null,M=null,T=new Le(0,0,0),C=0,x=!1,_=null,L=null,z=null,H=null,D=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,Q=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),I=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),I=Q>=2);let se=null,le={};const ie=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),Be=new ft().fromArray(ie),Z=new ft().fromArray(Re);function oe(F,pe,K,te){const _e=new Uint8Array(4),ve=n.createTexture();n.bindTexture(F,ve),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<K;qe++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(pe+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return ve}const Me={};Me[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),r.setFunc(ds),Ae(!1),Pe(Zl),ce(n.CULL_FACE),P(Ji);function ce(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Ce(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ie(F,pe){return h[F]!==pe?(n.bindFramebuffer(F,pe),h[F]=pe,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pe),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function ze(F,pe){let K=f,te=!1;if(F){K=d.get(pe),K===void 0&&(K=[],d.set(pe,K));const _e=F.textures;if(K.length!==_e.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,qe=_e.length;ve<qe;ve++)K[ve]=n.COLOR_ATTACHMENT0+ve;K.length=_e.length,te=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,te=!0);te&&n.drawBuffers(K)}function ut(F){return p!==F?(n.useProgram(F),p=F,!0):!1}const Ke={[_n]:n.FUNC_ADD,[Of]:n.FUNC_SUBTRACT,[Ff]:n.FUNC_REVERSE_SUBTRACT};Ke[Bf]=n.MIN,Ke[zf]=n.MAX;const ge={[$f]:n.ZERO,[Hf]:n.ONE,[Vf]:n.SRC_COLOR,[Yr]:n.SRC_ALPHA,[Yf]:n.SRC_ALPHA_SATURATE,[jf]:n.DST_COLOR,[qf]:n.DST_ALPHA,[Gf]:n.ONE_MINUS_SRC_COLOR,[Kr]:n.ONE_MINUS_SRC_ALPHA,[Xf]:n.ONE_MINUS_DST_COLOR,[Wf]:n.ONE_MINUS_DST_ALPHA,[Kf]:n.CONSTANT_COLOR,[Jf]:n.ONE_MINUS_CONSTANT_COLOR,[Zf]:n.CONSTANT_ALPHA,[Qf]:n.ONE_MINUS_CONSTANT_ALPHA};function P(F,pe,K,te,_e,ve,qe,_t,Ut,lt){if(F===Ji){v===!0&&(Ce(n.BLEND),v=!1);return}if(v===!1&&(ce(n.BLEND),v=!0),F!==Nf){if(F!==g||lt!==x){if((m!==_n||w!==_n)&&(n.blendEquation(n.FUNC_ADD),m=_n,w=_n),lt)switch(F){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.ONE,n.ONE);break;case ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,S=null,A=null,M=null,T.set(0,0,0),C=0,g=F,x=lt}return}_e=_e||pe,ve=ve||K,qe=qe||te,(pe!==m||_e!==w)&&(n.blendEquationSeparate(Ke[pe],Ke[_e]),m=pe,w=_e),(K!==b||te!==S||ve!==A||qe!==M)&&(n.blendFuncSeparate(ge[K],ge[te],ge[ve],ge[qe]),b=K,S=te,A=ve,M=qe),(_t.equals(T)===!1||Ut!==C)&&(n.blendColor(_t.r,_t.g,_t.b,Ut),T.copy(_t),C=Ut),g=F,x=!1}function He(F,pe){F.side===ni?Ce(n.CULL_FACE):ce(n.CULL_FACE);let K=F.side===Vt;pe&&(K=!K),Ae(K),F.blending===ns&&F.transparent===!1?P(Ji):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);const te=F.stencilWrite;o.setTest(te),te&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(F){_!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),_=F)}function Pe(F){F!==Df?(ce(n.CULL_FACE),F!==L&&(F===Zl?n.cullFace(n.BACK):F===Uf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),L=F}function fe(F){F!==z&&(I&&n.lineWidth(F),z=F)}function Qe(F,pe,K){F?(ce(n.POLYGON_OFFSET_FILL),(H!==pe||D!==K)&&(n.polygonOffset(pe,K),H=pe,D=K)):Ce(n.POLYGON_OFFSET_FILL)}function xe(F){F?ce(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+V-1),se!==F&&(n.activeTexture(F),se=F)}function y(F,pe,K){K===void 0&&(se===null?K=n.TEXTURE0+V-1:K=se);let te=le[K];te===void 0&&(te={type:void 0,texture:void 0},le[K]=te),(te.type!==F||te.texture!==pe)&&(se!==K&&(n.activeTexture(K),se=K),n.bindTexture(F,pe||Me[F]),te.type=F,te.texture=pe)}function O(){const F=le[se];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Je(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(F){Be.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Be.copy(F))}function Ee(F){Z.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function it(F,pe){let K=c.get(pe);K===void 0&&(K=new WeakMap,c.set(pe,K));let te=K.get(F);te===void 0&&(te=n.getUniformBlockIndex(pe,F.name),K.set(F,te))}function Xe(F,pe){const te=c.get(pe).get(F);l.get(pe)!==te&&(n.uniformBlockBinding(pe,te,F.__bindingPointIndex),l.set(pe,te))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},se=null,le={},h={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,b=null,S=null,w=null,A=null,M=null,T=new Le(0,0,0),C=0,x=!1,_=null,L=null,z=null,H=null,D=null,Be.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ce,disable:Ce,bindFramebuffer:Ie,drawBuffers:ze,useProgram:ut,setBlending:P,setMaterial:He,setFlipSided:Ae,setCullFace:Pe,setLineWidth:fe,setPolygonOffset:Qe,setScissorTest:xe,activeTexture:R,bindTexture:y,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:ee,texImage2D:ye,texImage3D:Ue,updateUBOMapping:it,uniformBlockBinding:Xe,texStorage2D:Je,texStorage3D:re,texSubImage2D:J,texSubImage3D:we,compressedTexSubImage2D:de,compressedTexSubImage3D:be,scissor:Oe,viewport:Ee,reset:pt}}function $_(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return f?new OffscreenCanvas(R,y):Fa("canvas")}function v(R,y,O){let Y=1;const ee=xe(R);if((ee.width>O||ee.height>O)&&(Y=O/Math.max(ee.width,ee.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor(Y*ee.width),we=Math.floor(Y*ee.height);h===void 0&&(h=p(J,we));const de=y?p(J,we):h;return de.width=J,de.height=we,de.getContext("2d").drawImage(R,0,0,J,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+we+")."),de}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,y,O,Y,ee=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=y;if(y===n.RED&&(O===n.FLOAT&&(J=n.R32F),O===n.HALF_FLOAT&&(J=n.R16F),O===n.UNSIGNED_BYTE&&(J=n.R8)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.R8UI),O===n.UNSIGNED_SHORT&&(J=n.R16UI),O===n.UNSIGNED_INT&&(J=n.R32UI),O===n.BYTE&&(J=n.R8I),O===n.SHORT&&(J=n.R16I),O===n.INT&&(J=n.R32I)),y===n.RG&&(O===n.FLOAT&&(J=n.RG32F),O===n.HALF_FLOAT&&(J=n.RG16F),O===n.UNSIGNED_BYTE&&(J=n.RG8)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RG8UI),O===n.UNSIGNED_SHORT&&(J=n.RG16UI),O===n.UNSIGNED_INT&&(J=n.RG32UI),O===n.BYTE&&(J=n.RG8I),O===n.SHORT&&(J=n.RG16I),O===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGB8UI),O===n.UNSIGNED_SHORT&&(J=n.RGB16UI),O===n.UNSIGNED_INT&&(J=n.RGB32UI),O===n.BYTE&&(J=n.RGB8I),O===n.SHORT&&(J=n.RGB16I),O===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),O===n.UNSIGNED_INT&&(J=n.RGBA32UI),O===n.BYTE&&(J=n.RGBA8I),O===n.SHORT&&(J=n.RGBA16I),O===n.INT&&(J=n.RGBA32I)),y===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),y===n.RGBA){const we=ee?Na:at.getTransfer(Y);O===n.FLOAT&&(J=n.RGBA32F),O===n.HALF_FLOAT&&(J=n.RGBA16F),O===n.UNSIGNED_BYTE&&(J=we===ht?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function w(R,y){let O;return R?y===null||y===En||y===fs?O=n.DEPTH24_STENCIL8:y===Ni?O=n.DEPTH32F_STENCIL8:y===Gs&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===En||y===fs?O=n.DEPTH_COMPONENT24:y===Ni?O=n.DEPTH_COMPONENT32F:y===Gs&&(O=n.DEPTH_COMPONENT16),O}function A(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==bi&&R.minFilter!==Si?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function M(R){const y=R.target;y.removeEventListener("dispose",M),C(y),y.isVideoTexture&&u.delete(y)}function T(R){const y=R.target;y.removeEventListener("dispose",T),_(y)}function C(R){const y=i.get(R);if(y.__webglInit===void 0)return;const O=R.source,Y=d.get(O);if(Y){const ee=Y[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&x(R),Object.keys(Y).length===0&&d.delete(O)}i.remove(R)}function x(R){const y=i.get(R);n.deleteTexture(y.__webglTexture);const O=R.source,Y=d.get(O);delete Y[y.__cacheKey],r.memory.textures--}function _(R){const y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let ee=0;ee<y.__webglFramebuffer[Y].length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[Y][ee]);else n.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)n.deleteFramebuffer(y.__webglFramebuffer[Y]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=R.textures;for(let Y=0,ee=O.length;Y<ee;Y++){const J=i.get(O[Y]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),r.memory.textures--),i.remove(O[Y])}i.remove(R)}let L=0;function z(){L=0}function H(){const R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function D(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function V(R,y){const O=i.get(R);if(R.isVideoTexture&&fe(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,R,y);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function I(R,y){const O=i.get(R);if(R.version>0&&O.__version!==R.version){Z(O,R,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function Q(R,y){const O=i.get(R);if(R.version>0&&O.__version!==R.version){Z(O,R,y);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function G(R,y){const O=i.get(R);if(R.version>0&&O.__version!==R.version){oe(O,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}const se={[Mn]:n.REPEAT,[bn]:n.CLAMP_TO_EDGE,[ro]:n.MIRRORED_REPEAT},le={[bi]:n.NEAREST,[lp]:n.NEAREST_MIPMAP_NEAREST,[na]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[lr]:n.LINEAR_MIPMAP_NEAREST,[xn]:n.LINEAR_MIPMAP_LINEAR},ie={[hp]:n.NEVER,[_p]:n.ALWAYS,[fp]:n.LESS,[Hd]:n.LEQUAL,[pp]:n.EQUAL,[vp]:n.GEQUAL,[mp]:n.GREATER,[gp]:n.NOTEQUAL};function Re(R,y){if(y.type===Ni&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Si||y.magFilter===lr||y.magFilter===na||y.magFilter===xn||y.minFilter===Si||y.minFilter===lr||y.minFilter===na||y.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,se[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,se[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,se[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,le[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,le[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===bi||y.minFilter!==na&&y.minFilter!==xn||y.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Be(R,y){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",M));const Y=y.source;let ee=d.get(Y);ee===void 0&&(ee={},d.set(Y,ee));const J=D(y);if(J!==R.__cacheKey){ee[J]===void 0&&(ee[J]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),ee[J].usedTimes++;const we=ee[R.__cacheKey];we!==void 0&&(ee[R.__cacheKey].usedTimes--,we.usedTimes===0&&x(y)),R.__cacheKey=J,R.__webglTexture=ee[J].texture}return O}function Z(R,y,O){let Y=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=n.TEXTURE_3D);const ee=Be(R,y),J=y.source;t.bindTexture(Y,R.__webglTexture,n.TEXTURE0+O);const we=i.get(J);if(J.version!==we.__version||ee===!0){t.activeTexture(n.TEXTURE0+O);const de=at.getPrimaries(at.workingColorSpace),be=y.colorSpace===Ki?null:at.getPrimaries(y.colorSpace),Je=y.colorSpace===Ki||de===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let re=v(y.image,!1,s.maxTextureSize);re=Qe(y,re);const ye=a.convert(y.format,y.colorSpace),Ue=a.convert(y.type);let Oe=S(y.internalFormat,ye,Ue,y.colorSpace,y.isVideoTexture);Re(Y,y);let Ee;const it=y.mipmaps,Xe=y.isVideoTexture!==!0,pt=we.__version===void 0||ee===!0,F=J.dataReady,pe=A(y,re);if(y.isDepthTexture)Oe=w(y.format===ps,y.type),pt&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Oe,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Oe,re.width,re.height,0,ye,Ue,null));else if(y.isDataTexture)if(it.length>0){Xe&&pt&&t.texStorage2D(n.TEXTURE_2D,pe,Oe,it[0].width,it[0].height);for(let K=0,te=it.length;K<te;K++)Ee=it[K],Xe?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ee.width,Ee.height,ye,Ue,Ee.data):t.texImage2D(n.TEXTURE_2D,K,Oe,Ee.width,Ee.height,0,ye,Ue,Ee.data);y.generateMipmaps=!1}else Xe?(pt&&t.texStorage2D(n.TEXTURE_2D,pe,Oe,re.width,re.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,ye,Ue,re.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,re.width,re.height,0,ye,Ue,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Xe&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Oe,it[0].width,it[0].height,re.depth);for(let K=0,te=it.length;K<te;K++)if(Ee=it[K],y.format!==yi)if(ye!==null)if(Xe){if(F)if(y.layerUpdates.size>0){const _e=Pc(Ee.width,Ee.height,y.format,y.type);for(const ve of y.layerUpdates){const qe=Ee.data.subarray(ve*_e/Ee.data.BYTES_PER_ELEMENT,(ve+1)*_e/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,ve,Ee.width,Ee.height,1,ye,qe)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,re.depth,ye,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Oe,Ee.width,Ee.height,re.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,re.depth,ye,Ue,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,Oe,Ee.width,Ee.height,re.depth,0,ye,Ue,Ee.data)}else{Xe&&pt&&t.texStorage2D(n.TEXTURE_2D,pe,Oe,it[0].width,it[0].height);for(let K=0,te=it.length;K<te;K++)Ee=it[K],y.format!==yi?ye!==null?Xe?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Ee.width,Ee.height,ye,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,K,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ee.width,Ee.height,ye,Ue,Ee.data):t.texImage2D(n.TEXTURE_2D,K,Oe,Ee.width,Ee.height,0,ye,Ue,Ee.data)}else if(y.isDataArrayTexture)if(Xe){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Oe,re.width,re.height,re.depth),F)if(y.layerUpdates.size>0){const K=Pc(re.width,re.height,y.format,y.type);for(const te of y.layerUpdates){const _e=re.data.subarray(te*K/re.data.BYTES_PER_ELEMENT,(te+1)*K/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,re.width,re.height,1,ye,Ue,_e)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Ue,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,re.width,re.height,re.depth,0,ye,Ue,re.data);else if(y.isData3DTexture)Xe?(pt&&t.texStorage3D(n.TEXTURE_3D,pe,Oe,re.width,re.height,re.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Ue,re.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,re.width,re.height,re.depth,0,ye,Ue,re.data);else if(y.isFramebufferTexture){if(pt)if(Xe)t.texStorage2D(n.TEXTURE_2D,pe,Oe,re.width,re.height);else{let K=re.width,te=re.height;for(let _e=0;_e<pe;_e++)t.texImage2D(n.TEXTURE_2D,_e,Oe,K,te,0,ye,Ue,null),K>>=1,te>>=1}}else if(it.length>0){if(Xe&&pt){const K=xe(it[0]);t.texStorage2D(n.TEXTURE_2D,pe,Oe,K.width,K.height)}for(let K=0,te=it.length;K<te;K++)Ee=it[K],Xe?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ye,Ue,Ee):t.texImage2D(n.TEXTURE_2D,K,Oe,ye,Ue,Ee);y.generateMipmaps=!1}else if(Xe){if(pt){const K=xe(re);t.texStorage2D(n.TEXTURE_2D,pe,Oe,K.width,K.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ue,re)}else t.texImage2D(n.TEXTURE_2D,0,Oe,ye,Ue,re);g(y)&&m(Y),we.__version=J.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function oe(R,y,O){if(y.image.length!==6)return;const Y=Be(R,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+O);const J=i.get(ee);if(ee.version!==J.__version||Y===!0){t.activeTexture(n.TEXTURE0+O);const we=at.getPrimaries(at.workingColorSpace),de=y.colorSpace===Ki?null:at.getPrimaries(y.colorSpace),be=y.colorSpace===Ki||we===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Je=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let te=0;te<6;te++)!Je&&!re?ye[te]=v(y.image[te],!0,s.maxCubemapSize):ye[te]=re?y.image[te].image:y.image[te],ye[te]=Qe(y,ye[te]);const Ue=ye[0],Oe=a.convert(y.format,y.colorSpace),Ee=a.convert(y.type),it=S(y.internalFormat,Oe,Ee,y.colorSpace),Xe=y.isVideoTexture!==!0,pt=J.__version===void 0||Y===!0,F=ee.dataReady;let pe=A(y,Ue);Re(n.TEXTURE_CUBE_MAP,y);let K;if(Je){Xe&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,it,Ue.width,Ue.height);for(let te=0;te<6;te++){K=ye[te].mipmaps;for(let _e=0;_e<K.length;_e++){const ve=K[_e];y.format!==yi?Oe!==null?Xe?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,ve.width,ve.height,Oe,ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,it,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,ve.width,ve.height,Oe,Ee,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,it,ve.width,ve.height,0,Oe,Ee,ve.data)}}}else{if(K=y.mipmaps,Xe&&pt){K.length>0&&pe++;const te=xe(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,it,te.width,te.height)}for(let te=0;te<6;te++)if(re){Xe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ye[te].width,ye[te].height,Oe,Ee,ye[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,it,ye[te].width,ye[te].height,0,Oe,Ee,ye[te].data);for(let _e=0;_e<K.length;_e++){const qe=K[_e].image[te].image;Xe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,qe.width,qe.height,Oe,Ee,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,it,qe.width,qe.height,0,Oe,Ee,qe.data)}}else{Xe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Oe,Ee,ye[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,it,Oe,Ee,ye[te]);for(let _e=0;_e<K.length;_e++){const ve=K[_e];Xe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,Oe,Ee,ve.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,it,Oe,Ee,ve.image[te])}}}g(y)&&m(n.TEXTURE_CUBE_MAP),J.__version=ee.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Me(R,y,O,Y,ee,J){const we=a.convert(O.format,O.colorSpace),de=a.convert(O.type),be=S(O.internalFormat,we,de,O.colorSpace),Je=i.get(y),re=i.get(O);if(re.__renderTarget=y,!Je.__hasExternalTextures){const ye=Math.max(1,y.width>>J),Ue=Math.max(1,y.height>>J);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,be,ye,Ue,y.depth,0,we,de,null):t.texImage2D(ee,J,be,ye,Ue,0,we,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ee,re.__webglTexture,0,Ae(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ee,re.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(R,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){const Y=y.depthTexture,ee=Y&&Y.isDepthTexture?Y.type:null,J=w(y.stencilBuffer,ee),we=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=Ae(y);Pe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,J,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,R)}else{const Y=y.textures;for(let ee=0;ee<Y.length;ee++){const J=Y[ee],we=a.convert(J.format,J.colorSpace),de=a.convert(J.type),be=S(J.internalFormat,we,de,J.colorSpace),Je=Ae(y);O&&Pe(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,be,y.width,y.height):Pe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je,be,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,be,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),V(y.depthTexture,0);const ee=Y.__webglTexture,J=Ae(y);if(y.depthTexture.format===ss)Pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(y.depthTexture.format===ps)Pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ie(R){const y=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const Y=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",ee)};Y.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=Y}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(y.__webglFramebuffer,R)}else if(O){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=n.createRenderbuffer(),ce(y.__webglDepthbuffer[Y],R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ce(y.__webglDepthbuffer,R,!1);else{const Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(R,y,O){const Y=i.get(R);y!==void 0&&Me(Y.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ie(R)}function ut(R){const y=R.texture,O=i.get(R),Y=i.get(y);R.addEventListener("dispose",T);const ee=R.textures,J=R.isWebGLCubeRenderTarget===!0,we=ee.length>1;if(we||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=y.version,r.memory.textures++),J){O.__webglFramebuffer=[];for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[de]=[];for(let be=0;be<y.mipmaps.length;be++)O.__webglFramebuffer[de][be]=n.createFramebuffer()}else O.__webglFramebuffer[de]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let de=0;de<y.mipmaps.length;de++)O.__webglFramebuffer[de]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(we)for(let de=0,be=ee.length;de<be;de++){const Je=i.get(ee[de]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&Pe(R)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<ee.length;de++){const be=ee[de];O.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[de]);const Je=a.convert(be.format,be.colorSpace),re=a.convert(be.type),ye=S(be.internalFormat,Je,re,be.colorSpace,R.isXRRenderTarget===!0),Ue=Ae(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,ye,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,O.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Re(n.TEXTURE_CUBE_MAP,y);for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Me(O.__webglFramebuffer[de][be],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,be);else Me(O.__webglFramebuffer[de],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(y)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let de=0,be=ee.length;de<be;de++){const Je=ee[de],re=i.get(Je);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Re(n.TEXTURE_2D,Je),Me(O.__webglFramebuffer,R,Je,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),g(Je)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,Y.__webglTexture),Re(de,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Me(O.__webglFramebuffer[be],R,y,n.COLOR_ATTACHMENT0,de,be);else Me(O.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,de,0);g(y)&&m(de),t.unbindTexture()}R.depthBuffer&&Ie(R)}function Ke(R){const y=R.textures;for(let O=0,Y=y.length;O<Y;O++){const ee=y[O];if(g(ee)){const J=b(R),we=i.get(ee).__webglTexture;t.bindTexture(J,we),m(J),t.unbindTexture()}}}const ge=[],P=[];function He(R){if(R.samples>0){if(Pe(R)===!1){const y=R.textures,O=R.width,Y=R.height;let ee=n.COLOR_BUFFER_BIT;const J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(R),de=y.length>1;if(de)for(let be=0;be<y.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let be=0;be<y.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[be]);const Je=i.get(y[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,ee,n.NEAREST),l===!0&&(ge.length=0,P.length=0,ge.push(n.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ge.push(J),P.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let be=0;be<y.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,we.__webglColorRenderbuffer[be]);const Je=i.get(y[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ae(R){return Math.min(s.maxSamples,R.samples)}function Pe(R){const y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function fe(R){const y=r.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function Qe(R,y){const O=R.colorSpace,Y=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==ms&&O!==Ki&&(at.getTransfer(O)===ht?(Y!==yi||ee!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=V,this.setTexture2DArray=I,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=ze,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Pe}function H_(n,e){function t(i,s=Ki){let a;const r=at.getTransfer(s);if(i===Bi)return n.UNSIGNED_BYTE;if(i===Yo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ld)return n.BYTE;if(i===kd)return n.SHORT;if(i===Gs)return n.UNSIGNED_SHORT;if(i===Xo)return n.INT;if(i===En)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===js)return n.HALF_FLOAT;if(i===Dd)return n.ALPHA;if(i===Ud)return n.RGB;if(i===yi)return n.RGBA;if(i===Nd)return n.LUMINANCE;if(i===Od)return n.LUMINANCE_ALPHA;if(i===ss)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===Fd)return n.RED;if(i===Jo)return n.RED_INTEGER;if(i===Bd)return n.RG;if(i===Zo)return n.RG_INTEGER;if(i===Qo)return n.RGBA_INTEGER;if(i===Ta||i===Ra||i===Ca||i===Pa)if(r===ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ta)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ta)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oo||i===lo||i===co||i===uo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===oo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===co)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ho||i===fo||i===po)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ho||i===fo)return r===ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===po)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mo||i===go||i===vo||i===_o||i===yo||i===bo||i===xo||i===wo||i===So||i===Mo||i===Eo||i===Ao||i===To||i===Ro)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===mo)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===go)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vo)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_o)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yo)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bo)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xo)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wo)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===So)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mo)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eo)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ao)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===To)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ro)return r===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===La||i===Co||i===Po)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===La)return r===ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Co)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Po)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zd||i===Lo||i===ko||i===Io)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===La)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Lo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ko)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Io)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const V_={type:"move"};class Or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`;class W_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Gt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new en({vertexShader:G_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new j(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j_ extends _s{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null;const v=new W_,g=t.getContextAttributes();let m=null,b=null;const S=[],w=[],A=new Ze;let M=null;const T=new Ht;T.viewport=new ft;const C=new Ht;C.viewport=new ft;const x=[T,C],_=new fm;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=S[Z];return oe===void 0&&(oe=new Or,S[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=S[Z];return oe===void 0&&(oe=new Or,S[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=S[Z];return oe===void 0&&(oe=new Or,S[Z]=oe),oe.getHandSpace()};function H(Z){const oe=w.indexOf(Z.inputSource);if(oe===-1)return;const Me=S[oe];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||r),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",V);for(let Z=0;Z<S.length;Z++){const oe=w[Z];oe!==null&&(w[Z]=null,S[Z].disconnect(oe))}L=null,z=null,v.reset(),e.setRenderTarget(m),f=null,d=null,h=null,s=null,b=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",D),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){const oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new An(f.framebufferWidth,f.framebufferHeight,{format:yi,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,Me=null,ce=null;g.depth&&(ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?ps:ss,Me=g.stencil?fs:En);const Ce={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:a};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new An(d.textureWidth,d.textureHeight,{format:yi,type:Bi,depthTexture:new Qd(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Z){for(let oe=0;oe<Z.removed.length;oe++){const Me=Z.removed[oe],ce=w.indexOf(Me);ce>=0&&(w[ce]=null,S[ce].disconnect(Me))}for(let oe=0;oe<Z.added.length;oe++){const Me=Z.added[oe];let ce=w.indexOf(Me);if(ce===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=w.length){w.push(Me),ce=Ie;break}else if(w[Ie]===null){w[Ie]=Me,ce=Ie;break}if(ce===-1)break}const Ce=S[ce];Ce&&Ce.connect(Me)}}const I=new N,Q=new N;function G(Z,oe,Me){I.setFromMatrixPosition(oe.matrixWorld),Q.setFromMatrixPosition(Me.matrixWorld);const ce=I.distanceTo(Q),Ce=oe.projectionMatrix.elements,Ie=Me.projectionMatrix.elements,ze=Ce[14]/(Ce[10]-1),ut=Ce[14]/(Ce[10]+1),Ke=(Ce[9]+1)/Ce[5],ge=(Ce[9]-1)/Ce[5],P=(Ce[8]-1)/Ce[0],He=(Ie[8]+1)/Ie[0],Ae=ze*P,Pe=ze*He,fe=ce/(-P+He),Qe=fe*-P;if(oe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Qe),Z.translateZ(fe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ce[10]===-1)Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const xe=ze+fe,R=ut+fe,y=Ae-Qe,O=Pe+(ce-Qe),Y=Ke*ut/R*xe,ee=ge*ut/R*xe;Z.projectionMatrix.makePerspective(y,O,Y,ee,xe,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function se(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let oe=Z.near,Me=Z.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),_.near=C.near=T.near=oe,_.far=C.far=T.far=Me,(L!==_.near||z!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),L=_.near,z=_.far),T.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,_.layers.mask=T.layers.mask|C.layers.mask;const ce=Z.parent,Ce=_.cameras;se(_,ce);for(let Ie=0;Ie<Ce.length;Ie++)se(Ce[Ie],ce);Ce.length===2?G(_,T,C):_.projectionMatrix.copy(T.projectionMatrix),le(Z,_,ce)};function le(Z,oe,Me){Me===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ie=null;function Re(Z,oe){if(u=oe.getViewerPose(c||r),p=oe,u!==null){const Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ce=!1;Me.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let Ie=0;Ie<Me.length;Ie++){const ze=Me[Ie];let ut=null;if(f!==null)ut=f.getViewport(ze);else{const ge=h.getViewSubImage(d,ze);ut=ge.viewport,Ie===0&&(e.setRenderTargetTextures(b,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(b))}let Ke=x[Ie];Ke===void 0&&(Ke=new Ht,Ke.layers.enable(Ie),Ke.viewport=new ft,x[Ie]=Ke),Ke.matrix.fromArray(ze.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(ze.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(ut.x,ut.y,ut.width,ut.height),Ie===0&&(_.matrix.copy(Ke.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(Ke)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ie=h.getDepthInformation(Me[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let Me=0;Me<S.length;Me++){const ce=w[Me],Ce=S[Me];ce!==null&&Ce!==void 0&&Ce.update(ce,oe,c||r)}ie&&ie(Z,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),p=null}const Be=new iu;Be.setAnimationLoop(Re),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}}const fn=new Mi,X_=new gt;function Y_(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Yd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,S,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),h(g,m)):m.isMeshPhongMaterial?(a(g,m),u(g,m)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,w)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Vt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Vt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const b=e.get(m),S=b.envMap,w=b.envMapRotation;S&&(g.envMap.value=S,fn.copy(w),fn.x*=-1,fn.y*=-1,fn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fn.y*=-1,fn.z*=-1),g.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(fn)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K_(n,e,t,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){const w=S.program;i.uniformBlockBinding(b,w)}function c(b,S){let w=s[b.id];w===void 0&&(p(b),w=u(b),s[b.id]=w,b.addEventListener("dispose",g));const A=S.program;i.updateUBOMapping(b,A);const M=e.render.frame;a[b.id]!==M&&(d(b),a[b.id]=M)}function u(b){const S=h();b.__bindingPointIndex=S;const w=n.createBuffer(),A=b.__size,M=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,A,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,w),w}function h(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const S=s[b.id],w=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,T=w.length;M<T;M++){const C=Array.isArray(w[M])?w[M]:[w[M]];for(let x=0,_=C.length;x<_;x++){const L=C[x];if(f(L,M,x,A)===!0){const z=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let D=0;for(let V=0;V<H.length;V++){const I=H[V],Q=v(I);typeof I=="number"||typeof I=="boolean"?(L.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,z+D,L.__data)):I.isMatrix3?(L.__data[0]=I.elements[0],L.__data[1]=I.elements[1],L.__data[2]=I.elements[2],L.__data[3]=0,L.__data[4]=I.elements[3],L.__data[5]=I.elements[4],L.__data[6]=I.elements[5],L.__data[7]=0,L.__data[8]=I.elements[6],L.__data[9]=I.elements[7],L.__data[10]=I.elements[8],L.__data[11]=0):(I.toArray(L.__data,D),D+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,S,w,A){const M=b.value,T=S+"_"+w;if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:A[T]=M.clone(),!0;{const C=A[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return A[T]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function p(b){const S=b.uniforms;let w=0;const A=16;for(let T=0,C=S.length;T<C;T++){const x=Array.isArray(S[T])?S[T]:[S[T]];for(let _=0,L=x.length;_<L;_++){const z=x[_],H=Array.isArray(z.value)?z.value:[z.value];for(let D=0,V=H.length;D<V;D++){const I=H[D],Q=v(I),G=w%A,se=G%Q.boundary,le=G+se;w+=se,le!==0&&A-le<Q.storage&&(w+=A-le),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=w,w+=Q.storage}}}const M=w%A;return M>0&&(w+=A-M),b.__size=w,b.__cache={},this}function v(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){const S=b.target;S.removeEventListener("dispose",g);const w=r.indexOf(S.__bindingPointIndex);r.splice(w,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function m(){for(const b in s)n.deleteBuffer(s[b]);r=[],s={},a={}}return{bind:l,update:c,dispose:m}}class dl{constructor(e={}){const{canvas:t=Up(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Zi,this.toneMappingExposure=1;const w=this;let A=!1,M=0,T=0,C=null,x=-1,_=null;const L=new ft,z=new ft;let H=null;const D=new Le(0);let V=0,I=t.width,Q=t.height,G=1,se=null,le=null;const ie=new ft(0,0,I,Q),Re=new ft(0,0,I,Q);let Be=!1;const Z=new nl;let oe=!1,Me=!1;const ce=new gt,Ce=new gt,Ie=new N,ze=new ft,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function ge(){return C===null?G:1}let P=i;function He(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wo}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ve,!1),P===null){const B="webgl2";if(P=He(B,E),P===null)throw He(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ae,Pe,fe,Qe,xe,R,y,O,Y,ee,J,we,de,be,Je,re,ye,Ue,Oe,Ee,it,Xe,pt,F;function pe(){Ae=new r0(P),Ae.init(),Xe=new H_(P,Ae),Pe=new e0(P,Ae,e,Xe),fe=new z_(P,Ae),Pe.reverseDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),Qe=new c0(P),xe=new T_,R=new $_(P,Ae,fe,xe,Pe,Xe,Qe),y=new i0(w),O=new a0(w),Y=new gm(P),pt=new Zv(P,Y),ee=new o0(P,Y,Qe,pt),J=new u0(P,ee,Y,Qe),Oe=new d0(P,Pe,R),re=new t0(xe),we=new A_(w,y,O,Ae,Pe,pt,re),de=new Y_(w,xe),be=new C_,Je=new U_(Ae),Ue=new Jv(w,y,O,fe,J,f,l),ye=new F_(w,J,Pe),F=new K_(P,Qe,Pe,fe),Ee=new Qv(P,Ae,Qe),it=new l0(P,Ae,Qe),Qe.programs=we.programs,w.capabilities=Pe,w.extensions=Ae,w.properties=xe,w.renderLists=be,w.shadowMap=ye,w.state=fe,w.info=Qe}pe();const K=new j_(w,P);this.xr=K,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=Ae.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ae.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(I,Q,!1))},this.getSize=function(E){return E.set(I,Q)},this.setSize=function(E,B,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=E,Q=B,t.width=Math.floor(E*G),t.height=Math.floor(B*G),q===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(I*G,Q*G).floor()},this.setDrawingBufferSize=function(E,B,q){I=E,Q=B,G=q,t.width=Math.floor(E*q),t.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ie)},this.setViewport=function(E,B,q,W){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,B,q,W),fe.viewport(L.copy(ie).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Re)},this.setScissor=function(E,B,q,W){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,B,q,W),fe.scissor(z.copy(Re).multiplyScalar(G).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(E){fe.setScissorTest(Be=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(E=!0,B=!0,q=!0){let W=0;if(E){let $=!1;if(C!==null){const ne=C.texture.format;$=ne===Qo||ne===Zo||ne===Jo}if($){const ne=C.texture.type,me=ne===Bi||ne===En||ne===Gs||ne===fs||ne===Yo||ne===Ko,Se=Ue.getClearColor(),Te=Ue.getClearAlpha(),Fe=Se.r,$e=Se.g,ke=Se.b;me?(p[0]=Fe,p[1]=$e,p[2]=ke,p[3]=Te,P.clearBufferuiv(P.COLOR,0,p)):(v[0]=Fe,v[1]=$e,v[2]=ke,v[3]=Te,P.clearBufferiv(P.COLOR,0,v))}else W|=P.COLOR_BUFFER_BIT}B&&(W|=P.DEPTH_BUFFER_BIT),q&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ue.dispose(),be.dispose(),Je.dispose(),xe.dispose(),y.dispose(),O.dispose(),J.dispose(),pt.dispose(),F.dispose(),we.dispose(),K.dispose(),K.removeEventListener("sessionstart",ml),K.removeEventListener("sessionend",gl),an.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Qe.autoReset,B=ye.enabled,q=ye.autoUpdate,W=ye.needsUpdate,$=ye.type;pe(),Qe.autoReset=E,ye.enabled=B,ye.autoUpdate=q,ye.needsUpdate=W,ye.type=$}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qe(E){const B=E.target;B.removeEventListener("dispose",qe),_t(B)}function _t(E){Ut(E),xe.remove(E)}function Ut(E){const B=xe.get(E).programs;B!==void 0&&(B.forEach(function(q){we.releaseProgram(q)}),E.isShaderMaterial&&we.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,W,$,ne){B===null&&(B=ut);const me=$.isMesh&&$.matrixWorld.determinant()<0,Se=fu(E,B,q,W,$);fe.setMaterial(W,me);let Te=q.index,Fe=1;if(W.wireframe===!0){if(Te=ee.getWireframeAttribute(q),Te===void 0)return;Fe=2}const $e=q.drawRange,ke=q.attributes.position;let nt=$e.start*Fe,rt=($e.start+$e.count)*Fe;ne!==null&&(nt=Math.max(nt,ne.start*Fe),rt=Math.min(rt,(ne.start+ne.count)*Fe)),Te!==null?(nt=Math.max(nt,0),rt=Math.min(rt,Te.count)):ke!=null&&(nt=Math.max(nt,0),rt=Math.min(rt,ke.count));const xt=rt-nt;if(xt<0||xt===1/0)return;pt.setup($,W,Se,q,Te);let yt,st=Ee;if(Te!==null&&(yt=Y.get(Te),st=it,st.setIndex(yt)),$.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*ge()),st.setMode(P.LINES)):st.setMode(P.TRIANGLES);else if($.isLine){let De=W.linewidth;De===void 0&&(De=1),fe.setLineWidth(De*ge()),$.isLineSegments?st.setMode(P.LINES):$.isLineLoop?st.setMode(P.LINE_LOOP):st.setMode(P.LINE_STRIP)}else $.isPoints?st.setMode(P.POINTS):$.isSprite&&st.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)st.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))st.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const De=$._multiDrawStarts,kt=$._multiDrawCounts,ot=$._multiDrawCount,hi=Te?Y.get(Te).bytesPerElement:1,Rn=xe.get(W).currentProgram.getUniforms();for(let Qt=0;Qt<ot;Qt++)Rn.setValue(P,"_gl_DrawID",Qt),st.render(De[Qt]/hi,kt[Qt])}else if($.isInstancedMesh)st.renderInstances(nt,xt,$.count);else if(q.isInstancedBufferGeometry){const De=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,kt=Math.min(q.instanceCount,De);st.renderInstances(nt,xt,kt)}else st.render(nt,xt)};function lt(E,B,q){E.transparent===!0&&E.side===ni&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,Js(E,B,q),E.side=Qi,E.needsUpdate=!0,Js(E,B,q),E.side=ni):Js(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),m=Je.get(q),m.init(B),S.push(m),q.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),E!==q&&E.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const W=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const ne=$.material;if(ne)if(Array.isArray(ne))for(let me=0;me<ne.length;me++){const Se=ne[me];lt(Se,q,$),W.add(Se)}else lt(ne,q,$),W.add(ne)}),S.pop(),m=null,W},this.compileAsync=function(E,B,q=null){const W=this.compile(E,B,q);return new Promise($=>{function ne(){if(W.forEach(function(me){xe.get(me).currentProgram.isReady()&&W.delete(me)}),W.size===0){$(E);return}setTimeout(ne,10)}Ae.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let ui=null;function Ei(E){ui&&ui(E)}function ml(){an.stop()}function gl(){an.start()}const an=new iu;an.setAnimationLoop(Ei),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(E){ui=E,K.setAnimationLoop(E),E===null?an.stop():an.start()},K.addEventListener("sessionstart",ml),K.addEventListener("sessionend",gl),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,B,C),m=Je.get(E,S.length),m.init(B),S.push(m),Ce.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Ce),Me=this.localClippingEnabled,oe=re.init(this.clippingPlanes,Me),g=be.get(E,b.length),g.init(),b.push(g),K.enabled===!0&&K.isPresenting===!0){const ne=w.xr.getDepthSensingMesh();ne!==null&&Ja(ne,B,-1/0,w.sortObjects)}Ja(E,B,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(se,le),Ke=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ke&&Ue.addToRenderList(g,E),this.info.render.frame++,oe===!0&&re.beginShadows();const q=m.state.shadowsArray;ye.render(q,E,B),oe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,$=g.transmissive;if(m.setupLights(),B.isArrayCamera){const ne=B.cameras;if($.length>0)for(let me=0,Se=ne.length;me<Se;me++){const Te=ne[me];_l(W,$,E,Te)}Ke&&Ue.render(E);for(let me=0,Se=ne.length;me<Se;me++){const Te=ne[me];vl(g,E,Te,Te.viewport)}}else $.length>0&&_l(W,$,E,B),Ke&&Ue.render(E),vl(g,E,B);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(w,E,B),pt.resetDefaultState(),x=-1,_=null,S.pop(),S.length>0?(m=S[S.length-1],oe===!0&&re.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ja(E,B,q,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){W&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ce);const me=J.update(E),Se=E.material;Se.visible&&g.push(E,me,Se,q,ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const me=J.update(E),Se=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ze.copy(me.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(Ce)),Array.isArray(Se)){const Te=me.groups;for(let Fe=0,$e=Te.length;Fe<$e;Fe++){const ke=Te[Fe],nt=Se[ke.materialIndex];nt&&nt.visible&&g.push(E,me,nt,q,ze.z,ke)}}else Se.visible&&g.push(E,me,Se,q,ze.z,null)}}const ne=E.children;for(let me=0,Se=ne.length;me<Se;me++)Ja(ne[me],B,q,W)}function vl(E,B,q,W){const $=E.opaque,ne=E.transmissive,me=E.transparent;m.setupLightsView(q),oe===!0&&re.setGlobalState(w.clippingPlanes,q),W&&fe.viewport(L.copy(W)),$.length>0&&Ks($,B,q),ne.length>0&&Ks(ne,B,q),me.length>0&&Ks(me,B,q),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function _l(E,B,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new An(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?js:Bi,minFilter:xn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const ne=m.state.transmissionRenderTarget[W.id],me=W.viewport||L;ne.setSize(me.z,me.w);const Se=w.getRenderTarget();w.setRenderTarget(ne),w.getClearColor(D),V=w.getClearAlpha(),V<1&&w.setClearColor(16777215,.5),w.clear(),Ke&&Ue.render(q);const Te=w.toneMapping;w.toneMapping=Zi;const Fe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),oe===!0&&re.setGlobalState(w.clippingPlanes,W),Ks(E,q,W),R.updateMultisampleRenderTarget(ne),R.updateRenderTargetMipmap(ne),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ke=0,nt=B.length;ke<nt;ke++){const rt=B[ke],xt=rt.object,yt=rt.geometry,st=rt.material,De=rt.group;if(st.side===ni&&xt.layers.test(W.layers)){const kt=st.side;st.side=Vt,st.needsUpdate=!0,yl(xt,q,W,yt,st,De),st.side=kt,st.needsUpdate=!0,$e=!0}}$e===!0&&(R.updateMultisampleRenderTarget(ne),R.updateRenderTargetMipmap(ne))}w.setRenderTarget(Se),w.setClearColor(D,V),Fe!==void 0&&(W.viewport=Fe),w.toneMapping=Te}function Ks(E,B,q){const W=B.isScene===!0?B.overrideMaterial:null;for(let $=0,ne=E.length;$<ne;$++){const me=E[$],Se=me.object,Te=me.geometry,Fe=W===null?me.material:W,$e=me.group;Se.layers.test(q.layers)&&yl(Se,B,q,Te,Fe,$e)}}function yl(E,B,q,W,$,ne){E.onBeforeRender(w,B,q,W,$,ne),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(w,B,q,W,E,ne),$.transparent===!0&&$.side===ni&&$.forceSinglePass===!1?($.side=Vt,$.needsUpdate=!0,w.renderBufferDirect(q,B,W,$,E,ne),$.side=Qi,$.needsUpdate=!0,w.renderBufferDirect(q,B,W,$,E,ne),$.side=ni):w.renderBufferDirect(q,B,W,$,E,ne),E.onAfterRender(w,B,q,W,$,ne)}function Js(E,B,q){B.isScene!==!0&&(B=ut);const W=xe.get(E),$=m.state.lights,ne=m.state.shadowsArray,me=$.state.version,Se=we.getParameters(E,$.state,ne,B,q),Te=we.getProgramCacheKey(Se);let Fe=W.programs;W.environment=E.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(E.isMeshStandardMaterial?O:y).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",qe),Fe=new Map,W.programs=Fe);let $e=Fe.get(Te);if($e!==void 0){if(W.currentProgram===$e&&W.lightsStateVersion===me)return xl(E,Se),$e}else Se.uniforms=we.getUniforms(E),E.onBeforeCompile(Se,w),$e=we.acquireProgram(Se,Te),Fe.set(Te,$e),W.uniforms=Se.uniforms;const ke=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=re.uniform),xl(E,Se),W.needsLights=mu(E),W.lightsStateVersion=me,W.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.directionalShadowMap.value=$.state.directionalShadowMap,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotShadowMap.value=$.state.spotShadowMap,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMap.value=$.state.pointShadowMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),W.currentProgram=$e,W.uniformsList=null,$e}function bl(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ka.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function xl(E,B){const q=xe.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function fu(E,B,q,W,$){B.isScene!==!0&&(B=ut),R.resetTextureUnits();const ne=B.fog,me=W.isMeshStandardMaterial?B.environment:null,Se=C===null?w.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ms,Te=(W.isMeshStandardMaterial?O:y).get(W.envMap||me),Fe=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$e=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!q.morphAttributes.position,nt=!!q.morphAttributes.normal,rt=!!q.morphAttributes.color;let xt=Zi;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xt=w.toneMapping);const yt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,st=yt!==void 0?yt.length:0,De=xe.get(W),kt=m.state.lights;if(oe===!0&&(Me===!0||E!==_)){const Ft=E===_&&W.id===x;re.setState(W,E,Ft)}let ot=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==kt.state.version||De.outputColorSpace!==Se||$.isBatchedMesh&&De.batching===!1||!$.isBatchedMesh&&De.batching===!0||$.isBatchedMesh&&De.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&De.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&De.instancing===!1||!$.isInstancedMesh&&De.instancing===!0||$.isSkinnedMesh&&De.skinning===!1||!$.isSkinnedMesh&&De.skinning===!0||$.isInstancedMesh&&De.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&De.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&De.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&De.instancingMorph===!1&&$.morphTexture!==null||De.envMap!==Te||W.fog===!0&&De.fog!==ne||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==re.numPlanes||De.numIntersection!==re.numIntersection)||De.vertexAlphas!==Fe||De.vertexTangents!==$e||De.morphTargets!==ke||De.morphNormals!==nt||De.morphColors!==rt||De.toneMapping!==xt||De.morphTargetsCount!==st)&&(ot=!0):(ot=!0,De.__version=W.version);let hi=De.currentProgram;ot===!0&&(hi=Js(W,B,$));let Rn=!1,Qt=!1,Ss=!1;const vt=hi.getUniforms(),si=De.uniforms;if(fe.useProgram(hi.program)&&(Rn=!0,Qt=!0,Ss=!0),W.id!==x&&(x=W.id,Qt=!0),Rn||_!==E){fe.buffers.depth.getReversed()?(ce.copy(E.projectionMatrix),Op(ce),Fp(ce),vt.setValue(P,"projectionMatrix",ce)):vt.setValue(P,"projectionMatrix",E.projectionMatrix),vt.setValue(P,"viewMatrix",E.matrixWorldInverse);const jt=vt.map.cameraPosition;jt!==void 0&&jt.setValue(P,Ie.setFromMatrixPosition(E.matrixWorld)),Pe.logarithmicDepthBuffer&&vt.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&vt.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Qt=!0,Ss=!0)}if($.isSkinnedMesh){vt.setOptional(P,$,"bindMatrix"),vt.setOptional(P,$,"bindMatrixInverse");const Ft=$.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),vt.setValue(P,"boneTexture",Ft.boneTexture,R))}$.isBatchedMesh&&(vt.setOptional(P,$,"batchingTexture"),vt.setValue(P,"batchingTexture",$._matricesTexture,R),vt.setOptional(P,$,"batchingIdTexture"),vt.setValue(P,"batchingIdTexture",$._indirectTexture,R),vt.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&vt.setValue(P,"batchingColorTexture",$._colorsTexture,R));const ai=q.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&Oe.update($,q,hi),(Qt||De.receiveShadow!==$.receiveShadow)&&(De.receiveShadow=$.receiveShadow,vt.setValue(P,"receiveShadow",$.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(si.envMap.value=Te,si.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(si.envMapIntensity.value=B.environmentIntensity),Qt&&(vt.setValue(P,"toneMappingExposure",w.toneMappingExposure),De.needsLights&&pu(si,Ss),ne&&W.fog===!0&&de.refreshFogUniforms(si,ne),de.refreshMaterialUniforms(si,W,G,Q,m.state.transmissionRenderTarget[E.id]),ka.upload(P,bl(De),si,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ka.upload(P,bl(De),si,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&vt.setValue(P,"center",$.center),vt.setValue(P,"modelViewMatrix",$.modelViewMatrix),vt.setValue(P,"normalMatrix",$.normalMatrix),vt.setValue(P,"modelMatrix",$.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ft=W.uniformsGroups;for(let jt=0,Za=Ft.length;jt<Za;jt++){const rn=Ft[jt];F.update(rn,hi),F.bind(rn,hi)}}return hi}function pu(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function mu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,q){xe.get(E.texture).__webglTexture=B,xe.get(E.depthTexture).__webglTexture=q;const W=xe.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=q===void 0,W.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const q=xe.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,q=0){C=E,M=B,T=q;let W=!0,$=null,ne=!1,me=!1;if(E){const Te=xe.get(E);if(Te.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(Te.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Te.__hasExternalTextures)R.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ke=E.depthTexture;if(Te.__boundDepthTexture!==ke){if(ke!==null&&xe.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(me=!0);const $e=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[B])?$=$e[B][q]:$=$e[B],ne=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?$=xe.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[q]:$=$e,L.copy(E.viewport),z.copy(E.scissor),H=E.scissorTest}else L.copy(ie).multiplyScalar(G).floor(),z.copy(Re).multiplyScalar(G).floor(),H=Be;if(fe.bindFramebuffer(P.FRAMEBUFFER,$)&&W&&fe.drawBuffers(E,$),fe.viewport(L),fe.scissor(z),fe.setScissorTest(H),ne){const Te=xe.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Te.__webglTexture,q)}else if(me){const Te=xe.get(E.texture),Fe=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.__webglTexture,q||0,Fe)}x=-1},this.readRenderTargetPixels=function(E,B,q,W,$,ne,me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){fe.bindFramebuffer(P.FRAMEBUFFER,Se);try{const Te=E.texture,Fe=Te.format,$e=Te.type;if(!Pe.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&q>=0&&q<=E.height-$&&P.readPixels(B,q,W,$,Xe.convert(Fe),Xe.convert($e),ne)}finally{const Te=C!==null?xe.get(C).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,W,$,ne,me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){const Te=E.texture,Fe=Te.format,$e=Te.type;if(!Pe.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-W&&q>=0&&q<=E.height-$){fe.bindFramebuffer(P.FRAMEBUFFER,Se);const ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.bufferData(P.PIXEL_PACK_BUFFER,ne.byteLength,P.STREAM_READ),P.readPixels(B,q,W,$,Xe.convert(Fe),Xe.convert($e),0);const nt=C!==null?xe.get(C).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,nt);const rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Np(P,rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ne),P.deleteBuffer(ke),P.deleteSync(rt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,q=0){E.isTexture!==!0&&(Qn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-q),$=Math.floor(E.image.width*W),ne=Math.floor(E.image.height*W),me=B!==null?B.x:0,Se=B!==null?B.y:0;R.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,me,Se,$,ne),fe.unbindTexture()};const gu=P.createFramebuffer(),vu=P.createFramebuffer();this.copyTextureToTexture=function(E,B,q=null,W=null,$=0,ne=null){E.isTexture!==!0&&(Qn("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],B=arguments[2],ne=arguments[3]||0,q=null),ne===null&&($!==0?(Qn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=$,$=0):ne=0);let me,Se,Te,Fe,$e,ke,nt,rt,xt;const yt=E.isCompressedTexture?E.mipmaps[ne]:E.image;if(q!==null)me=q.max.x-q.min.x,Se=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,$e=q.min.y,ke=q.isBox3?q.min.z:0;else{const ai=Math.pow(2,-$);me=Math.floor(yt.width*ai),Se=Math.floor(yt.height*ai),E.isDataArrayTexture?Te=yt.depth:E.isData3DTexture?Te=Math.floor(yt.depth*ai):Te=1,Fe=0,$e=0,ke=0}W!==null?(nt=W.x,rt=W.y,xt=W.z):(nt=0,rt=0,xt=0);const st=Xe.convert(B.format),De=Xe.convert(B.type);let kt;B.isData3DTexture?(R.setTexture3D(B,0),kt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),kt=P.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),kt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const ot=P.getParameter(P.UNPACK_ROW_LENGTH),hi=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Rn=P.getParameter(P.UNPACK_SKIP_PIXELS),Qt=P.getParameter(P.UNPACK_SKIP_ROWS),Ss=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,yt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ke);const vt=E.isDataArrayTexture||E.isData3DTexture,si=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const ai=xe.get(E),Ft=xe.get(B),jt=xe.get(ai.__renderTarget),Za=xe.get(Ft.__renderTarget);fe.bindFramebuffer(P.READ_FRAMEBUFFER,jt.__webglFramebuffer),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let rn=0;rn<Te;rn++)vt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,$,ke+rn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(B).__webglTexture,ne,xt+rn)),P.blitFramebuffer(Fe,$e,me,Se,nt,rt,me,Se,P.DEPTH_BUFFER_BIT,P.NEAREST);fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||xe.has(E)){const ai=xe.get(E),Ft=xe.get(B);fe.bindFramebuffer(P.READ_FRAMEBUFFER,gu),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,vu);for(let jt=0;jt<Te;jt++)vt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ai.__webglTexture,$,ke+jt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ai.__webglTexture,$),si?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.__webglTexture,ne,xt+jt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,ne),$!==0?P.blitFramebuffer(Fe,$e,me,Se,nt,rt,me,Se,P.COLOR_BUFFER_BIT,P.NEAREST):si?P.copyTexSubImage3D(kt,ne,nt,rt,xt+jt,Fe,$e,me,Se):P.copyTexSubImage2D(kt,ne,nt,rt,Fe,$e,me,Se);fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else si?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(kt,ne,nt,rt,xt,me,Se,Te,st,De,yt.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(kt,ne,nt,rt,xt,me,Se,Te,st,yt.data):P.texSubImage3D(kt,ne,nt,rt,xt,me,Se,Te,st,De,yt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ne,nt,rt,me,Se,st,De,yt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ne,nt,rt,yt.width,yt.height,st,yt.data):P.texSubImage2D(P.TEXTURE_2D,ne,nt,rt,me,Se,st,De,yt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ot),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,hi),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Rn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ss),ne===0&&B.generateMipmaps&&P.generateMipmap(kt),fe.unbindTexture()},this.copyTextureToTexture3D=function(E,B,q=null,W=null,$=0){return E.isTexture!==!0&&(Qn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,W=arguments[1]||null,E=arguments[2],B=arguments[3],$=arguments[4]||0),Qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,q,W,$)},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){M=0,T=0,C=null,fe.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const J_=["badword","hack","cheat","scam"];function ed(n){let e=n.replace(/[<>]/g,"").trim().slice(0,180);for(const t of J_)e=e.replace(new RegExp(t,"gi"),"***");return e}function Z_(){const n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<6;t++)e+=n[Math.floor(Math.random()*n.length)];return e}function td(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`match_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}class Q_{constructor(){U(this,"activeRoom",null);U(this,"pendingApproval",null);U(this,"channel",null);U(this,"chatMessages",[]);U(this,"pingMs",0);U(this,"pingTimer",null);U(this,"connectionState","idle");U(this,"listeners",new Set);U(this,"eventListeners",new Set);U(this,"unsubLan",null)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onCombatEvent(e){return this.eventListeners.add(e),()=>this.eventListeners.delete(e)}emit(){this.listeners.forEach(e=>e())}emitEvent(e){this.eventListeners.forEach(t=>t(e))}getRoom(){return this.activeRoom}getPendingApproval(){return this.pendingApproval}clearPendingApproval(){this.pendingApproval=null,this.emit()}getChat(){return this.chatMessages}getPingMs(){return this.pingMs}getConnectionState(){return this.connectionState}async createRoom(e){const t=k.getProfile();if(!t)return{ok:!1,error:"Sign in required"};await this.leaveRoom(),this.pendingApproval=null;const i=Math.max(2,Math.min(24,Math.round(e.maxPlayers||4))),s=Z_(),a=e.gameMode==="ffa",r={user_id:t.id,username:t.username,player_code:t.player_code,avatar_id:t.avatar_id||"cyber_striker",online_status:"online",team:a?"ffa":"alpha",is_ready:!0,is_connected:!0,ping_ms:0,is_bot:!1};let o=`room_${Date.now()}`,l,c;const u=new Date(Date.now()+2*60*60*1e3).toISOString();if(e.transport==="lan_wifi"){const d=Ne.startLanHost(s,t.username,e.gameMode);if(!d.ok)return{ok:!1,error:d.error||"LAN Wi-Fi host unavailable"};l=d.ip,c=d.port}else if(e.transport==="supabase_realtime"){if(!k.isSignedInCloud||!k.client)return{ok:!1,error:"Sign in with Google or Email for Online Free Rooms (or choose Local Wi-Fi LAN / Practice Bots)."};let d=null;if(e.password?.trim()){const v=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(`${s}:${e.password.trim()}`));d=Array.from(new Uint8Array(v)).map(g=>g.toString(16).padStart(2,"0")).join("")}const{data:f,error:p}=await k.client.from("msar_rooms").insert({room_code:s,host_id:t.id,room_name:e.roomName.trim()||`${t.username}'s Arena`,game_mode:e.gameMode,is_private:e.isPrivate,require_host_approval:!!e.requireHostApproval,expires_at:u,password_hash:d,max_players:i,allow_spectators:e.allowSpectators,custom_rules:e.customRules,status:"waiting"}).select("id").single();if(p||!f)return{ok:!1,error:p?.message||"Could not create online room"};o=f.id,await k.client.from("msar_room_participants").upsert({room_id:o,user_id:t.id,team:r.team,is_ready:!0,is_connected:!0},{onConflict:"room_id,user_id"})}const h=e.transport==="local_bots"?!0:!!e.botsEnabled;return this.activeRoom={id:o,room_code:s,host_id:t.id,room_name:e.roomName.trim()||`${t.username}'s Arena`,game_mode:e.gameMode,is_private:e.isPrivate,has_password:!!e.password?.trim(),require_host_approval:!!e.requireHostApproval,bots_enabled:h,expires_at:u,max_players:i,allow_spectators:e.allowSpectators,custom_rules:e.customRules,status:"waiting",transport:e.transport,lan_ip:l,lan_port:c,participants:[r],pending_requests:[],rematch_votes:[]},this.chatMessages=[{id:`sys_${Date.now()}`,sender_id:"system",sender_name:"COMMAND",body:`FREE Room ${s} created (${a?"Free-for-All Individual":e.gameMode.toUpperCase()} • Max ${i} Players • ${e.requireHostApproval?"Host Approval ON":"Open Code Join"}).`,created_at:new Date().toISOString()}],h&&this.populateOptionalBots(),e.transport==="supabase_realtime"?this.connectRealtimeChannel(s):e.transport==="lan_wifi"&&this.bindLanListener(),this.emit(),{ok:!0,room:this.activeRoom}}setBotsEnabled(e){this.activeRoom&&(this.activeRoom.bots_enabled=e,this.activeRoom.participants=this.activeRoom.participants.filter(t=>!t.is_bot),e&&this.populateOptionalBots(),this.emit())}buildWhatsAppInviteMessage(){if(!this.activeRoom)return"";const e=this.activeRoom,t=`https://mobeen-strike-ar.vercel.app/?join=${e.room_code}`,i=`com.sardarmobeen.mobeenstrikear://room/${e.room_code}`;return["⚡ MOBEEN STRIKE AR — FREE PRIVATE ROOM INVITE",`Mode: ${e.game_mode==="ffa"?`FREE-FOR-ALL (Up to ${e.max_players} Players)`:`${e.game_mode.toUpperCase()} TEAM BATTLE`}`,`Room: ${e.room_name}`,`Room Code: ${e.room_code}`,e.lan_ip?`Wi-Fi LAN Host: ${e.lan_ip}:${e.lan_port}`:`Tap to Join: ${t}`,`Open in Android App: ${i}`].join(`
`)}async syncRoomStateFromServer(){if(!this.activeRoom||!k.isSignedInCloud||!k.client||this.activeRoom.transport!=="supabase_realtime")return;const{data:e,error:t}=await k.client.functions.invoke("msar-room-action",{body:{action:"get_room_state",room_id:this.activeRoom.id}});if(!(t||!e?.room)){if(this.activeRoom.host_id=e.room.host_id,this.activeRoom.status=e.room.status,this.activeRoom.rematch_votes=e.room.rematch_votes||[],Array.isArray(e.pending_requests)&&(this.activeRoom.pending_requests=e.pending_requests),Array.isArray(e.participants)&&e.participants.length>0){const i=this.activeRoom.participants.filter(a=>a.is_bot),s=e.participants.map(a=>{const r=this.activeRoom?.participants.find(o=>o.user_id===a.user_id);return{...a,ping_ms:r?.ping_ms??a.ping_ms??this.pingMs,is_connected:r?.is_connected??a.is_connected??!0}});this.activeRoom.participants=[...s,...i]}this.emit()}}async refreshPendingJoinRequests(){await this.syncRoomStateFromServer()}async respondJoinRequest(e,t){if(!k.isSignedInCloud||!k.client)return{ok:!1,error:"Cloud required"};const{data:i,error:s}=await k.client.functions.invoke("msar-room-action",{body:{action:"respond_join_request",request_id:e,approve:t}});if(s||i?.error)return{ok:!1,error:s?.message||i?.error};if(this.activeRoom&&Array.isArray(i?.participants)){const a=this.activeRoom.participants.filter(r=>r.is_bot);this.activeRoom.participants=[...i.participants,...a]}return await this.syncRoomStateFromServer(),{ok:!0}}async joinRoomByCode(e,t="",i=!1){const s=k.getProfile();if(!s||!k.isSignedInCloud||!k.client)return{ok:!1,error:"Sign in with Google or Email to join Online Free Room Codes."};const a=e.trim().toUpperCase();if(!a||a.length<4)return{ok:!1,error:"Invalid room code. Enter a 6-character code."};const{data:r,error:o}=await k.client.functions.invoke("msar-room-action",{body:{action:"request_join",room_code:a,password:t,as_spectator:i}});if(o){let h=o.message||"Unable to join room.";const d=o.context;if(d&&typeof d.json=="function")try{const f=await d.json();if(f?.error&&(h=String(f.error)),f?.rejected)return this.pendingApproval=null,this.emit(),{ok:!1,rejected:!0,error:h}}catch{}return{ok:!1,error:h}}if(r?.pending_approval){const h=r.message||"Join request sent — waiting for host approval.";return this.pendingApproval={roomCode:a,password:t,message:h},this.emit(),{ok:!0,pendingApproval:!0,message:h}}if(!r?.room)return{ok:!1,error:r?.error||"Room code not found, full, or expired."};this.pendingApproval=null,await this.leaveRoom();const l=r.room,c=l.game_mode==="ffa",u=Array.isArray(r.participants)&&r.participants.length>0?r.participants:[{user_id:s.id,username:s.username,player_code:s.player_code,avatar_id:s.avatar_id||"cyber_striker",online_status:"online",team:i?"spectator":c?"ffa":"omega",is_ready:!1,is_connected:!0,ping_ms:0}];return this.activeRoom={id:l.id,room_code:l.room_code,host_id:l.host_id,room_name:l.room_name,game_mode:l.game_mode,is_private:l.is_private,has_password:!!l.password_hash,require_host_approval:!!l.require_host_approval,bots_enabled:!1,expires_at:l.expires_at,max_players:l.max_players,allow_spectators:l.allow_spectators,custom_rules:l.custom_rules,status:l.status,transport:"supabase_realtime",participants:u,pending_requests:[],rematch_votes:l.rematch_votes||[]},this.chatMessages=[{id:`sys_${Date.now()}`,sender_id:"system",sender_name:"COMMAND",body:`Joined FREE Room ${l.room_code} (${c?"Free-for-All":l.game_mode.toUpperCase()}).`,created_at:new Date().toISOString()}],this.connectRealtimeChannel(l.room_code),this.emit(),{ok:!0}}async checkPendingApprovalAndJoin(){return this.pendingApproval?this.joinRoomByCode(this.pendingApproval.roomCode,this.pendingApproval.password):{ok:!1,error:"No pending join request"}}joinLanRoom(e,t,i){const s=k.getProfile();if(!s)return{ok:!1,error:"Sign in required"};const a=Ne.connectLanHost(e,t);return a.ok?(this.activeRoom={id:`lan_${Date.now()}`,room_code:i||"LAN",host_id:"lan_host",room_name:`Wi-Fi Arena (${e})`,game_mode:"tdm",is_private:!0,has_password:!1,bots_enabled:!1,max_players:12,allow_spectators:!0,custom_rules:{scoreLimit:15,timeLimitSec:180,friendlyFire:!1,abilitiesEnabled:!0},status:"waiting",transport:"lan_wifi",lan_ip:e,lan_port:t,participants:[{user_id:s.id,username:s.username,player_code:s.player_code,avatar_id:s.avatar_id||"cyber_striker",online_status:"online",team:"omega",is_ready:!1,is_connected:!0,ping_ms:6}],rematch_votes:[]},this.bindLanListener(),this.broadcast({type:"ready",senderId:s.id,senderName:s.username,payload:{player_code:s.player_code,avatar_id:s.avatar_id||"cyber_striker",team:"omega",is_ready:!1},ts:Date.now()}),this.emit(),{ok:!0}):{ok:!1,error:a.error||"Unable to connect to LAN host"}}populateOptionalBots(){if(!this.activeRoom)return;const e=this.activeRoom.game_mode,t=this.activeRoom.participants.filter(a=>!a.is_bot),i=Math.max(0,this.activeRoom.max_players-t.length),s=["[BOT] Viper","[BOT] Onyx","[BOT] Valkyrie","[BOT] Nova","[BOT] Titan","[BOT] Apex","[BOT] Pulse","[BOT] Spectre","[BOT] Helios","[BOT] Gaper","[BOT] Cipher","[BOT] Recon"];for(let a=0;a<i;a++){const r=this.activeRoom.participants.filter(c=>c.team==="alpha").length,o=this.activeRoom.participants.filter(c=>c.team==="omega").length,l=e==="ffa"?"ffa":r<=o?"alpha":"omega";this.activeRoom.participants.push({user_id:`bot_${a+1}`,username:`${s[a%s.length]}${a>=s.length?` #${a+1}`:""}`,player_code:`BOT-${a+1}`,avatar_id:"drone_ace",online_status:"online",team:l,is_ready:!0,is_connected:!0,ping_ms:8,is_bot:!0})}}async trackPresence(){const e=k.getProfile();if(!this.channel||!e||!this.activeRoom)return;const t=this.activeRoom.participants.find(i=>i.user_id===e.id);try{await this.channel.track({username:e.username,player_code:e.player_code,avatar_id:e.avatar_id||"cyber_striker",online_status:"online",team:t?.team||(this.activeRoom.game_mode==="ffa"?"ffa":"alpha"),is_ready:!!t?.is_ready,ping_ms:this.pingMs})}catch{}}connectRealtimeChannel(e){const t=k.client,i=k.getProfile();if(!t||!i)return;this.connectionState="connecting";const s=t.channel(`msar_room_${e}`,{config:{presence:{key:i.id},broadcast:{self:!1}}});s.on("broadcast",{event:"combat"},({payload:a})=>this.handleIncomingEvent(a)).on("presence",{event:"sync"},()=>{if(!this.activeRoom)return;const a=s.presenceState(),r=[];for(const[o,l]of Object.entries(a)){const c=l[0]||{};r.push({user_id:o,username:String(c.username||"Player"),player_code:String(c.player_code||"MS-000000"),avatar_id:String(c.avatar_id||"cyber_striker"),online_status:"online",team:c.team||(this.activeRoom.game_mode==="ffa"?"ffa":"alpha"),is_ready:!!c.is_ready,is_connected:!0,ping_ms:Number(c.ping_ms||this.pingMs),is_bot:!1})}if(r.length>0){const o=this.activeRoom.participants.filter(l=>l.is_bot);this.activeRoom.participants=[...r,...o],this.emit()}}).subscribe(async a=>{a==="SUBSCRIBED"?(this.connectionState="connected",await this.trackPresence(),this.startPingLoop(),this.emit()):(a==="CHANNEL_ERROR"||a==="TIMED_OUT")&&(this.connectionState="reconnecting",this.emit())}),this.channel=s}bindLanListener(){this.unsubLan?.(),this.connectionState="connected",this.pingMs=6,this.unsubLan=Ne.onLanMessage(e=>this.handleIncomingEvent(e))}startPingLoop(){this.pingTimer&&clearInterval(this.pingTimer),this.pingTimer=window.setInterval(()=>{const e=k.getProfile();!e||!this.activeRoom||this.broadcast({type:"ping",senderId:e.id,senderName:e.username,payload:{sentAt:Date.now()},ts:Date.now()})},3500)}handleIncomingEvent(e){if(!this.activeRoom)return;const t=k.getProfile();if(e.type==="ping"&&t&&e.senderId!==t.id){this.broadcast({type:"pong",senderId:t.id,senderName:t.username,payload:{sentAt:e.payload.sentAt,targetId:e.senderId},ts:Date.now()});return}if(e.type==="pong"&&t&&e.payload.targetId===t.id){const i=Number(e.payload.sentAt||0);i>0&&(this.pingMs=Math.max(4,Math.min(999,Math.round((Date.now()-i)/2))),this.emit());return}if(e.type==="chat"){this.chatMessages=[...this.chatMessages,{id:`m_${e.ts}`,sender_id:e.senderId,sender_name:e.senderName,body:ed(String(e.payload.body||"")),created_at:new Date(e.ts).toISOString()}].slice(-40),this.emit();return}if(e.type==="ready"||e.type==="team"){const i=this.activeRoom.participants.find(s=>s.user_id===e.senderId);i?(typeof e.payload.is_ready=="boolean"&&(i.is_ready=e.payload.is_ready),typeof e.payload.team=="string"&&(i.team=e.payload.team),typeof e.payload.avatar_id=="string"&&(i.avatar_id=e.payload.avatar_id)):this.activeRoom.participants.push({user_id:e.senderId,username:e.senderName,player_code:String(e.payload.player_code||"SYNC"),avatar_id:String(e.payload.avatar_id||"cyber_striker"),online_status:"online",team:e.payload.team||(this.activeRoom.game_mode==="ffa"?"ffa":"omega"),is_ready:!!e.payload.is_ready,is_connected:!0,ping_ms:this.pingMs||10}),this.emit();return}if(e.type==="rematch"){this.activeRoom.rematch_votes.includes(e.senderId)||(this.activeRoom.rematch_votes.push(e.senderId),this.chatMessages=[...this.chatMessages,{id:`rm_${e.ts}`,sender_id:"system",sender_name:"COMMAND",body:`${e.senderName} voted for a Rematch (${this.activeRoom.rematch_votes.length} votes).`,created_at:new Date(e.ts).toISOString()}].slice(-40),this.emit());return}if(e.type==="host_changed"&&typeof e.payload.newHostId=="string"){this.activeRoom.host_id=e.payload.newHostId,this.emit();return}if(e.type==="start"){this.activeRoom.status="in_progress",this.activeRoom.match_id=String(e.payload.matchId||td()),this.activeRoom.match_started_at=Number(e.payload.matchStartedAt||Date.now()),typeof e.payload.botsEnabled=="boolean"&&(this.activeRoom.bots_enabled=e.payload.botsEnabled),Array.isArray(e.payload.participants)&&e.payload.participants.length>0&&(this.activeRoom.participants=e.payload.participants),this.emit(),this.emitEvent(e);return}this.emitEvent(e)}broadcast(e){this.activeRoom&&(this.activeRoom.transport==="supabase_realtime"&&this.channel?this.channel.send({type:"broadcast",event:"combat",payload:e}):this.activeRoom.transport==="lan_wifi"&&Ne.sendLanMessage(e))}async startMatchBroadcast(){const e=k.getProfile(),t=td(),i=Date.now()+2100;return!this.activeRoom||!e?{matchId:t,matchStartedAt:i}:(this.activeRoom.status="in_progress",this.activeRoom.match_id=t,this.activeRoom.match_started_at=i,this.activeRoom.rematch_votes=[],this.activeRoom.transport==="supabase_realtime"&&k.isSignedInCloud&&k.client&&k.client.functions.invoke("msar-room-action",{body:{action:"start_match",room_id:this.activeRoom.id}}).catch(()=>{}),this.broadcast({type:"start",senderId:e.id,senderName:e.username,payload:{matchId:t,matchStartedAt:i,mode:this.activeRoom.game_mode,customRules:this.activeRoom.custom_rules,botsEnabled:!!this.activeRoom.bots_enabled,participants:this.activeRoom.participants},ts:Date.now()}),this.emit(),{matchId:t,matchStartedAt:i})}toggleReady(){const e=k.getProfile();if(!this.activeRoom||!e)return;const t=this.activeRoom.participants.find(i=>i.user_id===e.id);t&&(t.is_ready=!t.is_ready,this.trackPresence(),this.broadcast({type:"ready",senderId:e.id,senderName:e.username,payload:{is_ready:t.is_ready,team:t.team,player_code:e.player_code,avatar_id:e.avatar_id},ts:Date.now()}),this.activeRoom.transport==="supabase_realtime"&&k.isSignedInCloud&&k.client&&k.client.from("msar_room_participants").update({is_ready:t.is_ready}).eq("room_id",this.activeRoom.id).eq("user_id",e.id).then(()=>{}),this.emit())}switchTeam(e){const t=k.getProfile();if(!this.activeRoom||!t||this.activeRoom.game_mode==="ffa"&&(e==="alpha"||e==="omega"))return;const i=this.activeRoom.participants.find(s=>s.user_id===t.id);i&&(i.team=e,this.trackPresence(),this.broadcast({type:"team",senderId:t.id,senderName:t.username,payload:{team:e,is_ready:i.is_ready,player_code:t.player_code,avatar_id:t.avatar_id},ts:Date.now()}),this.activeRoom.transport==="supabase_realtime"&&k.isSignedInCloud&&k.client&&k.client.from("msar_room_participants").update({team:e}).eq("room_id",this.activeRoom.id).eq("user_id",t.id).then(()=>{}),this.emit())}sendChatMessage(e){const t=k.getProfile();if(!this.activeRoom||!t)return;const i=ed(e);i&&(this.chatMessages.push({id:`m_${Date.now()}`,sender_id:t.id,sender_name:t.username,body:i,created_at:new Date().toISOString()}),this.broadcast({type:"chat",senderId:t.id,senderName:t.username,payload:{body:i},ts:Date.now()}),this.emit())}voteRematch(){const e=k.getProfile();!this.activeRoom||!e||(this.activeRoom.status="waiting",this.activeRoom.rematch_votes.includes(e.id)||this.activeRoom.rematch_votes.push(e.id),this.broadcast({type:"rematch",senderId:e.id,senderName:e.username,payload:{},ts:Date.now()}),k.isSignedInCloud&&k.client&&this.activeRoom.transport==="supabase_realtime"&&k.client.functions.invoke("msar-room-action",{body:{action:"vote_rematch",room_id:this.activeRoom.id}}),this.emit())}async leaveRoom(){if(this.activeRoom&&this.activeRoom.transport==="supabase_realtime"&&k.isSignedInCloud&&k.client){const e=k.getProfile();try{const{data:t}=await k.client.functions.invoke("msar-room-action",{body:{action:"transfer_host_or_close",room_id:this.activeRoom.id}});t?.new_host_id&&e&&this.broadcast({type:"host_changed",senderId:e.id,senderName:e.username,payload:{newHostId:t.new_host_id},ts:Date.now()})}catch{}}this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null),this.channel&&(await this.channel.unsubscribe(),this.channel=null),this.unsubLan?.(),this.unsubLan=null,Ne.stopLan(),this.activeRoom=null,this.chatMessages=[],this.connectionState="idle",this.emit()}}const Ve=new Q_,id=new Map;function ws(n,e,t,i=1){const s=`${n}_${e}_${i}`,a=id.get(s);if(a)return a;if(typeof document>"u")return new Ba({});const r=document.createElement("canvas");r.width=e,r.height=e;const o=r.getContext("2d");o&&t(o,e);const l=new Ba(r);return l.wrapS=Mn,l.wrapT=Mn,i!==1&&l.repeat.set(i,i),l.needsUpdate=!0,id.set(s,l),l}function ul(){return ws("brushed_metal_bump",256,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<e;t+=2){const i=112+Math.floor(Math.sin(t*1.7)*14+t%7*3);n.fillStyle=`rgb(${i},${i},${i})`,n.fillRect(0,t,e,1)}n.strokeStyle="#383838",n.lineWidth=2,n.strokeRect(8,8,e-16,e-16),n.beginPath(),n.moveTo(0,e*.5),n.lineTo(e,e*.5),n.stroke(),n.fillStyle="#b8b8b8";for(const[t,i]of[[20,20],[e-20,20],[20,e-20],[e-20,e-20]])n.beginPath(),n.arc(t,i,4,0,Math.PI*2),n.fill()})}function ou(){return ws("polymer_grip_bump",128,(n,e)=>{n.fillStyle="#555555",n.fillRect(0,0,e,e),n.fillStyle="#aaaaaa";const t=8;for(let i=0;i<e;i+=t)for(let s=0;s<e;s+=t){const a=i/t%2===0?0:t/2;n.fillRect((s+a)%e,i,3,3)}},3)}function hl(n="#2a332d",e="#1d2420"){return ws(`fabric_${n}_${e}`,256,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i),t.fillStyle=e;for(let s=0;s<28;s++){const a=s*53%i,r=s*97%i,o=22+s%4*14,l=16+s*3%4*10;t.globalAlpha=.35,t.fillRect(a,r,o,l)}t.globalAlpha=.22,t.strokeStyle="#000000",t.lineWidth=1;for(let s=0;s<i;s+=8)t.beginPath(),t.moveTo(s,0),t.lineTo(s,i),t.moveTo(0,s),t.lineTo(i,s),t.stroke();t.globalAlpha=1},2)}function Ia(n="#6b727a",e=2){return ws(`concrete_${n}`,256,(t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i);for(let s=0;s<650;s++){const a=s*73%i,r=s*139%i,o=s%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.09)";t.fillStyle=o,t.fillRect(a,r,2+s%4,2+s%3)}t.strokeStyle="rgba(0,0,0,0.24)",t.lineWidth=2,t.strokeRect(1,1,i-2,i/2-2),t.strokeRect(1,i/2+1,i-2,i/2-2)},e)}function ey(n=8){return ws("asphalt_road",256,(e,t)=>{e.fillStyle="#262a30",e.fillRect(0,0,t,t);for(let i=0;i<900;i++){const s=i*61%t,a=i*113%t;e.fillStyle=i%3===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.14)",e.fillRect(s,a,2,2)}e.strokeStyle="rgba(255,255,255,0.05)",e.lineWidth=1,e.beginPath(),e.moveTo(0,t*.25),e.lineTo(t,t*.27),e.stroke()},n)}function Ya(n=2){return ws("steel_plate",256,(e,t)=>{e.fillStyle="#2c3440",e.fillRect(0,0,t,t),e.strokeStyle="#141920",e.lineWidth=4,e.strokeRect(4,4,t-8,t-8),e.strokeStyle="rgba(255,255,255,0.08)",e.lineWidth=2,e.strokeRect(10,10,t-20,t-20),e.fillStyle="#556070";for(const[i,s]of[[18,18],[t-18,18],[18,t-18],[t-18,t-18]])e.beginPath(),e.arc(i,s,4,0,Math.PI*2),e.fill()},n)}function fl(n,e){try{const t=new No(n);t.compileEquirectangularShader();const i=new qa;i.background=new Le(1450549);const s=new di(16,16),a=new j(s,new Pt({color:15660543,side:ni}));a.position.set(0,10,0),a.rotation.x=Math.PI/2,i.add(a);const r=new j(new di(10,6),new Pt({color:16770229,side:ni}));r.position.set(10,6,8),r.lookAt(0,0,0),i.add(r);const o=new j(new di(10,6),new Pt({color:6797281,side:ni}));o.position.set(-10,4,-8),o.lookAt(0,0,0),i.add(o);const l=new j(s,new Pt({color:1843238,side:ni}));l.position.set(0,-8,0),l.rotation.x=Math.PI/2,i.add(l);const c=t.fromScene(i,.04);e.environment=c.texture,t.dispose()}catch{}}function nd(n,e,t,i,s){let a=Math.max(-s+t,Math.min(s-t,n)),r=Math.max(-s+t,Math.min(s-t,e));for(let o=0;o<2;o++){for(const l of i){const c=l.minX-t,u=l.maxX+t,h=l.minZ-t,d=l.maxZ+t;if(a>c&&a<u&&r>h&&r<d){const f=a-c,p=u-a,v=r-h,g=d-r,m=Math.min(f,p,v,g);m===f?a=c:m===p?a=u:m===v?r=h:r=d}}a=Math.max(-s+t,Math.min(s-t,a)),r=Math.max(-s+t,Math.min(s-t,r))}return{x:a,z:r}}function ty(n){const e=new Dt,t=[],i=21.2,s=n!=="low",a=ey(10),r=Ia("#78808a",2),o=Ia("#4b525c",2),l=Ia("#5d646e",3),c=Ya(2),u=hl("#3b4534","#262d21"),h=new Ge({map:a,roughness:.88,metalness:.08}),d=new Ge({map:r,roughness:.86,metalness:.06}),f=new Ge({map:o,roughness:.9,metalness:.1}),p=new Ge({map:l,roughness:.88,metalness:.06}),v=new Ge({map:c,roughness:.42,metalness:.72}),g=new Ge({map:u,color:6055508,roughness:.52,metalness:.42}),m=new Ge({color:1711910,roughness:.5,metalness:.65}),b=new Ge({color:1316377,roughness:.92,metalness:.05}),S=new Ge({color:1913927,emissive:728106,emissiveIntensity:.35,roughness:.14,metalness:.88,transparent:!0,opacity:.82}),w=new Ge({color:9206624,roughness:.95,metalness:.02}),A=new Ge({color:3877920,roughness:.95,metalness:.02}),M=new Ge({color:2506536,roughness:.88,metalness:.02}),T=new Ge({color:3363636,roughness:.85,metalness:.02}),C=new Pt({color:16768926}),x=new Ge({color:13939282,roughness:.85}),_=(ge,P,He,Ae,Pe,fe,Qe,xe=!0,R=s)=>{const y=new j(new ue(ge,P,He),Qe);return y.position.set(Ae,Pe,fe),y.castShadow=R,y.receiveShadow=s,e.add(y),xe&&t.push({minX:Ae-ge/2,maxX:Ae+ge/2,minZ:fe-He/2,maxZ:fe+He/2,maxY:Pe+P/2}),y},L=new tn(72,20,12),z=new Pt({color:1582392,side:Vt,fog:!1});e.add(new j(L,z));const H=new Pt({color:989222}),D=[[-34,10,-34,12,20],[-16,13,-38,10,26],[4,11,-40,14,22],[24,14,-36,11,28],[38,9,-12,10,18],[-38,12,-10,10,24],[-32,8,28,14,16],[28,10,30,12,20]];for(const[ge,P,He,Ae,Pe]of D){const fe=new j(new ue(Ae,Pe,Ae*.8),H);fe.position.set(ge,P,He),e.add(fe)}const V=new j(new di(48,48),h);V.rotation.x=-Math.PI/2,V.receiveShadow=s,e.add(V),_(16,.14,42,-14,.07,-1,d,!1,!1),_(15,.14,42,14.5,.07,-1,d,!1,!1);for(let ge=-18;ge<=16;ge+=4.5){const P=new j(new di(.22,2.2),x);P.rotation.x=-Math.PI/2,P.position.set(.2,.02,ge),e.add(P)}if(_(45,3.6,.8,0,1.8,-22.2,p,!0),_(45,3.6,.8,0,1.8,22.2,p,!0),_(.8,3.6,45,-22.2,1.8,0,p,!0),_(.8,3.6,45,22.2,1.8,0,p,!0),_(10,.18,10,-9,.09,-13,f,!1,!1),_(10.4,.35,10.4,-9,3.45,-13,f,!1,s),_(10.6,.38,10.6,-9,6.6,-13,f,!1,s),_(10.6,.65,.3,-9,7.1,-8,d,!1,!1),_(10.6,.65,.3,-9,7.1,-18,d,!1,!1),_(1.8,1,1.4,-11.5,7.2,-14.5,v,!1,!1),_(10,6.5,.45,-9,3.25,-18,d,!0),_(.45,6.5,10,-14,3.25,-13,d,!0),_(.45,1.35,10,-4,.68,-13,d,!0),_(.45,1.35,10,-4,3.3,-13,d,!1),_(.45,1.45,10,-4,5.85,-13,d,!1),_(.45,6.5,1.6,-4,3.25,-8.8,d,!0),_(.45,6.5,1.6,-4,3.25,-17.2,d,!0),_(.45,6.5,1.2,-4,3.25,-13,d,!0),_(.12,1.45,2.8,-4,2.05,-10.9,S,!1,!1),_(.12,1.45,2.8,-4,2.05,-15.1,S,!1,!1),_(.12,1.35,2.8,-4,4.65,-10.9,S,!1,!1),_(.12,1.35,2.8,-4,4.65,-15.1,S,!1,!1),_(3.8,6.5,.45,-12.1,3.25,-8,d,!0),_(3.8,6.5,.45,-5.9,3.25,-8,d,!0),_(2.5,3.85,.48,-9,4.58,-8,d,!1),_(2.55,.16,.55,-9,2.65,-8,m,!1,!1),_(2.2,1.25,.14,-12,4.65,-7.88,S,!1,!1),_(2.2,1.25,.14,-6,4.65,-7.88,S,!1,!1),_(2.4,1,1.1,-11.4,.5,-15,v,!0),_(1.8,.12,.32,-9,3.22,-13,C,!1,!1),n==="high"||n==="ultra"){const ge=new ja(16767912,1.6,12);ge.position.set(-9,2.9,-13),e.add(ge)}_(8,.18,7,11,.09,-12.5,f,!1,!1),_(8.3,.35,7.3,11,3.6,-12.5,f,!1,s),_(8,3.5,.42,11,1.75,-16,p,!0),_(.42,3.5,7,15,1.75,-12.5,p,!0),_(.42,1.25,7,7,.62,-12.5,p,!0),_(.42,1,7,7,3,-12.5,p,!1),_(.12,1.35,5.2,7,1.9,-12.5,S,!1,!1),_(2.8,3.5,.42,8.4,1.75,-9,p,!0),_(2.8,3.5,.42,13.6,1.75,-9,p,!0),_(2.5,.9,.46,11,3.05,-9,p,!1),_(8.2,.9,.2,11,4.2,-9.1,v,!1,!1);const I=new Dt;I.position.set(4.6,0,-3.4),I.rotation.y=-.28;const Q=new j(new ue(2.35,.95,5.2),g);Q.position.set(0,1,0),Q.castShadow=s,Q.receiveShadow=s,I.add(Q);const G=new j(new ue(2.15,.82,2.85),g);G.position.set(0,1.82,-.35),G.castShadow=s,I.add(G);const se=new j(new ue(2.05,.34,1.6),g);se.position.set(0,1.56,1.65),se.rotation.x=.14,I.add(se);const le=new j(new ue(2.42,.36,.35),m);le.position.set(0,.72,2.68),I.add(le);const ie=new j(new ue(1.9,.56,.1),S);ie.position.set(0,1.84,1.07),ie.rotation.x=-.26,I.add(ie);for(const ge of[-1.08,1.08]){const P=new j(new ue(.08,.45,2.1),S);P.position.set(ge,1.84,-.32),I.add(P)}const Re=new j(new dt(.48,.55,.28,12),m);Re.position.set(0,2.34,-.4),I.add(Re);for(const ge of[-.78,.78]){const P=new j(new ue(.32,.16,.08),C);P.position.set(ge,1.15,2.62),I.add(P);const He=new j(new ue(.32,.16,.08),new Pt({color:13378082}));He.position.set(ge,1.15,-2.62),I.add(He)}const Be=new dt(.54,.54,.38,16);Be.rotateZ(Math.PI/2);const Z=new dt(.28,.28,.41,10);Z.rotateZ(Math.PI/2);for(const[ge,P]of[[-1.18,1.62],[1.18,1.62],[-1.18,-1.62],[1.18,-1.62]]){const He=new j(Be,b);He.position.set(ge,.54,P),He.castShadow=s;const Ae=new j(Z,v);Ae.position.set(ge,.54,P),I.add(He,Ae)}e.add(I),t.push({minX:2.9,maxX:6.3,minZ:-6.2,maxZ:-.6,maxY:2.4});const oe=[[-2.4,2.2,0],[1.8,3.6,0],[-4.8,-2.5,Math.PI/2],[9.4,-1.8,0],[-1,-7.2,0]];for(const[ge,P,He]of oe){const Ae=new Dt;Ae.position.set(ge,0,P),Ae.rotation.y=He;const Pe=new j(new ue(2.6,.42,.72),f);Pe.position.y=.21,Pe.castShadow=s,Pe.receiveShadow=s;const fe=new j(new ue(2.6,.72,.36),d);fe.position.y=.78,fe.castShadow=s,Ae.add(Pe,fe),e.add(Ae);const Qe=He===0?2.65:.78,xe=He===0?.78:2.65;t.push({minX:ge-Qe/2,maxX:ge+Qe/2,minZ:P-xe/2,maxZ:P+xe/2,maxY:1.15})}_(1.6,1.35,1.6,-7.2,.68,2.8,v,!0),_(1.5,1.35,1.5,-8.9,.68,2.5,g,!0),_(1.3,1.1,1.3,-8.1,1.9,2.65,v,!1),_(1.6,1.3,1.6,11.4,.65,5.2,v,!0),_(1.4,1.2,1.4,12.9,.6,4.7,g,!0);for(let ge=0;ge<3;ge++)for(let P=0;P<5;P++){const He=new j(new ue(.62,.26,.42),w);He.position.set(-4.6+P*.64+ge%2*.16,.13+ge*.26,5.6),He.castShadow=s,e.add(He)}t.push({minX:-5,maxX:-1.6,minZ:5.25,maxZ:5.95,maxY:.9});const Me=[[-6.2,-5.5,1],[6.6,1.5,-1],[-6.2,9.5,1],[6.6,-11.5,-1]];for(const[ge,P,He]of Me){const Ae=new j(new dt(.08,.12,5.8,8),m);Ae.position.set(ge,2.9,P),Ae.castShadow=s;const Pe=new j(new ue(1.4,.1,.1),m);Pe.position.set(ge+He*.65,5.72,P);const fe=new j(new ue(.55,.08,.22),C);fe.position.set(ge+He*1.1,5.64,P),e.add(Ae,Pe,fe),t.push({minX:ge-.2,maxX:ge+.2,minZ:P-.2,maxZ:P+.2,maxY:5.8})}const ce=[[-17.2,-16.5,1.15],[-17.8,-2.5,1],[-16.5,11.2,1.1],[17.5,-16.2,1.2],[17.8,.5,1.05],[16.8,12,1.15],[.5,-19.2,1]];for(const[ge,P,He]of ce){const Ae=new Dt;Ae.position.set(ge,0,P),Ae.scale.setScalar(He);const Pe=new j(new dt(.18,.28,2.4,7),A);Pe.position.y=1.2,Pe.castShadow=s,Ae.add(Pe);const fe=new j(new zs(1.65,2.4,8),M);fe.position.y=2.9,fe.castShadow=s;const Qe=new j(new zs(1.3,2.1,8),T);Qe.position.y=4.2;const xe=new j(new zs(.85,1.6,8),M);xe.position.y=5.3,Ae.add(fe,Qe,xe),e.add(Ae),t.push({minX:ge-.45,maxX:ge+.45,minZ:P-.45,maxZ:P+.45,maxY:6})}const Ce=n==="low"?70:n==="medium"?140:240,Ie=new Float32Array(Ce*3);for(let ge=0;ge<Ce;ge++)Ie[ge*3]=(Math.random()-.5)*38,Ie[ge*3+1]=.6+Math.random()*11,Ie[ge*3+2]=(Math.random()-.5)*38;const ze=new Wt;ze.setAttribute("position",new ci(Ie,3));const ut=new sl({color:13358561,size:.08,transparent:!0,opacity:.36}),Ke=new Zd(ze,ut);return e.add(Ke),{group:e,colliders:t,mapBounds:i,weatherParticles:Ke}}function iy(n){if(typeof document>"u")return new Ba({});const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#181e28",t.fillRect(0,0,256,256),t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<=256;s+=32)t.beginPath(),t.moveTo(s,0),t.lineTo(s,256),t.moveTo(0,s),t.lineTo(256,s),t.stroke();t.strokeStyle=n,t.globalAlpha=.42,t.strokeRect(6,6,244,244);const i=new Ba(e);return i.wrapS=Mn,i.wrapT=Mn,i}function pl(n,e,t=!1){const i=Yt(n),s=new Dt,a=[],r=new Dt,o=new Dt,l=e?.primaryColor||i.bodyColor,c=e?.energyColor||i.beamColor,u=cs[i.rarity].color,h=ul(),d=ou(),f=new Ge({color:new Le(l).lerp(new Le(2765116),.35),metalness:.84,roughness:.28,bumpMap:h,bumpScale:.008,map:e?.animatedFinish==="holo_grid"?iy(c):null}),p=new Ge({color:1711652,metalness:.88,roughness:.32,bumpMap:h,bumpScale:.006}),v=new Ge({color:1448222,metalness:.14,roughness:.78,bumpMap:d,bumpScale:.014}),g=new Ge({color:10134706,metalness:.92,roughness:.22}),m=new Ge({color:new Le(c),emissive:new Le(c),emissiveIntensity:1.5,metalness:.25,roughness:.14});a.push(m);const b=new Ge({color:new Le(u),metalness:.85,roughness:.24}),S=new Ge({color:2282478,emissive:new Le(c),emissiveIntensity:.35,metalness:.9,roughness:.08,transparent:!0,opacity:.48}),w=(M=0,T=!0)=>{const C=new Dt;C.position.x=M;const x=i.modelShape,_=x==="pistol"||x==="heavy_pistol",L=x==="sniper"||x==="rifle"||x==="cannon",z=x==="sniper"?.62:x==="cannon"?.68:x==="rifle"?.54:x==="shotgun"?.52:x==="smg"||x==="heavy_pistol"?.44:.38,H=_?.14:x==="sniper"?.62:x==="rifle"?.46:x==="shotgun"?.4:x==="cannon"?.52:.3,D=x==="sniper"?.45:x==="cannon"?.28:x==="rifle"?.24:x==="shotgun"?.18:_?.08:.14,V=x==="cannon"?.14:_?.062:.088,I=x==="cannon"?.17:_?.095:.125,Q=new j(new ue(V*.96,I*.55,z),v);Q.position.set(0,-I*.2,.02),Q.castShadow=!0,C.add(Q);const G=T&&_?r:C;T&&_&&C.add(r);const se=new j(new ue(V,I*.56,z*1.04),f);se.position.set(0,I*.24,.01),se.castShadow=!0,G.add(se);const le=new j(new ue(V*.72,I*.16,z*.98),p);if(le.position.set(0,I*.54,.01),G.add(le),_)for(let y=0;y<5;y++){const O=new j(new ue(V+.004,I*.36,.008),p);O.position.set(0,I*.24,z*.24+y*.016),G.add(O)}else{T&&C.add(r);const y=T?r:C,O=new j(new ue(V*.35,I*.32,.15),g);O.position.set(V*.38,I*.22,-.02);const Y=new j(new dt(.008,.008,.045,8),p);Y.rotation.z=Math.PI/2,Y.position.set(V*.58,I*.24,.06),y.add(O,Y)}const ie=-z*.5-H*.5+.02;if(_){const y=new j(new ue(V*.72,.02,.14),p);y.position.set(0,-I*.5,-z*.28);const O=new j(new ue(V+.005,.012,z*.52),m);O.position.set(0,.01,-z*.1),C.add(y,O)}else{const y=new j(new ue(V*.92,I*.88,H),p);y.position.set(0,.005,ie),y.castShadow=!0,C.add(y);const O=x==="sniper"?5:4;for(let ee=0;ee<O;ee++){const J=-z*.52-.06-ee*(H/(O+.4)),we=new j(new ue(V*.96,.016,.042),m);we.position.set(0,.015,J),C.add(we)}const Y=new j(new ue(V*.48,.095,.046),v);Y.position.set(0,-I*.56-.025,ie-.02),Y.rotation.x=.22,C.add(Y)}const Re=_?z*.7:z*.85+H*.92,Be=z*.35,Z=Math.min(18,Math.max(6,Math.floor(Re/.045)));for(let y=0;y<Z;y++){const O=new j(new ue(V*.52,.012,.02),p);O.position.set(0,I*.64,Be-y*(Re/Z)),C.add(O)}const oe=_?-z*.45:ie-H*.48,Me=D+.12,ce=x==="cannon"?.042:x==="shotgun"?.028:_?.016:.02,Ce=new j(new dt(ce,ce*1.08,Me,14),p);Ce.rotation.x=Math.PI/2,Ce.position.set(0,I*.18,oe-Me*.5),C.add(Ce);const Ie=oe-Me,ze=new j(new dt(ce*1.42,ce*1.25,.075,8),p);ze.rotation.x=Math.PI/2,ze.position.set(0,I*.18,Ie-.02);const ut=new j(new nn(ce*1.15,.006,8,16),m);ut.position.set(0,I*.18,Ie-.056),C.add(ze,ut);const Ke=new j(new ue(V*.42,.014,.11),p);Ke.position.set(0,-I*.72,.07);const ge=new j(new ue(.012,.045,.014),g);ge.position.set(0,-I*.56,.09),ge.rotation.x=.25;const P=new j(new ue(V*.78,.19,.078),v);P.position.set(0,-I*.95,.18),P.rotation.x=.3;const He=new j(new ue(V*.84,.022,.088),b);He.position.set(0,-I*1.56,.21),He.rotation.x=.3,C.add(Ke,ge,P,He);const Ae=T?o:C;T&&C.add(o);const Pe=x==="cannon"?.24:x==="smg"?.22:_?.15:.21,fe=V*.58,Qe=x==="shotgun"?.09:_?.055:.075,xe=new j(new ue(fe,Pe,Qe),p);xe.position.set(0,-I*.95,_?.18:-.04),xe.rotation.x=_?.3:-.14;const R=new j(new ue(fe+.004,Pe*.55,.014),m);if(R.position.set(0,-I*.95,(_?.18:-.04)+Qe*.45),R.rotation.x=xe.rotation.x,Ae.add(xe,R),L||x==="shotgun"||x==="smg"){const y=new j(new dt(.024,.024,.28,10),p);y.rotation.x=Math.PI/2,y.position.set(0,I*.1,z*.5+.13);const O=new j(new ue(V*.68,I*.95,.22),v);O.position.set(0,-.01,z*.5+.25);const Y=new j(new ue(V*.74,I*1.05,.032),p);Y.position.set(0,-.015,z*.5+.36),C.add(y,O,Y)}if(e?.optics||x==="sniper"){const y=new j(new dt(.028,.034,.3,14),p);y.rotation.x=Math.PI/2,y.position.set(0,I*.98,-.04);const O=new j(new dt(.04,.028,.08,14),p);O.rotation.x=Math.PI/2,O.position.set(0,I*.98,-.2);const Y=new j(new ue(.042,.045,.026),g);Y.position.set(0,I*.72,-.1);const ee=Y.clone();ee.position.z=.04;const J=new j(new rs(.034,14),S);J.position.set(0,I*.98,-.242),J.rotation.y=Math.PI,C.add(y,O,Y,ee,J)}else{const y=new j(new ue(V*.76,.024,.11),p);y.position.set(0,I*.72,.02);const O=new j(new ue(.01,.056,.075),p);O.position.set(-V*.35,I*.98,.02);const Y=O.clone();Y.position.x=V*.35;const ee=new j(new ue(V*.78,.01,.075),p);ee.position.set(0,I*1.22,.02);const J=new j(new di(V*.62,.044),S);J.position.set(0,I*.98,.02);const we=new j(new rs(.005,8),m);we.position.set(0,I*.98,.022),C.add(y,O,Y,ee,J,we)}if(e?.energyCore||i.rarity==="legendary"||i.rarity==="mythic"){const y=new j(new ue(.035,.028,.095),p);y.position.set(V*.56,I*.25,ie);const O=new j(new rs(.008,8),m);O.position.set(V*.56,I*.25,ie-.049),O.rotation.y=Math.PI,C.add(y,O)}if(e?.coolingVent)for(let y=0;y<4;y++){const O=new j(new ue(V+.028,.01,.024),b);O.position.set(0,I*.42,ie+.08-y*.065),C.add(O)}if(t){const y=hl("#232b29","#141918"),O=new Ge({map:y,metalness:.08,roughness:.85}),Y=new Ge({color:1580066,metalness:.16,roughness:.72,bumpMap:d,bumpScale:.012}),ee=new Ge({color:2830650,metalness:.55,roughness:.42}),J=new j(new ue(.088,.095,.1),Y);J.position.set(.008,-I*.92,.2);const we=new j(new ue(.092,.032,.042),ee);we.position.set(.008,-I*.75,.16);const de=new j(new dt(.046,.062,.46,12),O);de.rotation.x=Math.PI*.44,de.rotation.z=-.14,de.position.set(.065,-I*1.45,.44);const be=new j(new ue(.056,.018,.042),p);be.position.set(.032,-I*1.08,.31);const Je=new j(new di(.036,.026),m);if(Je.rotation.x=-Math.PI/2,Je.position.set(.032,-I*.98,.31),C.add(J,we,de,be,Je),!_){const re=new j(new ue(.086,.072,.11),Y);re.position.set(-.02,-I*.65,ie+.02);const ye=new j(new dt(.045,.06,.48,12),O);ye.rotation.x=Math.PI*.42,ye.rotation.z=.48,ye.position.set(-.22,-I*1.32,ie+.26),C.add(re,ye)}}return{unit:C,muzzleZ:Ie-.06}};let A=-.7;if(i.modelShape==="dual"){const M=w(-.22,!1),T=w(.22,!0);s.add(M.unit,T.unit),A=T.muzzleZ}else{const M=w(0,!0);s.add(M.unit),A=M.muzzleZ}return{group:s,energyMats:a,muzzlePos:new N(0,.02,A),boltGroup:r,magazineGroup:o}}function lu(n,e,t){const i=Ua.find(I=>I.id===n)||Ua[0],s=new Dt,a=hl("#27302d","#181e1c"),r=ul(),o=ou(),l=new Ge({map:a,metalness:.06,roughness:.88}),c=new Ge({color:new Le(i.primaryColor).lerp(new Le(2041392),.55),metalness:.68,roughness:.36,bumpMap:r,bumpScale:.008}),u=new Ge({color:1909288,metalness:.18,roughness:.78,bumpMap:o,bumpScale:.012}),h=new Ge({color:1316378,metalness:.12,roughness:.82}),d=new Ge({color:new Le(e||i.visorColor),emissive:new Le(e||i.visorColor),emissiveIntensity:.55,metalness:.92,roughness:.12}),f=new Ge({color:2106926,metalness:.85,roughness:.28});for(const I of[-.155,.155]){const Q=new j(new dt(.095,.082,.44,12),l);Q.position.set(I,.66,0),Q.castShadow=!0;const G=new j(new dt(.078,.068,.4,12),l);G.position.set(I,.28,-.01),G.castShadow=!0;const se=new j(new ue(.13,.14,.09),c);se.position.set(I,.47,.068);const le=new j(new ue(.14,.11,.24),h);le.position.set(I,.08,.03);const ie=new j(new ue(.15,.035,.26),f);ie.position.set(I,.018,.035),s.add(Q,G,se,le,ie)}const p=new j(new ue(.075,.18,.11),u);p.position.set(.24,.64,.01),s.add(p);const v=new j(new ue(.42,.17,.24),l);v.position.set(0,.88,0);const g=new j(new ue(.46,.075,.27),u);g.position.set(0,.94,0);const m=new j(new ue(.085,.065,.03),f);m.position.set(0,.94,.145),s.add(v,g,m);const b=new j(new ue(.44,.56,.25),l);b.position.set(0,1.24,0),b.castShadow=!0;const S=new j(new ue(.36,.42,.075),c);S.position.set(0,1.26,.14);const w=new j(new ue(.36,.44,.085),c);w.position.set(0,1.26,-.14);const A=new j(new ue(.24,.34,.1),u);A.position.set(0,1.27,-.22);for(const I of[-.105,0,.105]){const Q=new j(new ue(.078,.15,.052),u);Q.position.set(I,1.13,.195),s.add(Q)}const M=new j(new ue(.065,.13,.045),f);M.position.set(-.17,1.33,.165);const T=new j(new dt(.004,.006,.36,6),f);T.position.set(-.185,1.54,.165);const C=new j(new ue(.035,.014,.015),d);C.position.set(.12,1.4,.185),s.add(b,S,w,A,M,T,C);for(const I of[-1,1]){const Q=new j(new ue(.16,.18,.22),c);Q.position.set(I*.3,1.43,0);const G=new j(new dt(.072,.064,.3,10),l);G.position.set(I*.31,1.24,.04),G.rotation.x=-.35;const se=new j(new dt(.06,.05,.28,10),l);se.position.set(I*.27,1.1,I===1?.22:.25),se.rotation.x=-1.15,se.rotation.z=I*.24;const le=new j(new ue(.075,.075,.095),h);le.position.set(I===1?.19:-.05,1.07,I===1?.36:.44),s.add(Q,G,se,le)}const x=new j(new dt(.075,.088,.11,10),h);x.position.set(0,1.56,0);const _=new j(new tn(.135,16,16),h);_.position.set(0,1.69,0);const L=new j(new tn(.162,18,14,0,Math.PI*2,0,Math.PI*.58),c);L.position.set(0,1.71,-.005),L.castShadow=!0;const z=new j(new ue(.068,.065,.032),f);z.position.set(0,1.77,.155);for(const I of[-1,1]){const Q=new j(new dt(.048,.048,.042,12),f);Q.rotation.z=Math.PI/2,Q.position.set(I*.152,1.69,0),s.add(Q)}const H=new j(new ue(.22,.075,.08),f);H.position.set(0,1.705,.105);const D=new j(new ue(.2,.056,.025),d);D.position.set(0,1.705,.145),s.add(x,_,L,z,H,D);const{group:V}=pl(t);return V.scale.setScalar(.88),V.position.set(.16,1.09,.42),V.rotation.set(.06,.62,.04),s.add(V),s}function Ds(n,e,t=!1){const i=new Dt,s=new Le(e),a=new Ge({color:16436245,emissive:16436245,emissiveIntensity:1.6,metalness:.4,roughness:.2});if(n==="virtual_opponent"){const v=lu("vanguard_ops",e,"vanguard_plasma");v.position.y=-1.05,v.scale.setScalar(1.05);const g=new j(new tn(.15,12,12),new Ge({color:s,emissive:s,emissiveIntensity:.9,transparent:!0,opacity:.35}));return g.position.set(0,.72,.12),i.add(v,g),{group:i,coreMesh:g}}const r=new Ge({color:t?1711912:2370615,metalness:.86,roughness:.28,map:Ya(1),bumpMap:ul(),bumpScale:.01}),o=new Ge({color:s,emissive:s,emissiveIntensity:1.25,metalness:.45,roughness:.2}),l=new Ge({color:1119515,metalness:.88,roughness:.35}),c=t?1.75:n==="heavy_shield_drone"?1.22:1,u=new j(t?new ue(1.15,.65,1.05):new ue(.72,.36,.68),r);u.castShadow=!0,i.add(u);const h=new j(new dt(t?.32:.18,t?.42:.24,.14,12),l);h.position.y=t?.38:.22,i.add(h);for(const v of[-1,1]){const g=new j(new ue(t?.85:.56,.08,.16),l);g.position.set(v*(t?.82:.54),.06,0);const m=new j(new nn(t?.32:.21,.042,8,20),r);m.rotation.x=Math.PI/2,m.position.set(v*(t?1.2:.78),.06,0);const b=new j(new rs(t?.22:.14,12),o);b.rotation.x=Math.PI/2,b.position.set(v*(t?1.2:.78),.02,0);const S=new j(new dt(.032,.042,t?.68:.42,10),l);S.rotation.x=Math.PI/2,S.position.set(v*(t?.42:.24),-.22,.26),i.add(g,m,b,S)}const d=new j(new nn(t?.52:.28,t?.035:.02,8,24),o);d.position.z=t?.54:.36,i.add(d);const f=new j(new tn(t?.22:.13,14,14),a);f.position.z=t?.56:.37,i.add(f);let p;if(t||n==="heavy_shield_drone"||n==="emp_disruptor"){const v=new Ge({color:3718648,emissive:959977,emissiveIntensity:.55,transparent:!0,opacity:.18,wireframe:!0});p=new j(new al(t?1.38:.85,1),v),i.add(p)}return i.scale.setScalar(c),{group:i,coreMesh:f,shieldMesh:p,ringMesh:d}}class ny{constructor(e,t,i,s){U(this,"canvas");U(this,"renderer");U(this,"scene");U(this,"camera");U(this,"config");U(this,"settings");U(this,"onHudUpdate");U(this,"onMatchComplete");U(this,"weaponPivot",new Dt);U(this,"weaponModelGroup",null);U(this,"weaponBoltGroup",null);U(this,"weaponMagGroup",null);U(this,"weaponBoltRestZ",0);U(this,"weaponMagRestY",0);U(this,"weaponBasePos",new N(.27,-.27,-.58));U(this,"weaponMuzzleLocal",new N(.28,-.22,-.95));U(this,"muzzleLight",new ja(16758605,0,5.5));U(this,"companionMesh",new Dt);U(this,"decoyMesh",null);U(this,"tacticalArena",null);U(this,"playerPos",new N(0,1.68,9.5));U(this,"moveInput",{x:0,y:0});U(this,"keysPressed",new Set);U(this,"sprinting",!1);U(this,"crouching",!1);U(this,"adsActive",!1);U(this,"adsBlend",0);U(this,"baseFov",62);U(this,"bobPhase",0);U(this,"nextFootstepMs",0);U(this,"reloadAudioStage",0);U(this,"running",!1);U(this,"rafId",0);U(this,"lastFrameMs",0);U(this,"startTimeMs",0);U(this,"lastHudPushMs",0);U(this,"fpsCounter",60);U(this,"cameraActive",!1);U(this,"arMode","estimated_vision");U(this,"coverFrame",null);U(this,"calibrated",!1);U(this,"baseYaw",null);U(this,"basePitch",null);U(this,"targetYaw",0);U(this,"targetPitch",0);U(this,"dragYaw",0);U(this,"dragPitch",0);U(this,"isDragging",!1);U(this,"lastTouchX",0);U(this,"lastTouchY",0);U(this,"hp",100);U(this,"maxHp",100);U(this,"shield",60);U(this,"maxShield",60);U(this,"lastDamagedAt",0);U(this,"damageFlashUntil",0);U(this,"hitMarkerUntil",0);U(this,"hitMarkerPrecision",!1);U(this,"flashbangUntil",0);U(this,"activeSlot","primary");U(this,"ammoMap",{primary:30,secondary:15,special:20});U(this,"paused",!1);U(this,"pausedAccumMs",0);U(this,"pauseStartedAt",0);U(this,"dynamicEventBanner","");U(this,"dynamicEventUntil",0);U(this,"nextDynamicEventAt",0);U(this,"overchargeEventUntil",0);U(this,"empHazardUntil",0);U(this,"extractionCores",0);U(this,"unsubOrient",null);U(this,"reloading",!1);U(this,"reloadStartMs",0);U(this,"reloadDurationMs",1400);U(this,"lastFireMs",0);U(this,"recoil",0);U(this,"isFiringHeld",!1);U(this,"abilityReadyAt",{});U(this,"abilityCharges",{});U(this,"tempShieldUntil",0);U(this,"scannerUntil",0);U(this,"decoyUntil",0);U(this,"companionNextShot",0);U(this,"kills",0);U(this,"deaths",0);U(this,"shotsFired",0);U(this,"shotsHit",0);U(this,"precisionHits",0);U(this,"damageDealt",0);U(this,"reloadsCompleted",0);U(this,"wave",1);U(this,"scoreAlpha",0);U(this,"scoreOmega",0);U(this,"defenseCoreHp",0);U(this,"defenseCoreMaxHp",0);U(this,"bossDefeated",!1);U(this,"timeLimitSec",180);U(this,"killFeed",[]);U(this,"myTeam","alpha");U(this,"playerScores",new Map);U(this,"entities",[]);U(this,"bolts",[]);U(this,"debris",[]);U(this,"nextNetSyncMs",0);U(this,"raycaster",new pm);U(this,"unsubSensor",null);U(this,"unsubCover",null);U(this,"unsubNet",null);U(this,"onOrientationResize",()=>{window.setTimeout(()=>this.resize(),60),window.setTimeout(()=>this.resize(),220)});U(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(240,e.width),i=Math.max(240,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.baseFov=t>i?58:66,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()});U(this,"onKeyDown",e=>{if(this.paused)return;const t=e.code;this.keysPressed.add(t),(t==="ShiftLeft"||t==="ShiftRight")&&(this.sprinting=!0),t==="KeyC"&&this.toggleCrouch(),t==="KeyR"&&this.triggerReload(),t==="Digit1"&&this.selectWeaponSlot("primary"),t==="Digit2"&&this.selectWeaponSlot("secondary"),t==="Digit3"&&this.selectWeaponSlot("special"),t==="Space"&&this.setFiringHeld(!0)});U(this,"onKeyUp",e=>{const t=e.code;this.keysPressed.delete(t),(t==="ShiftLeft"||t==="ShiftRight")&&(this.sprinting=!1),t==="Space"&&this.setFiringHeld(!1)});U(this,"onDown",e=>{this.paused||(this.isDragging=!0,this.lastTouchX=e.clientX,this.lastTouchY=e.clientY)});U(this,"onMove",e=>{if(!this.isDragging||this.paused)return;const t=e.clientX-this.lastTouchX,i=e.clientY-this.lastTouchY;this.lastTouchX=e.clientX,this.lastTouchY=e.clientY;const s=this.adsActive?Math.max(.35,this.settings.adsSensitivity||.72):1,a=.0044*this.settings.aimSensitivity*s;this.dragYaw=this.tacticalArena?this.dragYaw-t*a:Math.max(-1.6,Math.min(1.6,this.dragYaw-t*a)),this.dragPitch=Math.max(-.85,Math.min(.85,this.dragPitch-i*a)),this.targetYaw=this.dragYaw,this.targetPitch=this.dragPitch});U(this,"onUp",()=>{this.isDragging=!1});U(this,"loop",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.loop);const t=this.settings.fpsLimit===30||this.settings.batterySaver?31:14,i=e-this.lastFrameMs;if(i<t)return;if(this.lastFrameMs=e,this.paused){this.renderer.render(this.scene,this.camera);return}const s=Math.min(.05,i/1e3);this.fpsCounter=Math.round(this.fpsCounter*.85+1e3/Math.max(1,i)*.15),this.update(s,e),this.renderer.render(this.scene,this.camera),e-this.lastHudPushMs>90&&(this.lastHudPushMs=e,this.pushHud(e))});this.canvas=e,this.config=t,this.settings=k.getSettings(),this.onHudUpdate=i,this.onMatchComplete=s;const a=this.settings.graphics!=="low"&&!this.settings.batterySaver;this.renderer=new dl({canvas:e,alpha:!0,antialias:this.settings.graphics!=="low",powerPreference:"high-performance"}),this.renderer.setClearColor(0,0);const r=this.settings.graphics==="ultra"?2:this.settings.graphics==="high"?1.75:this.settings.graphics==="medium"?1.35:1,o=Math.max(.6,Math.min(1,this.settings.resolutionScale||1));this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,r)*o),this.renderer.toneMapping=$a,this.renderer.toneMappingExposure=1.18,a&&(this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jo),this.scene=new qa,fl(this.renderer,this.scene),this.camera=new Ht(62,1,.1,140),this.scene.add(this.camera),this.scene.add(new ll(13163765,2501942,.92));const l=new Sn(16773596,2.2);if(l.position.set(14,22,12),a){l.castShadow=!0;const d=this.settings.graphics==="ultra"?1024:512;l.shadow.mapSize.set(d,d),l.shadow.camera.near=2,l.shadow.camera.far=65,l.shadow.camera.left=-24,l.shadow.camera.right=24,l.shadow.camera.top=24,l.shadow.camera.bottom=-24}this.scene.add(l);const c=new Sn(7059432,.85);c.position.set(-12,8,-14),this.scene.add(c),this.camera.add(this.weaponPivot),this.muzzleLight.position.set(.25,-.18,-1.1),this.camera.add(this.muzzleLight);const u=k.getProfile();this.maxHp=100+((u?.armor_level||1)-1)*14,this.maxShield=60+((u?.shield_level||1)-1)*12+(u?.character_id==="aegis_titan"?15:0),this.hp=this.maxHp,this.shield=this.maxShield;const h=k.getActiveLoadout();this.ammoMap.primary=k.getWeaponStats(h.primary).ammoCapacity,this.ammoMap.secondary=k.getWeaponStats(h.secondary).ammoCapacity,this.ammoMap.special=k.getWeaponStats(h.special||h.primary).ammoCapacity;for(const d of li)this.abilityCharges[d.id]=d.maxChargesPerMatch;t.mission?(this.timeLimitSec=t.mission.timeLimitSec,t.mission.defenseCoreHp&&(this.defenseCoreHp=t.mission.defenseCoreHp,this.defenseCoreMaxHp=t.mission.defenseCoreHp)):t.customRules?this.timeLimitSec=t.customRules.timeLimitSec:t.mode==="drone_survival"||t.mode==="solo"||t.mode==="alien_invasion"||t.mode==="cyber_war"?this.timeLimitSec=600:t.mode==="capture_core"?(this.defenseCoreHp=350,this.defenseCoreMaxHp=350,this.timeLimitSec=240):t.mode==="training_ground"&&(this.timeLimitSec=300),this.rebuildFirstPersonWeapon(),this.buildCompanionDrone()}getActiveWeaponId(){const e=k.getActiveLoadout();return this.activeSlot==="primary"?e.primary:this.activeSlot==="secondary"?e.secondary:e.special||e.primary}rebuildFirstPersonWeapon(){for(;this.weaponPivot.children.length>0;)this.weaponPivot.remove(this.weaponPivot.children[0]);if(this.weaponModelGroup=null,this.weaponBoltGroup=null,this.weaponMagGroup=null,this.config.spectator)return;const e=this.getActiveWeaponId(),t=k.getWeaponCustomization(e),i=pl(e,t,!0),s=this.settings.leftHanded?-1:1;i.group.scale.setScalar(.56),this.weaponBasePos.set(s*.25,-.26,-.56),i.group.position.copy(this.weaponBasePos),i.group.rotation.set(.03,s*.06,0),this.weaponPivot.add(i.group),this.weaponModelGroup=i.group,this.weaponBoltGroup=i.boltGroup,this.weaponMagGroup=i.magazineGroup,this.weaponBoltRestZ=i.boltGroup.position.z,this.weaponMagRestY=i.magazineGroup.position.y,this.weaponMuzzleLocal.set(s*.22,-.19,-.84+i.muzzlePos.z*.35),this.muzzleLight.color=new Le(t.energyColor||Yt(e).beamColor)}buildCompanionDrone(){const e=k.getProfile(),t=es.find(s=>s.id===(e?.active_companion||"scout_orb"))||es[0],{group:i}=Ds("scout_drone",t.color,!1);i.scale.setScalar(.24),this.companionMesh=i,this.scene.add(this.companionMesh)}buildNonArFallbackRoom(){this.tacticalArena||(this.tacticalArena=ty(this.settings.graphics),this.scene.add(this.tacticalArena.group),this.scene.fog=new Ga(1582392,.017),this.renderer.setClearColor(1582392,1),this.playerPos.set(0,1.68,9.5),this.camera.position.copy(this.playerPos))}isFriendly(e){return this.config.mode==="ffa"?!1:this.myTeam==="alpha"||this.myTeam==="omega"?e.team===this.myTeam:!1}removeNonArFallbackRoom(){this.tacticalArena&&(this.scene.remove(this.tacticalArena.group),this.tacticalArena=null),this.scene.fog=null,this.renderer.setClearColor(0,0),this.camera.position.set(0,0,0)}async retryCamera(){if(!await Ne.requestCameraPermission())return!1;const t=await Ne.startCamera(this.settings.cameraQuality);if(t){const i=Ne.getDeviceCapabilities();this.cameraActive=!0,this.arMode=i.recommendedArMode==="practice_fallback"?"estimated_vision":i.recommendedArMode,this.removeNonArFallbackRoom(),this.pushHud(performance.now())}return t}async start(){this.running=!0;const e=performance.now();if(this.config.matchStartedAt){const a=Date.now()-this.config.matchStartedAt,r=Math.max(0,Math.min(15e3,a));this.startTimeMs=e-r}else this.startTimeMs=e;this.lastFrameMs=e,this.nextDynamicEventAt=e+24e3;const t=k.getProfile();if(this.config.room&&t){const a=this.config.room.participants.find(r=>r.user_id===t.id);this.myTeam=a?.team||(this.config.mode==="ffa"?"ffa":"alpha"),this.playerScores.clear();for(const r of this.config.room.participants)r.team!=="spectator"&&this.playerScores.set(r.user_id,{id:r.user_id,username:r.username,kills:0,deaths:0,team:r.team})}else this.myTeam="alpha";this.settings.orientationMode!=="portrait_menu"&&Ne.setOrientationMode("gameplay_landscape"),this.resize(),window.addEventListener("resize",this.resize),window.addEventListener("orientationchange",this.onOrientationResize),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),this.unsubOrient=Ne.onOrientationChanged(()=>this.onOrientationResize()),this.bindTouchAiming();const i=Ne.getDeviceCapabilities(),s=await Ne.startCamera(this.settings.cameraQuality);this.cameraActive=s,this.arMode=s?i.recommendedArMode==="practice_fallback"?"estimated_vision":i.recommendedArMode:"practice_fallback",s?this.removeNonArFallbackRoom():this.buildNonArFallbackRoom(),this.unsubSensor=Ne.onSensor(a=>{if(!this.settings.gyroEnabled||this.paused)return;this.baseYaw===null&&(this.baseYaw=a.yaw,this.basePitch=a.pitch,this.calibrated=!0);const r=this.adsActive?Math.max(.35,this.settings.adsSensitivity||.72):1,o=this.settings.cameraSensitivity*r,l=-this.normalizeDeg(a.yaw-this.baseYaw)*(Math.PI/180)*o,c=(a.pitch-(this.basePitch||0))*(Math.PI/180)*.75*o;this.targetYaw=l+this.dragYaw,this.targetPitch=Math.max(-.85,Math.min(.85,c+this.dragPitch))}),this.unsubCover=Ne.onCoverFrame(a=>{this.coverFrame=a}),this.unsubNet=Ve.onCombatEvent(a=>this.handleNetEvent(a)),this.initializeEntities(),ct.startAmbientPulse(),this.pushHud(performance.now()),this.rafId=requestAnimationFrame(this.loop)}setPaused(e){if(this.paused===e)return;this.paused=e;const t=performance.now();e?(this.pauseStartedAt=t,this.isFiringHeld=!1,this.keysPressed.clear(),this.moveInput={x:0,y:0}):this.pauseStartedAt>0&&(this.pausedAccumMs+=t-this.pauseStartedAt,this.pauseStartedAt=0,this.lastFrameMs=t),this.pushHud(t)}selectWeaponSlot(e){this.config.spectator||this.paused||this.activeSlot===e||(this.reloading=!1,this.adsActive=!1,this.activeSlot=e,this.rebuildFirstPersonWeapon(),ct.playUiClick(),Ne.triggerHaptic("ui",this.settings.hapticsEnabled),this.pushHud(performance.now()))}stop(e=!1){this.running&&(this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),window.removeEventListener("orientationchange",this.onOrientationResize),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),this.unsubOrient?.(),this.unbindTouchAiming(),this.unsubSensor?.(),this.unsubCover?.(),this.unsubNet?.(),ct.stopAmbientPulse(),Ne.stopCamera(),Ne.setOrientationMode(this.settings.orientationMode||"auto_rotate"),this.renderer.dispose())}calibrateRoom(){this.baseYaw=null,this.basePitch=null,this.dragYaw=0,this.dragPitch=0,this.targetYaw=0,this.targetPitch=0,this.calibrated=!0,ct.playUiClick(),Ne.triggerHaptic("ui",this.settings.hapticsEnabled)}bindTouchAiming(){this.canvas.addEventListener("pointerdown",this.onDown),this.canvas.addEventListener("pointermove",this.onMove),this.canvas.addEventListener("pointerup",this.onUp),this.canvas.addEventListener("pointercancel",this.onUp)}unbindTouchAiming(){this.canvas.removeEventListener("pointerdown",this.onDown),this.canvas.removeEventListener("pointermove",this.onMove),this.canvas.removeEventListener("pointerup",this.onUp),this.canvas.removeEventListener("pointercancel",this.onUp)}normalizeDeg(e){let t=e;for(;t>180;)t-=360;for(;t<-180;)t+=360;return t}setMoveInput(e,t){this.moveInput.x=Math.max(-1,Math.min(1,e)),this.moveInput.y=Math.max(-1,Math.min(1,t))}toggleSprint(){return this.paused?this.sprinting:(this.sprinting=!this.sprinting,this.sprinting&&(this.crouching=!1,this.adsActive=!1),this.pushHud(performance.now()),this.sprinting)}toggleCrouch(){return this.paused?this.crouching:(this.crouching=!this.crouching,this.crouching&&(this.sprinting=!1),ct.playUiClick(),this.pushHud(performance.now()),this.crouching)}toggleAds(){return this.config.spectator||this.paused?this.adsActive:(this.adsActive=!this.adsActive,this.adsActive&&(this.sprinting=!1),ct.playUiClick(),this.pushHud(performance.now()),this.adsActive)}setFiringHeld(e){this.config.spectator||this.paused||(this.isFiringHeld=e,e&&(this.sprinting=!1,this.tryFire(performance.now())))}triggerReload(){if(this.config.spectator||this.paused||this.reloading)return;const e=k.getWeaponStats(this.getActiveWeaponId());this.ammoMap[this.activeSlot]>=e.ammoCapacity||(this.reloading=!0,this.adsActive=!1,this.reloadAudioStage=0,this.reloadStartMs=performance.now(),this.reloadDurationMs=e.reloadMs,ct.playMagOut(),Ne.triggerHaptic("ui",this.settings.hapticsEnabled))}swapWeapon(){if(this.config.spectator||this.paused)return;const e=["primary","secondary","special"],t=e[(e.indexOf(this.activeSlot)+1)%e.length];this.selectWeaponSlot(t)}triggerAbility(e){if(this.config.spectator)return;const t=performance.now();if((this.abilityReadyAt[e]||0)>t||(this.abilityCharges[e]||0)<=0)return;const i=li.find(s=>s.id===e);if(i)switch(this.abilityReadyAt[e]=t+i.cooldownSec*1e3,this.abilityCharges[e]-=1,ct.playAbility(),Ne.triggerHaptic("hit",this.settings.hapticsEnabled),e){case"energy_grenade":this.killFeed=["💥 Plasma Energy Grenade detonated!",...this.killFeed].slice(0,4);for(const s of[...this.entities])this.isFriendly(s)||(this.spawnExplosion3D(s.mesh.position,16739125,14),this.damageEntity(s,120,!1,t));break;case"flashbang":this.flashbangUntil=t+260,this.killFeed=["✨ Photon Flashbang blinded hostiles!",...this.killFeed].slice(0,4);for(const s of this.entities)this.isFriendly(s)||(s.stunUntil=t+i.durationSec*1e3);break;case"emp_pulse":this.killFeed=["⚡ EMP Pulse stripped all shields!",...this.killFeed].slice(0,4);for(const s of this.entities)this.isFriendly(s)||(s.shield=0,s.shieldMesh&&(s.shieldMesh.visible=!1),s.stunUntil=t+i.durationSec*1e3);break;case"shield_device":this.tempShieldUntil=t+i.durationSec*1e3,this.shield=Math.min(this.maxShield,this.shield+45),this.killFeed=["🛡️ Aegis Shield Device activated",...this.killFeed].slice(0,4);break;case"repair_module":this.hp=Math.min(this.maxHp,this.hp+48),this.shield=Math.min(this.maxShield,this.shield+30),this.killFeed=["💚 Repair Module restored +48 HP",...this.killFeed].slice(0,4);break;case"tactical_scanner":this.scannerUntil=t+i.durationSec*1e3,this.killFeed=["📡 Tactical AR Scanner active (+25% DMG)",...this.killFeed].slice(0,4);break;case"drone_disruptor":this.killFeed=["🧲 Drone Disruptor slowed targets by 65%",...this.killFeed].slice(0,4);for(const s of this.entities)this.isFriendly(s)||(s.slowUntil=t+i.durationSec*1e3);break;case"decoy_device":this.decoyUntil=t+i.durationSec*1e3,this.decoyMesh&&this.scene.remove(this.decoyMesh),this.decoyMesh=Ds("virtual_opponent","#ec4899",!1).group,this.decoyMesh.position.set(2.5,-.3,-7),this.scene.add(this.decoyMesh),this.killFeed=["👤 Hologram Decoy deployed",...this.killFeed].slice(0,4);break}}finishEarly(){const e=this.config.mode==="training_ground"||this.config.mode==="solo"||this.config.mode==="drone_survival"?this.kills>=5?"win":"draw":"loss";this.finishMatch(e)}initializeEntities(){if(this.config.mode==="boss_hunt"||this.config.mode==="coop_boss_raid"||this.config.mode==="mech_battles"||this.config.mission?.bossId){const s=this.config.bossId||this.config.mission?.bossId||(this.config.mode==="mech_battles"?"plasma_leviathan":"omega_sentinel");this.spawnBoss(s),this.spawnEnemy("heavy_shield_drone"),this.spawnEnemy("scout_drone");return}if(this.config.mode==="training_ground"){for(let s=0;s<4;s++)this.spawnEnemy("practice_target");this.config.practiceBots&&this.spawnEnemy("striker_drone");return}if(this.config.mode==="mission"&&this.config.mission){const s=Math.min(4,this.config.mission.targetKills);for(let a=0;a<s;a++)this.spawnEnemy(this.config.mission.enemyTypes[a%this.config.mission.enemyTypes.length]);return}if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="daily_challenge"||this.config.mode==="special_event"||this.config.mode==="capture_core"||this.config.mode==="domination"||this.config.mode==="extraction"||this.config.mode==="cyber_war"||this.config.mode==="alien_invasion"||this.config.mode==="squad_missions"){this.spawnWave(1);return}const e=this.config.room,t=k.getProfile()?.id,i=e?.participants.filter(s=>s.user_id!==t&&s.team!=="spectator")||[];if(i.length>0)for(const s of i){const a=this.config.mode==="ffa"?"enemy":s.team==="alpha"?"alpha":"omega";this.spawnEnemy("virtual_opponent",{id:s.user_id,name:s.is_bot&&!s.username.includes("[BOT]")?`[BOT] ${s.username}`:s.username,team:a,isRemote:!s.is_bot})}else if(!e||e.bots_enabled||e.transport==="local_bots")for(let s=0;s<3;s++)this.spawnEnemy("virtual_opponent",{id:`bot_${s+1}`,name:`[BOT] Striker ${s+1}`,team:this.myTeam==="alpha"?"omega":"alpha",isRemote:!1});else this.killFeed=["📡 Synced room active — waiting for friends to appear in arena...",...this.killFeed].slice(0,4)}spawnWave(e){if(this.wave=e,this.killFeed=[`🛸 WAVE ${e} — 3D DRONES DEPLOYED`,...this.killFeed].slice(0,4),e%4===0){const s=["omega_sentinel","plasma_leviathan","cyber_valkyrie"];this.spawnBoss(s[(e/4-1)%s.length])}const t=["scout_drone","striker_drone"];e>=2&&t.push("heavy_shield_drone"),e>=3&&t.push("emp_disruptor","stealth_assassin");const i=Math.min(6,2+e);for(let s=0;s<i;s++)this.spawnEnemy(t[Math.floor(Math.random()*t.length)])}spawnBoss(e){const t=Xr[e],i={omega_sentinel:"boss_omega",plasma_leviathan:"boss_leviathan",cyber_valkyrie:"boss_valkyrie"},s=Ds(i[e],t.color,!0),a=this.tacticalArena?new N(0,3.6,-11.5):new N(0,.5,-13);s.group.position.copy(a),this.scene.add(s.group),this.entities.push({id:`boss_${e}_${Date.now()}`,name:t.name,type:i[e],team:"enemy",mesh:s.group,coreMesh:s.coreMesh,shieldMesh:s.shieldMesh,ringMesh:s.ringMesh,anchorPos:a.clone(),velocity:new N(e==="cyber_valkyrie"?2.4:1.3,.45,0),hp:t.maxHp,maxHp:t.maxHp,shield:t.maxShield,maxShield:t.maxShield,hitRadius:2.1,color:t.color,isBoss:!0,bossPhase:1,stunUntil:0,slowUntil:0,nextShotAt:performance.now()+1800,hitFlashUntil:0})}spawnEnemy(e,t){const i=Cf[this.settings.colorblindMode],a={practice_target:{name:"Holo Target 3D",hp:55,shield:0,speed:1,color:"#00f0ff",radius:1.05},scout_drone:{name:"Scout Drone",hp:70,shield:20,speed:1.7,color:"#38bdf8",radius:1},striker_drone:{name:"Striker Drone",hp:100,shield:40,speed:2,color:i.enemy,radius:1.1},heavy_shield_drone:{name:"Heavy Shield Drone",hp:165,shield:120,speed:.95,color:"#f97316",radius:1.35},emp_disruptor:{name:"EMP Disruptor",hp:115,shield:65,speed:1.85,color:"#a855f7",radius:1.1},stealth_assassin:{name:"Stealth Assassin",hp:95,shield:30,speed:2.5,color:"#ec4899",radius:1},virtual_opponent:{name:`Unit-${Math.floor(10+Math.random()*89)}`,hp:115,shield:55,speed:1.65,color:t?.team==="alpha"?i.friendly:i.enemy,radius:1.15},boss_omega:{name:"Omega Sentinel",hp:950,shield:380,speed:1.4,color:"#ff2e63",radius:2.1},boss_leviathan:{name:"Plasma Leviathan",hp:1300,shield:520,speed:1.1,color:"#f97316",radius:2.2},boss_valkyrie:{name:"Cyber Valkyrie",hp:1100,shield:450,speed:2.2,color:"#a855f7",radius:2}}[e],r=Ds(e,a.color,!1);let o;if(this.tacticalArena){const l=[[-2.2,-3],[1.2,-6.5],[-3.2,-1.2],[2.2,-10.5],[-8.8,-11.5],[10.8,-11.5],[.4,-1.5],[-5.2,.8]],c=l[Math.floor(Math.random()*l.length)],u=(Math.random()-.5)*1.4,h=(Math.random()-.5)*1.4,d=e==="virtual_opponent"?0:2.1+Math.random()*1.9;o=new N(c[0]+u,d,c[1]+h)}else{const l=(Math.random()-.5)*1.45,c=8.5+Math.random()*6.5;o=new N(Math.sin(l)*c,(Math.random()-.5)*3+.3,-Math.cos(l)*c)}r.group.position.copy(o),this.scene.add(r.group),this.entities.push({id:t?.id||`e3d_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,name:t?.name||a.name,type:e,team:t?.team||"enemy",mesh:r.group,coreMesh:r.coreMesh,shieldMesh:r.shieldMesh,ringMesh:r.ringMesh,anchorPos:o.clone(),velocity:new N((Math.random()>.5?1:-1)*a.speed,e==="virtual_opponent"&&this.tacticalArena?0:(Math.random()-.5)*.7,0),hp:a.hp,maxHp:a.hp,shield:a.shield,maxShield:a.shield,hitRadius:a.radius,color:a.color,stunUntil:0,slowUntil:0,nextShotAt:performance.now()+1400+Math.random()*1800,hitFlashUntil:0,isRemotePlayer:t?.isRemote})}computeSpatialPan(e){const t=e.clone().sub(this.camera.position),i=new N(1,0,0).applyQuaternion(this.camera.quaternion),s=Math.max(.5,t.length());return Math.max(-.9,Math.min(.9,t.dot(i)/s))}tryFire(e){if(this.reloading)return;const t=this.getActiveWeaponId(),i=Yt(t),s=k.getWeaponStats(t),a=k.getWeaponCustomization(t);if(e-this.lastFireMs<s.fireRateMs)return;if(this.ammoMap[this.activeSlot]<=0){this.triggerReload();return}this.lastFireMs=e,this.ammoMap[this.activeSlot]-=1,this.shotsFired+=1,this.recoil=1,this.muzzleLight.intensity=6.5,ct.playWeaponFire(i.soundType),Ne.triggerHaptic(i.soundType==="cannon"||i.soundType==="shotgun"?"heavy_fire":"fire",this.settings.hapticsEnabled);const r=a.energyColor||i.beamColor,o=this.weaponMuzzleLocal.clone().applyMatrix4(this.camera.matrixWorld),l=(this.adsActive?.42:1)*(this.crouching?.75:1);let c=!1;for(let u=0;u<i.pellets;u++){const h=new Ze((Math.random()-.5)*i.spread*2*l,(Math.random()-.5)*i.spread*2*l);this.raycaster.setFromCamera(h,this.camera);const d=this.raycaster.ray.direction.clone().normalize(),f=new Pt({color:new Le(r)}),p=new dt(.022,.022,.95,6);p.rotateX(Math.PI/2);const v=new j(p,f);v.position.copy(o),v.lookAt(o.clone().add(d)),this.scene.add(v),this.bolts.push({mesh:v,vel:d.clone().multiplyScalar(58),expiresAt:e+380});const g=k.getProfile();this.config.room&&g&&u===0&&Ve.broadcast({type:"shot",senderId:g.id,senderName:g.username,payload:{origin:[o.x,o.y,o.z],dir:[d.x,d.y,d.z],color:r},ts:Date.now()});const m=this.entities.filter(b=>!this.isFriendly(b)).sort((b,S)=>b.mesh.position.distanceTo(this.camera.position)-S.mesh.position.distanceTo(this.camera.position));for(const b of m){const S=b.mesh.position.clone();if(b.type==="virtual_opponent"&&(S.y+=1.05),this.raycaster.ray.distanceToPoint(S)<=b.hitRadius){const A=new N;b.coreMesh.getWorldPosition(A);const M=this.raycaster.ray.distanceToPoint(A)<=b.hitRadius*.45,T=e<this.scannerUntil?1.25:1,C=Math.round(s.damage*(M?s.precisionMultiplier:1)*T);c=!0,this.damageEntity(b,C,M,e),this.spawnExplosion3D(S,M?16436245:new Le(r).getHex(),8);break}}}c&&(this.shotsHit+=1),this.ammoMap[this.activeSlot]<=0&&this.triggerReload()}damageEntity(e,t,i,s){this.damageDealt+=t,e.hitFlashUntil=s+130,this.hitMarkerUntil=s+180,this.hitMarkerPrecision=i,i&&(this.precisionHits+=1),ct.playHit(i),Ne.triggerHaptic("hit",this.settings.hapticsEnabled);let a=t;if(e.shield>0){const o=Math.min(e.shield,a);e.shield-=o,a-=o,e.shield<=0&&e.shieldMesh&&(e.shieldMesh.visible=!1)}e.hp=Math.max(0,e.hp-a);const r=k.getProfile();if(this.config.room&&r&&Ve.broadcast({type:"hit",senderId:r.id,senderName:r.username,payload:{targetId:e.id,damage:t,hpAfter:e.hp,shieldAfter:e.shield},ts:Date.now()}),e.isBoss&&e.hp>0){const o=e.hp/e.maxHp;o<=.66&&(e.bossPhase||1)===1?(e.bossPhase=2,e.shield=Math.round(e.maxShield*.65),e.shieldMesh&&(e.shieldMesh.visible=!0),this.killFeed=[`👑 ${e.name} entered PHASE 2!`,...this.killFeed].slice(0,4),this.spawnEnemy("striker_drone")):o<=.33&&(e.bossPhase||1)===2&&(e.bossPhase=3,e.shield=Math.round(e.maxShield*.85),e.shieldMesh&&(e.shieldMesh.visible=!0),e.velocity.multiplyScalar(1.35),this.killFeed=[`🔥 ${e.name} entered FINAL PHASE 3!`,...this.killFeed].slice(0,4),this.spawnEnemy("emp_disruptor"))}e.hp<=0&&this.handleEliminated(e,!0)}resolveMultiplayerOutcome(){const e=k.getProfile()?.id;if(this.config.mode==="ffa"){const s=Array.from(this.playerScores.values()).sort((l,c)=>c.kills-l.kills);if(s.length===0)return this.kills>this.deaths?"win":"draw";const a=s[0].kills;return(e?this.playerScores.get(e)?.kills??this.kills:this.kills)<a?"loss":s.filter(l=>l.kills===a).length>1?"draw":"win"}const t=this.myTeam==="omega"?this.scoreOmega:this.scoreAlpha,i=this.myTeam==="omega"?this.scoreAlpha:this.scoreOmega;return t>i?"win":t===i?"draw":"loss"}broadcastMatchEnd(){const e=k.getProfile();!this.config.room||!e||Ve.broadcast({type:"match_end",senderId:e.id,senderName:e.username,payload:{scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega,scores:Array.from(this.playerScores.values())},ts:Date.now()})}handleEliminated(e,t=!0){const i=k.getProfile();if(t){if(this.kills+=1,this.myTeam==="omega"?this.scoreOmega+=1:this.scoreAlpha+=1,i){const u=this.playerScores.get(i.id);u&&(u.kills=this.kills);const h=this.playerScores.get(e.id);h&&(h.deaths+=1)}ct.playKill(),Ne.triggerHaptic("kill",this.settings.hapticsEnabled)}this.spawnExplosion3D(e.mesh.position,new Le(e.color).getHex(),this.settings.graphics==="low"?12:24),this.killFeed=[`⚡ Neutralized ${e.name}`,...this.killFeed].slice(0,4),this.config.room&&i&&t&&Ve.broadcast({type:"kill",senderId:i.id,senderName:i.username,payload:{victimId:e.id,victimName:e.name,killerTeam:this.myTeam,killerKills:this.kills,scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega},ts:Date.now()}),e.isBoss&&(this.bossDefeated=!0);const s=!!e.isRemotePlayer,a=e.id,r=e.name,o=e.team;if(this.scene.remove(e.mesh),this.entities=this.entities.filter(u=>u.id!==e.id),(this.config.mode==="boss_hunt"||this.config.mode==="coop_boss_raid"||this.config.mode==="mech_battles")&&e.isBoss){setTimeout(()=>this.finishMatch("win"),750);return}if(this.config.mode==="extraction"){if(this.extractionCores+=1,this.killFeed=[`💾 Data Core Extracted (${this.extractionCores}/6)`,...this.killFeed].slice(0,4),this.extractionCores>=6){setTimeout(()=>this.finishMatch("win"),650);return}this.entities.length===0&&this.spawnWave(this.wave+1);return}if(this.config.mode==="capture_core"||this.config.mode==="domination"){if(this.kills>=12){setTimeout(()=>this.finishMatch("win"),650);return}this.entities.length===0&&this.spawnWave(this.wave+1);return}if(this.config.mode==="mission"&&this.config.mission){const u=this.config.mission,h=this.shotsFired>0?this.shotsHit/this.shotsFired*100:100,d=u.bossId?this.bossDefeated:this.kills>=u.targetKills,f=!u.requiredReloads||this.reloadsCompleted>=u.requiredReloads;if(d&&f){setTimeout(()=>this.finishMatch(!u.minAccuracy||h>=u.minAccuracy?"win":"loss"),700);return}u.bossId||this.spawnEnemy(u.enemyTypes[Math.floor(Math.random()*u.enemyTypes.length)]);return}if(this.config.mode==="training_ground"){this.spawnEnemy(e.type);return}if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="daily_challenge"||this.config.mode==="special_event"||this.config.mode==="cyber_war"||this.config.mode==="alien_invasion"||this.config.mode==="squad_missions"){this.entities.length===0&&this.spawnWave(this.wave+1);return}const l=this.config.customRules?.scoreLimit||15;if(this.config.mode==="ffa"?this.kills>=l:this.scoreAlpha>=l||this.scoreOmega>=l){this.broadcastMatchEnd(),setTimeout(()=>this.finishMatch(this.resolveMultiplayerOutcome()),600);return}setTimeout(()=>{this.running&&(this.entities.some(u=>u.id===a)||this.spawnEnemy("virtual_opponent",{id:a,name:r,team:o,isRemote:s}))},2200)}spawnExplosion3D(e,t,i){const s=new Pt({color:t}),a=new rl(.11),r=performance.now();for(let o=0;o<i;o++){const l=new j(a,s);l.position.copy(e),this.scene.add(l),this.debris.push({mesh:l,vel:new N((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),expiresAt:r+480+Math.random()*220})}}applyPlayerDamage(e,t){if(this.config.spectator||this.paused)return;const i=performance.now();if(i<this.decoyUntil&&Math.random()<.72)return;const s=i<this.tempShieldUntil?Math.round(e*.3):e;this.lastDamagedAt=i,this.damageFlashUntil=i+220,ct.playDamage(),Ne.triggerHaptic("damage",this.settings.hapticsEnabled);let a=s;if(this.shield>0){const r=Math.min(this.shield,a);this.shield-=r,a-=r}if(this.hp=Math.max(0,this.hp-a),this.hp<=0){this.deaths+=1,this.myTeam==="omega"?this.scoreAlpha+=1:this.scoreOmega+=1;const r=k.getProfile();if(r){const o=this.playerScores.get(r.id);o&&(o.deaths=this.deaths)}if(this.killFeed=[`💥 ${t} downed you`,...this.killFeed].slice(0,4),this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="boss_hunt"||this.config.mode==="mech_battles"||this.config.mode==="extraction"||this.config.mode==="mission")this.finishMatch("loss");else{this.hp=this.maxHp,this.shield=this.maxShield;const o=this.config.customRules?.scoreLimit||15;this.config.mode!=="ffa"&&(this.scoreAlpha>=o||this.scoreOmega>=o)&&(this.broadcastMatchEnd(),this.finishMatch(this.resolveMultiplayerOutcome()))}}}handleNetEvent(e){const t=k.getProfile()?.id;if(!(!t||e.senderId===t)){if(e.type==="state"){let i=this.entities.find(r=>r.id===e.senderId);const s=this.config.mode==="ffa"?"enemy":e.payload.team==="alpha"?"alpha":"omega";if(!i&&this.config.room&&(this.spawnEnemy("virtual_opponent",{id:e.senderId,name:e.senderName,team:s,isRemote:!0}),i=this.entities.find(r=>r.id===e.senderId)),i){const r=Number(e.payload.x),o=Number(e.payload.y),l=Number(e.payload.z);Number.isFinite(r)&&Number.isFinite(o)&&Number.isFinite(l)&&(i.targetPos||(i.targetPos=new N),i.targetPos.set(r,o,l)),typeof e.payload.hp=="number"&&(i.hp=Math.max(0,e.payload.hp)),typeof e.payload.shield=="number"&&(i.shield=Math.max(0,e.payload.shield))}const a=this.playerScores.get(e.senderId)||{id:e.senderId,username:e.senderName,kills:0,deaths:0,team:String(e.payload.team||s)};typeof e.payload.kills=="number"&&(a.kills=Math.max(a.kills,e.payload.kills)),typeof e.payload.deaths=="number"&&(a.deaths=Math.max(a.deaths,e.payload.deaths)),this.playerScores.set(e.senderId,a);return}if(e.type==="shot"){const i=this.entities.find(c=>c.id===e.senderId),s=i?i.mesh.position.clone():new N(0,.5,-8),a=this.camera.position.clone().sub(s).normalize(),r=new Pt({color:new Le(String(e.payload.color||"#ff2e63"))}),o=new dt(.03,.03,.9,6);o.rotateX(Math.PI/2);const l=new j(o,r);l.position.copy(s),l.lookAt(s.clone().add(a)),this.scene.add(l),this.bolts.push({mesh:l,vel:a.multiplyScalar(32),expiresAt:performance.now()+520});return}if(e.type==="hit"&&e.payload.targetId===t){this.applyPlayerDamage(Number(e.payload.damage||15),e.senderName);return}if(e.type==="hit"){const i=this.entities.find(s=>s.id===e.payload.targetId);i&&(i.hp=Math.max(0,Number(e.payload.hpAfter??i.hp)),i.shield=Math.max(0,Number(e.payload.shieldAfter??i.shield)),i.hp<=0&&this.handleEliminated(i,!1));return}if(e.type==="kill"){const i=this.playerScores.get(e.senderId)||{id:e.senderId,username:e.senderName,kills:0,deaths:0,team:String(e.payload.killerTeam||"ffa")};i.kills=Math.max(i.kills+1,Number(e.payload.killerKills||i.kills+1)),this.playerScores.set(e.senderId,i);const s=String(e.payload.victimId||""),a=this.playerScores.get(s);a&&(a.deaths+=1),typeof e.payload.scoreAlpha=="number"&&(this.scoreAlpha=Math.max(this.scoreAlpha,e.payload.scoreAlpha)),typeof e.payload.scoreOmega=="number"&&(this.scoreOmega=Math.max(this.scoreOmega,e.payload.scoreOmega)),this.killFeed=[`⚡ ${e.senderName} eliminated ${String(e.payload.victimName||"Target")}`,...this.killFeed].slice(0,4);return}if(e.type==="match_end"){if(typeof e.payload.scoreAlpha=="number"&&(this.scoreAlpha=Math.max(this.scoreAlpha,e.payload.scoreAlpha)),typeof e.payload.scoreOmega=="number"&&(this.scoreOmega=Math.max(this.scoreOmega,e.payload.scoreOmega)),Array.isArray(e.payload.scores))for(const i of e.payload.scores)i.id&&i.id!==t&&this.playerScores.set(i.id,i);this.finishMatch(this.resolveMultiplayerOutcome())}}}triggerRandomCombatEvent(e){const t=Math.floor(Math.random()*3);t===0?(this.overchargeEventUntil=e+12e3,this.dynamicEventBanner="⚡ DYNAMIC EVENT: OVERCHARGE SURGE (+35% Weapon Damage)"):t===1?(this.empHazardUntil=e+1e4,this.dynamicEventBanner="🌪️ HAZARD ALERT: ION STORM (Shield Recharge Halved)"):(this.dynamicEventBanner="🛸 DYNAMIC EVENT: TACTICAL SCOUT DROP INCOMING!",this.spawnEnemy("scout_drone")),this.dynamicEventUntil=e+8e3,this.nextDynamicEventAt=e+28e3,this.killFeed=[this.dynamicEventBanner,...this.killFeed].slice(0,4)}update(e,t){if((t-this.startTimeMs-this.pausedAccumMs)/1e3>=this.timeLimitSec){this.config.room?(this.broadcastMatchEnd(),this.finishMatch(this.resolveMultiplayerOutcome())):this.finishMatch(this.scoreAlpha>this.scoreOmega?"win":this.scoreAlpha===this.scoreOmega?"draw":"loss");return}this.config.mode!=="training_ground"&&!this.config.room&&t>=this.nextDynamicEventAt&&this.triggerRandomCombatEvent(t),this.camera.rotation.order="YXZ",this.camera.rotation.y+=(this.targetYaw-this.camera.rotation.y)*Math.min(1,e*14),this.camera.rotation.x+=(this.targetPitch-this.camera.rotation.x)*Math.min(1,e*14);let s=this.moveInput.x,a=this.moveInput.y;(this.keysPressed.has("KeyA")||this.keysPressed.has("ArrowLeft"))&&(s-=1),(this.keysPressed.has("KeyD")||this.keysPressed.has("ArrowRight"))&&(s+=1),(this.keysPressed.has("KeyW")||this.keysPressed.has("ArrowUp"))&&(a+=1),(this.keysPressed.has("KeyS")||this.keysPressed.has("ArrowDown"))&&(a-=1);const r=Math.hypot(s,a);r>1&&(s/=r,a/=r);const o=r>.08,l=this.sprinting&&o&&a>.15&&!this.crouching&&!this.adsActive&&!this.reloading;if(this.tacticalArena){if(o){const p=l?6.8:this.crouching?2.5:this.adsActive?2.8:4.4,v=this.camera.rotation.y,g=-Math.sin(v),m=-Math.cos(v),b=Math.cos(v),S=-Math.sin(v),w=this.playerPos.x+(g*a+b*s)*p*e,A=this.playerPos.z+(m*a+S*s)*p*e,M=nd(w,A,.52,this.tacticalArena.colliders,this.tacticalArena.mapBounds);this.playerPos.x=M.x,this.playerPos.z=M.z,this.bobPhase+=e*(l?13:this.crouching?6.5:9.2),t>=this.nextFootstepMs&&(this.nextFootstepMs=t+(l?330:this.crouching?620:480),ct.playFootstep(l))}const d=this.crouching?1.08:1.68;this.playerPos.y+=(d-this.playerPos.y)*Math.min(1,e*10);const f=o?Math.sin(this.bobPhase)*(l?.055:.028):0;this.camera.position.set(this.playerPos.x,this.playerPos.y+f,this.playerPos.z),this.tacticalArena.weatherParticles.rotation.y+=e*.015}this.adsBlend+=((this.adsActive&&!this.reloading?1:0)-this.adsBlend)*Math.min(1,e*12);const c=this.baseFov-this.adsBlend*16+(l?5:0);if(Math.abs(this.camera.fov-c)>.05&&(this.camera.fov+=(c-this.camera.fov)*Math.min(1,e*12),this.camera.updateProjectionMatrix()),this.isFiringHeld&&this.tryFire(t),this.reloading){const d=Math.min(1,(t-this.reloadStartMs)/Math.max(1,this.reloadDurationMs)),f=Math.sin(d*Math.PI);if(this.weaponPivot.rotation.x=-f*.42,this.weaponPivot.rotation.z=f*.28,this.weaponPivot.position.set(0,-f*.06,0),this.weaponMagGroup)if(d<.38)this.weaponMagGroup.position.y=this.weaponMagRestY-d/.38*.38;else if(d<.72){this.reloadAudioStage<1&&(this.reloadAudioStage=1,ct.playMagIn());const p=(d-.38)/.34;this.weaponMagGroup.position.y=this.weaponMagRestY-(1-p)*.38}else this.weaponMagGroup.position.y=this.weaponMagRestY;if(this.weaponBoltGroup&&d>=.72){this.reloadAudioStage<2&&(this.reloadAudioStage=2,ct.playBoltRack());const p=(d-.72)/.28;this.weaponBoltGroup.position.z=this.weaponBoltRestZ+Math.sin(p*Math.PI)*.14}d>=1&&(this.ammoMap[this.activeSlot]=k.getWeaponStats(this.getActiveWeaponId()).ammoCapacity,this.reloading=!1,this.reloadsCompleted+=1,this.weaponPivot.rotation.set(0,0,0),this.weaponPivot.position.set(0,0,0),this.weaponMagGroup&&(this.weaponMagGroup.position.y=this.weaponMagRestY),this.weaponBoltGroup&&(this.weaponBoltGroup.position.z=this.weaponBoltRestZ))}else{this.recoil=Math.max(0,this.recoil-e*7.5),this.muzzleLight.intensity=Math.max(0,this.muzzleLight.intensity-e*48),this.weaponBoltGroup&&(this.weaponBoltGroup.position.z=this.weaponBoltRestZ+this.recoil*.11),this.weaponMagGroup&&(this.weaponMagGroup.position.y=this.weaponMagRestY);const d=this.settings.leftHanded?-1:1;this.weaponModelGroup&&(this.weaponModelGroup.position.set(sa.lerp(this.weaponBasePos.x,0,this.adsBlend),sa.lerp(this.weaponBasePos.y,-.175,this.adsBlend),sa.lerp(this.weaponBasePos.z,-.44,this.adsBlend)),this.weaponModelGroup.rotation.y=sa.lerp(d*.06,0,this.adsBlend));const f=(1-this.adsBlend*.8)*(o?l?1.8:1:.25),p=Math.cos(this.bobPhase*.5)*.016*f,v=Math.abs(Math.sin(this.bobPhase))*-.014*f;this.weaponPivot.position.set(p,v,this.recoil*(this.adsActive?.045:.085)),this.weaponPivot.rotation.set(this.recoil*(this.adsActive?.055:.11)+Math.sin(t*.0028)*.006*(1-this.adsBlend*.7)-(l?.14:0),l?-d*.22:0,l?d*.18:0)}this.decoyMesh&&t>this.decoyUntil&&(this.scene.remove(this.decoyMesh),this.decoyMesh=null);const u=k.getProfile(),h=es.find(d=>d.id===(u?.active_companion||"scout_orb"))||es[0];if(t-this.lastDamagedAt>3500&&this.shield<this.maxShield){const d=t<this.empHazardUntil?.5:1;this.shield=Math.min(this.maxShield,this.shield+(7+h.shieldRegenBonus*2)*d*e)}if(this.companionMesh.position.set(this.camera.position.x+Math.cos(t*.002)*2.2-1.4,this.camera.position.y+.65+Math.sin(t*.003)*.22,this.camera.position.z-4.2),this.companionMesh.rotation.y=t*.002,!this.config.spectator&&t>=this.companionNextShot&&this.entities.length>0){const d=this.entities.find(f=>!this.isFriendly(f));if(d){this.companionNextShot=t+h.fireIntervalMs;const f=t<this.overchargeEventUntil?1.35:1;this.damageEntity(d,Math.round(h.damagePerShot*f),!1,t)}}for(const d of this.entities){if(d.ringMesh&&(d.ringMesh.rotation.z+=e*2.2),d.shieldMesh&&(d.shieldMesh.rotation.y+=e*1.1),d.hp<d.maxHp*.45&&d.type!=="virtual_opponent"&&(d.mesh.rotation.z=Math.sin(t*.025)*.14,Math.random()<.07&&this.spawnExplosion3D(d.mesh.position,16739125,1)),t<d.stunUntil)continue;const f=t<d.slowUntil?.35:1;if(d.isRemotePlayer&&d.targetPos)d.mesh.position.lerp(d.targetPos,Math.min(1,e*8));else{const p=d.mesh.position.x+d.velocity.x*e*f,v=d.mesh.position.y+d.velocity.y*e*f;if(this.tacticalArena){const g=nd(p,d.mesh.position.z,.7,this.tacticalArena.colliders,this.tacticalArena.mapBounds-1);(Math.abs(g.x-p)>.02||Math.abs(g.x)>10.5)&&(d.velocity.x*=-1),d.mesh.position.x=g.x,d.type!=="virtual_opponent"&&(d.mesh.position.y=v,(d.mesh.position.y>4.6||d.mesh.position.y<1.7)&&(d.velocity.y*=-1))}else d.mesh.position.x=p,d.mesh.position.y=v,Math.abs(d.mesh.position.x)>7.5&&(d.velocity.x*=-1),(d.mesh.position.y>3.2||d.mesh.position.y<-1.5)&&(d.velocity.y*=-1)}if(d.type==="virtual_opponent"&&this.tacticalArena?d.mesh.lookAt(this.camera.position.x,d.mesh.position.y,this.camera.position.z):d.mesh.lookAt(this.camera.position),d.type!=="practice_target"&&!d.isRemotePlayer&&!this.isFriendly(d)&&t>=d.nextShotAt){d.nextShotAt=t+(d.isBoss?1450:2100)+Math.random()*1400;const p=d.mesh.position.clone();d.type==="virtual_opponent"&&(p.y+=1.3);const v=this.camera.position.clone().sub(p).normalize(),g=new Pt({color:new Le(d.color)}),m=new tn(d.isBoss?.16:.08,8,8),b=new j(m,g);if(b.position.copy(p),this.scene.add(b),this.bolts.push({mesh:b,vel:v.multiplyScalar(22),expiresAt:t+750}),this.defenseCoreMaxHp>0&&Math.random()<.45){if(this.defenseCoreHp=Math.max(0,this.defenseCoreHp-(d.isBoss?24:14)),this.defenseCoreHp<=0){this.finishMatch("loss");return}}else ct.playDamage(this.computeSpatialPan(p)),this.applyPlayerDamage(d.isBoss?18:d.type==="heavy_shield_drone"?14:9,d.name)}}if(this.bolts=this.bolts.filter(d=>t>d.expiresAt?(this.scene.remove(d.mesh),!1):(d.mesh.position.addScaledVector(d.vel,e),!0)),this.debris=this.debris.filter(d=>t>d.expiresAt?(this.scene.remove(d.mesh),!1):(d.mesh.position.addScaledVector(d.vel,e),d.mesh.rotation.x+=e*6,d.mesh.rotation.y+=e*5,!0)),this.config.room&&u&&t>=this.nextNetSyncMs){this.nextNetSyncMs=t+110;const d=this.camera.rotation.y,f=this.tacticalArena?this.playerPos.x:Math.sin(d)*5.2,p=this.tacticalArena?0:.2+this.camera.rotation.x*2,v=this.tacticalArena?this.playerPos.z:-Math.max(4.5,8.5+Math.cos(d)*2.4);Ve.broadcast({type:"state",senderId:u.id,senderName:u.username,payload:{x:Number(f.toFixed(2)),y:Number(p.toFixed(2)),z:Number(v.toFixed(2)),yaw:Number(this.camera.rotation.y.toFixed(3)),pitch:Number(this.camera.rotation.x.toFixed(3)),hp:Math.round(this.hp),shield:Math.round(this.shield),kills:this.kills,deaths:this.deaths,team:this.myTeam},ts:Date.now()})}}pushHud(e){const t=k.getActiveLoadout(),i=this.getActiveWeaponId(),s=Yt(i),a=k.getWeaponStats(i),r=Math.max(0,Math.ceil(this.timeLimitSec-(e-this.startTimeMs-this.pausedAccumMs)/1e3)),o=this.shotsFired>0?Math.round(this.shotsHit/this.shotsFired*100):100,l=this.entities.find(m=>m.isBoss),c={};for(const m of li)c[m.id]=Math.max(0,Math.ceil(((this.abilityReadyAt[m.id]||0)-e)/1e3));const u=[];e<this.tempShieldUntil&&u.push("🛡️ SHIELD"),e<this.scannerUntil&&u.push("📡 SCANNER"),e<this.decoyUntil&&u.push("👤 DECOY"),e<this.overchargeEventUntil&&u.push("⚡ OVERCHARGE +35%"),e<this.empHazardUntil&&u.push("🌪️ ION STORM"),this.adsActive&&u.push("🎯 ADS"),this.crouching&&u.push("🧎 CROUCH");let h=this.config.title;if(this.config.mission){const m=this.config.mission;h=m.bossId?m.objectiveText:`${m.objectiveText} (${this.kills}/${m.targetKills})`}else if(this.config.mode==="extraction")h=`EXTRACTION • DATA CORES ${this.extractionCores}/6`;else if(this.config.mode==="capture_core")h=`CAPTURE CORE • INTEGRITY ${Math.round(this.defenseCoreHp)} • ELIMS ${this.kills}/12`;else if(this.config.mode==="domination")h=`DOMINATION • SECTORS HELD • ELIMS ${this.kills}/12`;else if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="cyber_war"||this.config.mode==="alien_invasion")h=`WAVE ${this.wave} • ${this.entities.length} 3D HOSTILES`;else if(this.config.room)if(this.config.mode==="ffa"){const m=Array.from(this.playerScores.values()).sort((b,S)=>S.kills-b.kills)[0];h=m?`FFA • #1 ${m.username} (${m.kills}) • YOU: ${this.kills}`:`FFA • YOUR ELIMS: ${this.kills}`}else h=`${this.config.room.game_mode.toUpperCase()} • ALPHA ${this.scoreAlpha} - ${this.scoreOmega} OMEGA`;const d=this.arMode==="arcore_depth"?"3D ARCore + Depth":this.arMode==="arcore_planes"?"3D ARCore Planes":this.arMode==="estimated_vision"?"3D CameraX AR":"TACTICAL 3D (NON-AR)",f=this.arMode==="practice_fallback"?"Urban Outpost (Non-AR)":this.coverFrame&&this.coverFrame.centerCoverType!=="clear"?`Est. Cover: ${this.coverFrame.centerCoverType.replace(/_/g," ")}`:"Live Rear Camera",p=Math.cos(-this.camera.rotation.y),v=Math.sin(-this.camera.rotation.y),g=this.entities.map(m=>{const b=m.mesh.position.x-this.camera.position.x,S=m.mesh.position.z-this.camera.position.z,w=b*p-S*v,A=b*v+S*p;return{x:Math.max(-1,Math.min(1,w/18)),z:Math.max(-1,Math.min(1,A/18)),color:this.isFriendly(m)?"#10b981":m.isBoss?"#facc15":"#ff2e63",isBoss:m.isBoss}});this.onHudUpdate({hp:Math.round(this.hp),maxHp:this.maxHp,shield:Math.round(this.shield),maxShield:this.maxShield,ammo:this.ammoMap[this.activeSlot],maxAmmo:a.ammoCapacity,reloading:this.reloading,reloadProgress:this.reloading?Math.min(1,(e-this.reloadStartMs)/Math.max(1,this.reloadDurationMs)):0,weaponName:s.name,weaponId:i,activeSlot:this.activeSlot,slotNames:{primary:Yt(t.primary).name.split(" ")[0],secondary:Yt(t.secondary).name.split(" ")[0],special:Yt(t.special||t.primary).name.split(" ")[0]},kills:this.kills,deaths:this.deaths,accuracy:o,timeRemainingSec:r,objectiveBanner:h,dynamicEventBanner:e<this.dynamicEventUntil?this.dynamicEventBanner:void 0,wave:this.wave,scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega,defenseCoreHp:this.defenseCoreMaxHp>0?Math.round(this.defenseCoreHp):void 0,defenseCoreMaxHp:this.defenseCoreMaxHp>0?this.defenseCoreMaxHp:void 0,bossName:l?.name,bossHpPct:l?Math.round(l.hp/l.maxHp*100):void 0,bossShieldPct:l&&l.maxShield>0?Math.round(l.shield/l.maxShield*100):void 0,bossPhase:l?.bossPhase,abilityCooldowns:c,abilityCharges:{...this.abilityCharges},activeEffects:u,killFeed:this.killFeed,radarBlips:g,arModeLabel:d,coverStatus:f,cameraFailed:!this.cameraActive,calibrated:this.calibrated,paused:this.paused,pingMs:Ve.getPingMs(),fps:this.fpsCounter,hitMarker:e<this.hitMarkerUntil?this.hitMarkerPrecision?"precision":"normal":"none",damageFlash:e<this.damageFlashUntil,flashbangActive:e<this.flashbangUntil,spectator:!!this.config.spectator,crouching:this.crouching,sprinting:this.sprinting,ads:this.adsActive,isTacticalMap:!!this.tacticalArena})}finishMatch(e){if(!this.running)return;this.stop(!0);const t=Math.max(1,Math.round((performance.now()-this.startTimeMs-this.pausedAccumMs)/1e3)),i=this.shotsFired>0?this.shotsHit/this.shotsFired*100:0;let s=0;e==="win"&&(s=1,i>=45&&this.hp>=this.maxHp*.4&&(s=2),i>=62&&this.hp>=this.maxHp*.7&&(s=3));const a=k.getProfile()?.id,r=Array.from(this.playerScores.values()).filter(o=>o.id!==a).sort((o,l)=>l.kills-o.kills);this.onMatchComplete({config:this.config,outcome:e,duration_seconds:t,kills:this.kills,deaths:this.deaths,shots_fired:this.shotsFired,shots_hit:this.shotsHit,precision_hits:this.precisionHits,damage_dealt:this.damageDealt,reloads_completed:this.reloadsCompleted,waves_cleared:this.config.mode==="solo"||this.config.mode==="drone_survival"?Math.max(0,this.wave-1):0,boss_defeated:this.bossDefeated,mission_stars:s,ar_mode:this.arMode,opponents:r})}}class cu{constructor(e,t,i){U(this,"renderer");U(this,"scene");U(this,"camera");U(this,"pivot");U(this,"energyMats",[]);U(this,"boltGroup",null);U(this,"magazineGroup",null);U(this,"boltRestZ",0);U(this,"magRestY",0);U(this,"muzzleFlash");U(this,"finishMode","none");U(this,"recoil",0);U(this,"reloadTimer",0);U(this,"rotY",.65);U(this,"rotX",.12);U(this,"dragging",!1);U(this,"lastX",0);U(this,"lastY",0);U(this,"rafId",0);U(this,"running",!1);U(this,"canvas");U(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(120,e.width),i=Math.max(120,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()});U(this,"onDown",e=>{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY});U(this,"onMove",e=>{this.dragging&&(this.rotY+=(e.clientX-this.lastX)*.014,this.rotX=Math.max(-.6,Math.min(.6,this.rotX+(e.clientY-this.lastY)*.01)),this.lastX=e.clientX,this.lastY=e.clientY)});U(this,"onUp",()=>{this.dragging=!1});U(this,"animate",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.animate);const t=e*.001;this.dragging||(this.rotY+=.0055),this.recoil=Math.max(0,this.recoil-.085),this.muzzleFlash.intensity=Math.max(0,this.muzzleFlash.intensity-.5),this.boltGroup&&(this.boltGroup.position.z=this.boltRestZ+this.recoil*.11);let i=0;if(this.reloadTimer>0){this.reloadTimer=Math.max(0,this.reloadTimer-.018);const s=1-this.reloadTimer;if(i=Math.sin(s*Math.PI)*.28,this.magazineGroup&&(s<.45?this.magazineGroup.position.y=this.magRestY-s/.45*.34:s<.78?this.magazineGroup.position.y=this.magRestY-(1-(s-.45)/.33)*.34:this.magazineGroup.position.y=this.magRestY),this.boltGroup&&s>=.78){const a=(s-.78)/.22;this.boltGroup.position.z=this.boltRestZ+Math.sin(a*Math.PI)*.13}}else this.magazineGroup&&(this.magazineGroup.position.y=this.magRestY);if(this.pivot.rotation.set(this.rotX-this.recoil*.14-i*.5,this.rotY,i),this.pivot.position.z=this.recoil*.14,this.pivot.position.y=Math.sin(t*2)*.025,this.finishMode==="plasma_pulse"){const s=1.1+Math.sin(t*5.5)*.9;this.energyMats.forEach(a=>a.emissiveIntensity=s)}else if(this.finishMode==="solar_flux"){const s=t*.12%1;this.energyMats.forEach(a=>a.emissive.setHSL(.08+s*.12,1,.55))}this.renderer.render(this.scene,this.camera)});this.canvas=e,this.renderer=new dl({canvas:e,alpha:!0,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.toneMapping=$a,this.renderer.toneMappingExposure=1.24,this.scene=new qa,fl(this.renderer,this.scene),this.camera=new Ht(36,1,.1,30),this.camera.position.set(0,.22,2.25),this.scene.add(new ll(14412542,1976635,.9));const s=new Sn(16774628,2.4);s.position.set(2.8,3.6,3.2),this.scene.add(s);const a=new Sn(3718648,1.6);a.position.set(-2.8,1.2,-2.5),this.scene.add(a);const r=new Sn(16096779,.85);r.position.set(1.5,-1.8,2),this.scene.add(r),this.muzzleFlash=new ja(16758605,0,5),this.scene.add(this.muzzleFlash);const o=new j(new dt(.86,.94,.05,32),new Ge({map:Ya(2),color:2238771,metalness:.78,roughness:.35}));o.position.y=-.48,this.scene.add(o);const l=new j(new nn(.9,.01,8,48),new Pt({color:13936202,transparent:!0,opacity:.45}));l.rotation.x=Math.PI/2,l.position.y=-.44,this.scene.add(l),this.pivot=new Dt,this.scene.add(this.pivot),this.setWeapon(t,i),this.resize(),window.addEventListener("resize",this.resize),this.canvas.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),this.running=!0,this.animate(0)}setWeapon(e,t){for(;this.pivot.children.length>0;)this.pivot.remove(this.pivot.children[0]);const i=pl(e,t,!1);i.group.scale.setScalar(1.28),this.pivot.add(i.group),this.energyMats=i.energyMats,this.boltGroup=i.boltGroup,this.magazineGroup=i.magazineGroup,this.boltRestZ=i.boltGroup.position.z,this.magRestY=i.magazineGroup.position.y,this.finishMode=t?.animatedFinish||"none",this.muzzleFlash.position.copy(i.muzzlePos),t?.energyColor&&(this.muzzleFlash.color=new Le(t.energyColor))}triggerTestFire(){this.recoil=1,this.muzzleFlash.intensity=6.5}triggerTestReload(){this.reloadTimer=1}dispose(){this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),this.canvas.removeEventListener("pointerdown",this.onDown),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose()}}function X(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ae(n,e=3e3){document.querySelectorAll(".toast").forEach(i=>i.remove());const t=document.createElement("div");t.className="toast",t.textContent=n,document.body.appendChild(t),window.setTimeout(()=>t.remove(),e)}function Ka(n){return Ad.find(e=>e.id===n)?.emoji||"🦾"}function vi(n){const e=cs[n]||cs.common;return`<span class="pill" style="color:${e.color};background:${e.bg};border-color:${e.color};">${e.label}</span>`}function Kt(n,e=!0){const t=k.getProfile();return`
    <div class="top-bar">
      <div class="row">
        ${e?'<button class="btn btn-sm btn-ghost" data-nav="lobby">←</button>':""}
        <span class="top-bar-title">${X(n)}</span>
      </div>
      <div class="row">
        ${t?`<span class="pill pill-gold">🪙 ${t.coins}</span><span class="pill">LV ${t.level}</span>`:""}
      </div>
    </div>
  `}function Jt(n){return`
    <nav class="bottom-nav">
      ${[{id:"lobby",icon:"🏰",label:"LOBBY"},{id:"play",icon:"⚡",label:"PLAY"},{id:"army",icon:"🔫",label:"ARMY"},{id:"factory",icon:"🏭",label:"FACTORY"},{id:"store",icon:"🛒",label:"STORE"}].map(t=>`
          <button class="nav-item ${n===t.id?"active":""}" data-nav="${t.id}">
            <span class="nav-icon">${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `).join("")}
    </nav>
  `}function Zt(){return'<div class="brand-footer"><span class="aaa-credit-gold" style="font-size:10px;letter-spacing:1.4px;">CREATED &amp; DESIGNED BY SARDAR MOBEEN</span><div class="aaa-studio-sub" style="font-size:9px;margin-top:2px;">A MOBEEN DIGITAL STUDIOS PRODUCTION</div></div>'}function qt(n,e){n.querySelectorAll("[data-nav]").forEach(t=>{t.addEventListener("click",()=>{ct.playUiClick();const i=t.getAttribute("data-nav");i&&e(i)})})}function sy(n,e){let t="secondary",i="viper_pistol",s=null;const a=()=>{s?.dispose(),s=null},r=()=>{a();const o=k.getProfile(),l=k.getState(),c=k.getActiveLoadout(),u=Yt(i),h=k.getWeaponStats(i),d=l.inventory.filter(p=>p.item_type==="primary"||p.item_type==="secondary").length,f=t==="primary"||t==="secondary";if(n.innerHTML=`
      <div class="screen">
        ${Kt("ARMY • 3D Arsenal")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="primary"?"active":""}" data-atab="primary">Primary</button>
            <button class="tab ${t==="secondary"?"active":""}" data-atab="secondary">Secondary</button>
            <button class="tab ${t==="tactical"?"active":""}" data-atab="tactical">Tactical</button>
            <button class="tab ${t==="grenade"?"active":""}" data-atab="grenade">Grenades</button>
            <button class="tab ${t==="character"?"active":""}" data-atab="character">Character</button>
            <button class="tab ${t==="loadouts"?"active":""}" data-atab="loadouts">Loadouts</button>
          </div>

          ${f?`
              <div class="card card-neon" style="padding:10px;">
                <div class="row-between" style="margin-bottom:4px;">
                  <div>
                    <b style="font-size:15px;color:${cs[u.rarity].color};">${X(u.name)}</b>
                    <span style="margin-left:6px;">${vi(u.rarity)}</span>
                  </div>
                  <div class="row" style="gap:5px;">
                    <button id="btn-test-fire-3d" class="btn btn-sm btn-danger" style="min-height:30px;">🔥 Fire</button>
                    <button id="btn-test-reload-3d" class="btn btn-sm btn-gold" style="min-height:30px;">🔋 Reload</button>
                  </div>
                </div>
                <div style="position:relative;height:185px;border-radius:12px;background:radial-gradient(circle,#122444 0%,#060b18 80%);overflow:hidden;border:1px solid rgba(0,240,255,0.22);">
                  <canvas id="army-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
                  <div style="position:absolute;bottom:6px;left:8px;font-size:10px;color:#94a3b8;">↔ Drag to rotate 360° 3D model</div>
                  <div style="position:absolute;bottom:6px;right:8px;font-size:10px;color:#00f0ff;">Collection: ${d}/${$t.length}</div>
                </div>
                <div class="grid-3" style="margin-top:8px;">
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${h.damage}</div><div class="stat-lbl">Damage</div></div>
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${h.accuracyStat}%</div><div class="stat-lbl">Accuracy</div></div>
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${h.ammoCapacity} • ${(h.reloadMs/1e3).toFixed(1)}s</div><div class="stat-lbl">Cap / Reload</div></div>
                </div>
              </div>
            `:""}

          ${t==="primary"||t==="secondary"?$t.filter(p=>p.slot===t).map(p=>{const v=k.isItemUnlocked(p.slot,p.id),g=k.getInventoryItem(p.slot,p.id),m=g?.upgrade_level||1,b=(p.slot==="primary"?c.primary:c.secondary)===p.id,S=cs[p.rarity];return`
                      <div class="card" style="border-color:${i===p.id?S.color:"rgba(148,163,184,0.16)"};">
                        <div class="row-between" data-preview-w="${p.id}" style="cursor:pointer;">
                          <div>
                            <div style="font-weight:900;font-size:15px;color:${S.color};">${X(p.name)}</div>
                            <div style="font-size:11px;color:#94a3b8;">${X(p.category)} • ${v?`Upgrade LV ${m}/5 • Mastery ${g?.mastery_xp||0} XP`:`Unlock LV ${p.unlockLevel} • 🪙 ${p.unlockCost}`}</div>
                          </div>
                          ${vi(p.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:6px 0 8px;">${X(p.description)}</div>
                        <div class="row wrap">
                          <button class="btn btn-sm btn-ghost" data-preview-w="${p.id}">👁️ 3D Inspect</button>
                          ${v?`
                            <button class="btn btn-sm ${b?"btn-primary":"btn-emerald"}" data-eq-w="${p.slot}:${p.id}">${b?"✓ Equipped":"Equip"}</button>
                            <button class="btn btn-sm btn-gold" data-upg-w="${p.id}" ${m>=5?"disabled":""}>⬆ Upgrade (${m*220}🪙)</button>
                            <button class="btn btn-sm btn-ghost" data-nav="factory">🏭 Customize</button>
                          `:`
                            <button class="btn btn-sm btn-gold" data-buy-w="${p.id}">🔓 Unlock (${p.unlockCost}🪙 • LV ${p.unlockLevel})</button>
                          `}
                        </div>
                      </div>
                    `}).join(""):t==="tactical"||t==="grenade"?li.filter(p=>p.kind===t).map(p=>{const v=k.isItemUnlocked(p.kind,p.id),g=(p.kind==="tactical"?c.tactical:c.grenade)===p.id;return`
                      <div class="card ${g?"card-neon":""}">
                        <div class="row-between">
                          <div style="font-weight:800;font-size:15px;color:${p.color};">${p.icon} ${X(p.name)}</div>
                          ${vi(p.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${X(p.description)}</div>
                        <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">Cooldown: ${p.cooldownSec}s • Duration: ${p.durationSec}s • Charges/Match: ${p.maxChargesPerMatch}</div>
                        ${v?`<button class="btn btn-sm ${g?"btn-primary":"btn-emerald"} btn-block" data-eq-eq="${p.kind}:${p.id}">${g?"✓ Equipped in Loadout":"Equip to Loadout"}</button>`:`<button class="btn btn-sm btn-gold btn-block" data-buy-eq="${p.id}">🔓 Unlock (${p.unlockCost}🪙)</button>`}
                      </div>
                    `}).join(""):t==="character"?`
                <div class="card">
                  <div class="card-title">🪖 3D Military Operators</div>
                  ${Ua.map(p=>{const v=p.unlockCost===0||k.isItemUnlocked("character",p.id),g=o.character_id===p.id;return`
                      <div class="card" style="background:rgba(6,11,24,0.85);border-color:${g?p.visorColor:"rgba(148,163,184,0.16)"};">
                        <div class="row-between">
                          <div><b style="color:${p.visorColor};">${X(p.name)}</b> <span style="font-size:11px;color:#94a3b8;">(${X(p.callsign)})</span></div>
                          ${vi(p.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${X(p.description)}</div>
                        <div style="font-size:11px;color:#34d399;margin-bottom:8px;">Perk: ${X(p.bonusText)}</div>
                        ${v?`<button class="btn btn-sm ${g?"btn-primary":"btn-ghost"} btn-block" data-eq-char="${p.id}">${g?"✓ Active 3D Character":"Select Operator"}</button>`:`<button class="btn btn-sm btn-gold btn-block" data-buy-char="${p.id}">🔓 Unlock (${p.unlockCost}🪙)</button>`}
                      </div>
                    `}).join("")}
                </div>
                <div class="card">
                  <div class="card-title">🤖 Companion Drones & Exosuit Upgrades</div>
                  <div class="grid-2" style="margin-bottom:10px;">
                    <div class="stat-box"><div class="stat-val">LV ${o.armor_level}/10</div><div class="stat-lbl">Armor Plating</div><button id="btn-arm-upg" class="btn btn-emerald btn-sm btn-block" style="margin-top:6px;">+${o.armor_level*200}🪙</button></div>
                    <div class="stat-box"><div class="stat-val">LV ${o.shield_level}/10</div><div class="stat-lbl">Energy Shield</div><button id="btn-shd-upg" class="btn btn-primary btn-sm btn-block" style="margin-top:6px;">+${o.shield_level*200}🪙</button></div>
                  </div>
                  ${es.map(p=>{const v=p.unlockCost===0||k.isItemUnlocked("companion",p.id),g=o.active_companion===p.id;return`
                      <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                        <div><b style="color:${p.color};">${X(p.name)}</b><div style="font-size:11px;color:#94a3b8;">${X(p.role)} • DMG ${p.damagePerShot} • Shield +${p.shieldRegenBonus}/s</div></div>
                        ${v?`<button class="btn btn-sm ${g?"btn-primary":"btn-ghost"}" data-eq-comp="${p.id}">${g?"✓ Active":"Deploy"}</button>`:`<button class="btn btn-sm btn-gold" data-buy-comp="${p.id}">${p.unlockCost}🪙</button>`}
                      </div>
                    `}).join("")}
                </div>
              `:`
                <div class="card card-neon">
                  <div class="card-title">🎒 Custom Combat Loadouts (3 Presets • 3 Weapon Slots)</div>
                  ${l.loadouts.map((p,v)=>`
                    <div class="card ${l.activeLoadoutIndex===v?"card-neon":""}" style="background:rgba(6,11,24,0.85);">
                      <div class="row-between">
                        <b>#${v+1} ${X(p.name)}</b>
                        <button class="btn btn-sm ${l.activeLoadoutIndex===v?"btn-primary":"btn-ghost"}" data-sel-lo="${v}">${l.activeLoadoutIndex===v?"✓ Active":"Select"}</button>
                      </div>
                      <div style="font-size:11px;color:#cbd5e1;margin-top:6px;line-height:1.6;">
                        1. Primary: <b>${X(Yt(p.primary).name)}</b> &bull; 2. Secondary: <b>${X(Yt(p.secondary).name)}</b><br/>
                        3. Special Slot: <b>${X(Yt(p.special||p.primary).name)}</b><br/>
                        Tactical: <b>${X(li.find(g=>g.id===p.tactical)?.name)}</b> &bull; Grenade: <b>${X(li.find(g=>g.id===p.grenade)?.name)}</b>
                      </div>
                    </div>
                  `).join("")}
                  <div class="field" style="margin-top:8px;">
                    <label>3rd Weapon Slot (Special / Heavy Backup for Active Loadout)</label>
                    <select class="select" id="sel-special-weapon">
                      ${$t.filter(p=>k.isItemUnlocked(p.slot,p.id)).map(p=>`<option value="${p.id}" ${(c.special||c.primary)===p.id?"selected":""}>${X(p.name)} (${p.slot.toUpperCase()})</option>`).join("")}
                    </select>
                  </div>
                </div>
              `}
          ${Zt()}
        </div>
        ${Jt("army")}
      </div>
    `,qt(n,p=>{a(),e.navigate(p)}),f){const p=n.querySelector("#army-3d-canvas");if(p)try{s=new cu(p,i,k.getWeaponCustomization(i))}catch{}n.querySelector("#btn-test-fire-3d")?.addEventListener("click",()=>{ct.playWeaponFire(u.soundType),s?.triggerTestFire()}),n.querySelector("#btn-test-reload-3d")?.addEventListener("click",()=>{ct.playMagOut(),setTimeout(()=>ct.playMagIn(),360),setTimeout(()=>ct.playBoltRack(),700),s?.triggerTestReload()})}n.querySelectorAll("[data-atab]").forEach(p=>p.addEventListener("click",()=>{t=p.getAttribute("data-atab"),t==="primary"&&(i=c.primary),t==="secondary"&&(i=c.secondary),r()})),n.querySelectorAll("[data-preview-w]").forEach(p=>p.addEventListener("click",()=>{i=p.getAttribute("data-preview-w"),r()})),n.querySelectorAll("[data-eq-w]").forEach(p=>p.addEventListener("click",()=>{const[v,g]=(p.getAttribute("data-eq-w")||"").split(":");k.updateActiveLoadout(v==="primary"?{primary:g}:{secondary:g}),ae("Weapon equipped to active loadout!"),r()})),n.querySelectorAll("[data-upg-w]").forEach(p=>p.addEventListener("click",async()=>{const v=await k.upgradeWeapon(p.getAttribute("data-upg-w"));ae(v.ok?"Weapon upgraded!":v.error||"Upgrade failed"),r()})),n.querySelectorAll("[data-buy-w]").forEach(p=>p.addEventListener("click",async()=>{const v=$t.find(m=>m.id===p.getAttribute("data-buy-w"));if(!v)return;const g=await k.purchaseItem({type:v.slot,id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost,requiredLevel:v.unlockLevel});ae(g.ok?`${v.name} unlocked!`:g.error||"Locked"),r()})),n.querySelectorAll("[data-eq-eq]").forEach(p=>p.addEventListener("click",()=>{const[v,g]=(p.getAttribute("data-eq-eq")||"").split(":");k.updateActiveLoadout(v==="tactical"?{tactical:g}:{grenade:g}),ae("Equipment equipped!"),r()})),n.querySelectorAll("[data-buy-eq]").forEach(p=>p.addEventListener("click",async()=>{const v=li.find(m=>m.id===p.getAttribute("data-buy-eq"));if(!v)return;const g=await k.purchaseItem({type:v.kind,id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost});ae(g.ok?`${v.name} unlocked!`:g.error||"Insufficient coins"),r()})),n.querySelectorAll("[data-eq-char]").forEach(p=>p.addEventListener("click",async()=>{const v=p.getAttribute("data-eq-char");k.updateActiveLoadout({character:v}),await k.updateProfile({character_id:v}),ae("3D Character equipped!"),r()})),n.querySelectorAll("[data-buy-char]").forEach(p=>p.addEventListener("click",async()=>{const v=Ua.find(m=>m.id===p.getAttribute("data-buy-char"));if(!v)return;const g=await k.purchaseItem({type:"character",id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost});ae(g.ok?`${v.name} unlocked!`:g.error||"Insufficient coins"),r()})),n.querySelectorAll("[data-eq-comp]").forEach(p=>p.addEventListener("click",async()=>{await k.updateProfile({active_companion:p.getAttribute("data-eq-comp")}),ae("Companion drone deployed!"),r()})),n.querySelectorAll("[data-buy-comp]").forEach(p=>p.addEventListener("click",async()=>{const v=es.find(m=>m.id===p.getAttribute("data-buy-comp"));if(!v)return;const g=await k.purchaseItem({type:"companion",id:v.id,name:v.name,rarity:v.rarity,cost:v.unlockCost});ae(g.ok?`${v.name} unlocked!`:g.error||"Insufficient coins"),r()})),n.querySelector("#btn-arm-upg")?.addEventListener("click",async()=>{const p=await k.upgradeSuit("armor");ae(p.ok?"Armor upgraded!":p.error||""),r()}),n.querySelector("#btn-shd-upg")?.addEventListener("click",async()=>{const p=await k.upgradeSuit("shield");ae(p.ok?"Shield upgraded!":p.error||""),r()}),n.querySelectorAll("[data-sel-lo]").forEach(p=>p.addEventListener("click",()=>{k.selectLoadout(Number(p.getAttribute("data-sel-lo"))),ae("Active loadout switched!"),r()})),n.querySelector("#sel-special-weapon")?.addEventListener("change",p=>{k.updateActiveLoadout({special:p.target.value}),ae("3rd Special weapon slot updated!"),r()})};return r(),a}function ay(n,e){const t=$t.filter(o=>k.isItemUnlocked(o.slot,o.id));let i=t[0]?.id||"viper_pistol",s=null;const a=()=>{s?.dispose(),s=null},r=()=>{a();const o=k.getProfile(),l=k.getWeaponCustomization(i),c=Yt(i);n.innerHTML=`
      <div class="screen">
        ${Kt("FACTORY • 3D Skin Workshop")}
        <div class="scroll-body">
          <div class="card card-neon" style="padding:10px;">
            <div class="row-between" style="margin-bottom:6px;">
              <select class="select" id="fac-weapon" style="flex:1;min-height:36px;">
                ${t.map(h=>`<option value="${h.id}" ${h.id===i?"selected":""}>${X(h.name)} (${h.slot.toUpperCase()})</option>`).join("")}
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
              ${Wr.map(h=>{const d=h.cost===0||k.isItemUnlocked("weapon_skin",h.id);return`<button class="btn btn-sm ${l.skinId===h.id?"btn-primary":"btn-ghost"}" style="border-color:${h.energy};" data-fskin="${h.id}">${d?"":"🔒 "}${X(h.name)} ${d?"":`(${h.cost}🪙)`}</button>`}).join("")}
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
              ${jr.map(h=>{const d=h.cost===0||k.isItemUnlocked("drone_skin",h.id);return`<button class="btn btn-sm ${o.drone_skin===h.id?"btn-primary":"btn-ghost"}" style="border-color:${h.color};" data-dskin="${h.id}">${d?"":"🔒 "}Drone: ${X(h.name)}</button>`}).join("")}
            </div>
            <div class="row wrap" style="margin-bottom:10px;">
              ${Vs.map(h=>{const d=h.cost===0||k.isItemUnlocked("skin",h.id);return`<button class="btn btn-sm ${o.armor_skin===h.id?"btn-emerald":"btn-ghost"}" style="border-color:${h.color};" data-askin="${h.id}">${d?"":"🔒 "}Armor: ${X(h.name)}</button>`}).join("")}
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
          ${Zt()}
        </div>
        ${Jt("factory")}
      </div>
    `,qt(n,h=>{a(),e.navigate(h)});const u=n.querySelector("#factory-3d-canvas");if(u)try{s=new cu(u,i,l)}catch{}n.querySelector("#fac-weapon")?.addEventListener("change",h=>{i=h.target.value,r()}),n.querySelector("#fac-fire")?.addEventListener("click",()=>{ct.playWeaponFire(c.soundType),s?.triggerTestFire()}),n.querySelector("#fac-reload")?.addEventListener("click",()=>{ct.playMagOut(),setTimeout(()=>ct.playMagIn(),360),setTimeout(()=>ct.playBoltRack(),700),s?.triggerTestReload()}),n.querySelector("#fac-body-col")?.addEventListener("change",async h=>{await k.saveWeaponCustomization(i,{primaryColor:h.target.value}),r()}),n.querySelector("#fac-en-col")?.addEventListener("change",async h=>{await k.saveWeaponCustomization(i,{energyColor:h.target.value}),r()}),n.querySelector("#fac-finish")?.addEventListener("change",async h=>{await k.saveWeaponCustomization(i,{animatedFinish:h.target.value}),ae("Animated finish applied!"),r()}),n.querySelectorAll("[data-fskin]").forEach(h=>h.addEventListener("click",async()=>{const d=Wr.find(f=>f.id===h.getAttribute("data-fskin"));if(d){if(d.cost>0&&!k.isItemUnlocked("weapon_skin",d.id)){const f=await k.purchaseItem({type:"weapon_skin",id:d.id,name:d.name,rarity:d.rarity,cost:d.cost});if(!f.ok)return ae(f.error||"Insufficient coins")}await k.saveWeaponCustomization(i,{skinId:d.id,primaryColor:d.body,energyColor:d.energy,animatedFinish:d.finish}),ae(`${d.name} skin equipped!`),r()}})),n.querySelectorAll("[data-fatt]").forEach(h=>h.addEventListener("click",async()=>{const d=h.getAttribute("data-fatt"),f=!!l[d];if(!f){const p=k.getProfile();if(p.coins<180)return ae("Need 180 coins to install attachment");await k.updateProfile({coins:p.coins-180})}await k.saveWeaponCustomization(i,{[d]:!f}),ae(f?"Attachment removed":"3D Attachment installed!"),r()})),n.querySelectorAll("[data-dskin]").forEach(h=>h.addEventListener("click",async()=>{const d=jr.find(f=>f.id===h.getAttribute("data-dskin"));if(d){if(d.cost>0&&!k.isItemUnlocked("drone_skin",d.id)){const f=await k.purchaseItem({type:"drone_skin",id:d.id,name:d.name,rarity:d.rarity,cost:d.cost});if(!f.ok)return ae(f.error||"Need more coins")}await k.updateProfile({drone_skin:d.id}),ae(`Drone skin ${d.name} applied!`),r()}})),n.querySelectorAll("[data-askin]").forEach(h=>h.addEventListener("click",async()=>{const d=Vs.find(f=>f.id===h.getAttribute("data-askin"));if(d){if(d.cost>0&&!k.isItemUnlocked("skin",d.id)){const f=await k.purchaseItem({type:"skin",id:d.id,name:d.name,rarity:d.rarity,cost:d.cost});if(!f.ok)return ae(f.error||"Need more coins")}await k.updateProfile({armor_skin:d.id}),ae(`Armor skin ${d.name} applied!`),r()}})),n.querySelectorAll("#fac-helmet,#fac-gloves,#fac-emblem,#fac-banner").forEach(h=>h.addEventListener("change",async()=>{await k.updateProfile({helmet_skin:n.querySelector("#fac-helmet").value,gloves_skin:n.querySelector("#fac-gloves").value,emblem:n.querySelector("#fac-emblem").value,banner:n.querySelector("#fac-banner").value}),ae("Operator gear customization saved!")}))};return r(),a}function ry(n,e){let t="featured";const i=()=>{const s=k.getProfile(),a=k.getState(),r=new Date().toISOString().slice(0,10),o=s.last_daily_claim_date===r;n.innerHTML=`
      <div class="screen">
        ${Kt("Armory Store & Economy")}
        <div class="scroll-body">
          <div class="hero-card" style="padding:12px 14px;">
            <div class="row-between">
              <div>
                <div style="font-weight:900;color:#facc15;">🎁 DAILY LOGIN REWARD (Day ${s.daily_login_streak})</div>
                <div style="font-size:11px;color:#cbd5e1;">Earn free Arena Coins daily + from every AR match & mission!</div>
              </div>
              <button id="btn-daily-claim" class="btn btn-gold btn-sm" ${o?"disabled":""}>${o?"✓ Claimed":`Claim +${150+Math.min(6,s.daily_login_streak)*50}🪙`}</button>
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
                ${Ed.map(l=>`
                  <div class="card card-neon">
                    <div class="row-between"><b>${X(l.name)}</b>${vi(l.rarity)}</div>
                    <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${X(l.description)}</div>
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
              `:t==="weapons"?$t.filter(l=>l.unlockCost>0).map(l=>{const c=k.isItemUnlocked(l.slot,l.id);return`
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;color:${cs[l.rarity].color};">${X(l.name)} ${vi(l.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${l.slot.toUpperCase()} • DMG ${l.damage} • ACC ${l.accuracyStat}% • Req LV ${l.unlockLevel}</div>
                        </div>
                        ${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="${l.slot}:${l.id}:${l.unlockCost}:${l.rarity}:${l.unlockLevel}:${X(l.name)}">${l.unlockCost}🪙</button>`}
                      </div>
                    `}).join(""):t==="tactical"?li.filter(l=>l.unlockCost>0).map(l=>{const c=k.isItemUnlocked(l.kind,l.id);return`
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;">${l.icon} ${X(l.name)} ${vi(l.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${X(l.description)}</div>
                        </div>
                        ${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="${l.kind}:${l.id}:${l.unlockCost}:${l.rarity}:1:${X(l.name)}">${l.unlockCost}🪙</button>`}
                      </div>
                    `}).join(""):t==="skins"?`
                ${Wr.filter(l=>l.cost>0).map(l=>{const c=k.isItemUnlocked("weapon_skin",l.id);return`<div class="card row-between"><div><b style="color:${l.energy};">${X(l.name)}</b> (Weapon Skin) ${vi(l.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="weapon_skin:${l.id}:${l.cost}:${l.rarity}:1:${X(l.name)}">${l.cost}🪙</button>`}</div>`}).join("")}
                ${Vs.filter(l=>l.cost>0).map(l=>{const c=k.isItemUnlocked("skin",l.id);return`<div class="card row-between"><div><b style="color:${l.color};">${X(l.name)}</b> (Armor Skin) ${vi(l.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="skin:${l.id}:${l.cost}:${l.rarity}:1:${X(l.name)}">${l.cost}🪙</button>`}</div>`}).join("")}
                ${jr.filter(l=>l.cost>0).map(l=>{const c=k.isItemUnlocked("drone_skin",l.id);return`<div class="card row-between"><div><b style="color:${l.color};">${X(l.name)}</b> (Drone Cosmetic) ${vi(l.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="drone_skin:${l.id}:${l.cost}:${l.rarity}:1:${X(l.name)}">${l.cost}🪙</button>`}</div>`}).join("")}
              `:`
                <div class="card">
                  <div class="card-title">🧾 Transaction History</div>
                  ${a.transactions.length>0?a.transactions.map(l=>`<div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                              <div><b>${X(l.item_name)}</b><div style="font-size:10px;color:#94a3b8;">${new Date(l.created_at).toLocaleString()}</div></div>
                              <span style="color:${l.coins_earned>0?"#10b981":"#facc15"};font-weight:800;">${l.coins_earned>0?`+${l.coins_earned}`:`-${l.coins_spent}`}🪙</span>
                            </div>`).join(""):'<div class="empty-state">No store transactions yet.</div>'}
                </div>
              `}
          ${Zt()}
        </div>
        ${Jt("store")}
      </div>
    `,qt(n,e.navigate),n.querySelectorAll("[data-st]").forEach(l=>l.addEventListener("click",()=>{t=l.getAttribute("data-st"),i()})),n.querySelector("#btn-daily-claim")?.addEventListener("click",async()=>{const l=await k.claimDailyLoginReward();ae(l.ok?`Claimed +${l.coins} Arena Coins!`:l.error||"Already claimed"),i()}),n.querySelectorAll("[data-buy-bundle]").forEach(l=>l.addEventListener("click",async()=>{if(!window.confirm("Confirm bundle purchase with your Arena Coins?"))return;const c=await k.purchaseBundle(l.getAttribute("data-buy-bundle")||"");ae(c.ok?"Bundle unlocked & added to your Army!":c.error||"Purchase failed"),i()})),n.querySelectorAll("[data-st-buy]").forEach(l=>l.addEventListener("click",async()=>{const[c,u,h,d,f,p]=(l.getAttribute("data-st-buy")||"").split(":");if(!window.confirm(`Purchase ${p} for ${h} Arena Coins?`))return;const v=await k.purchaseItem({type:c,id:u,name:p,rarity:d,cost:Number(h),requiredLevel:Number(f)});ae(v.ok?`Purchased ${p}!`:v.error||"Purchase failed"),i()}))};i()}function oy(n,e){const t=()=>{const i=k.getProfile(),s=k.getState(),a=Math.round(i.battle_pass_xp%450/450*100);n.innerHTML=`
      <div class="screen">
        ${Kt("Season 1 Battle Pass (FREE)")}
        <div class="scroll-body">
          <div class="hero-card">
            <div class="row-between"><span class="pill pill-emerald">100% FREE TRACK</span><span class="pill pill-gold">Tier ${i.battle_pass_tier} / 15</span></div>
            <h3 style="margin:6px 0 4px;">SEASON 1: CYBER VANGUARD</h3>
            <div class="bar-track" style="margin:8px 0 4px;"><div class="bar-fill bar-fill-gold" style="width:${a}%"></div></div>
            <div style="font-size:11px;color:#cbd5e1;">Pass XP: ${i.battle_pass_xp} • Next Tier at ${i.battle_pass_tier*450} XP</div>
          </div>

          <div class="card">
            <div class="card-title">🎁 Milestone Rewards (Unlock Onyx Pistol at Tier 7!)</div>
            ${Td.map(r=>{const o=i.battle_pass_tier>=r.tier,l=s.claimedBattlePassTiers.includes(r.tier);return`
                <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                  <div>
                    <span class="pill" style="margin-right:6px;">T${r.tier}</span>
                    <b>${r.icon} ${X(r.title)}</b> ${vi(r.rarity)}
                  </div>
                  ${l?'<span class="pill pill-emerald">✓ Claimed</span>':o?`<button class="btn btn-gold btn-sm" data-bp-claim="${r.tier}">Claim</button>`:`<span style="font-size:11px;color:#64748b;">🔒 T${r.tier}</span>`}
                </div>
              `}).join("")}
          </div>

          <div class="card">
            <div class="card-title">📋 Daily, Weekly & Collection Missions</div>
            ${s.challenges.map(r=>{const o=r.progress>=r.target&&!r.claimed;return`
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <b>${X(r.title)}</b> <span style="font-size:10px;color:#94a3b8;">(${r.progress}/${r.target})</span>
                      <div style="font-size:11px;color:#94a3b8;">${X(r.description)}</div>
                    </div>
                    ${r.claimed?'<span class="pill pill-emerald">Done</span>':o?`<button class="btn btn-gold btn-sm" data-ch-claim="${r.id}">+${r.coinReward}🪙</button>`:`<span class="pill">+${r.xpReward} XP</span>`}
                  </div>
                `}).join("")}
          </div>
          ${Zt()}
        </div>
        ${Jt("lobby")}
      </div>
    `,qt(n,e.navigate),n.querySelectorAll("[data-bp-claim]").forEach(r=>r.addEventListener("click",async()=>{const o=await k.claimBattlePassTier(Number(r.getAttribute("data-bp-claim")));ae(o.ok?o.message||"Claimed!":o.error||"Locked"),t()})),n.querySelectorAll("[data-ch-claim]").forEach(r=>r.addEventListener("click",()=>{const o=k.claimChallenge(r.getAttribute("data-ch-claim")||"");ae(o.ok?"Challenge reward claimed!":o.error||""),t()}))};t()}function ly(n,e,t){const i=k.getSettings(),s=k.getActiveLoadout(),a=li.find(A=>A.id===s.tactical)||li[3],r=li.find(A=>A.id===s.grenade)||li[0];n.innerHTML=`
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
            <div style="font-size:11px;font-weight:900;color:#00f0ff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" id="hud-obj">${X(e.title)}</div>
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
            <div class="hud-interactive row" style="align-items:flex-end;gap:10px;">
              <!-- Virtual FPS Movement Thumbstick (Active in Tactical 3D Arena; unobtrusive in AR) -->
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
                  <button class="ability-btn" data-ab="${a.id}" title="${X(a.name)}">
                    <span>${a.icon}</span>
                    <span style="font-size:9px;color:#00f0ff;" id="ab-ch-${a.id}">x${a.maxChargesPerMatch}</span>
                    <span class="ability-cd" id="ab-cd-${a.id}" style="display:none;">0</span>
                  </button>
                  <button class="ability-btn" data-ab="${r.id}" title="${X(r.name)}">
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

            ${e.spectator?'<div class="pill pill-gold hud-interactive" style="padding:10px 14px;">👁️ SPECTATOR</div>':`
                <div class="hud-interactive" style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                  <div class="row" style="gap:5px;">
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
  `;const o=n.querySelector("#ar-canvas"),l=new ny(o,e,A=>{const M=Math.floor(A.timeRemainingSec/60),T=String(A.timeRemainingSec%60).padStart(2,"0"),C=(ie,Re)=>{const Be=n.querySelector(`#${ie}`);Be&&(Be.textContent=Re)};C("hud-obj",A.objectiveBanner),C("hud-timer",`${M}:${T}`),C("hud-ar-mode",A.arModeLabel),C("hud-cover",A.coverStatus),C("hud-net",`${A.fps} FPS${A.pingMs>0?` • ${A.pingMs}ms`:""}`),C("hud-hp",`${A.hp}/${A.maxHp}`),C("hud-shd",`${A.shield}/${A.maxShield}`),C("hud-acc",`${A.accuracy}%`),C("hud-kills",String(A.kills)),C("hud-ammo",A.reloading?`${A.weaponName} • RELOAD ${Math.round(A.reloadProgress*100)}%`:`${A.weaponName} • ${A.ammo}/${A.maxAmmo}`);const x=n.querySelector("#hud-team-score");x&&(e.room||A.scoreAlpha>0||A.scoreOmega>0?(x.style.display="inline",x.textContent=`A:${A.scoreAlpha} - O:${A.scoreOmega}`):x.style.display="none"),["primary","secondary","special"].forEach((ie,Re)=>{const Be=n.querySelector(`#slot-${ie}`);Be&&(Be.classList.toggle("active",A.activeSlot===ie),Be.textContent=`${Re+1}: ${A.slotNames[ie].split(" ")[0]}`)});const _=n.querySelector("#hud-joystick");_&&(_.style.display=A.isTacticalMap&&!A.spectator?"block":"none"),n.querySelector("#hud-ads")?.classList.toggle("active",A.ads),n.querySelector("#hud-crouch")?.classList.toggle("active",A.crouching),n.querySelector("#hud-sprint")?.classList.toggle("active",A.sprinting);const L=n.querySelector("#hud-cam-fallback");L&&(L.style.display=A.cameraFailed?"flex":"none");const z=n.querySelector("#hud-event-banner");z&&(A.dynamicEventBanner?(z.style.display="inline-flex",z.textContent=`⚡ ${A.dynamicEventBanner}`):z.style.display="none");const H=n.querySelector("#hud-radar-blips");H&&(H.innerHTML=A.radarBlips.map(ie=>{const Re=Math.max(8,Math.min(92,50+ie.x*42)),Be=Math.max(8,Math.min(92,50+ie.z*42)),Z=ie.isBoss?8:5;return`<span style="position:absolute;left:${Re.toFixed(1)}%;top:${Be.toFixed(1)}%;width:${Z}px;height:${Z}px;border-radius:50%;background:${ie.color};transform:translate(-50%,-50%);box-shadow:0 0 6px ${ie.color};"></span>`}).join(""));const D=n.querySelector("#hud-hp-bar");D&&(D.style.width=`${Math.round(A.hp/Math.max(1,A.maxHp)*100)}%`);const V=n.querySelector("#hud-shd-bar");V&&(V.style.width=`${Math.round(A.shield/Math.max(1,A.maxShield)*100)}%`);const I=n.querySelector("#hud-hitx");I&&I.setAttribute("opacity",A.hitMarker==="none"?"0":"1");const Q=n.querySelector("#hud-vignette");Q&&(Q.style.boxShadow=A.damageFlash?"inset 0 0 65px rgba(255,46,99,0.75)":"none",Q.style.background=A.flashbangActive?"rgba(255,255,255,0.45)":"transparent");const G=n.querySelector("#hud-boss-bar");if(G)if(A.bossName){G.style.display="flex",C("hud-boss-name",`👑 ${A.bossName}`),C("hud-boss-phase",`PHASE ${A.bossPhase||1}/3`);const ie=n.querySelector("#hud-boss-hp");ie&&(ie.style.width=`${A.bossHpPct??0}%`);const Re=n.querySelector("#hud-boss-shd");Re&&(Re.style.width=`${A.bossShieldPct??0}%`)}else G.style.display="none";const se=n.querySelector("#hud-killfeed");se&&(se.innerHTML=A.killFeed.map(ie=>`<div>${X(ie)}</div>`).join(""));const le=n.querySelector("#hud-effects");le&&(le.innerHTML=A.activeEffects.map(ie=>`<span class="pill">${X(ie)}</span>`).join(""));for(const ie of[a.id,r.id]){const Re=n.querySelector(`#ab-cd-${ie}`),Be=A.abilityCooldowns[ie]||0;Re&&(Re.style.display=Be>0?"flex":"none",Re.textContent=`${Be}s`),C(`ab-ch-${ie}`,`x${A.abilityCharges[ie]??0}`)}},t);l.start();const c=n.querySelector("#hud-joystick"),u=n.querySelector("#hud-joystick-knob");let h=null;const d=(A,M)=>{if(!c||!u)return;const T=c.getBoundingClientRect(),C=T.left+T.width/2,x=T.top+T.height/2,_=T.width*.36;let L=A-C,z=M-x;const H=Math.hypot(L,z);H>_&&H>0&&(L=L/H*_,z=z/H*_),u.style.transform=`translate(${L.toFixed(1)}px, ${z.toFixed(1)}px)`,l.setMoveInput(L/_,-z/_)},f=()=>{h=null,u&&(u.style.transform="translate(0px, 0px)"),l.setMoveInput(0,0)};c?.addEventListener("pointerdown",A=>{A.preventDefault(),A.stopPropagation(),h=A.pointerId,c.setPointerCapture?.(A.pointerId),d(A.clientX,A.clientY)}),c?.addEventListener("pointermove",A=>{h===A.pointerId&&(A.preventDefault(),d(A.clientX,A.clientY))}),c?.addEventListener("pointerup",A=>{h===A.pointerId&&f()}),c?.addEventListener("pointercancel",A=>{h===A.pointerId&&f()});const p=n.querySelector("#hud-fire");p?.addEventListener("pointerdown",A=>{A.preventDefault(),l.setFiringHeld(!0)}),p?.addEventListener("pointerup",()=>l.setFiringHeld(!1)),p?.addEventListener("pointercancel",()=>l.setFiringHeld(!1)),p?.addEventListener("pointerleave",()=>l.setFiringHeld(!1)),n.querySelector("#hud-ads")?.addEventListener("click",()=>l.toggleAds()),n.querySelector("#hud-crouch")?.addEventListener("click",()=>l.toggleCrouch()),n.querySelector("#hud-sprint")?.addEventListener("click",()=>l.toggleSprint()),n.querySelector("#hud-reload")?.addEventListener("click",()=>l.triggerReload()),n.querySelector("#hud-swap")?.addEventListener("click",()=>l.swapWeapon()),n.querySelectorAll("[data-wslot]").forEach(A=>A.addEventListener("click",()=>l.selectWeaponSlot(A.getAttribute("data-wslot")))),n.querySelector("#hud-cal")?.addEventListener("click",()=>{l.calibrateRoom(),ae("AR Horizon Calibrated!")}),n.querySelector("#btn-retry-cam")?.addEventListener("click",async()=>{const A=await l.retryCamera();ae(A?"Live Rear Camera AR Activated!":"Camera permission denied — staying in Non-AR Tactical Arena.")}),n.querySelectorAll("[data-ab]").forEach(A=>A.addEventListener("click",()=>l.triggerAbility(A.getAttribute("data-ab"))));const v=n.querySelector("#hud-pause-modal"),g=n.querySelector("#pause-main-actions"),m=n.querySelector("#pause-quit-confirm");let b=i.masterVolume===0;const S=()=>{l.setPaused(!0),v&&(v.style.display="flex"),g&&(g.style.display="flex"),m&&(m.style.display="none")},w=()=>{v&&(v.style.display="none"),l.setPaused(!1)};return n.querySelector("#hud-pause")?.addEventListener("click",S),n.querySelector("#btn-pause-resume")?.addEventListener("click",w),n.querySelector("#btn-pause-cal")?.addEventListener("click",()=>{l.calibrateRoom(),ae("AR Horizon Calibrated!"),w()}),n.querySelector("#btn-pause-mute")?.addEventListener("click",()=>{b=!b,ct.configure(b?0:i.masterVolume||.85,i.sfxVolume,i.musicVolume),ae(b?"Audio Muted":"Audio Unmuted")}),n.querySelector("#btn-pause-quit-ask")?.addEventListener("click",()=>{g&&(g.style.display="none"),m&&(m.style.display="flex")}),n.querySelector("#btn-quit-cancel")?.addEventListener("click",()=>{m&&(m.style.display="none"),g&&(g.style.display="flex")}),n.querySelector("#btn-quit-confirm")?.addEventListener("click",()=>{v&&(v.style.display="none"),l.setPaused(!1),l.finishEarly()}),l}class du{constructor(e,t){U(this,"renderer");U(this,"scene");U(this,"camera");U(this,"characterGroup");U(this,"patrolDrones",[]);U(this,"holoRing1");U(this,"holoRing2");U(this,"particles");U(this,"rafId",0);U(this,"running",!1);U(this,"userRotY",0);U(this,"dragging",!1);U(this,"lastX",0);U(this,"canvas");U(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(120,e.width),i=Math.max(120,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()});U(this,"onDown",e=>{this.dragging=!0,this.lastX=e.clientX});U(this,"onMove",e=>{this.dragging&&(this.userRotY+=(e.clientX-this.lastX)*.012,this.lastX=e.clientX)});U(this,"onUp",()=>{this.dragging=!1});U(this,"animate",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.animate);const t=e*.001;this.characterGroup.rotation.y=this.userRotY+Math.sin(t*.55)*.18,this.characterGroup.position.y=.02+Math.sin(t*1.9)*.014,this.holoRing1.rotation.z=t*.35,this.holoRing2.rotation.z=-t*.25,this.particles.rotation.y=t*.04;for(const i of this.patrolDrones)i.angle+=.007*i.speed,i.group.position.set(Math.cos(i.angle)*i.radius,i.height+Math.sin(t*2+i.angle)*.1,Math.sin(i.angle)*i.radius-1.3),i.group.lookAt(0,1.3,0);this.renderer.render(this.scene,this.camera)});this.canvas=e;const i=t.graphics!=="low";this.renderer=new dl({canvas:e,alpha:!0,antialias:i,powerPreference:"high-performance"}),this.renderer.setPixelRatio(t.graphics==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),this.renderer.toneMapping=$a,this.renderer.toneMappingExposure=1.18,i&&(this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jo),this.scene=new qa,this.scene.fog=new Ga(593688,.068),fl(this.renderer,this.scene),this.camera=new Ht(42,1,.1,60),this.camera.position.set(0,1.52,4.05),this.camera.lookAt(0,1.05,0),this.scene.add(new ll(10467544,1712169,.72));const s=new Sn(16773334,2.3);s.position.set(3.5,6.2,4.2),i&&(s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=1,s.shadow.camera.far=18),this.scene.add(s);const a=new Sn(3718648,1.65);a.position.set(-4.2,3.2,-3.5),this.scene.add(a);const r=new ja(16096779,1.9,10);r.position.set(2.4,2.6,-2.5),this.scene.add(r);const o=Ya(6),l=Ia("#47505c",2),c=new Ge({map:o,color:3884112,metalness:.58,roughness:.48}),u=new j(new di(24,24),c);u.rotation.x=-Math.PI/2,u.position.y=-.02,u.receiveShadow=i,this.scene.add(u);const h=new Ge({map:o,color:2502459,metalness:.78,roughness:.32}),d=new j(new dt(1.06,1.24,.12,28),h);d.position.y=-.05,d.receiveShadow=i,this.scene.add(d);const f=new Pt({color:3718648,transparent:!0,opacity:.55});this.holoRing1=new j(new nn(1.16,.014,8,48),f),this.holoRing1.rotation.x=Math.PI/2,this.holoRing1.position.y=.025,this.scene.add(this.holoRing1);const p=new Pt({color:13936202,transparent:!0,opacity:.42});this.holoRing2=new j(new nn(1.48,.01,8,48),p),this.holoRing2.rotation.x=Math.PI/2,this.holoRing2.position.y=.03,this.scene.add(this.holoRing2);const v=new Ge({map:l,roughness:.82,metalness:.12}),g=new Ge({color:1844013,metalness:.75,roughness:.35}),m=new Pt({color:16639626}),b=new j(new ue(14,5.5,.4),v);b.position.set(0,2.75,-5.2),b.receiveShadow=i,this.scene.add(b);for(const _ of[-3.6,-1.9,1.9,3.6]){const L=new j(new ue(.46,5,.58),v);L.position.set(_,2.4,-3.9),L.castShadow=i;const z=new j(new ue(.54,.18,.64),g);z.position.set(_,.08,-3.9);const H=new j(new ue(.05,1.6,.04),m);H.position.set(_,3.2,-3.59),this.scene.add(L,z,H)}const S=new Ge({color:3884085,map:o,roughness:.62,metalness:.35}),w=[[-2.45,.36,-1.5,.85,.72,.85],[-2.85,.28,-.6,.68,.56,.68],[2.55,.38,-1.6,.92,.76,.82],[2.5,.98,-1.65,.64,.48,.62]];for(const[_,L,z,H,D,V]of w){const I=new j(new ue(H,D,V),S);I.position.set(_,L,z),I.rotation.y=_<0?.28:-.34,I.castShadow=i,I.receiveShadow=i,this.scene.add(I)}this.characterGroup=lu(t.characterId,t.armorColor,t.weaponId),this.characterGroup.position.set(0,.02,0),this.characterGroup.traverse(_=>{_.isMesh&&(_.castShadow=i,_.receiveShadow=i)}),this.scene.add(this.characterGroup);const A=[{type:"scout_drone",color:"#38bdf8",radius:2.75,height:2.25,speed:.48,angle:.4},{type:"striker_drone",color:"#f59e0b",radius:3.4,height:2.65,speed:-.35,angle:2.9}];for(const _ of A){const{group:L}=Ds(_.type,_.color,!1);L.scale.setScalar(.42),this.scene.add(L),this.patrolDrones.push({group:L,angle:_.angle,radius:_.radius,height:_.height,speed:_.speed})}const M=t.graphics==="low"?50:120,T=new Float32Array(M*3);for(let _=0;_<M;_++)T[_*3]=(Math.random()-.5)*8.5,T[_*3+1]=.2+Math.random()*4.2,T[_*3+2]=(Math.random()-.5)*6.5;const C=new Wt;C.setAttribute("position",new ci(T,3));const x=new sl({color:14870768,size:.028,transparent:!0,opacity:.42});this.particles=new Zd(C,x),this.scene.add(this.particles),this.resize(),window.addEventListener("resize",this.resize),this.canvas.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),this.running=!0,this.animate(0)}dispose(){this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),this.canvas.removeEventListener("pointerdown",this.onDown),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose()}}function cy(n,e){n.innerHTML=`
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
  `;const t=n.querySelector("#splash-3d-canvas");let i=null;if(t)try{i=new du(t,{characterId:"vanguard_ops",armorColor:"#00f0ff",weaponId:"vanguard_plasma",graphics:k.getSettings().graphics==="ultra"?"high":k.getSettings().graphics})}catch{}let s=!1;const a=()=>{s||(s=!0,ct.playStartupChord(),e())},r=n.querySelector("#splash-progress"),o=n.querySelector("#splash-status"),l=window.setTimeout(()=>{r&&(r.style.width="64%"),o&&(o.textContent="CALIBRATING AR SENSORS & MULTIPLAYER SYNC...")},420),c=window.setTimeout(()=>{r&&(r.style.width="100%"),o&&(o.textContent="SYSTEMS ONLINE — READY TO DEPLOY")},1050);return n.querySelector("#btn-enter-battlefield")?.addEventListener("click",a),()=>{window.clearTimeout(l),window.clearTimeout(c),i?.dispose()}}function dy(n,e){let t="login",i="";const s=()=>{n.innerHTML=`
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
                    ${i?`<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${X(i)}</div>`:""}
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
    `,n.querySelectorAll("[data-at]").forEach(a=>{a.addEventListener("click",()=>{t=a.getAttribute("data-at"),s()})}),n.querySelector("#btn-go-forgot")?.addEventListener("click",()=>{t="forgot",s()}),n.querySelector("#btn-google")?.addEventListener("click",async()=>{const a=await k.signInWithGoogle();ae(a.ok?a.message||"Launching Google Sign-In...":a.error||"Google sign-in error")}),n.querySelector("#btn-guest")?.addEventListener("click",async()=>{const a=await k.signInGuest();ae(a.message||"Entered Offline Guest Mode!"),e.navigate("lobby")}),n.querySelector("#form-login")?.addEventListener("submit",async a=>{a.preventDefault();const r=await k.signInEmail(n.querySelector("#l-email").value,n.querySelector("#l-pass").value);r.ok?(ae("Signed in successfully!"),e.navigate("lobby")):ae(r.error||"Invalid email or password")}),n.querySelector("#form-signup")?.addEventListener("submit",async a=>{a.preventDefault();const r=n.querySelector("#s-pass").value,o=n.querySelector("#s-pass2").value;if(r!==o){ae("Passwords do not match. Please confirm your password.");return}const l=await k.signUpEmail(n.querySelector("#s-email").value,r,n.querySelector("#s-user").value);ae(l.ok?l.message||"Account created!":l.error||"Sign up failed"),l.ok&&k.getProfile()&&e.navigate("lobby")}),n.querySelector("#form-forgot")?.addEventListener("submit",async a=>{a.preventDefault();const r=await k.resetPassword(n.querySelector("#f-email").value);r.ok?(i="Reset link sent! You can resend again after 60 seconds if needed.",ae(r.message||"Reset email sent!")):(i=r.error||"Could not send reset email.",ae(r.error||"Reset failed")),s()})};s()}function uy(n,e){let t="",i="";const s=()=>{const a=k.recoveryError;n.innerHTML=`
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
                  <div style="font-size:12px;color:#cbd5e1;margin-bottom:14px;">${X(t)}</div>
                  <button id="btn-back-login" class="btn btn-primary btn-block">Return to Login</button>
                </div>`:a?`<div class="card" style="border-color:#ff2e63;">
                  <div class="card-title" style="color:#ff2e63;">⚠️ Expired or Invalid Reset Link</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:12px;">${X(a)}</div>
                  <form id="form-resend-rec">
                    <div class="field"><label>Request a Fresh Reset Link</label><input class="input" type="email" id="rr-email" required placeholder="commander@gmail.com" /></div>
                    ${i?`<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${X(i)}</div>`:""}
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
          ${Zt()}
        </div>
      </div>
    `,n.querySelector("#btn-back-login")?.addEventListener("click",()=>{k.clearPasswordRecovery(),e.navigate("auth")}),n.querySelector("#form-resend-rec")?.addEventListener("submit",async r=>{r.preventDefault();const o=await k.resetPassword(n.querySelector("#rr-email").value);i=o.ok?o.message||"New reset email sent!":o.error||"Could not resend.",ae(i),s()}),n.querySelector("#form-new-pass")?.addEventListener("submit",async r=>{r.preventDefault();const o=n.querySelector("#np-1").value,l=n.querySelector("#np-2").value;if(o!==l){ae("Passwords do not match.");return}const c=await k.updatePassword(o);c.ok?(t="Your password has been saved securely to Supabase. You can now sign in with your new password.",ae("Password updated successfully!"),s()):ae(c.error||"Failed to update password. Request a fresh link.")})};s()}function sd(n,e){const t=k.getProfile(),i=k.getState(),s=k.getSettings(),a=k.getActiveLoadout(),r=Vs.find(v=>v.id===t.armor_skin)||Vs[0],o=Math.pow(t.level,2)*180,l=Math.min(100,Math.round(t.xp/Math.max(1,o)*100)),c=i.notifications.filter(v=>!v.is_read).length,u=i.friends.filter(v=>v.status==="accepted"&&v.online_status==="online").length,h=new Date().toISOString().slice(0,10),d=t.last_daily_claim_date!==h;n.innerHTML=`
    <div class="screen" style="position:relative;">
      <!-- Fullscreen Live Animated Three.js 3D Military Base + Drones + Character -->
      <canvas id="lobby-3d-canvas" style="position:absolute;inset:0;width:100%;height:100%;z-index:0;"></canvas>

      <div style="position:relative;z-index:2;display:flex;flex-direction:column;height:100%;pointer-events:none;">
        <!-- Top Military Command HUD Bar -->
        <div class="top-bar" style="pointer-events:auto;background:rgba(5,10,24,0.82);">
          <div class="row" data-nav="profile" style="cursor:pointer;">
            <div style="width:40px;height:40px;border-radius:10px;border:1.5px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:20px;">
              ${Ka(t.avatar_id)}
            </div>
            <div>
              <div style="font-weight:900;font-size:13px;letter-spacing:0.4px;">
                ${t.squad_tag?`<span style="color:#facc15;">[${X(t.squad_tag)}]</span> `:""}${X(t.display_name)}
              </div>
              <div style="font-size:10px;color:#00f0ff;">${X(t.rank_tier)} • LV ${t.level} • ${X(t.player_code)}</div>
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
              👥 Friends (${u})
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="compatibility" style="justify-content:flex-start;">
              📱 AR Check
            </button>
          </div>

          <!-- Right Status Pills -->
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;pointer-events:auto;">
            <span class="pill ${t.is_guest?"pill-gold":"pill-emerald"}">${t.is_guest?"🕶️ Offline Guest":"☁️ Cloud Linked"}</span>
            ${d?'<button id="btn-lobby-daily" class="btn btn-gold btn-sm">🎁 Daily Bonus</button>':""}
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

      ${Jt("lobby")}
    </div>
  `,qt(n,e.navigate);const f=n.querySelector("#lobby-3d-canvas");let p=null;try{p=new du(f,{characterId:t.character_id,armorColor:r.color,weaponId:a.primary,graphics:s.graphics==="ultra"?"high":s.graphics})}catch{}return n.querySelector("#btn-instant-solo")?.addEventListener("click",()=>{e.launchMatch({mode:"solo",title:"SOLO 3D AR DRONE BATTLE"})}),n.querySelector("#btn-lobby-daily")?.addEventListener("click",async()=>{const v=await k.claimDailyLoginReward();ae(v.ok?`Claimed +${v.coins} Daily Login Coins!`:v.error||"Already claimed"),e.refresh()}),()=>p?.dispose()}function hy(n,e,t=""){let i=t||Ve.getPendingApproval()?"ffa":"solo",s=[],a=null,r=null,o=t.toUpperCase(),l=!1;const c=()=>{r!==null&&(window.clearInterval(r),r=null),a=null},u=(b,S)=>{const w=Ve.getRoom(),A=k.getProfile();!w||!A||l||(c(),a=3,m(),r=window.setInterval(()=>{if(l||a===null){c();return}if(a-=1,a<=0){c();const M=Ve.getRoom()||w,T=M.participants.find(C=>C.user_id===A.id);v(),e.launchMatch({mode:M.game_mode,title:`${M.room_name} (${M.room_code})`,isRanked:M.game_mode==="ranked",room:M,matchId:b||M.match_id,matchStartedAt:S||M.match_started_at||Date.now(),spectator:T?.team==="spectator",customRules:M.custom_rules})}else m()},700))},h=Ne.onLanRooms(b=>{s=b,l||m()}),d=Ve.subscribe(()=>{l||m()}),f=Ve.onCombatEvent(b=>{l||b.type==="start"&&(ae("Host started the match! Deploying squad..."),u(String(b.payload.matchId||""),Number(b.payload.matchStartedAt||Date.now())))}),p=window.setInterval(async()=>{if(l)return;const b=Ve.getRoom(),S=k.getProfile();if(b&&S&&b.transport==="supabase_realtime"&&b.host_id===S.id)await Ve.syncRoomStateFromServer();else if(!b&&Ve.getPendingApproval()){const w=await Ve.checkPendingApprovalAndJoin();w.ok&&!w.pendingApproval?(ae("Host approved your request! Entering room..."),m()):w.rejected&&(ae(w.error||"Join request declined by host."),m())}},3500),v=()=>{l||(l=!0,c(),window.clearInterval(p),h(),d(),f())},g=(b,S)=>{if(S&&S>=2&&S<=24)return S;switch(b){case"1v1":return 2;case"2v2":return 4;case"3v3":return 6;case"4v4":case"squad_missions":case"coop_boss_raid":return 8;case"5v5":return 10;case"6v6":return 12;case"8v8":return 16;case"10v10":return 20;case"12v12":return 24;default:return 8}},m=()=>{if(l)return;const b=Ve.getRoom(),S=Ve.getPendingApproval(),w=k.getProfile(),A=k.getState();if(b){const M=b.participants.find(D=>D.user_id===w.id),T=b.host_id===w.id||b.transport==="local_bots",C=b.game_mode==="ffa",x=Ve.getChat(),_=A.friends.filter(D=>D.status==="accepted"),L=b.pending_requests||[],z=b.participants.filter(D=>!D.is_bot).length,H=b.participants.filter(D=>D.is_bot).length;n.innerHTML=`
        <div class="screen">
          ${Kt(`FREE Room • ${b.room_code}`)}
          <div class="scroll-body">
            <div class="card card-neon">
              <div class="row-between">
                <div>
                  <div style="font-weight:900;font-size:16px;color:#00f0ff;">${X(b.room_name)}</div>
                  <div style="font-size:11px;color:#cbd5e1;">
                    <span style="color:#10b981;font-weight:800;">FREE ROOM</span> &bull;
                    <b>${C?"FREE-FOR-ALL (INDIVIDUAL)":X(b.game_mode.toUpperCase())}</b> &bull;
                    ${X(b.transport.replace(/_/g," "))}${b.require_host_approval?" &bull; Host Approval ON":""}
                  </div>
                </div>
                <div style="text-align:right;">
                  <div class="pill pill-gold">CODE: ${X(b.room_code)}</div>
                  <div style="font-size:10px;color:#34d399;margin-top:4px;">Ping ${Ve.getPingMs()}ms &bull; ${X(Ve.getConnectionState())}</div>
                </div>
              </div>
              ${b.lan_ip?`<div style="margin-top:8px;font-size:12px;color:#facc15;">📶 Wi-Fi/Hotspot IP: <b>${X(b.lan_ip)}:${b.lan_port}</b></div>`:""}
              ${b.expires_at?`<div style="margin-top:4px;font-size:10px;color:#94a3b8;">Active until ${new Date(b.expires_at).toLocaleTimeString()} &bull; Reconnect, Host Transfer &amp; Rematch supported</div>`:""}
              <div class="row wrap" style="margin-top:10px;">
                <button id="btn-share-wa" class="btn btn-sm btn-emerald">📲 Share via WhatsApp</button>
                <button id="btn-share-link" class="btn btn-sm btn-primary">🔗 Copy / Share Invite</button>
              </div>
              <div class="row wrap" style="margin-top:8px;">
                <button id="btn-ready" class="btn btn-sm ${M?.is_ready?"btn-emerald":"btn-gold"}">${M?.is_ready?"✓ READY":"Mark Ready"}</button>
                ${C?`<button class="btn btn-sm ${M?.team==="ffa"?"btn-primary":"btn-ghost"}" data-team="ffa">⚔️ Compete (FFA)</button>`:`<button class="btn btn-sm ${M?.team==="alpha"?"btn-emerald":"btn-ghost"}" data-team="alpha">Team Alpha</button>
                       <button class="btn btn-sm ${M?.team==="omega"?"btn-danger":"btn-ghost"}" data-team="omega">Team Omega</button>`}
                <button class="btn btn-sm ${M?.team==="spectator"?"btn-gold":"btn-ghost"}" data-team="spectator">👁️ Spectate</button>
                <button id="btn-leave-room" class="btn btn-sm btn-danger">Leave</button>
              </div>
              ${T&&b.transport!=="local_bots"?`<label class="row" style="font-size:11px;margin-top:8px;color:#cbd5e1;">
                      <input type="checkbox" id="chk-room-bots" ${b.bots_enabled?"checked":""} />
                      Optional: Fill empty slots with clearly labelled [BOT] AI opponents (${H} bots active)
                    </label>`:""}
            </div>

            ${T&&b.transport==="supabase_realtime"&&(b.require_host_approval||L.length>0)?`<div class="card" style="border-color:#facc15;">
                    <div class="card-title">
                      <span>🛡️ Host Join Requests (${L.length})</span>
                      <button id="btn-refresh-req" class="btn btn-sm btn-ghost">↻ Refresh</button>
                    </div>
                    ${L.length>0?L.map(D=>`
                            <div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                              <div><b>${X(D.requester_name)}</b> <span style="font-size:10px;color:#94a3b8;">(${X(D.requester_code)}) wants to join</span></div>
                              <div class="row">
                                <button class="btn btn-sm btn-emerald" data-req-ok="${D.id}">Accept</button>
                                <button class="btn btn-sm btn-danger" data-req-no="${D.id}">Reject</button>
                              </div>
                            </div>
                          `).join(""):'<div style="font-size:11px;color:#94a3b8;">Auto-checking every 3.5s. Share your WhatsApp invite and approve friends right here.</div>'}
                  </div>`:""}

            <div class="card">
              <div class="card-title">
                <span>Players (${b.participants.length} / ${b.max_players} • ${z} Friends${H>0?`, ${H} Bots`:""})</span>
                ${b.rematch_votes.length>0?`<span class="pill pill-gold">Rematch Votes: ${b.rematch_votes.length}</span>`:""}
              </div>
              ${b.participants.map(D=>`
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row" style="gap:7px;">
                      <span style="font-size:18px;">${Ka(D.avatar_id||"cyber_striker")}</span>
                      <div>
                        <div>
                          <span class="status-dot ${D.is_connected?"dot-online":"dot-offline"}"></span>
                          <b style="margin-left:4px;">${X(D.username)}</b>
                          ${D.user_id===b.host_id?'<span class="pill pill-gold" style="font-size:9px;padding:1px 5px;margin-left:4px;">HOST</span>':""}
                          ${D.is_bot?'<span class="pill" style="font-size:9px;padding:1px 5px;margin-left:4px;">AI BOT</span>':""}
                        </div>
                        <div style="font-size:10px;color:#94a3b8;">${X(D.player_code)} &bull; ${D.is_connected?"Online":"Reconnecting"}</div>
                      </div>
                    </div>
                    <div class="row">
                      <span class="pill ${D.team==="alpha"?"pill-emerald":D.team==="omega"?"pill-magenta":D.team==="ffa"?"pill":"pill-gold"}">${D.team==="ffa"?"FFA":X(D.team.toUpperCase())}</span>
                      <span class="pill ${D.is_ready?"pill-emerald":""}">${D.is_ready?"READY":"NOT READY"}</span>
                    </div>
                  </div>
                `).join("")}
            </div>

            ${_.length>0?`<div class="card"><div class="card-title">Invite In-Game Friends</div><div class="row wrap">${_.map(D=>`<button class="btn btn-sm btn-ghost" data-inv="${D.user_id}">➕ ${X(D.username)}</button>`).join("")}</div></div>`:""}

            <div class="card">
              <div class="card-title">💬 Safe Match Lobby Chat</div>
              <div class="chat-box">${x.map(D=>`<div><b style="color:#00f0ff;">${X(D.sender_name)}:</b> ${X(D.body)}</div>`).join("")}</div>
              <form id="form-lchat" class="row">
                <input class="input" id="lchat-in" placeholder="Type message..." style="flex:1;min-height:36px;" maxlength="180" />
                <button type="submit" class="btn btn-primary btn-sm">Send</button>
              </form>
            </div>

            ${a!==null?`<div class="hero-card" style="text-align:center;font-size:26px;font-weight:900;color:#facc15;">SYNCED DEPLOY IN ${a}...</div>`:T?'<button id="btn-start-mp" class="btn btn-primary btn-block">⚡ START MATCH FOR ALL FRIENDS</button>':'<div class="card" style="text-align:center;color:#94a3b8;">Mark Ready — Waiting for Host to launch match (auto-syncs immediately)...</div>'}
          </div>
          ${Jt("play")}
        </div>
      `,qt(n,D=>{v(),e.navigate(D)}),n.querySelector("#btn-share-wa")?.addEventListener("click",()=>{const D=Ve.buildWhatsAppInviteMessage();Ne.shareInvite(D,!0),ae("Opening WhatsApp invite composer...")}),n.querySelector("#btn-share-link")?.addEventListener("click",async()=>{const D=Ve.buildWhatsAppInviteMessage();if(navigator.clipboard?.writeText)try{await navigator.clipboard.writeText(D)}catch{}Ne.shareInvite(D,!1),ae(`Invite link copied for FREE Room ${b.room_code}!`)}),n.querySelector("#chk-room-bots")?.addEventListener("change",D=>{Ve.setBotsEnabled(D.target.checked)}),n.querySelector("#btn-refresh-req")?.addEventListener("click",async()=>{await Ve.refreshPendingJoinRequests(),m()}),n.querySelectorAll("[data-req-ok]").forEach(D=>D.addEventListener("click",async()=>{const V=await Ve.respondJoinRequest(Number(D.getAttribute("data-req-ok")),!0);ae(V.ok?"Friend approved & added to room!":V.error||"Error"),m()})),n.querySelectorAll("[data-req-no]").forEach(D=>D.addEventListener("click",async()=>{const V=await Ve.respondJoinRequest(Number(D.getAttribute("data-req-no")),!1);ae(V.ok?"Join request declined.":V.error||"Error"),m()})),n.querySelector("#btn-ready")?.addEventListener("click",()=>{Ve.toggleReady()}),n.querySelectorAll("[data-team]").forEach(D=>D.addEventListener("click",()=>{Ve.switchTeam(D.getAttribute("data-team"))})),n.querySelectorAll("[data-inv]").forEach(D=>D.addEventListener("click",async()=>{const V=await k.sendRoomInvite(b.id,D.getAttribute("data-inv")||"");ae(V.ok?"Friend invite sent!":V.error||"Error")})),n.querySelector("#form-lchat")?.addEventListener("submit",D=>{D.preventDefault();const V=n.querySelector("#lchat-in");V.value.trim()&&(Ve.sendChatMessage(V.value),V.value="")}),n.querySelector("#btn-leave-room")?.addEventListener("click",async()=>{await Ve.leaveRoom(),m()}),n.querySelector("#btn-start-mp")?.addEventListener("click",async()=>{const{matchId:D,matchStartedAt:V}=await Ve.startMatchBroadcast();u(D,V)});return}n.innerHTML=`
      <div class="screen">
        ${Kt("Play & Free Private Rooms")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${i==="solo"?"active":""}" data-pt="solo">SOLO &amp; OPS</button>
            <button class="tab ${i==="ffa"?"active":""}" data-pt="ffa">FREE ROOMS / FFA</button>
            <button class="tab ${i==="teams"?"active":""}" data-pt="teams">TEAMS (1v1–12v12)</button>
            <button class="tab ${i==="missions"?"active":""}" data-pt="missions">CAMPAIGN</button>
          </div>

          ${S?`<div class="card" style="border-color:#facc15;background:rgba(250,204,21,0.08);">
                  <div class="card-title" style="color:#facc15;">⏳ Waiting for Host Approval • Room ${X(S.roomCode)}</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:8px;">${X(S.message)} Auto-checking every 3.5 seconds...</div>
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
                ${Object.values(Xr).map(M=>`
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <div style="font-weight:800;color:${M.color};">${X(M.name)}</div>
                      <div style="font-size:11px;color:#94a3b8;">${X(M.subtitle)} &bull; +${M.xpReward} XP &bull; +${M.coinReward}🪙</div>
                    </div>
                    <button class="btn btn-danger btn-sm" data-boss="${M.id}">Hunt</button>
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
                  <input class="input" id="j-code" value="${X(o)}" placeholder="Enter 6-char code" style="flex:1.4;text-transform:uppercase;" required />
                  <input class="input" id="j-pass" type="password" placeholder="Pass (opt)" style="flex:1;" />
                  <button type="submit" class="btn btn-emerald btn-sm">JOIN NOW</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title">⚔️ CREATE FREE PRIVATE ROOM (Free-for-All • 2–24 Friends)</div>
                <form id="form-ffa">
                  <div class="field"><label>Room Name</label><input class="input" id="ffa-name" value="${X(w.username)}'s Free-for-All" /></div>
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
                <div style="font-size:11px;color:#94a3b8;margin-bottom:6px;">Your IP: <b>${X(Ne.getLocalIp())}</b></div>
                ${s.map(M=>`<div class="row-between" style="padding:5px 0;"><span>📡 ${X(M.serviceName)} (${X(M.ip)}:${M.port})</span><button class="btn btn-sm btn-emerald" data-jlan="${M.ip}:${M.port}:${M.serviceName}">Join</button></div>`).join("")}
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
                  <div class="field"><label>Match Name</label><input class="input" id="tm-name" value="${X(w.squad_name||w.username+" Squad")} Battle" /></div>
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
                  <div>Current Squad: <b>${X(w.squad_name||"None")}</b></div>
                  <button class="btn btn-sm btn-ghost" data-nav="squads">Open Squads</button>
                </div>
              </div>
            `:`
              ${Wl.map(M=>{const T=A.missions[M.id],C=w.level>=M.requiredLevel,x=T?.stars||0;return`
                  <div class="card ${T?.completed?"card-neon":""}">
                    <div class="row-between">
                      <div style="font-weight:800;">${X(M.title)}</div>
                      <span class="pill ${M.difficulty==="Boss"?"pill-magenta":""}">${X(M.difficulty)}</span>
                    </div>
                    <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${X(M.description)}</div>
                    <div class="row-between" style="margin-top:6px;">
                      <span>${"⭐".repeat(x)}${"☆".repeat(3-x)} <span style="font-size:11px;color:#facc15;">+${M.xpReward} XP &bull; +${M.coinReward}🪙</span></span>
                      <button class="btn btn-sm ${C?"btn-primary":"btn-ghost"}" data-mis="${M.id}" ${C?"":"disabled"}>${C?"▶ Play":`🔒 LV ${M.requiredLevel}`}</button>
                    </div>
                  </div>
                `}).join("")}
            `}
          ${Zt()}
        </div>
        ${Jt("play")}
      </div>
    `,qt(n,M=>{v(),e.navigate(M)}),n.querySelectorAll("[data-pt]").forEach(M=>M.addEventListener("click",()=>{i=M.getAttribute("data-pt"),m()})),n.querySelector("#btn-check-approval")?.addEventListener("click",async()=>{const M=await Ve.checkPendingApprovalAndJoin();M.ok&&!M.pendingApproval?ae("Approved! Joined room!"):ae(M.message||M.error||"Still waiting for host approval..."),m()}),n.querySelector("#btn-cancel-approval")?.addEventListener("click",()=>{Ve.clearPendingApproval(),m()}),n.querySelectorAll("[data-ffamax]").forEach(M=>M.addEventListener("click",()=>{const T=n.querySelector("#ffa-max");T&&(T.value=M.getAttribute("data-ffamax")||"5")})),n.querySelector("#btn-solo-go")?.addEventListener("click",()=>{v(),e.launchMatch({mode:"solo",title:"SOLO 3D AR DRONE BATTLE"})}),n.querySelectorAll("[data-quick-mode]").forEach(M=>M.addEventListener("click",()=>{const T=M.getAttribute("data-quick-mode"),C=M.getAttribute("data-quick-title")||T.toUpperCase();v(),e.launchMatch({mode:T,title:C,practiceBots:T==="training_ground",bossId:T==="coop_boss_raid"||T==="mech_battles"?"omega_sentinel":T==="alien_invasion"?"plasma_leviathan":T==="special_event"?"cyber_valkyrie":void 0})})),n.querySelectorAll("[data-boss]").forEach(M=>M.addEventListener("click",()=>{const T=M.getAttribute("data-boss");v(),e.launchMatch({mode:"boss_hunt",title:`BOSS HUNT: ${Xr[T].name}`,bossId:T})})),n.querySelectorAll("[data-mis]").forEach(M=>M.addEventListener("click",()=>{const T=Wl.find(C=>C.id===M.getAttribute("data-mis"));T&&(v(),e.launchMatch({mode:"mission",title:T.title,mission:T,bossId:T.bossId}))})),n.querySelector("#form-ffa")?.addEventListener("submit",async M=>{M.preventDefault();const T=Math.max(2,Math.min(24,Number(n.querySelector("#ffa-max").value)||5)),C=await Ve.createRoom({roomName:n.querySelector("#ffa-name").value,gameMode:"ffa",isPrivate:!0,requireHostApproval:n.querySelector("#ffa-approve").checked,botsEnabled:n.querySelector("#ffa-bots").checked,password:n.querySelector("#ffa-pass").value,maxPlayers:T,allowSpectators:!0,transport:n.querySelector("#ffa-net").value,customRules:{scoreLimit:15,timeLimitSec:180,friendlyFire:!1,abilitiesEnabled:!0}});ae(C.ok?`FREE FFA Room ${C.room?.room_code} (Max ${T}P) created!`:C.error||"Error"),m()}),n.querySelector("#form-teams")?.addEventListener("submit",async M=>{M.preventDefault();const T=n.querySelector("#tm-mode").value,C=Number(n.querySelector("#tm-custom-max").value)||void 0,x=await Ve.createRoom({roomName:n.querySelector("#tm-name").value,gameMode:T,isPrivate:!0,requireHostApproval:n.querySelector("#tm-approve").checked,botsEnabled:n.querySelector("#tm-bots").checked,password:n.querySelector("#tm-pass").value,maxPlayers:g(T,C),allowSpectators:!0,transport:n.querySelector("#tm-net").value,customRules:{scoreLimit:20,timeLimitSec:210,friendlyFire:!1,abilitiesEnabled:!0}});ae(x.ok?`FREE Team Room ${x.room?.room_code} created!`:x.error||"Error"),m()}),n.querySelector("#form-join-code")?.addEventListener("submit",async M=>{M.preventDefault(),o=n.querySelector("#j-code").value.trim().toUpperCase();const T=await Ve.joinRoomByCode(o,n.querySelector("#j-pass").value);T.pendingApproval?ae(T.message||"Join request sent — waiting for host approval."):ae(T.ok?"Joined FREE room!":T.error||"Join failed"),m()}),n.querySelector("#btn-lan-scan")?.addEventListener("click",()=>{Ne.startLanDiscovery(),ae("Scanning Wi-Fi LAN...")}),n.querySelectorAll("[data-jlan]").forEach(M=>M.addEventListener("click",()=>{const[T,C,x]=(M.getAttribute("data-jlan")||"").split(":"),_=Ve.joinLanRoom(T,Number(C),x);ae(_.ok?"Connected to LAN!":_.error||"Failed"),m()})),n.querySelector("#form-lan-join")?.addEventListener("submit",M=>{M.preventDefault();const T=Ve.joinLanRoom(n.querySelector("#lj-ip").value,Number(n.querySelector("#lj-port").value),"LAN");ae(T.ok?"Connected to LAN!":T.error||"Failed"),m()})};return m(),v}function uu(n,e){const t=k.getState().notifications;n.innerHTML=`
    <div class="screen">
      ${Kt("Command Notifications")}
      <div class="scroll-body">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12px;color:#94a3b8;">${t.length} notifications</span>
          <button id="btn-mark-read" class="btn btn-sm btn-ghost">Mark All Read</button>
        </div>
        ${t.map(i=>`
          <div class="card ${i.is_read?"":"card-neon"}">
            <div class="row-between"><b>${X(i.title)}</b><span class="pill">${X(i.category.replace(/_/g," "))}</span></div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">${X(i.body)}</div>
          </div>
        `).join("")}
        ${Zt()}
      </div>
      ${Jt("lobby")}
    </div>
  `,qt(n,e.navigate),n.querySelector("#btn-mark-read")?.addEventListener("click",()=>{k.markAllNotificationsRead(),uu(n,e)})}function hu(n,e){const t=Ne.getDeviceCapabilities(),i=Ne.hasCameraPermission();n.innerHTML=`
    <div class="screen">
      ${Kt("AR & Device Compatibility")}
      <div class="scroll-body">
        <div class="card card-neon">
          <div class="card-title"><span>📱 Hardware Diagnostic</span><span class="pill ${t.arCoreSupported?"pill-emerald":"pill-gold"}">${X(t.recommendedArMode.toUpperCase())}</span></div>
          <div style="font-size:13px;color:#e2e8f0;line-height:1.5;margin-bottom:10px;">${X(t.modeExplanation)}</div>
          <div class="row wrap">
            <button id="btn-cam-perm" class="btn btn-primary btn-sm">📷 ${i?"Camera Ready":"Grant Camera Permission"}</button>
            <button id="btn-apply-opt" class="btn btn-emerald btn-sm">Apply Optimal (${t.recommendedGraphics.toUpperCase()} / ${t.recommendedFps} FPS)</button>
          </div>
        </div>
        <div class="card">
          <div class="grid-2">
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${X(t.manufacturer)} ${X(t.model)}</div><div class="stat-lbl">Device</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">Android ${X(t.androidVersion)} (API ${t.sdkInt})</div><div class="stat-lbl">OS (12–16 Target)</div></div>
            <div class="stat-box"><div class="stat-val">${t.totalRamMb} MB</div><div class="stat-lbl">RAM</div></div>
            <div class="stat-box"><div class="stat-val">${t.cpuCores} Cores</div><div class="stat-lbl">CPU</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${t.arCoreSupported?"Supported":"Compat Mode"}</div><div class="stat-lbl">ARCore (${X(t.arCoreStatus)})</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${t.depthSupported?"Confirmed":"Unavailable"}</div><div class="stat-lbl">Depth API</div></div>
          </div>
        </div>
        ${Zt()}
      </div>
      ${Jt("lobby")}
    </div>
  `,qt(n,e.navigate),n.querySelector("#btn-cam-perm")?.addEventListener("click",async()=>{const s=await Ne.requestCameraPermission();ae(s?"Camera granted!":"Camera declined — 3D Practice Arena fallback active."),hu(n,e)}),n.querySelector("#btn-apply-opt")?.addEventListener("click",()=>{k.updateSettings({graphics:t.recommendedGraphics,fpsLimit:t.recommendedFps,batterySaver:t.isLowRamDevice,cameraQuality:t.isLowRamDevice?"low":"medium"}),ae("Optimal hardware preset applied!")})}function fy(n,e,t,i){const s=e.outcome==="win"?"#10b981":e.outcome==="draw"?"#facc15":"#ff2e63",a=Ve.getRoom();n.innerHTML=`
    <div class="screen">
      ${Kt("Match Debrief",!1)}
      <div class="scroll-body">
        <div class="hero-card" style="text-align:center;border-color:${s};">
          <div style="font-size:36px;">${e.outcome==="win"?"🏆":e.outcome==="draw"?"🤝":"💥"}</div>
          <h2 style="margin:6px 0 2px;font-size:26px;color:${s};">${e.outcome.toUpperCase()}</h2>
          <div style="font-size:13px;color:#cbd5e1;">${X(e.config.title)}</div>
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
                ${e.opponents.map(r=>`<div class="row-between" style="padding:5px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                      <b>${X(r.username)}</b>
                      <span class="pill">${X(r.team.toUpperCase())} &bull; K:${r.kills} / D:${r.deaths}</span>
                    </div>`).join("")}
              </div>`:""}
        <div class="row" style="margin-bottom:10px;">
          ${a?`<button id="btn-room-rematch" class="btn btn-emerald" style="flex:1;">🔁 Vote Rematch (Room ${X(a.room_code)})</button>`:'<button id="btn-replay" class="btn btn-primary" style="flex:1;">🔁 Rematch</button>'}
          <button class="btn btn-ghost" data-nav="lobby" style="flex:1;">🏰 Return to Lobby</button>
        </div>
        ${Zt()}
      </div>
    </div>
  `,qt(n,i.navigate),n.querySelector("#btn-replay")?.addEventListener("click",()=>i.launchMatch(e.config)),n.querySelector("#btn-room-rematch")?.addEventListener("click",()=>{Ve.voteRematch(),ae("Rematch vote sent! Returning to Room Lobby..."),i.navigate("play")})}function py(n,e){let t="world",i=!1,s=[],a=[];const r=async()=>{const[l,c]=await Promise.all([k.fetchWorldLeaderboard(),k.fetchPublicSquads()]);i=l.live,s=l.rows,a=c,o()},o=()=>{const l=k.getProfile(),c=new Set(k.getState().friends.filter(h=>h.status==="accepted").map(h=>h.user_id)),u=t==="friends"?s.filter(h=>h.id===l.id||c.has(String(h.id))):t==="country"?s.filter(h=>String(h.country_code||"PK")===l.country_code):s;n.innerHTML=`
      <div class="screen">
        ${Kt("Standing & Leaderboards")}
        <div class="scroll-body">
          <div class="card" style="padding:10px 12px;">
            <div class="row-between">
              <span class="pill ${i?"pill-emerald":"pill-gold"}">${i?"☁️ Live Cloud Rankings":"📱 Local Player Data (Sign in for Live World Rankings)"}</span>
              <span class="pill">${X(l.rank_tier)} • ${l.rank_points} RP</span>
            </div>
          </div>

          <div class="tabs">
            <button class="tab ${t==="world"?"active":""}" data-lt="world">World</button>
            <button class="tab ${t==="friends"?"active":""}" data-lt="friends">Friends</button>
            <button class="tab ${t==="country"?"active":""}" data-lt="country">Country (${X(l.country_code)})</button>
            <button class="tab ${t==="squad"?"active":""}" data-lt="squad">Squads</button>
            <button class="tab ${t==="weekly"?"active":""}" data-lt="weekly">Weekly</button>
            <button class="tab ${t==="seasonal"?"active":""}" data-lt="seasonal">Season 1</button>
          </div>

          <div class="card">
            ${t==="squad"?a.length>0?a.map((h,d)=>`
                    <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                      <div><span class="pill pill-gold">#${d+1}</span> <b style="margin-left:6px;">[${X(h.tag)}] ${X(h.name)}</b><div style="font-size:10px;color:#94a3b8;">Members: ${h.member_count} • Wins: ${h.total_wins}</div></div>
                      <b style="color:#00f0ff;">${h.total_xp} XP</b>
                    </div>
                  `).join(""):'<div class="empty-state">No squads ranked yet. Create a Squad in the Squads hub!</div>':u.length>0?u.map((h,d)=>`
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row">
                      <span class="pill ${d===0?"pill-gold":""}">#${d+1}</span>
                      <span style="font-size:18px;">${Ka(String(h.avatar_id||"cyber_striker"))}</span>
                      <div>
                        <div style="font-weight:800;">${X(h.display_name||h.username)} ${h.squad_tag?`<span style="color:#facc15;font-size:11px;">[${X(h.squad_tag)}]</span>`:""}</div>
                        <div style="font-size:10px;color:#94a3b8;">${X(h.rank_tier)} • LV ${h.level} • ${h.wins}W • ${h.accuracy}% ACC • ${X(h.country_code||"PK")}</div>
                      </div>
                    </div>
                    <b style="color:#00f0ff;">${h.rank_points} RP</b>
                  </div>
                `).join(""):'<div class="empty-state">No players in this ranking filter yet.</div>'}
          </div>
          ${Zt()}
        </div>
        ${Jt("lobby")}
      </div>
    `,qt(n,e.navigate),n.querySelectorAll("[data-lt]").forEach(h=>h.addEventListener("click",()=>{t=h.getAttribute("data-lt"),o()}))};o(),r()}function my(n,e){let t=[];const i=async()=>{t=await k.fetchPublicSquads(),s()},s=()=>{const a=k.getProfile(),r=k.getState().mySquad;n.innerHTML=`
      <div class="screen">
        ${Kt("Squads & Clans")}
        <div class="scroll-body">
          ${r?`
              <div class="card card-neon">
                <div class="row-between">
                  <div>
                    <div style="font-size:18px;font-weight:900;color:#00f0ff;">[${X(r.tag)}] ${X(r.name)}</div>
                    <div style="font-size:11px;color:#94a3b8;">${X(r.description)}</div>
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
            ${t.length>0?t.map(o=>`
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div><b>[${X(o.tag)}] ${X(o.name)}</b><div style="font-size:10px;color:#94a3b8;">${o.total_xp} XP • ${o.total_wins} Wins • ${o.member_count} Members</div></div>
                    ${a.squad_id===o.id?'<span class="pill pill-emerald">Joined</span>':`<button class="btn btn-sm btn-emerald" data-join-sq="${o.id}">Join</button>`}
                  </div>
                `).join(""):'<div class="empty-state">No public squads yet. Be the first to found one!</div>'}
          </div>
          ${Zt()}
        </div>
        ${Jt("lobby")}
      </div>
    `,qt(n,e.navigate),n.querySelector("#form-create-sq")?.addEventListener("submit",async o=>{o.preventDefault();const l=await k.createSquad(n.querySelector("#sq-name").value,n.querySelector("#sq-tag").value,"shield_apex");ae(l.ok?"Squad created!":l.error||"Error"),i()}),n.querySelector("#btn-leave-sq")?.addEventListener("click",async()=>{await k.leaveSquad(),ae("Left squad"),i()}),n.querySelectorAll("[data-join-sq]").forEach(o=>o.addEventListener("click",async()=>{const l=t.find(u=>u.id===o.getAttribute("data-join-sq"));if(!l)return;const c=await k.joinSquad(l);ae(c.ok?`Joined [${l.tag}] ${l.name}!`:c.error||"Error"),i()}))};s(),i()}function gy(n,e){let t="friends",i=[];k.loadFriends().catch(()=>{});const s=()=>{const a=k.getState(),r=a.friends.filter(l=>l.status==="accepted"),o=a.friends.filter(l=>l.status==="pending_incoming");n.innerHTML=`
      <div class="screen">
        ${Kt("Friends & Invites")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="friends"?"active":""}" data-ft="friends">Friends (${r.length})</button>
            <button class="tab ${t==="requests"?"active":""}" data-ft="requests">Requests (${o.length})</button>
            <button class="tab ${t==="search"?"active":""}" data-ft="search">Find Player</button>
          </div>
          ${t==="friends"?r.length>0?r.map(l=>`<div class="card">
                    <div class="row-between">
                      <div><span class="status-dot ${l.online_status==="online"?"dot-online":"dot-offline"}"></span> <b>${X(l.username)}</b> <span style="font-size:11px;color:#94a3b8;">(${X(l.player_code)})</span></div>
                      <span class="pill">${X(l.online_status)}</span>
                    </div>
                    <div class="row wrap" style="margin-top:8px;">
                      <button class="btn btn-sm btn-primary" data-inv="${l.user_id}">⚔️ Invite Match</button>
                      <button class="btn btn-sm btn-ghost" data-rem="${l.friendship_id}">Remove</button>
                      <button class="btn btn-sm btn-danger" data-blk="${l.user_id}:${X(l.username)}">Block & Report</button>
                    </div>
                  </div>`).join(""):'<div class="card empty-state">No friends added yet. Search by username or Player ID (MS-XXXXXX).</div>':t==="requests"?o.length>0?o.map(l=>`<div class="card row-between"><div><b>${X(l.username)}</b> (${X(l.player_code)})</div><div class="row"><button class="btn btn-sm btn-emerald" data-acc="${l.friendship_id}">Accept</button><button class="btn btn-sm btn-danger" data-rej="${l.friendship_id}">Reject</button></div></div>`).join(""):'<div class="card empty-state">No incoming requests.</div>':`<div class="card card-neon">
                  <form id="form-fsearch" class="row">
                    <input class="input" id="fq" placeholder="Username or MS-XXXXXX" style="flex:1;" required />
                    <button type="submit" class="btn btn-primary">Search</button>
                  </form>
                  ${k.isSignedInCloud?"":'<div style="font-size:11px;color:#facc15;margin-top:8px;">Sign in with Google or Email to search & add online friends.</div>'}
                </div>
                ${i.map(l=>`<div class="card row-between"><div><b>${X(l.username)}</b> • ${X(l.player_code)} • LV ${l.level}</div><button class="btn btn-sm btn-emerald" data-add="${l.id}">➕ Add</button></div>`).join("")}`}
          ${Zt()}
        </div>
        ${Jt("lobby")}
      </div>
    `,qt(n,e.navigate),n.querySelectorAll("[data-ft]").forEach(l=>l.addEventListener("click",()=>{t=l.getAttribute("data-ft"),s()})),n.querySelector("#form-fsearch")?.addEventListener("submit",async l=>{l.preventDefault(),i=await k.searchPlayers(n.querySelector("#fq").value),i.length===0&&ae("No players found."),s()}),n.querySelectorAll("[data-add]").forEach(l=>l.addEventListener("click",async()=>{const c=await k.sendFriendRequest(l.getAttribute("data-add")||"");ae(c.ok?"Request sent!":c.error||""),s()})),n.querySelectorAll("[data-acc]").forEach(l=>l.addEventListener("click",async()=>{await k.respondFriendRequest(l.getAttribute("data-acc")||"",!0),s()})),n.querySelectorAll("[data-rej]").forEach(l=>l.addEventListener("click",async()=>{await k.respondFriendRequest(l.getAttribute("data-rej")||"",!1),s()})),n.querySelectorAll("[data-rem]").forEach(l=>l.addEventListener("click",async()=>{await k.removeFriend(l.getAttribute("data-rem")||""),s()})),n.querySelectorAll("[data-inv]").forEach(l=>l.addEventListener("click",async()=>{const c=Ve.getRoom();if(!c){ae("Create a FFA or Team room in PLAY first!"),e.navigate("play");return}const u=await k.sendRoomInvite(c.id,l.getAttribute("data-inv")||"");ae(u.ok?"Match invite sent!":u.error||"")})),n.querySelectorAll("[data-blk]").forEach(l=>l.addEventListener("click",async()=>{const[c,u]=(l.getAttribute("data-blk")||"").split(":");await k.blockPlayer(c),await k.reportPlayer(c,"unsportsmanlike",`Reported ${u}`),ae(`${u} blocked & reported.`),s()}))};s()}function vy(n,e){let t="stats";const i=()=>{const s=k.getProfile(),a=k.getState(),r=k.getActiveLoadout(),o=s.shots_fired>0?(s.shots_hit/s.shots_fired*100).toFixed(1):"0.0",l=(s.kills/Math.max(1,s.deaths)).toFixed(2);n.innerHTML=`
      <div class="screen">
        ${Kt("Commander Profile")}
        <div class="scroll-body">
          <div class="card card-neon">
            <div class="row-between">
              <div class="row">
                <div style="width:52px;height:52px;border-radius:14px;border:2px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:26px;">${Ka(s.avatar_id)}</div>
                <div>
                  <div style="font-weight:900;font-size:17px;">${X(s.display_name)}</div>
                  <div style="font-size:12px;color:#00f0ff;">${X(s.title)} • ${X(s.rank_tier)} (${s.rank_points} RP)</div>
                  <div style="font-size:11px;color:#94a3b8;">ID: <b>${X(s.player_code)}</b> • Squad: <b>${X(s.squad_name||"None")}</b></div>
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
                  <div class="stat-box"><div class="stat-val">${o}%</div><div class="stat-lbl">Accuracy</div></div>
                  <div class="stat-box"><div class="stat-val">${s.kills}</div><div class="stat-lbl">Kills</div></div>
                  <div class="stat-box"><div class="stat-val">${l}</div><div class="stat-lbl">K/D Ratio</div></div>
                  <div class="stat-box"><div class="stat-val">🔥 ${s.best_win_streak}</div><div class="stat-lbl">Best Streak</div></div>
                </div>
                <div class="card">
                  <div class="card-title">🔫 Favourite Active Weapons</div>
                  <div style="font-size:12px;color:#cbd5e1;">Primary: <b>${X(Yt(r.primary).name)}</b> • Secondary: <b>${X(Yt(r.secondary).name)}</b></div>
                </div>
              `:t==="history"?a.matches.length>0?a.matches.map(c=>`<div class="card">
                    <div class="row-between"><b style="color:${c.outcome==="win"?"#10b981":"#ff2e63"};">${c.outcome.toUpperCase()} • ${X(c.game_mode.toUpperCase())}</b><span class="pill">${c.server_validated?"Verified":"Local"}</span></div>
                    <div style="font-size:12px;color:#cbd5e1;margin:5px 0;">K/D: ${c.kills}/${c.deaths} • Acc: ${c.accuracy}% • +${c.xp_earned} XP • +${c.coins_earned}🪙</div>
                    <div class="row-between" style="font-size:10px;color:#94a3b8;"><span>${new Date(c.created_at).toLocaleString()}</span><button class="btn btn-sm btn-ghost" data-rep="${X(c.game_mode)}">🔁 Rematch</button></div>
                  </div>`).join(""):'<div class="card empty-state">No matches played yet.</div>':`<div class="card">
                  <form id="form-ep">
                    <div class="field"><label>Display Name</label><input class="input" id="ep-name" value="${X(s.display_name)}" maxlength="30" required /></div>
                    <div class="grid-2">
                      <div class="field"><label>Country Code</label><input class="input" id="ep-cc" value="${X(s.country_code)}" maxlength="3" /></div>
                      <div class="field"><label>Title</label><select class="select" id="ep-title">${Tf.map(c=>`<option value="${X(c)}" ${s.title===c?"selected":""}>${X(c)}</option>`).join("")}</select></div>
                    </div>
                    <div class="field"><label>Badge</label><select class="select" id="ep-badge">${Rf.map(c=>`<option value="${c.id}" ${s.badge===c.id?"selected":""}>${c.icon} ${X(c.label)}</option>`).join("")}</select></div>
                    <div class="field"><label>Avatar</label><div class="grid-3">${Ad.map(c=>`<button type="button" class="btn btn-sm ${s.avatar_id===c.id?"btn-primary":"btn-ghost"}" data-av="${c.id}">${c.emoji} ${X(c.label.split(" ")[0])}</button>`).join("")}</div></div>
                    <button type="submit" class="btn btn-primary btn-block">Save Profile</button>
                  </form>
                </div>`}
          ${Zt()}
        </div>
        ${Jt("lobby")}
      </div>
    `,qt(n,e.navigate),n.querySelectorAll("[data-pt]").forEach(c=>c.addEventListener("click",()=>{t=c.getAttribute("data-pt"),i()})),n.querySelector("#btn-link-google")?.addEventListener("click",async()=>{const c=await k.signInWithGoogle();ae(c.ok?"Linking Google...":c.error||"")}),n.querySelectorAll("[data-av]").forEach(c=>c.addEventListener("click",async()=>{await k.updateProfile({avatar_id:c.getAttribute("data-av")||"cyber_striker"}),i()})),n.querySelector("#form-ep")?.addEventListener("submit",async c=>{c.preventDefault(),await k.updateProfile({display_name:n.querySelector("#ep-name").value.trim(),country_code:n.querySelector("#ep-cc").value.trim().toUpperCase()||"PK",title:n.querySelector("#ep-title").value,badge:n.querySelector("#ep-badge").value}),ae("Profile updated!"),i()}),n.querySelectorAll("[data-rep]").forEach(c=>c.addEventListener("click",()=>e.launchMatch({mode:c.getAttribute("data-rep")||"solo",title:"Rematch"})))};i()}function _y(n,e){let t="game",i=null;const s=()=>{const a=k.getSettings(),r=k.getProfile(),o=k.getState().blockedIds;n.innerHTML=`
      <div class="screen">
        ${Kt("Settings")}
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
                  Username: <b>@${X(r.username)}</b> &bull; Player ID: <b>${X(r.player_code)}</b><br/>
                  Email: <b>${X(r.email||"Not linked (Offline Guest)")}</b><br/>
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
                <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;">Blocked Players: <b>${o.length}</b></div>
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
                  <div class="field"><label>Camera Quality</label><select class="select" id="g-cam"><option value="low" ${a.cameraQuality==="low"?"selected":""}>Low (480p)</option><option value="medium" ${a.cameraQuality==="medium"?"selected":""}>Medium (540p)</option><option value="high" ${a.cameraQuality==="high"?"selected":""}>High (720p)</option></select></div>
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
                <div class="field"><label>Master Volume (${Math.round(a.masterVolume*100)}%)</label><input type="range" id="g-vol" min="0" max="1" step="0.05" value="${a.masterVolume}" style="width:100%;" /></div>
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
                        Local Wi-Fi IP: <b>${X(i.localIp)}</b> &bull; Device Online: <b>${i.online?"Yes":"No"}</b>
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
          ${Zt()}
        </div>
        ${Jt("lobby")}
      </div>
    `,qt(n,e.navigate),n.querySelectorAll("[data-sc]").forEach(l=>l.addEventListener("click",()=>{t=l.getAttribute("data-sc"),s()})),n.querySelector("#form-link-email")?.addEventListener("submit",async l=>{l.preventDefault();const c=await k.linkGuestWithEmail(n.querySelector("#le-email").value,n.querySelector("#le-pass").value);ae(c.ok?c.message||"Account linked!":c.error||"Error")}),n.querySelector("#btn-set-google")?.addEventListener("click",async()=>{const l=await k.signInWithGoogle();ae(l.ok?"Opening Google...":l.error||"")}),n.querySelector("#form-chpass")?.addEventListener("submit",async l=>{l.preventDefault();const c=await k.updatePassword(n.querySelector("#np-pass").value);ae(c.ok?"Password updated!":c.error||"Error")}),n.querySelector("#form-chemail")?.addEventListener("submit",async l=>{l.preventDefault();const c=await k.updateEmail(n.querySelector("#ne-email").value);ae(c.ok?c.message||"Verification sent!":c.error||"Error")}),n.querySelector("#btn-revoke-all")?.addEventListener("click",async()=>{if(!window.confirm("Sign out of all active devices and revoke all cloud sessions?"))return;const l=await k.revokeAllSessions();ae(l.ok?"All sessions revoked.":l.error||"Error"),e.navigate("auth")}),n.querySelector("#btn-s-logout")?.addEventListener("click",async()=>{await k.signOut(),ae("Logged out."),e.navigate("auth")}),n.querySelector("#btn-s-delete")?.addEventListener("click",async()=>{if(!window.confirm("Delete your Mobeen Strike AR profile & game data permanently?"))return;const l=await k.deleteAccount();ae(l.ok?"Profile deleted.":l.error||"Error"),l.ok&&e.navigate("auth")}),n.querySelectorAll("#g-gfx,#g-fps,#g-tex,#g-shd,#g-fx,#g-cam,#g-orient,#g-hudl,#g-xh,#g-cb,#g-vc,#g-lang,#g-res,#g-csens,#g-asens,#g-adssens,#g-hud,#g-vol,#g-gyro,#g-dynres,#g-vib,#g-rot,#g-lh,#g-batt").forEach(l=>l.addEventListener("change",()=>{const c=k.updateSettings({graphics:n.querySelector("#g-gfx").value,fpsLimit:Number(n.querySelector("#g-fps").value),textureQuality:n.querySelector("#g-tex").value,shadowQuality:n.querySelector("#g-shd").value,effectsQuality:n.querySelector("#g-fx").value,cameraQuality:n.querySelector("#g-cam").value,orientationMode:n.querySelector("#g-orient").value,hudLayout:n.querySelector("#g-hudl").value,crosshairStyle:n.querySelector("#g-xh").value,colorblindMode:n.querySelector("#g-cb").value,voiceChatMode:n.querySelector("#g-vc").value,language:n.querySelector("#g-lang").value,resolutionScale:Number(n.querySelector("#g-res").value),cameraSensitivity:Number(n.querySelector("#g-csens").value),aimSensitivity:Number(n.querySelector("#g-asens").value),adsSensitivity:Number(n.querySelector("#g-adssens").value),hudOpacity:Number(n.querySelector("#g-hud").value),masterVolume:Number(n.querySelector("#g-vol").value),gyroEnabled:n.querySelector("#g-gyro").checked,dynamicResolution:n.querySelector("#g-dynres").checked,hapticsEnabled:n.querySelector("#g-vib").checked,autoRotation:n.querySelector("#g-rot").checked,leftHanded:n.querySelector("#g-lh").checked,batterySaver:n.querySelector("#g-batt").checked});ct.configure(c.masterVolume,c.sfxVolume,c.musicVolume),Ne.setCameraQuality(c.cameraQuality),Ne.setOrientationMode(c.orientationMode),ae("Game settings saved!"),s()})),n.querySelector("#btn-net-diag")?.addEventListener("click",async()=>{ae("Testing cloud & LAN connectivity..."),i=await k.runNetworkDiagnostics(),s()}),n.querySelectorAll("#al-inv,#al-fr,#al-day,#al-mis,#al-sq,#al-ev").forEach(l=>l.addEventListener("change",async()=>{await k.updateProfile({alert_settings:{matchInvites:n.querySelector("#al-inv").checked,friendRequests:n.querySelector("#al-fr").checked,dailyRewards:n.querySelector("#al-day").checked,missionReminders:n.querySelector("#al-mis").checked,squadAlerts:n.querySelector("#al-sq").checked,events:n.querySelector("#al-ev").checked}}),ae("Alert preferences saved!")})),n.querySelector("#saf-parent")?.addEventListener("change",async l=>{await k.updateProfile({privacy_settings:{...r.privacy_settings,safePlayParentalLock:l.target.checked}}),ae("Safety control updated!")}),n.querySelectorAll("#pr-vis,#pr-onl,#pr-fr,#pr-mh").forEach(l=>l.addEventListener("change",async()=>{await k.updateProfile({privacy_settings:{...r.privacy_settings,profileVisibility:n.querySelector("#pr-vis").value,showOnline:n.querySelector("#pr-onl").checked,allowFriendRequests:n.querySelector("#pr-fr").checked,showMatchHistory:n.querySelector("#pr-mh").checked}}),ae("Privacy settings saved!")})),n.querySelector("#btn-clr-cache")?.addEventListener("click",()=>{k.clearAllCache(),ae("Cache cleared."),s()})};s()}const Mt=document.getElementById("app");let St="splash",$s=null,Di=null,Fo=null,Bo=null,wn="",ad=!1;function zo(){$s&&($s.stop(!0),$s=null),Di&&(Di(),Di=null)}const It={navigate(n){zo(),St=n,Ui()},launchMatch(n){zo(),St="battle",$s=ly(Mt,n,async e=>{$s=null,Fo=e,Bo=await k.submitMatchResult({room_id:e.config.room?.id||null,game_mode:e.config.mode,is_multiplayer:!!e.config.room,is_ranked:!!e.config.isRanked,ar_mode:e.ar_mode,duration_seconds:e.duration_seconds,outcome:e.outcome,kills:e.kills,deaths:e.deaths,shots_fired:e.shots_fired,shots_hit:e.shots_hit,precision_hits:e.precision_hits,damage_dealt:e.damage_dealt,mission_id:e.config.mission?.id||null,mission_stars:e.mission_stars,waves_cleared:e.waves_cleared,boss_defeated:e.boss_defeated,opponents:e.opponents}),St="results",Ui()})},refresh(){Ui()}};function yy(){k.isPasswordRecoveryActive?St="reset_password":k.getProfile()?St=wn?"play":"lobby":St="auth",Ui()}function Ui(){switch(zo(),St!=="splash"&&St!=="auth"&&St!=="reset_password"&&!k.getProfile()&&(St="auth"),St){case"splash":Di=cy(Mt,()=>yy());break;case"auth":dy(Mt,It);break;case"reset_password":uy(Mt,It);break;case"lobby":Di=sd(Mt,It);break;case"play":{const n=wn;wn="",Di=hy(Mt,It,n);break}case"army":Di=sy(Mt,It);break;case"factory":Di=ay(Mt,It);break;case"store":ry(Mt,It);break;case"battlepass":oy(Mt,It);break;case"standing":py(Mt,It);break;case"squads":my(Mt,It);break;case"friends":gy(Mt,It);break;case"profile":vy(Mt,It);break;case"settings":_y(Mt,It);break;case"compatibility":hu(Mt,It);break;case"notifications":uu(Mt,It);break;case"results":Fo&&Bo?fy(Mt,Fo,Bo,It):(St="lobby",Di=sd(Mt,It));break}}async function by(){const n=k.getSettings();ct.configure(n.masterVolume,n.sfxVolume,n.musicVolume),Ne.setOrientationMode(n.orientationMode||"auto_rotate");try{const e=new URLSearchParams(window.location.search),t=e.get("join");t&&t.trim().length>=4&&(wn=t.trim().toUpperCase()),(e.get("type")==="recovery"||window.location.hash.includes("type=recovery")||e.get("error_description"))&&await k.handleOAuthCallbackUrl(window.location.href)}catch{}Ne.onRoomInvite(e=>{wn=e.trim().toUpperCase(),ae(`Room Invite received: ${wn}`),k.getProfile()&&(St="play",Ui())}),St=k.isPasswordRecoveryActive?"reset_password":"splash",Ui(),await k.restoreSession(),ad=!0,k.isPasswordRecoveryActive&&St!=="reset_password"&&(St="reset_password",Ui()),k.subscribe(()=>{if(k.isPasswordRecoveryActive&&St!=="reset_password"){St="reset_password",Ui();return}ad&&St==="auth"&&k.getProfile()&&(ae("Signed in successfully!"),St=wn?"play":"lobby",Ui())})}by();export{Cu as g};
