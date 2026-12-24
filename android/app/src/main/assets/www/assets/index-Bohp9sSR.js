var uu=Object.defineProperty;var hu=(s,e,t)=>e in s?uu(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var F=(s,e,t)=>hu(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();class fu{constructor(){F(this,"ctx",null);F(this,"masterVolume",.8);F(this,"sfxVolume",.85);F(this,"musicVolume",.35);F(this,"musicTimer",null);F(this,"musicStep",0)}configure(e,t,i){this.masterVolume=Math.max(0,Math.min(1,e)),this.sfxVolume=Math.max(0,Math.min(1,t)),this.musicVolume=Math.max(0,Math.min(1,i))}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}gain(){return this.masterVolume*this.sfxVolume}playWeaponFire(e){const t=this.ensureContext(),i=this.gain();if(!t||i<=.01)return;const n=t.currentTime,r=t.createOscillator(),a=t.createGain();switch(r.connect(a),a.connect(t.destination),e){case"pistol":r.type="triangle",r.frequency.setValueAtTime(920,n),r.frequency.exponentialRampToValueAtTime(240,n+.09),a.gain.setValueAtTime(.24*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.1),r.start(n),r.stop(n+.11);break;case"rifle":r.type="sawtooth",r.frequency.setValueAtTime(680,n),r.frequency.exponentialRampToValueAtTime(160,n+.12),a.gain.setValueAtTime(.22*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.13),r.start(n),r.stop(n+.14);break;case"smg":r.type="square",r.frequency.setValueAtTime(1150,n),r.frequency.exponentialRampToValueAtTime(380,n+.06),a.gain.setValueAtTime(.15*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.065),r.start(n),r.stop(n+.07);break;case"shotgun":r.type="sawtooth",r.frequency.setValueAtTime(310,n),r.frequency.exponentialRampToValueAtTime(55,n+.22),a.gain.setValueAtTime(.36*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.23),r.start(n),r.stop(n+.24);break;case"sniper":r.type="sine",r.frequency.setValueAtTime(1680,n),r.frequency.exponentialRampToValueAtTime(210,n+.24),a.gain.setValueAtTime(.32*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.26),r.start(n),r.stop(n+.27);break;case"cannon":r.type="sawtooth",r.frequency.setValueAtTime(220,n),r.frequency.exponentialRampToValueAtTime(42,n+.34),a.gain.setValueAtTime(.42*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.36),r.start(n),r.stop(n+.37);break;case"dual":r.type="triangle",r.frequency.setValueAtTime(1080,n),r.frequency.exponentialRampToValueAtTime(320,n+.075),a.gain.setValueAtTime(.2*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),r.start(n),r.stop(n+.09);break}}playHit(e){const t=this.ensureContext(),i=this.gain();if(!t||i<=.01)return;const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.connect(a),a.connect(t.destination),r.type="sine",r.frequency.setValueAtTime(e?1560:980,n),r.frequency.exponentialRampToValueAtTime(e?2200:1220,n+.07),a.gain.setValueAtTime(.22*i,n),a.gain.exponentialRampToValueAtTime(.001,n+.085),r.start(n),r.stop(n+.09)}playKill(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime;[520,780,1040].forEach((n,r)=>{const a=e.createOscillator(),o=e.createGain();a.connect(o),o.connect(e.destination),a.type="triangle",a.frequency.setValueAtTime(n,i+r*.055),o.gain.setValueAtTime(.18*t,i+r*.055),o.gain.exponentialRampToValueAtTime(.001,i+r*.055+.14),a.start(i+r*.055),a.stop(i+r*.055+.15)})}playReload(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type="sine",n.frequency.setValueAtTime(280,i),n.frequency.linearRampToValueAtTime(760,i+.25),r.gain.setValueAtTime(.16*t,i),r.gain.exponentialRampToValueAtTime(.001,i+.28),n.start(i),n.stop(i+.3)}playAbility(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type="sine",n.frequency.setValueAtTime(420,i),n.frequency.exponentialRampToValueAtTime(1280,i+.26),r.gain.setValueAtTime(.24*t,i),r.gain.exponentialRampToValueAtTime(.001,i+.3),n.start(i),n.stop(i+.32)}playDamage(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type="sawtooth",n.frequency.setValueAtTime(160,i),n.frequency.exponentialRampToValueAtTime(70,i+.18),r.gain.setValueAtTime(.28*t,i),r.gain.exponentialRampToValueAtTime(.001,i+.2),n.start(i),n.stop(i+.21)}playUiClick(){const e=this.ensureContext(),t=this.gain();if(!e||t<=.01)return;const i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type="sine",n.frequency.setValueAtTime(720,i),n.frequency.exponentialRampToValueAtTime(980,i+.035),r.gain.setValueAtTime(.09*t,i),r.gain.exponentialRampToValueAtTime(.001,i+.045),n.start(i),n.stop(i+.05)}startAmbientPulse(){if(this.musicTimer!==null)return;const e=[110,130.81,146.83,164.81,146.83,130.81];this.musicTimer=window.setInterval(()=>{const t=this.masterVolume*this.musicVolume;if(t<=.02||!this.ctx||this.ctx.state!=="running")return;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.connect(r),r.connect(this.ctx.destination),n.type="sine",n.frequency.setValueAtTime(e[this.musicStep%e.length],i),r.gain.setValueAtTime(.04*t,i),r.gain.exponentialRampToValueAtTime(5e-4,i+.55),n.start(i),n.stop(i+.58),this.musicStep++},700)}stopAmbientPulse(){this.musicTimer!==null&&(clearInterval(this.musicTimer),this.musicTimer=null)}}const kt=new fu,pu="modulepreload",mu=function(s,e){return new URL(s,e).href},_l={},es=function(e,t,i){let n=Promise.resolve();if(t&&t.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");n=Promise.allSettled(t.map(c=>{if(c=mu(c,i),c in _l)return;_l[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!i)for(let p=a.length-1;p>=0;p--){const _=a[p];if(_.href===c&&(!d||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":pu,d||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),d)return new Promise((p,_)=>{f.addEventListener("load",p),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return n.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},gu=s=>{let e;return s?e=s:typeof fetch>"u"?e=(...t)=>es(async()=>{const{default:i}=await Promise.resolve().then(()=>fs);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)};class Fo extends Error{constructor(e,t="FunctionsError",i){super(e),this.name=t,this.context=i}}class _u extends Fo{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class vu extends Fo{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class yu extends Fo{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var ka;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(ka||(ka={}));var bu=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};class xu{constructor(e,{headers:t={},customFetch:i,region:n=ka.Any}={}){this.url=e,this.headers=t,this.region=n,this.fetch=gu(i)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var i;return bu(this,void 0,void 0,function*(){try{const{headers:n,method:r,body:a}=t;let o={},{region:l}=t;l||(l=this.region),l&&l!=="any"&&(o["x-region"]=l);let c;a&&(n&&!Object.prototype.hasOwnProperty.call(n,"Content-Type")||!n)&&(typeof Blob<"u"&&a instanceof Blob||a instanceof ArrayBuffer?(o["Content-Type"]="application/octet-stream",c=a):typeof a=="string"?(o["Content-Type"]="text/plain",c=a):typeof FormData<"u"&&a instanceof FormData?c=a:(o["Content-Type"]="application/json",c=JSON.stringify(a)));const d=yield this.fetch(`${this.url}/${e}`,{method:r||"POST",headers:Object.assign(Object.assign(Object.assign({},o),this.headers),n),body:c}).catch(p=>{throw new _u(p)}),u=d.headers.get("x-relay-error");if(u&&u==="true")throw new vu(d);if(!d.ok)throw new yu(d);let h=((i=d.headers.get("Content-Type"))!==null&&i!==void 0?i:"text/plain").split(";")[0].trim(),f;return h==="application/json"?f=yield d.json():h==="application/octet-stream"?f=yield d.blob():h==="text/event-stream"?f=d:h==="multipart/form-data"?f=yield d.formData():f=yield d.text(),{data:f,error:null}}catch(n){return{data:null,error:n}}})}}function Su(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}function wu(s){if(s.__esModule)return s;var e=s.default;if(typeof e=="function"){var t=function i(){return this instanceof i?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};t.prototype=e.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(s).forEach(function(i){var n=Object.getOwnPropertyDescriptor(s,i);Object.defineProperty(t,i,n.get?n:{enumerable:!0,get:function(){return s[i]}})}),t}var bt={},Mn={},En={},An={},Tn={},Cn={},Mu=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},ts=Mu();const Eu=ts.fetch,td=ts.fetch.bind(ts),id=ts.Headers,Au=ts.Request,Tu=ts.Response,fs=Object.freeze(Object.defineProperty({__proto__:null,Headers:id,Request:Au,Response:Tu,default:td,fetch:Eu},Symbol.toStringTag,{value:"Module"})),Cu=wu(fs);var js={},vl;function nd(){if(vl)return js;vl=1,Object.defineProperty(js,"__esModule",{value:!0});class s extends Error{constructor(t){super(t.message),this.name="PostgrestError",this.details=t.details,this.hint=t.hint,this.code=t.code}}return js.default=s,js}var yl;function sd(){if(yl)return Cn;yl=1;var s=Cn&&Cn.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(Cn,"__esModule",{value:!0});const e=s(Cu),t=s(nd());class i{constructor(r){this.shouldThrowOnError=!1,this.method=r.method,this.url=r.url,this.headers=r.headers,this.schema=r.schema,this.body=r.body,this.shouldThrowOnError=r.shouldThrowOnError,this.signal=r.signal,this.isMaybeSingle=r.isMaybeSingle,r.fetch?this.fetch=r.fetch:typeof fetch>"u"?this.fetch=e.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(r,a){return this.headers=Object.assign({},this.headers),this.headers[r]=a,this}then(r,a){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),this.method!=="GET"&&this.method!=="HEAD"&&(this.headers["Content-Type"]="application/json");const o=this.fetch;let l=o(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async c=>{var d,u,h;let f=null,p=null,_=null,g=c.status,m=c.statusText;if(c.ok){if(this.method!=="HEAD"){const T=await c.text();T===""||(this.headers.Accept==="text/csv"||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?p=T:p=JSON.parse(T))}const S=(d=this.headers.Prefer)===null||d===void 0?void 0:d.match(/count=(exact|planned|estimated)/),v=(u=c.headers.get("content-range"))===null||u===void 0?void 0:u.split("/");S&&v&&v.length>1&&(_=parseInt(v[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(p)&&(p.length>1?(f={code:"PGRST116",details:`Results contain ${p.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},p=null,_=null,g=406,m="Not Acceptable"):p.length===1?p=p[0]:p=null)}else{const S=await c.text();try{f=JSON.parse(S),Array.isArray(f)&&c.status===404&&(p=[],f=null,g=200,m="OK")}catch{c.status===404&&S===""?(g=204,m="No Content"):f={message:S}}if(f&&this.isMaybeSingle&&(!((h=f?.details)===null||h===void 0)&&h.includes("0 rows"))&&(f=null,g=200,m="OK"),f&&this.shouldThrowOnError)throw new t.default(f)}return{error:f,data:p,count:_,status:g,statusText:m}});return this.shouldThrowOnError||(l=l.catch(c=>{var d,u,h;return{error:{message:`${(d=c?.name)!==null&&d!==void 0?d:"FetchError"}: ${c?.message}`,details:`${(u=c?.stack)!==null&&u!==void 0?u:""}`,hint:"",code:`${(h=c?.code)!==null&&h!==void 0?h:""}`},data:null,count:null,status:0,statusText:""}})),l.then(r,a)}returns(){return this}overrideTypes(){return this}}return Cn.default=i,Cn}var bl;function rd(){if(bl)return Tn;bl=1;var s=Tn&&Tn.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Tn,"__esModule",{value:!0});const e=s(sd());class t extends e.default{select(n){let r=!1;const a=(n??"*").split("").map(o=>/\s/.test(o)&&!r?"":(o==='"'&&(r=!r),o)).join("");return this.url.searchParams.set("select",a),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(n,{ascending:r=!0,nullsFirst:a,foreignTable:o,referencedTable:l=o}={}){const c=l?`${l}.order`:"order",d=this.url.searchParams.get(c);return this.url.searchParams.set(c,`${d?`${d},`:""}${n}.${r?"asc":"desc"}${a===void 0?"":a?".nullsfirst":".nullslast"}`),this}limit(n,{foreignTable:r,referencedTable:a=r}={}){const o=typeof a>"u"?"limit":`${a}.limit`;return this.url.searchParams.set(o,`${n}`),this}range(n,r,{foreignTable:a,referencedTable:o=a}={}){const l=typeof o>"u"?"offset":`${o}.offset`,c=typeof o>"u"?"limit":`${o}.limit`;return this.url.searchParams.set(l,`${n}`),this.url.searchParams.set(c,`${r-n+1}`),this}abortSignal(n){return this.signal=n,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return this.method==="GET"?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:n=!1,verbose:r=!1,settings:a=!1,buffers:o=!1,wal:l=!1,format:c="text"}={}){var d;const u=[n?"analyze":null,r?"verbose":null,a?"settings":null,o?"buffers":null,l?"wal":null].filter(Boolean).join("|"),h=(d=this.headers.Accept)!==null&&d!==void 0?d:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${c}; for="${h}"; options=${u};`,c==="json"?this:this}rollback(){var n;return((n=this.headers.Prefer)!==null&&n!==void 0?n:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}}return Tn.default=t,Tn}var xl;function Bo(){if(xl)return An;xl=1;var s=An&&An.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(An,"__esModule",{value:!0});const e=s(rd());class t extends e.default{eq(n,r){return this.url.searchParams.append(n,`eq.${r}`),this}neq(n,r){return this.url.searchParams.append(n,`neq.${r}`),this}gt(n,r){return this.url.searchParams.append(n,`gt.${r}`),this}gte(n,r){return this.url.searchParams.append(n,`gte.${r}`),this}lt(n,r){return this.url.searchParams.append(n,`lt.${r}`),this}lte(n,r){return this.url.searchParams.append(n,`lte.${r}`),this}like(n,r){return this.url.searchParams.append(n,`like.${r}`),this}likeAllOf(n,r){return this.url.searchParams.append(n,`like(all).{${r.join(",")}}`),this}likeAnyOf(n,r){return this.url.searchParams.append(n,`like(any).{${r.join(",")}}`),this}ilike(n,r){return this.url.searchParams.append(n,`ilike.${r}`),this}ilikeAllOf(n,r){return this.url.searchParams.append(n,`ilike(all).{${r.join(",")}}`),this}ilikeAnyOf(n,r){return this.url.searchParams.append(n,`ilike(any).{${r.join(",")}}`),this}is(n,r){return this.url.searchParams.append(n,`is.${r}`),this}in(n,r){const a=Array.from(new Set(r)).map(o=>typeof o=="string"&&new RegExp("[,()]").test(o)?`"${o}"`:`${o}`).join(",");return this.url.searchParams.append(n,`in.(${a})`),this}contains(n,r){return typeof r=="string"?this.url.searchParams.append(n,`cs.${r}`):Array.isArray(r)?this.url.searchParams.append(n,`cs.{${r.join(",")}}`):this.url.searchParams.append(n,`cs.${JSON.stringify(r)}`),this}containedBy(n,r){return typeof r=="string"?this.url.searchParams.append(n,`cd.${r}`):Array.isArray(r)?this.url.searchParams.append(n,`cd.{${r.join(",")}}`):this.url.searchParams.append(n,`cd.${JSON.stringify(r)}`),this}rangeGt(n,r){return this.url.searchParams.append(n,`sr.${r}`),this}rangeGte(n,r){return this.url.searchParams.append(n,`nxl.${r}`),this}rangeLt(n,r){return this.url.searchParams.append(n,`sl.${r}`),this}rangeLte(n,r){return this.url.searchParams.append(n,`nxr.${r}`),this}rangeAdjacent(n,r){return this.url.searchParams.append(n,`adj.${r}`),this}overlaps(n,r){return typeof r=="string"?this.url.searchParams.append(n,`ov.${r}`):this.url.searchParams.append(n,`ov.{${r.join(",")}}`),this}textSearch(n,r,{config:a,type:o}={}){let l="";o==="plain"?l="pl":o==="phrase"?l="ph":o==="websearch"&&(l="w");const c=a===void 0?"":`(${a})`;return this.url.searchParams.append(n,`${l}fts${c}.${r}`),this}match(n){return Object.entries(n).forEach(([r,a])=>{this.url.searchParams.append(r,`eq.${a}`)}),this}not(n,r,a){return this.url.searchParams.append(n,`not.${r}.${a}`),this}or(n,{foreignTable:r,referencedTable:a=r}={}){const o=a?`${a}.or`:"or";return this.url.searchParams.append(o,`(${n})`),this}filter(n,r,a){return this.url.searchParams.append(n,`${r}.${a}`),this}}return An.default=t,An}var Sl;function ad(){if(Sl)return En;Sl=1;var s=En&&En.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(En,"__esModule",{value:!0});const e=s(Bo());class t{constructor(n,{headers:r={},schema:a,fetch:o}){this.url=n,this.headers=r,this.schema=a,this.fetch=o}select(n,{head:r=!1,count:a}={}){const o=r?"HEAD":"GET";let l=!1;const c=(n??"*").split("").map(d=>/\s/.test(d)&&!l?"":(d==='"'&&(l=!l),d)).join("");return this.url.searchParams.set("select",c),a&&(this.headers.Prefer=`count=${a}`),new e.default({method:o,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(n,{count:r,defaultToNull:a=!0}={}){const o="POST",l=[];if(this.headers.Prefer&&l.push(this.headers.Prefer),r&&l.push(`count=${r}`),a||l.push("missing=default"),this.headers.Prefer=l.join(","),Array.isArray(n)){const c=n.reduce((d,u)=>d.concat(Object.keys(u)),[]);if(c.length>0){const d=[...new Set(c)].map(u=>`"${u}"`);this.url.searchParams.set("columns",d.join(","))}}return new e.default({method:o,url:this.url,headers:this.headers,schema:this.schema,body:n,fetch:this.fetch,allowEmpty:!1})}upsert(n,{onConflict:r,ignoreDuplicates:a=!1,count:o,defaultToNull:l=!0}={}){const c="POST",d=[`resolution=${a?"ignore":"merge"}-duplicates`];if(r!==void 0&&this.url.searchParams.set("on_conflict",r),this.headers.Prefer&&d.push(this.headers.Prefer),o&&d.push(`count=${o}`),l||d.push("missing=default"),this.headers.Prefer=d.join(","),Array.isArray(n)){const u=n.reduce((h,f)=>h.concat(Object.keys(f)),[]);if(u.length>0){const h=[...new Set(u)].map(f=>`"${f}"`);this.url.searchParams.set("columns",h.join(","))}}return new e.default({method:c,url:this.url,headers:this.headers,schema:this.schema,body:n,fetch:this.fetch,allowEmpty:!1})}update(n,{count:r}={}){const a="PATCH",o=[];return this.headers.Prefer&&o.push(this.headers.Prefer),r&&o.push(`count=${r}`),this.headers.Prefer=o.join(","),new e.default({method:a,url:this.url,headers:this.headers,schema:this.schema,body:n,fetch:this.fetch,allowEmpty:!1})}delete({count:n}={}){const r="DELETE",a=[];return n&&a.push(`count=${n}`),this.headers.Prefer&&a.unshift(this.headers.Prefer),this.headers.Prefer=a.join(","),new e.default({method:r,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}}return En.default=t,En}var _s={},vs={},wl;function Ru(){return wl||(wl=1,Object.defineProperty(vs,"__esModule",{value:!0}),vs.version=void 0,vs.version="0.0.0-automated"),vs}var Ml;function Pu(){if(Ml)return _s;Ml=1,Object.defineProperty(_s,"__esModule",{value:!0}),_s.DEFAULT_HEADERS=void 0;const s=Ru();return _s.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${s.version}`},_s}var El;function Lu(){if(El)return Mn;El=1;var s=Mn&&Mn.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(Mn,"__esModule",{value:!0});const e=s(ad()),t=s(Bo()),i=Pu();class n{constructor(a,{headers:o={},schema:l,fetch:c}={}){this.url=a,this.headers=Object.assign(Object.assign({},i.DEFAULT_HEADERS),o),this.schemaName=l,this.fetch=c}from(a){const o=new URL(`${this.url}/${a}`);return new e.default(o,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(a){return new n(this.url,{headers:this.headers,schema:a,fetch:this.fetch})}rpc(a,o={},{head:l=!1,get:c=!1,count:d}={}){let u;const h=new URL(`${this.url}/rpc/${a}`);let f;l||c?(u=l?"HEAD":"GET",Object.entries(o).filter(([_,g])=>g!==void 0).map(([_,g])=>[_,Array.isArray(g)?`{${g.join(",")}}`:`${g}`]).forEach(([_,g])=>{h.searchParams.append(_,g)})):(u="POST",f=o);const p=Object.assign({},this.headers);return d&&(p.Prefer=`count=${d}`),new t.default({method:u,url:h,headers:p,schema:this.schemaName,body:f,fetch:this.fetch,allowEmpty:!1})}}return Mn.default=n,Mn}var Al;function Du(){if(Al)return bt;Al=1;var s=bt&&bt.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(bt,"__esModule",{value:!0}),bt.PostgrestError=bt.PostgrestBuilder=bt.PostgrestTransformBuilder=bt.PostgrestFilterBuilder=bt.PostgrestQueryBuilder=bt.PostgrestClient=void 0;const e=s(Lu());bt.PostgrestClient=e.default;const t=s(ad());bt.PostgrestQueryBuilder=t.default;const i=s(Bo());bt.PostgrestFilterBuilder=i.default;const n=s(rd());bt.PostgrestTransformBuilder=n.default;const r=s(sd());bt.PostgrestBuilder=r.default;const a=s(nd());return bt.PostgrestError=a.default,bt.default={PostgrestClient:e.default,PostgrestQueryBuilder:t.default,PostgrestFilterBuilder:i.default,PostgrestTransformBuilder:n.default,PostgrestBuilder:r.default,PostgrestError:a.default},bt}var Iu=Du();const ku=Su(Iu),{PostgrestClient:Uu,PostgrestQueryBuilder:iy,PostgrestFilterBuilder:ny,PostgrestTransformBuilder:sy,PostgrestBuilder:ry,PostgrestError:ay}=ku,Nu="2.11.2",Ou={"X-Client-Info":`realtime-js/${Nu}`},Fu="1.0.0",od=1e4,Bu=1e3;var Kn;(function(s){s[s.connecting=0]="connecting",s[s.open=1]="open",s[s.closing=2]="closing",s[s.closed=3]="closed"})(Kn||(Kn={}));var Yt;(function(s){s.closed="closed",s.errored="errored",s.joined="joined",s.joining="joining",s.leaving="leaving"})(Yt||(Yt={}));var ci;(function(s){s.close="phx_close",s.error="phx_error",s.join="phx_join",s.reply="phx_reply",s.leave="phx_leave",s.access_token="access_token"})(ci||(ci={}));var Ua;(function(s){s.websocket="websocket"})(Ua||(Ua={}));var fn;(function(s){s.Connecting="connecting",s.Open="open",s.Closing="closing",s.Closed="closed"})(fn||(fn={}));class zu{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{})}_binaryDecode(e){const t=new DataView(e),i=new TextDecoder;return this._decodeBroadcast(e,t,i)}_decodeBroadcast(e,t,i){const n=t.getUint8(1),r=t.getUint8(2);let a=this.HEADER_LENGTH+2;const o=i.decode(e.slice(a,a+n));a=a+n;const l=i.decode(e.slice(a,a+r));a=a+r;const c=JSON.parse(i.decode(e.slice(a,e.byteLength)));return{ref:null,topic:o,event:l,payload:c}}}class ld{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}}var ot;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(ot||(ot={}));const Tl=(s,e,t={})=>{var i;const n=(i=t.skipTypes)!==null&&i!==void 0?i:[];return Object.keys(e).reduce((r,a)=>(r[a]=Hu(a,s,e,n),r),{})},Hu=(s,e,t,i)=>{const n=e.find(o=>o.name===s),r=n?.type,a=t[s];return r&&!i.includes(r)?cd(r,a):Na(a)},cd=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return qu(e,t)}switch(s){case ot.bool:return $u(e);case ot.float4:case ot.float8:case ot.int2:case ot.int4:case ot.int8:case ot.numeric:case ot.oid:return Vu(e);case ot.json:case ot.jsonb:return Gu(e);case ot.timestamp:return Wu(e);case ot.abstime:case ot.date:case ot.daterange:case ot.int4range:case ot.int8range:case ot.money:case ot.reltime:case ot.text:case ot.time:case ot.timestamptz:case ot.timetz:case ot.tsrange:case ot.tstzrange:return Na(e);default:return Na(e)}},Na=s=>s,$u=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},Vu=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},Gu=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch(e){return console.log(`JSON parse error: ${e}`),s}return s},qu=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,i=s[t];if(s[0]==="{"&&i==="}"){let r;const a=s.slice(1,t);try{r=JSON.parse("["+a+"]")}catch{r=a?a.split(","):[]}return r.map(o=>cd(e,o))}return s},Wu=s=>typeof s=="string"?s.replace(" ","T"):s,dd=s=>{let e=s;return e=e.replace(/^ws/i,"http"),e=e.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),e.replace(/\/+$/,"")};class Wr{constructor(e,t,i={},n=od){this.channel=e,this.event=t,this.payload=i,this.timeout=n,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var i;return this._hasReceived(e)&&t((i=this.receivedResp)===null||i===void 0?void 0:i.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);const e=t=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)};this.channel._on(this.refEvent,{},e),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter(i=>i.status===e).forEach(i=>i.callback(t))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}}var Cl;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(Cl||(Cl={}));class Ps{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};const i=t?.events||{state:"presence_state",diff:"presence_diff"};this.channel._on(i.state,{},n=>{const{onJoin:r,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel._joinRef(),this.state=Ps.syncState(this.state,n,r,a),this.pendingDiffs.forEach(l=>{this.state=Ps.syncDiff(this.state,l,r,a)}),this.pendingDiffs=[],o()}),this.channel._on(i.diff,{},n=>{const{onJoin:r,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(n):(this.state=Ps.syncDiff(this.state,n,r,a),o())}),this.onJoin((n,r,a)=>{this.channel._trigger("presence",{event:"join",key:n,currentPresences:r,newPresences:a})}),this.onLeave((n,r,a)=>{this.channel._trigger("presence",{event:"leave",key:n,currentPresences:r,leftPresences:a})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(e,t,i,n){const r=this.cloneDeep(e),a=this.transformState(t),o={},l={};return this.map(r,(c,d)=>{a[c]||(l[c]=d)}),this.map(a,(c,d)=>{const u=r[c];if(u){const h=d.map(g=>g.presence_ref),f=u.map(g=>g.presence_ref),p=d.filter(g=>f.indexOf(g.presence_ref)<0),_=u.filter(g=>h.indexOf(g.presence_ref)<0);p.length>0&&(o[c]=p),_.length>0&&(l[c]=_)}else o[c]=d}),this.syncDiff(r,{joins:o,leaves:l},i,n)}static syncDiff(e,t,i,n){const{joins:r,leaves:a}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return i||(i=()=>{}),n||(n=()=>{}),this.map(r,(o,l)=>{var c;const d=(c=e[o])!==null&&c!==void 0?c:[];if(e[o]=this.cloneDeep(l),d.length>0){const u=e[o].map(f=>f.presence_ref),h=d.filter(f=>u.indexOf(f.presence_ref)<0);e[o].unshift(...h)}i(o,d,l)}),this.map(a,(o,l)=>{let c=e[o];if(!c)return;const d=l.map(u=>u.presence_ref);c=c.filter(u=>d.indexOf(u.presence_ref)<0),e[o]=c,n(o,c,l),c.length===0&&delete e[o]}),e}static map(e,t){return Object.getOwnPropertyNames(e).map(i=>t(i,e[i]))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,i)=>{const n=e[i];return"metas"in n?t[i]=n.metas.map(r=>(r.presence_ref=r.phx_ref,delete r.phx_ref,delete r.phx_ref_prev,r)):t[i]=n,t},{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}}var Rl;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(Rl||(Rl={}));var Pl;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(Pl||(Pl={}));var Pi;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(Pi||(Pi={}));class zo{constructor(e,t={config:{}},i){this.topic=e,this.params=t,this.socket=i,this.bindings={},this.state=Yt.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new Wr(this,ci.join,this.params,this.timeout),this.rejoinTimer=new ld(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=Yt.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(n=>n.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=Yt.closed,this.socket._remove(this)}),this._onError(n=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,n),this.state=Yt.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=Yt.errored,this.rejoinTimer.scheduleTimeout())}),this._on(ci.reply,{},(n,r)=>{this._trigger(this._replyEventName(r),n)}),this.presence=new Ps(this),this.broadcastEndpointURL=dd(this.socket.endPoint)+"/api/broadcast",this.private=this.params.config.private||!1}subscribe(e,t=this.timeout){var i,n;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{const{config:{broadcast:r,presence:a,private:o}}=this.params;this._onError(d=>e?.(Pi.CHANNEL_ERROR,d)),this._onClose(()=>e?.(Pi.CLOSED));const l={},c={broadcast:r,presence:a,postgres_changes:(n=(i=this.bindings.postgres_changes)===null||i===void 0?void 0:i.map(d=>d.filter))!==null&&n!==void 0?n:[],private:o};this.socket.accessTokenValue&&(l.access_token=this.socket.accessTokenValue),this.updateJoinPayload(Object.assign({config:c},l)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",async({postgres_changes:d})=>{var u;if(this.socket.setAuth(),d===void 0){e?.(Pi.SUBSCRIBED);return}else{const h=this.bindings.postgres_changes,f=(u=h?.length)!==null&&u!==void 0?u:0,p=[];for(let _=0;_<f;_++){const g=h[_],{filter:{event:m,schema:M,table:S,filter:v}}=g,T=d&&d[_];if(T&&T.event===m&&T.schema===M&&T.table===S&&T.filter===v)p.push(Object.assign(Object.assign({},g),{id:T.id}));else{this.unsubscribe(),e?.(Pi.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=p,e&&e(Pi.SUBSCRIBED);return}}).receive("error",d=>{e?.(Pi.CHANNEL_ERROR,new Error(JSON.stringify(Object.values(d).join(", ")||"error")))}).receive("timeout",()=>{e?.(Pi.TIMED_OUT)})}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,i){return this._on(e,t,i)}async send(e,t={}){var i,n;if(!this._canPush()&&e.type==="broadcast"){const{event:r,payload:a}=e,l={method:"POST",headers:{Authorization:this.socket.accessTokenValue?`Bearer ${this.socket.accessTokenValue}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:r,payload:a,private:this.private}]})};try{const c=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(i=t.timeout)!==null&&i!==void 0?i:this.timeout);return await((n=c.body)===null||n===void 0?void 0:n.cancel()),c.ok?"ok":"error"}catch(c){return c.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var a,o,l;const c=this._push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((l=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||l===void 0)&&l.ack)&&r("ok"),c.receive("ok",()=>r("ok")),c.receive("error",()=>r("error")),c.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=Yt.leaving;const t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(ci.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise(i=>{const n=new Wr(this,ci.leave,{},e);n.receive("ok",()=>{t(),i("ok")}).receive("timeout",()=>{t(),i("timed out")}).receive("error",()=>{i("error")}),n.send(),this._canPush()||n.trigger("ok",{})})}async _fetchWithTimeout(e,t,i){const n=new AbortController,r=setTimeout(()=>n.abort(),i),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:n.signal}));return clearTimeout(r),a}_push(e,t,i=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let n=new Wr(this,e,t,i);return this._canPush()?n.send():(n.startTimeout(),this.pushBuffer.push(n)),n}_onMessage(e,t,i){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,i){var n,r;const a=e.toLocaleLowerCase(),{close:o,error:l,leave:c,join:d}=ci;if(i&&[o,l,c,d].indexOf(a)>=0&&i!==this._joinRef())return;let h=this._onMessage(a,t,i);if(t&&!h)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(a)?(n=this.bindings.postgres_changes)===null||n===void 0||n.filter(f=>{var p,_,g;return((p=f.filter)===null||p===void 0?void 0:p.event)==="*"||((g=(_=f.filter)===null||_===void 0?void 0:_.event)===null||g===void 0?void 0:g.toLocaleLowerCase())===a}).map(f=>f.callback(h,i)):(r=this.bindings[a])===null||r===void 0||r.filter(f=>{var p,_,g,m,M,S;if(["broadcast","presence","postgres_changes"].includes(a))if("id"in f){const v=f.id,T=(p=f.filter)===null||p===void 0?void 0:p.event;return v&&((_=t.ids)===null||_===void 0?void 0:_.includes(v))&&(T==="*"||T?.toLocaleLowerCase()===((g=t.data)===null||g===void 0?void 0:g.type.toLocaleLowerCase()))}else{const v=(M=(m=f?.filter)===null||m===void 0?void 0:m.event)===null||M===void 0?void 0:M.toLocaleLowerCase();return v==="*"||v===((S=t?.event)===null||S===void 0?void 0:S.toLocaleLowerCase())}else return f.type.toLocaleLowerCase()===a}).map(f=>{if(typeof h=="object"&&"ids"in h){const p=h.data,{schema:_,table:g,commit_timestamp:m,type:M,errors:S}=p;h=Object.assign(Object.assign({},{schema:_,table:g,commit_timestamp:m,eventType:M,new:{},old:{},errors:S}),this._getPayloadRecords(p))}f.callback(h,i)})}_isClosed(){return this.state===Yt.closed}_isJoined(){return this.state===Yt.joined}_isJoining(){return this.state===Yt.joining}_isLeaving(){return this.state===Yt.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,i){const n=e.toLocaleLowerCase(),r={type:n,filter:t,callback:i};return this.bindings[n]?this.bindings[n].push(r):this.bindings[n]=[r],this}_off(e,t){const i=e.toLocaleLowerCase();return this.bindings[i]=this.bindings[i].filter(n=>{var r;return!(((r=n.type)===null||r===void 0?void 0:r.toLocaleLowerCase())===i&&zo.isEqual(n.filter,t))}),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const i in e)if(e[i]!==t[i])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(ci.close,{},e)}_onError(e){this._on(ci.error,{},t=>e(t))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=Yt.joining,this.joinPush.resend(e))}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=Tl(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=Tl(e.columns,e.old_record)),t}}const ju=()=>{},Xu=typeof WebSocket<"u",Yu=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class Ku{constructor(e,t){var i;this.accessTokenValue=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=Ou,this.params={},this.timeout=od,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=ju,this.conn=null,this.sendBuffer=[],this.serializer=new zu,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.accessToken=null,this._resolveFetch=r=>{let a;return r?a=r:typeof fetch>"u"?a=(...o)=>es(async()=>{const{default:l}=await Promise.resolve().then(()=>fs);return{default:l}},void 0,import.meta.url).then(({default:l})=>l(...o)):a=fetch,(...o)=>a(...o)},this.endPoint=`${e}/${Ua.websocket}`,this.httpEndpoint=dd(e),t?.transport?this.transport=t.transport:this.transport=null,t?.params&&(this.params=t.params),t?.headers&&(this.headers=Object.assign(Object.assign({},this.headers),t.headers)),t?.timeout&&(this.timeout=t.timeout),t?.logger&&(this.logger=t.logger),t?.heartbeatIntervalMs&&(this.heartbeatIntervalMs=t.heartbeatIntervalMs);const n=(i=t?.params)===null||i===void 0?void 0:i.apikey;if(n&&(this.accessTokenValue=n,this.apiKey=n),this.reconnectAfterMs=t?.reconnectAfterMs?t.reconnectAfterMs:r=>[1e3,2e3,5e3,1e4][r-1]||1e4,this.encode=t?.encode?t.encode:(r,a)=>a(JSON.stringify(r)),this.decode=t?.decode?t.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new ld(async()=>{this.disconnect(),this.connect()},this.reconnectAfterMs),this.fetch=this._resolveFetch(t?.fetch),t?.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.worker=t?.worker||!1,this.workerUrl=t?.workerUrl}this.accessToken=t?.accessToken||null}connect(){if(!this.conn){if(this.transport){this.conn=new this.transport(this.endpointURL(),void 0,{headers:this.headers});return}if(Xu){this.conn=new WebSocket(this.endpointURL()),this.setupConnection();return}this.conn=new Ju(this.endpointURL(),void 0,{close:()=>{this.conn=null}}),es(async()=>{const{default:e}=await import("./browser-oxV_V3dQ.js").then(t=>t.b);return{default:e}},[],import.meta.url).then(({default:e})=>{this.conn=new e(this.endpointURL(),void 0,{headers:this.headers}),this.setupConnection()})}}endpointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:Fu}))}disconnect(e,t){this.conn&&(this.conn.onclose=function(){},e?this.conn.close(e,t??""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){const e=await Promise.all(this.channels.map(t=>t.unsubscribe()));return this.disconnect(),e}log(e,t,i){this.logger(e,t,i)}connectionState(){switch(this.conn&&this.conn.readyState){case Kn.connecting:return fn.Connecting;case Kn.open:return fn.Open;case Kn.closing:return fn.Closing;default:return fn.Closed}}isConnected(){return this.connectionState()===fn.Open}channel(e,t={config:{}}){const i=new zo(`realtime:${e}`,t,this);return this.channels.push(i),i}push(e){const{topic:t,event:i,payload:n,ref:r}=e,a=()=>{this.encode(e,o=>{var l;(l=this.conn)===null||l===void 0||l.send(o)})};this.log("push",`${t} ${i} (${r})`,n),this.isConnected()?a():this.sendBuffer.push(a)}async setAuth(e=null){let t=e||this.accessToken&&await this.accessToken()||this.accessTokenValue;if(t){let i=null;try{i=JSON.parse(atob(t.split(".")[1]))}catch{}if(i&&i.exp&&!(Math.floor(Date.now()/1e3)-i.exp<0))return this.log("auth",`InvalidJWTToken: Invalid value for JWT claim "exp" with value ${i.exp}`),Promise.reject(`InvalidJWTToken: Invalid value for JWT claim "exp" with value ${i.exp}`);this.accessTokenValue=t,this.channels.forEach(n=>{t&&n.updateJoinPayload({access_token:t}),n.joinedOnce&&n._isJoined()&&n._push(ci.access_token,{access_token:t})})}}async sendHeartbeat(){var e;if(this.isConnected()){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),(e=this.conn)===null||e===void 0||e.close(Bu,"hearbeat timeout");return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth()}}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find(i=>i.topic===e&&(i._isJoined()||i._isJoining()));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter(t=>t._joinRef()!==e._joinRef())}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_onConnMessage(e){this.decode(e.data,t=>{let{topic:i,event:n,payload:r,ref:a}=t;a&&a===this.pendingHeartbeatRef&&(this.pendingHeartbeatRef=null),this.log("receive",`${r.status||""} ${i} ${n} ${a&&"("+a+")"||""}`,r),this.channels.filter(o=>o._isMember(i)).forEach(o=>o._trigger(n,r,a)),this.stateChangeCallbacks.message.forEach(o=>o(t))})}async _onConnOpen(){if(this.log("transport",`connected to ${this.endpointURL()}`),this.flushSendBuffer(),this.reconnectTimer.reset(),!this.worker)this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this.sendHeartbeat(),this.heartbeatIntervalMs);else{this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this.workerRef.terminate()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}this.stateChangeCallbacks.open.forEach(e=>e())}_onConnClose(e){this.log("transport","close",e),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach(t=>t(e))}_onConnError(e){this.log("transport",e.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach(t=>t(e))}_triggerChanError(){this.channels.forEach(e=>e._trigger(ci.error))}_appendParams(e,t){if(Object.keys(t).length===0)return e;const i=e.match(/\?/)?"&":"?",n=new URLSearchParams(t);return`${e}${i}${n}`}_workerObjectUrl(e){let t;if(e)t=e;else{const i=new Blob([Yu],{type:"application/javascript"});t=URL.createObjectURL(i)}return t}}class Ju{constructor(e,t,i){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=Kn.connecting,this.send=()=>{},this.url=null,this.url=e,this.close=i.close}}class Ho extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}}function wt(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}class Zu extends Ho{constructor(e,t){super(e),this.name="StorageApiError",this.status=t}toJSON(){return{name:this.name,message:this.message,status:this.status}}}class Oa extends Ho{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}}var Qu=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};const ud=s=>{let e;return s?e=s:typeof fetch>"u"?e=(...t)=>es(async()=>{const{default:i}=await Promise.resolve().then(()=>fs);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)},eh=()=>Qu(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield es(()=>Promise.resolve().then(()=>fs),void 0,import.meta.url)).Response:Response}),Fa=s=>{if(Array.isArray(s))return s.map(t=>Fa(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,i])=>{const n=t.replace(/([-_][a-z])/gi,r=>r.toUpperCase().replace(/[-_]/g,""));e[n]=Fa(i)}),e};var xn=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};const jr=s=>s.msg||s.message||s.error_description||s.error||JSON.stringify(s),th=(s,e,t)=>xn(void 0,void 0,void 0,function*(){const i=yield eh();s instanceof i&&!t?.noResolveJson?s.json().then(n=>{e(new Zu(jr(n),s.status||500))}).catch(n=>{e(new Oa(jr(n),n))}):e(new Oa(jr(s),s))}),ih=(s,e,t,i)=>{const n={method:s,headers:e?.headers||{}};return s==="GET"?n:(n.headers=Object.assign({"Content-Type":"application/json"},e?.headers),i&&(n.body=JSON.stringify(i)),Object.assign(Object.assign({},n),t))};function Bs(s,e,t,i,n,r){return xn(this,void 0,void 0,function*(){return new Promise((a,o)=>{s(t,ih(e,i,n,r)).then(l=>{if(!l.ok)throw l;return i?.noResolveJson?l:l.json()}).then(l=>a(l)).catch(l=>th(l,o,i))})})}function Rr(s,e,t,i){return xn(this,void 0,void 0,function*(){return Bs(s,"GET",e,t,i)})}function qi(s,e,t,i,n){return xn(this,void 0,void 0,function*(){return Bs(s,"POST",e,i,n,t)})}function nh(s,e,t,i,n){return xn(this,void 0,void 0,function*(){return Bs(s,"PUT",e,i,n,t)})}function sh(s,e,t,i){return xn(this,void 0,void 0,function*(){return Bs(s,"HEAD",e,Object.assign(Object.assign({},t),{noResolveJson:!0}),i)})}function hd(s,e,t,i,n){return xn(this,void 0,void 0,function*(){return Bs(s,"DELETE",e,i,n,t)})}var zt=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};const rh={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Ll={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};class ah{constructor(e,t={},i,n){this.url=e,this.headers=t,this.bucketId=i,this.fetch=ud(n)}uploadOrUpdate(e,t,i,n){return zt(this,void 0,void 0,function*(){try{let r;const a=Object.assign(Object.assign({},Ll),n);let o=Object.assign(Object.assign({},this.headers),e==="POST"&&{"x-upsert":String(a.upsert)});const l=a.metadata;typeof Blob<"u"&&i instanceof Blob?(r=new FormData,r.append("cacheControl",a.cacheControl),l&&r.append("metadata",this.encodeMetadata(l)),r.append("",i)):typeof FormData<"u"&&i instanceof FormData?(r=i,r.append("cacheControl",a.cacheControl),l&&r.append("metadata",this.encodeMetadata(l))):(r=i,o["cache-control"]=`max-age=${a.cacheControl}`,o["content-type"]=a.contentType,l&&(o["x-metadata"]=this.toBase64(this.encodeMetadata(l)))),n?.headers&&(o=Object.assign(Object.assign({},o),n.headers));const c=this._removeEmptyFolders(t),d=this._getFinalPath(c),u=yield this.fetch(`${this.url}/object/${d}`,Object.assign({method:e,body:r,headers:o},a?.duplex?{duplex:a.duplex}:{})),h=yield u.json();return u.ok?{data:{path:c,id:h.Id,fullPath:h.Key},error:null}:{data:null,error:h}}catch(r){if(wt(r))return{data:null,error:r};throw r}})}upload(e,t,i){return zt(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",e,t,i)})}uploadToSignedUrl(e,t,i,n){return zt(this,void 0,void 0,function*(){const r=this._removeEmptyFolders(e),a=this._getFinalPath(r),o=new URL(this.url+`/object/upload/sign/${a}`);o.searchParams.set("token",t);try{let l;const c=Object.assign({upsert:Ll.upsert},n),d=Object.assign(Object.assign({},this.headers),{"x-upsert":String(c.upsert)});typeof Blob<"u"&&i instanceof Blob?(l=new FormData,l.append("cacheControl",c.cacheControl),l.append("",i)):typeof FormData<"u"&&i instanceof FormData?(l=i,l.append("cacheControl",c.cacheControl)):(l=i,d["cache-control"]=`max-age=${c.cacheControl}`,d["content-type"]=c.contentType);const u=yield this.fetch(o.toString(),{method:"PUT",body:l,headers:d}),h=yield u.json();return u.ok?{data:{path:r,fullPath:h.Key},error:null}:{data:null,error:h}}catch(l){if(wt(l))return{data:null,error:l};throw l}})}createSignedUploadUrl(e,t){return zt(this,void 0,void 0,function*(){try{let i=this._getFinalPath(e);const n=Object.assign({},this.headers);t?.upsert&&(n["x-upsert"]="true");const r=yield qi(this.fetch,`${this.url}/object/upload/sign/${i}`,{},{headers:n}),a=new URL(this.url+r.url),o=a.searchParams.get("token");if(!o)throw new Ho("No token returned by API");return{data:{signedUrl:a.toString(),path:e,token:o},error:null}}catch(i){if(wt(i))return{data:null,error:i};throw i}})}update(e,t,i){return zt(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",e,t,i)})}move(e,t,i){return zt(this,void 0,void 0,function*(){try{return{data:yield qi(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i?.destinationBucket},{headers:this.headers}),error:null}}catch(n){if(wt(n))return{data:null,error:n};throw n}})}copy(e,t,i){return zt(this,void 0,void 0,function*(){try{return{data:{path:(yield qi(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:i?.destinationBucket},{headers:this.headers})).Key},error:null}}catch(n){if(wt(n))return{data:null,error:n};throw n}})}createSignedUrl(e,t,i){return zt(this,void 0,void 0,function*(){try{let n=this._getFinalPath(e),r=yield qi(this.fetch,`${this.url}/object/sign/${n}`,Object.assign({expiresIn:t},i?.transform?{transform:i.transform}:{}),{headers:this.headers});const a=i?.download?`&download=${i.download===!0?"":i.download}`:"";return r={signedUrl:encodeURI(`${this.url}${r.signedURL}${a}`)},{data:r,error:null}}catch(n){if(wt(n))return{data:null,error:n};throw n}})}createSignedUrls(e,t,i){return zt(this,void 0,void 0,function*(){try{const n=yield qi(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),r=i?.download?`&download=${i.download===!0?"":i.download}`:"";return{data:n.map(a=>Object.assign(Object.assign({},a),{signedUrl:a.signedURL?encodeURI(`${this.url}${a.signedURL}${r}`):null})),error:null}}catch(n){if(wt(n))return{data:null,error:n};throw n}})}download(e,t){return zt(this,void 0,void 0,function*(){const n=typeof t?.transform<"u"?"render/image/authenticated":"object",r=this.transformOptsToQueryString(t?.transform||{}),a=r?`?${r}`:"";try{const o=this._getFinalPath(e);return{data:yield(yield Rr(this.fetch,`${this.url}/${n}/${o}${a}`,{headers:this.headers,noResolveJson:!0})).blob(),error:null}}catch(o){if(wt(o))return{data:null,error:o};throw o}})}info(e){return zt(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{const i=yield Rr(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:Fa(i),error:null}}catch(i){if(wt(i))return{data:null,error:i};throw i}})}exists(e){return zt(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{return yield sh(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(i){if(wt(i)&&i instanceof Oa){const n=i.originalError;if([400,404].includes(n?.status))return{data:!1,error:i}}throw i}})}getPublicUrl(e,t){const i=this._getFinalPath(e),n=[],r=t?.download?`download=${t.download===!0?"":t.download}`:"";r!==""&&n.push(r);const o=typeof t?.transform<"u"?"render/image":"object",l=this.transformOptsToQueryString(t?.transform||{});l!==""&&n.push(l);let c=n.join("&");return c!==""&&(c=`?${c}`),{data:{publicUrl:encodeURI(`${this.url}/${o}/public/${i}${c}`)}}}remove(e){return zt(this,void 0,void 0,function*(){try{return{data:yield hd(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(t){if(wt(t))return{data:null,error:t};throw t}})}list(e,t,i){return zt(this,void 0,void 0,function*(){try{const n=Object.assign(Object.assign(Object.assign({},rh),t),{prefix:e||""});return{data:yield qi(this.fetch,`${this.url}/object/list/${this.bucketId}`,n,{headers:this.headers},i),error:null}}catch(n){if(wt(n))return{data:null,error:n};throw n}})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){const t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}}const oh="2.7.1",lh={"X-Client-Info":`storage-js/${oh}`};var Rn=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};class ch{constructor(e,t={},i){this.url=e,this.headers=Object.assign(Object.assign({},lh),t),this.fetch=ud(i)}listBuckets(){return Rn(this,void 0,void 0,function*(){try{return{data:yield Rr(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(wt(e))return{data:null,error:e};throw e}})}getBucket(e){return Rn(this,void 0,void 0,function*(){try{return{data:yield Rr(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(t){if(wt(t))return{data:null,error:t};throw t}})}createBucket(e,t={public:!1}){return Rn(this,void 0,void 0,function*(){try{return{data:yield qi(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(i){if(wt(i))return{data:null,error:i};throw i}})}updateBucket(e,t){return Rn(this,void 0,void 0,function*(){try{return{data:yield nh(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(i){if(wt(i))return{data:null,error:i};throw i}})}emptyBucket(e){return Rn(this,void 0,void 0,function*(){try{return{data:yield qi(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(t){if(wt(t))return{data:null,error:t};throw t}})}deleteBucket(e){return Rn(this,void 0,void 0,function*(){try{return{data:yield hd(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(t){if(wt(t))return{data:null,error:t};throw t}})}}class dh extends ch{constructor(e,t={},i){super(e,t,i)}from(e){return new ah(this.url,this.headers,e,this.fetch)}}const uh="2.49.4";let Ts="";typeof Deno<"u"?Ts="deno":typeof document<"u"?Ts="web":typeof navigator<"u"&&navigator.product==="ReactNative"?Ts="react-native":Ts="node";const hh={"X-Client-Info":`supabase-js-${Ts}/${uh}`},fh={headers:hh},ph={schema:"public"},mh={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},gh={};var _h=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};const vh=s=>{let e;return s?e=s:typeof fetch>"u"?e=td:e=fetch,(...t)=>e(...t)},yh=()=>typeof Headers>"u"?id:Headers,bh=(s,e,t)=>{const i=vh(t),n=yh();return(r,a)=>_h(void 0,void 0,void 0,function*(){var o;const l=(o=yield e())!==null&&o!==void 0?o:s;let c=new n(a?.headers);return c.has("apikey")||c.set("apikey",s),c.has("Authorization")||c.set("Authorization",`Bearer ${l}`),i(r,Object.assign(Object.assign({},a),{headers:c}))})};var xh=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};function Sh(s){return s.replace(/\/$/,"")}function wh(s,e){const{db:t,auth:i,realtime:n,global:r}=s,{db:a,auth:o,realtime:l,global:c}=e,d={db:Object.assign(Object.assign({},a),t),auth:Object.assign(Object.assign({},o),i),realtime:Object.assign(Object.assign({},l),n),global:Object.assign(Object.assign({},c),r),accessToken:()=>xh(this,void 0,void 0,function*(){return""})};return s.accessToken?d.accessToken=s.accessToken:delete d.accessToken,d}const fd="2.69.1",Wn=30*1e3,Ba=3,Xr=Ba*Wn,Mh="http://localhost:9999",Eh="supabase.auth.token",Ah={"X-Client-Info":`gotrue-js/${fd}`},za="X-Supabase-Api-Version",pd={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},Th=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Ch=6e5;class $o extends Error{constructor(e,t,i){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=i}}function Ue(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class Rh extends $o{constructor(e,t,i){super(e,t,i),this.name="AuthApiError",this.status=t,this.code=i}}function Ph(s){return Ue(s)&&s.name==="AuthApiError"}class md extends $o{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class Qi extends $o{constructor(e,t,i,n){super(e,i,n),this.name=t,this.status=i}}class Vi extends Qi{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function Lh(s){return Ue(s)&&s.name==="AuthSessionMissingError"}class Yr extends Qi{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class Xs extends Qi{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class Ys extends Qi{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}function Dh(s){return Ue(s)&&s.name==="AuthImplicitGrantRedirectError"}class Dl extends Qi{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class Ha extends Qi{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function Kr(s){return Ue(s)&&s.name==="AuthRetryableFetchError"}class Il extends Qi{constructor(e,t,i){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=i}}class Ls extends Qi{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const kl="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),Ul=` 	
\r=`.split(""),Ih=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<Ul.length;e+=1)s[Ul[e].charCodeAt(0)]=-2;for(let e=0;e<kl.length;e+=1)s[kl[e].charCodeAt(0)]=e;return s})();function gd(s,e,t){const i=Ih[s];if(i>-1)for(e.queue=e.queue<<6|i,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(i===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function Nl(s){const e=[],t=a=>{e.push(String.fromCodePoint(a))},i={utf8seq:0,codepoint:0},n={queue:0,queuedBits:0},r=a=>{Nh(a,i,t)};for(let a=0;a<s.length;a+=1)gd(s.charCodeAt(a),n,r);return e.join("")}function kh(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function Uh(s,e){for(let t=0;t<s.length;t+=1){let i=s.charCodeAt(t);if(i>55295&&i<=56319){const n=(i-55296)*1024&65535;i=(s.charCodeAt(t+1)-56320&65535|n)+65536,t+=1}kh(i,e)}}function Nh(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let i=1;i<6;i+=1)if(!(s>>7-i&1)){e.utf8seq=i;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function Oh(s){const e=[],t={queue:0,queuedBits:0},i=n=>{e.push(n)};for(let n=0;n<s.length;n+=1)gd(s.charCodeAt(n),t,i);return new Uint8Array(e)}function Fh(s){const e=[];return Uh(s,t=>e.push(t)),new Uint8Array(e)}function Bh(s){return Math.round(Date.now()/1e3)+s}function zh(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(s){const e=Math.random()*16|0;return(s=="x"?e:e&3|8).toString(16)})}const gi=()=>typeof window<"u"&&typeof document<"u",nn={tested:!1,writable:!1},Ds=()=>{if(!gi())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(nn.tested)return nn.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),nn.tested=!0,nn.writable=!0}catch{nn.tested=!0,nn.writable=!1}return nn.writable};function Hh(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((n,r)=>{e[r]=n})}catch{}return t.searchParams.forEach((i,n)=>{e[n]=i}),e}const _d=s=>{let e;return s?e=s:typeof fetch>"u"?e=(...t)=>es(async()=>{const{default:i}=await Promise.resolve().then(()=>fs);return{default:i}},void 0,import.meta.url).then(({default:i})=>i(...t)):e=fetch,(...t)=>e(...t)},$h=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",vd=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},Ks=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return t}},Js=async(s,e)=>{await s.removeItem(e)};class Or{constructor(){this.promise=new Or.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}Or.promiseConstructor=Promise;function Jr(s){const e=s.split(".");if(e.length!==3)throw new Ls("Invalid JWT structure");for(let i=0;i<e.length;i++)if(!Th.test(e[i]))throw new Ls("JWT not in base64url format");return{header:JSON.parse(Nl(e[0])),payload:JSON.parse(Nl(e[1])),signature:Oh(e[2]),raw:{header:e[0],payload:e[1]}}}async function Vh(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function Gh(s,e){return new Promise((i,n)=>{(async()=>{for(let r=0;r<1/0;r++)try{const a=await s(r);if(!e(r,null,a)){i(a);return}}catch(a){if(!e(r,a)){n(a);return}}})()})}function qh(s){return("0"+s.toString(16)).substr(-2)}function Wh(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",i=t.length;let n="";for(let r=0;r<56;r++)n+=t.charAt(Math.floor(Math.random()*i));return n}return crypto.getRandomValues(e),Array.from(e,qh).join("")}async function jh(s){const t=new TextEncoder().encode(s),i=await crypto.subtle.digest("SHA-256",t),n=new Uint8Array(i);return Array.from(n).map(r=>String.fromCharCode(r)).join("")}async function Xh(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await jh(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function Pn(s,e,t=!1){const i=Wh();let n=i;t&&(n+="/PASSWORD_RECOVERY"),await vd(s,`${e}-code-verifier`,n);const r=await Xh(i);return[r,i===r?"plain":"s256"]}const Yh=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function Kh(s){const e=s.headers.get(za);if(!e||!e.match(Yh))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function Jh(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function Zh(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}var Qh=function(s,e){var t={};for(var i in s)Object.prototype.hasOwnProperty.call(s,i)&&e.indexOf(i)<0&&(t[i]=s[i]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,i=Object.getOwnPropertySymbols(s);n<i.length;n++)e.indexOf(i[n])<0&&Object.prototype.propertyIsEnumerable.call(s,i[n])&&(t[i[n]]=s[i[n]]);return t};const dn=s=>s.msg||s.message||s.error_description||s.error||JSON.stringify(s),ef=[502,503,504];async function Ol(s){var e;if(!$h(s))throw new Ha(dn(s),0);if(ef.includes(s.status))throw new Ha(dn(s),s.status);let t;try{t=await s.json()}catch(r){throw new md(dn(r),r)}let i;const n=Kh(s);if(n&&n.getTime()>=pd["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?i=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(i=t.error_code),i){if(i==="weak_password")throw new Il(dn(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(i==="session_not_found")throw new Vi}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((r,a)=>r&&typeof a=="string",!0))throw new Il(dn(t),s.status,t.weak_password.reasons);throw new Rh(dn(t),s.status||500,i)}const tf=(s,e,t,i)=>{const n={method:s,headers:e?.headers||{}};return s==="GET"?n:(n.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),n.body=JSON.stringify(i),Object.assign(Object.assign({},n),t))};async function $e(s,e,t,i){var n;const r=Object.assign({},i?.headers);r[za]||(r[za]=pd["2024-01-01"].name),i?.jwt&&(r.Authorization=`Bearer ${i.jwt}`);const a=(n=i?.query)!==null&&n!==void 0?n:{};i?.redirectTo&&(a.redirect_to=i.redirectTo);const o=Object.keys(a).length?"?"+new URLSearchParams(a).toString():"",l=await nf(s,e,t+o,{headers:r,noResolveJson:i?.noResolveJson},{},i?.body);return i?.xform?i?.xform(l):{data:Object.assign({},l),error:null}}async function nf(s,e,t,i,n,r){const a=tf(e,i,n,r);let o;try{o=await s(t,Object.assign({},a))}catch(l){throw console.error(l),new Ha(dn(l),0)}if(o.ok||await Ol(o),i?.noResolveJson)return o;try{return await o.json()}catch(l){await Ol(l)}}function Gi(s){var e;let t=null;of(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=Bh(s.expires_in)));const i=(e=s.user)!==null&&e!==void 0?e:s;return{data:{session:t,user:i},error:null}}function Fl(s){const e=Gi(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,i)=>t&&typeof i=="string",!0)&&(e.data.weak_password=s.weak_password),e}function Wi(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function sf(s){return{data:s,error:null}}function rf(s){const{action_link:e,email_otp:t,hashed_token:i,redirect_to:n,verification_type:r}=s,a=Qh(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:i,redirect_to:n,verification_type:r},l=Object.assign({},a);return{data:{properties:o,user:l},error:null}}function af(s){return s}function of(s){return s.access_token&&s.refresh_token&&s.expires_in}var lf=function(s,e){var t={};for(var i in s)Object.prototype.hasOwnProperty.call(s,i)&&e.indexOf(i)<0&&(t[i]=s[i]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,i=Object.getOwnPropertySymbols(s);n<i.length;n++)e.indexOf(i[n])<0&&Object.prototype.propertyIsEnumerable.call(s,i[n])&&(t[i[n]]=s[i[n]]);return t};class cf{constructor({url:e="",headers:t={},fetch:i}){this.url=e,this.headers=t,this.fetch=_d(i),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t="global"){try{return await $e(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(i){if(Ue(i))return{data:null,error:i};throw i}}async inviteUserByEmail(e,t={}){try{return await $e(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:Wi})}catch(i){if(Ue(i))return{data:{user:null},error:i};throw i}}async generateLink(e){try{const{options:t}=e,i=lf(e,["options"]),n=Object.assign(Object.assign({},i),t);return"newEmail"in i&&(n.new_email=i?.newEmail,delete n.newEmail),await $e(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:n,headers:this.headers,xform:rf,redirectTo:t?.redirectTo})}catch(t){if(Ue(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await $e(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:Wi})}catch(t){if(Ue(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,i,n,r,a,o,l;try{const c={nextPage:null,lastPage:0,total:0},d=await $e(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(i=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(r=(n=e?.perPage)===null||n===void 0?void 0:n.toString())!==null&&r!==void 0?r:""},xform:af});if(d.error)throw d.error;const u=await d.json(),h=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,f=(l=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&l!==void 0?l:[];return f.length>0&&(f.forEach(p=>{const _=parseInt(p.split(";")[0].split("=")[1].substring(0,1)),g=JSON.parse(p.split(";")[1].split("=")[1]);c[`${g}Page`]=_}),c.total=parseInt(h)),{data:Object.assign(Object.assign({},u),c),error:null}}catch(c){if(Ue(c))return{data:{users:[]},error:c};throw c}}async getUserById(e){try{return await $e(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:Wi})}catch(t){if(Ue(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){try{return await $e(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:Wi})}catch(i){if(Ue(i))return{data:{user:null},error:i};throw i}}async deleteUser(e,t=!1){try{return await $e(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:Wi})}catch(i){if(Ue(i))return{data:{user:null},error:i};throw i}}async _listFactors(e){try{const{data:t,error:i}=await $e(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:n=>({data:{factors:n},error:null})});return{data:t,error:i}}catch(t){if(Ue(t))return{data:null,error:t};throw t}}async _deleteFactor(e){try{return{data:await $e(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(Ue(t))return{data:null,error:t};throw t}}}const df={getItem:s=>Ds()?globalThis.localStorage.getItem(s):null,setItem:(s,e)=>{Ds()&&globalThis.localStorage.setItem(s,e)},removeItem:s=>{Ds()&&globalThis.localStorage.removeItem(s)}};function Bl(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}function uf(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}const Ln={debug:!!(globalThis&&Ds()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")};class yd extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}class hf extends yd{}async function ff(s,e,t){Ln.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",s,e);const i=new globalThis.AbortController;return e>0&&setTimeout(()=>{i.abort(),Ln.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",s)},e),await Promise.resolve().then(()=>globalThis.navigator.locks.request(s,e===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:i.signal},async n=>{if(n){Ln.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",s,n.name);try{return await t()}finally{Ln.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",s,n.name)}}else{if(e===0)throw Ln.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",s),new hf(`Acquiring an exclusive Navigator LockManager lock "${s}" immediately failed`);if(Ln.debug)try{const r=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(r,null,"  "))}catch(r){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",r)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}}))}uf();const pf={url:Mh,storageKey:Eh,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:Ah,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1};async function zl(s,e,t){return await t()}class Us{constructor(e){var t,i;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=Us.nextInstanceID,Us.nextInstanceID+=1,this.instanceID>0&&gi()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");const n=Object.assign(Object.assign({},pf),e);if(this.logDebugMessages=!!n.debug,typeof n.debug=="function"&&(this.logger=n.debug),this.persistSession=n.persistSession,this.storageKey=n.storageKey,this.autoRefreshToken=n.autoRefreshToken,this.admin=new cf({url:n.url,headers:n.headers,fetch:n.fetch}),this.url=n.url,this.headers=n.headers,this.fetch=_d(n.fetch),this.lock=n.lock||zl,this.detectSessionInUrl=n.detectSessionInUrl,this.flowType=n.flowType,this.hasCustomAuthorizationHeader=n.hasCustomAuthorizationHeader,n.lock?this.lock=n.lock:gi()&&(!((t=globalThis?.navigator)===null||t===void 0)&&t.locks)?this.lock=ff:this.lock=zl,this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?n.storage?this.storage=n.storage:Ds()?this.storage=df:(this.memoryStorage={},this.storage=Bl(this.memoryStorage)):(this.memoryStorage={},this.storage=Bl(this.memoryStorage)),gi()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(r){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",r)}(i=this.broadcastChannel)===null||i===void 0||i.addEventListener("message",async r=>{this._debug("received broadcast notification from other tab or client",r),await this._notifyAllSubscribers(r.data.event,r.data.session,!1)})}this.initialize()}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${fd}) ${new Date().toISOString()}`,...e),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){var e;try{const t=Hh(window.location.href);let i="none";if(this._isImplicitGrantCallback(t)?i="implicit":await this._isPKCECallback(t)&&(i="pkce"),gi()&&this.detectSessionInUrl&&i!=="none"){const{data:n,error:r}=await this._getSessionFromURL(t,i);if(r){if(this._debug("#_initialize()","error detecting session from URL",r),Dh(r)){const l=(e=r.details)===null||e===void 0?void 0:e.code;if(l==="identity_already_exists"||l==="identity_not_found"||l==="single_identity_not_deletable")return{error:r}}return await this._removeSession(),{error:r}}const{session:a,redirectType:o}=n;return this._debug("#_initialize()","detected session in URL",a,"redirect type",o),await this._saveSession(a),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",a):await this._notifyAllSubscribers("SIGNED_IN",a)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return Ue(t)?{error:t}:{error:new md("Unexpected error during initialization",t)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,i,n;try{const r=await $e(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(i=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&i!==void 0?i:{},gotrue_meta_security:{captcha_token:(n=e?.options)===null||n===void 0?void 0:n.captchaToken}},xform:Gi}),{data:a,error:o}=r;if(o||!a)return{data:{user:null,session:null},error:o};const l=a.session,c=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(r){if(Ue(r))return{data:{user:null,session:null},error:r};throw r}}async signUp(e){var t,i,n;try{let r;if("email"in e){const{email:d,password:u,options:h}=e;let f=null,p=null;this.flowType==="pkce"&&([f,p]=await Pn(this.storage,this.storageKey)),r=await $e(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:h?.emailRedirectTo,body:{email:d,password:u,data:(t=h?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:h?.captchaToken},code_challenge:f,code_challenge_method:p},xform:Gi})}else if("phone"in e){const{phone:d,password:u,options:h}=e;r=await $e(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:d,password:u,data:(i=h?.data)!==null&&i!==void 0?i:{},channel:(n=h?.channel)!==null&&n!==void 0?n:"sms",gotrue_meta_security:{captcha_token:h?.captchaToken}},xform:Gi})}else throw new Xs("You must provide either an email or phone number and a password");const{data:a,error:o}=r;if(o||!a)return{data:{user:null,session:null},error:o};const l=a.session,c=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(r){if(Ue(r))return{data:{user:null,session:null},error:r};throw r}}async signInWithPassword(e){try{let t;if("email"in e){const{email:r,password:a,options:o}=e;t=await $e(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:r,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Fl})}else if("phone"in e){const{phone:r,password:a,options:o}=e;t=await $e(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:r,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Fl})}else throw new Xs("You must provide either an email or phone number and a password");const{data:i,error:n}=t;return n?{data:{user:null,session:null},error:n}:!i||!i.session||!i.user?{data:{user:null,session:null},error:new Yr}:(i.session&&(await this._saveSession(i.session),await this._notifyAllSubscribers("SIGNED_IN",i.session)),{data:Object.assign({user:i.user,session:i.session},i.weak_password?{weakPassword:i.weak_password}:null),error:n})}catch(t){if(Ue(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOAuth(e){var t,i,n,r;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(i=e.options)===null||i===void 0?void 0:i.scopes,queryParams:(n=e.options)===null||n===void 0?void 0:n.queryParams,skipBrowserRedirect:(r=e.options)===null||r===void 0?void 0:r.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}async _exchangeCodeForSession(e){const t=await Ks(this.storage,`${this.storageKey}-code-verifier`),[i,n]=(t??"").split("/");try{const{data:r,error:a}=await $e(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:i},xform:Gi});if(await Js(this.storage,`${this.storageKey}-code-verifier`),a)throw a;return!r||!r.session||!r.user?{data:{user:null,session:null,redirectType:null},error:new Yr}:(r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),{data:Object.assign(Object.assign({},r),{redirectType:n??null}),error:a})}catch(r){if(Ue(r))return{data:{user:null,session:null,redirectType:null},error:r};throw r}}async signInWithIdToken(e){try{const{options:t,provider:i,token:n,access_token:r,nonce:a}=e,o=await $e(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:i,id_token:n,access_token:r,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:Gi}),{data:l,error:c}=o;return c?{data:{user:null,session:null},error:c}:!l||!l.session||!l.user?{data:{user:null,session:null},error:new Yr}:(l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers("SIGNED_IN",l.session)),{data:l,error:c})}catch(t){if(Ue(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOtp(e){var t,i,n,r,a;try{if("email"in e){const{email:o,options:l}=e;let c=null,d=null;this.flowType==="pkce"&&([c,d]=await Pn(this.storage,this.storageKey));const{error:u}=await $e(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:o,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(i=l?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:c,code_challenge_method:d},redirectTo:l?.emailRedirectTo});return{data:{user:null,session:null},error:u}}if("phone"in e){const{phone:o,options:l}=e,{data:c,error:d}=await $e(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:o,data:(n=l?.data)!==null&&n!==void 0?n:{},create_user:(r=l?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(a=l?.channel)!==null&&a!==void 0?a:"sms"}});return{data:{user:null,session:null,messageId:c?.message_id},error:d}}throw new Xs("You must provide either an email or phone number.")}catch(o){if(Ue(o))return{data:{user:null,session:null},error:o};throw o}}async verifyOtp(e){var t,i;try{let n,r;"options"in e&&(n=(t=e.options)===null||t===void 0?void 0:t.redirectTo,r=(i=e.options)===null||i===void 0?void 0:i.captchaToken);const{data:a,error:o}=await $e(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:r}}),redirectTo:n,xform:Gi});if(o)throw o;if(!a)throw new Error("An error occurred on token verification.");const l=a.session,c=a.user;return l?.access_token&&(await this._saveSession(l),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(n){if(Ue(n))return{data:{user:null,session:null},error:n};throw n}}async signInWithSSO(e){var t,i,n;try{let r=null,a=null;return this.flowType==="pkce"&&([r,a]=await Pn(this.storage,this.storageKey)),await $e(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:(i=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&i!==void 0?i:void 0}),!((n=e?.options)===null||n===void 0)&&n.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:r,code_challenge_method:a}),headers:this.headers,xform:sf})}catch(r){if(Ue(r))return{data:null,error:r};throw r}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:i}=e;if(i)throw i;if(!t)throw new Vi;const{error:n}=await $e(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:n}})}catch(e){if(Ue(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{const t=`${this.url}/resend`;if("email"in e){const{email:i,type:n,options:r}=e,{error:a}=await $e(this.fetch,"POST",t,{headers:this.headers,body:{email:i,type:n,gotrue_meta_security:{captcha_token:r?.captchaToken}},redirectTo:r?.emailRedirectTo});return{data:{user:null,session:null},error:a}}else if("phone"in e){const{phone:i,type:n,options:r}=e,{data:a,error:o}=await $e(this.fetch,"POST",t,{headers:this.headers,body:{phone:i,type:n,gotrue_meta_security:{captcha_token:r?.captchaToken}}});return{data:{user:null,session:null,messageId:a?.message_id},error:o}}throw new Xs("You must provide either an email or phone number and a type")}catch(t){if(Ue(t))return{data:{user:null,session:null},error:t};throw t}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const i=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),n=(async()=>(await i,await t()))();return this.pendingInLock.push((async()=>{try{await n}catch{}})()),n}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const i=t();for(this.pendingInLock.push((async()=>{try{await i}catch{}})()),await i;this.pendingInLock.length;){const n=[...this.pendingInLock];await Promise.all(n),this.pendingInLock.splice(0,n.length)}return await i}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await Ks(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const i=e.expires_at?e.expires_at*1e3-Date.now()<Xr:!1;if(this._debug("#__loadSession()",`session has${i?"":" not"} expired`,"expires_at",e.expires_at),!i){if(this.storage.isServer){let a=this.suppressGetSessionWarning;e=new Proxy(e,{get:(l,c,d)=>(!a&&c==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),a=!0,this.suppressGetSessionWarning=!0),Reflect.get(l,c,d))})}return{data:{session:e},error:null}}const{session:n,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{session:null},error:r}:{data:{session:n},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(e){try{return e?await $e(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:Wi}):await this._useSession(async t=>{var i,n,r;const{data:a,error:o}=t;if(o)throw o;return!(!((i=a.session)===null||i===void 0)&&i.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new Vi}:await $e(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(r=(n=a.session)===null||n===void 0?void 0:n.access_token)!==null&&r!==void 0?r:void 0,xform:Wi})})}catch(t){if(Ue(t))return Lh(t)&&(await this._removeSession(),await Js(this.storage,`${this.storageKey}-code-verifier`)),{data:{user:null},error:t};throw t}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async i=>{const{data:n,error:r}=i;if(r)throw r;if(!n.session)throw new Vi;const a=n.session;let o=null,l=null;this.flowType==="pkce"&&e.email!=null&&([o,l]=await Pn(this.storage,this.storageKey));const{data:c,error:d}=await $e(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:t?.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:o,code_challenge_method:l}),jwt:a.access_token,xform:Wi});if(d)throw d;return a.user=c.user,await this._saveSession(a),await this._notifyAllSubscribers("USER_UPDATED",a),{data:{user:a.user},error:null}})}catch(i){if(Ue(i))return{data:{user:null},error:i};throw i}}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new Vi;const t=Date.now()/1e3;let i=t,n=!0,r=null;const{payload:a}=Jr(e.access_token);if(a.exp&&(i=a.exp,n=i<=t),n){const{session:o,error:l}=await this._callRefreshToken(e.refresh_token);if(l)return{data:{user:null,session:null},error:l};if(!o)return{data:{user:null,session:null},error:null};r=o}else{const{data:o,error:l}=await this._getUser(e.access_token);if(l)throw l;r={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:i-t,expires_at:i},await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)}return{data:{user:r.user,session:r},error:null}}catch(t){if(Ue(t))return{data:{session:null,user:null},error:t};throw t}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{var i;if(!e){const{data:a,error:o}=t;if(o)throw o;e=(i=a.session)!==null&&i!==void 0?i:void 0}if(!e?.refresh_token)throw new Vi;const{session:n,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{user:null,session:null},error:r}:n?{data:{user:n.user,session:n},error:null}:{data:{user:null,session:null},error:null}})}catch(t){if(Ue(t))return{data:{user:null,session:null},error:t};throw t}}async _getSessionFromURL(e,t){try{if(!gi())throw new Ys("No browser detected.");if(e.error||e.error_description||e.error_code)throw new Ys(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new Dl("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new Ys("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Dl("No code detected.");const{data:M,error:S}=await this._exchangeCodeForSession(e.code);if(S)throw S;const v=new URL(window.location.href);return v.searchParams.delete("code"),window.history.replaceState(window.history.state,"",v.toString()),{data:{session:M.session,redirectType:null},error:null}}const{provider_token:i,provider_refresh_token:n,access_token:r,refresh_token:a,expires_in:o,expires_at:l,token_type:c}=e;if(!r||!o||!a||!c)throw new Ys("No session defined in URL");const d=Math.round(Date.now()/1e3),u=parseInt(o);let h=d+u;l&&(h=parseInt(l));const f=h-d;f*1e3<=Wn&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${u}s`);const p=h-u;d-p>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",p,h,d):d-p<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",p,h,d);const{data:_,error:g}=await this._getUser(r);if(g)throw g;const m={provider_token:i,provider_refresh_token:n,access_token:r,expires_in:u,expires_at:h,refresh_token:a,token_type:c,user:_.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:m,redirectType:e.type},error:null}}catch(i){if(Ue(i))return{data:{session:null,redirectType:null},error:i};throw i}}_isImplicitGrantCallback(e){return!!(e.access_token||e.error_description)}async _isPKCECallback(e){const t=await Ks(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:"global"}){return await this._useSession(async t=>{var i;const{data:n,error:r}=t;if(r)return{error:r};const a=(i=n.session)===null||i===void 0?void 0:i.access_token;if(a){const{error:o}=await this.admin.signOut(a,e);if(o&&!(Ph(o)&&(o.status===404||o.status===401||o.status===403)))return{error:o}}return e!=="others"&&(await this._removeSession(),await Js(this.storage,`${this.storageKey}-code-verifier`)),{error:null}})}onAuthStateChange(e){const t=zh(),i={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,i),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(t)})))(),{data:{subscription:i}}}async _emitInitialSession(e){return await this._useSession(async t=>{var i,n;try{const{data:{session:r},error:a}=t;if(a)throw a;await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}catch(r){await((n=this.stateChangeEmitters.get(e))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",r),console.error(r)}})}async resetPasswordForEmail(e,t={}){let i=null,n=null;this.flowType==="pkce"&&([i,n]=await Pn(this.storage,this.storageKey,!0));try{return await $e(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:i,code_challenge_method:n,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(r){if(Ue(r))return{data:null,error:r};throw r}}async getUserIdentities(){var e;try{const{data:t,error:i}=await this.getUser();if(i)throw i;return{data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null}}catch(t){if(Ue(t))return{data:null,error:t};throw t}}async linkIdentity(e){var t;try{const{data:i,error:n}=await this._useSession(async r=>{var a,o,l,c,d;const{data:u,error:h}=r;if(h)throw h;const f=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(a=e.options)===null||a===void 0?void 0:a.redirectTo,scopes:(o=e.options)===null||o===void 0?void 0:o.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return await $e(this.fetch,"GET",f,{headers:this.headers,jwt:(d=(c=u.session)===null||c===void 0?void 0:c.access_token)!==null&&d!==void 0?d:void 0})});if(n)throw n;return gi()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(i?.url),{data:{provider:e.provider,url:i?.url},error:null}}catch(i){if(Ue(i))return{data:{provider:e.provider,url:null},error:i};throw i}}async unlinkIdentity(e){try{return await this._useSession(async t=>{var i,n;const{data:r,error:a}=t;if(a)throw a;return await $e(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(n=(i=r.session)===null||i===void 0?void 0:i.access_token)!==null&&n!==void 0?n:void 0})})}catch(t){if(Ue(t))return{data:null,error:t};throw t}}async _refreshAccessToken(e){const t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{const i=Date.now();return await Gh(async n=>(n>0&&await Vh(200*Math.pow(2,n-1)),this._debug(t,"refreshing attempt",n),await $e(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:Gi})),(n,r)=>{const a=200*Math.pow(2,n);return r&&Kr(r)&&Date.now()+a-i<Wn})}catch(i){if(this._debug(t,"error",i),Ue(i))return{data:{session:null,user:null},error:i};throw i}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const i=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",i),gi()&&!t.skipBrowserRedirect&&window.location.assign(i),{data:{provider:e,url:i},error:null}}async _recoverAndRefresh(){var e;const t="#_recoverAndRefresh()";this._debug(t,"begin");try{const i=await Ks(this.storage,this.storageKey);if(this._debug(t,"session from storage",i),!this._isValidSession(i)){this._debug(t,"session is not valid"),i!==null&&await this._removeSession();return}const n=((e=i.expires_at)!==null&&e!==void 0?e:1/0)*1e3-Date.now()<Xr;if(this._debug(t,`session has${n?"":" not"} expired with margin of ${Xr}s`),n){if(this.autoRefreshToken&&i.refresh_token){const{error:r}=await this._callRefreshToken(i.refresh_token);r&&(console.error(r),Kr(r)||(this._debug(t,"refresh failed with a non-retryable error, removing the session",r),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",i)}catch(i){this._debug(t,"error",i),console.error(i);return}finally{this._debug(t,"end")}}async _callRefreshToken(e){var t,i;if(!e)throw new Vi;if(this.refreshingDeferred)return this.refreshingDeferred.promise;const n=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(n,"begin");try{this.refreshingDeferred=new Or;const{data:r,error:a}=await this._refreshAccessToken(e);if(a)throw a;if(!r.session)throw new Vi;await this._saveSession(r.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",r.session);const o={session:r.session,error:null};return this.refreshingDeferred.resolve(o),o}catch(r){if(this._debug(n,"error",r),Ue(r)){const a={session:null,error:r};return Kr(r)||await this._removeSession(),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(a),a}throw(i=this.refreshingDeferred)===null||i===void 0||i.reject(r),r}finally{this.refreshingDeferred=null,this._debug(n,"end")}}async _notifyAllSubscribers(e,t,i=!0){const n=`#_notifyAllSubscribers(${e})`;this._debug(n,"begin",t,`broadcast = ${i}`);try{this.broadcastChannel&&i&&this.broadcastChannel.postMessage({event:e,session:t});const r=[],a=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(l){r.push(l)}});if(await Promise.all(a),r.length>0){for(let o=0;o<r.length;o+=1)console.error(r[o]);throw r[0]}}finally{this._debug(n,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0,await vd(this.storage,this.storageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await Js(this.storage,this.storageKey),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&gi()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),Wn);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:i}}=t;if(!i||!i.refresh_token||!i.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const n=Math.floor((i.expires_at*1e3-e)/Wn);this._debug("#_autoRefreshTokenTick()",`access token expires in ${n} ticks, a tick lasts ${Wn}ms, refresh threshold is ${Ba} ticks`),n<=Ba&&await this._callRefreshToken(i.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e.isAcquireTimeout||e instanceof yd)this._debug("auto refresh token tick lock not available");else throw e}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!gi()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,i){const n=[`provider=${encodeURIComponent(t)}`];if(i?.redirectTo&&n.push(`redirect_to=${encodeURIComponent(i.redirectTo)}`),i?.scopes&&n.push(`scopes=${encodeURIComponent(i.scopes)}`),this.flowType==="pkce"){const[r,a]=await Pn(this.storage,this.storageKey),o=new URLSearchParams({code_challenge:`${encodeURIComponent(r)}`,code_challenge_method:`${encodeURIComponent(a)}`});n.push(o.toString())}if(i?.queryParams){const r=new URLSearchParams(i.queryParams);n.push(r.toString())}return i?.skipBrowserRedirect&&n.push(`skip_http_redirect=${i.skipBrowserRedirect}`),`${e}?${n.join("&")}`}async _unenroll(e){try{return await this._useSession(async t=>{var i;const{data:n,error:r}=t;return r?{data:null,error:r}:await $e(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if(Ue(t))return{data:null,error:t};throw t}}async _enroll(e){try{return await this._useSession(async t=>{var i,n;const{data:r,error:a}=t;if(a)return{data:null,error:a};const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:{issuer:e.issuer}),{data:l,error:c}=await $e(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(i=r?.session)===null||i===void 0?void 0:i.access_token});return c?{data:null,error:c}:(e.factorType==="totp"&&(!((n=l?.totp)===null||n===void 0)&&n.qr_code)&&(l.totp.qr_code=`data:image/svg+xml;utf-8,${l.totp.qr_code}`),{data:l,error:null})})}catch(t){if(Ue(t))return{data:null,error:t};throw t}}async _verify(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var i;const{data:n,error:r}=t;if(r)return{data:null,error:r};const{data:a,error:o}=await $e(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token});return o?{data:null,error:o}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+a.expires_in},a)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",a),{data:a,error:o})})}catch(t){if(Ue(t))return{data:null,error:t};throw t}})}async _challenge(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var i;const{data:n,error:r}=t;return r?{data:null,error:r}:await $e(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if(Ue(t))return{data:null,error:t};throw t}})}async _challengeAndVerify(e){const{data:t,error:i}=await this._challenge({factorId:e.factorId});return i?{data:null,error:i}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){const{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};const i=e?.factors||[],n=i.filter(a=>a.factor_type==="totp"&&a.status==="verified"),r=i.filter(a=>a.factor_type==="phone"&&a.status==="verified");return{data:{all:i,totp:n,phone:r},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async e=>{var t,i;const{data:{session:n},error:r}=e;if(r)return{data:null,error:r};if(!n)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:a}=Jr(n.access_token);let o=null;a.aal&&(o=a.aal);let l=o;((i=(t=n.user.factors)===null||t===void 0?void 0:t.filter(u=>u.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(l="aal2");const d=a.amr||[];return{data:{currentLevel:o,nextLevel:l,currentAuthenticationMethods:d},error:null}}))}async fetchJwk(e,t={keys:[]}){let i=t.keys.find(a=>a.kid===e);if(i||(i=this.jwks.keys.find(a=>a.kid===e),i&&this.jwks_cached_at+Ch>Date.now()))return i;const{data:n,error:r}=await $e(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(r)throw r;if(!n.keys||n.keys.length===0)throw new Ls("JWKS is empty");if(this.jwks=n,this.jwks_cached_at=Date.now(),i=n.keys.find(a=>a.kid===e),!i)throw new Ls("No matching signing key found in JWKS");return i}async getClaims(e,t={keys:[]}){try{let i=e;if(!i){const{data:f,error:p}=await this.getSession();if(p||!f.session)return{data:null,error:p};i=f.session.access_token}const{header:n,payload:r,signature:a,raw:{header:o,payload:l}}=Jr(i);if(Jh(r.exp),!n.kid||n.alg==="HS256"||!("crypto"in globalThis&&"subtle"in globalThis.crypto)){const{error:f}=await this.getUser(i);if(f)throw f;return{data:{claims:r,header:n,signature:a},error:null}}const c=Zh(n.alg),d=await this.fetchJwk(n.kid,t),u=await crypto.subtle.importKey("jwk",d,c,!0,["verify"]);if(!await crypto.subtle.verify(c,u,a,Fh(`${o}.${l}`)))throw new Ls("Invalid JWT signature");return{data:{claims:r,header:n,signature:a},error:null}}catch(i){if(Ue(i))return{data:null,error:i};throw i}}}Us.nextInstanceID=0;const mf=Us;class gf extends mf{constructor(e){super(e)}}var _f=function(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?r(d.value):n(d.value).then(o,l)}c((i=i.apply(s,e||[])).next())})};class vf{constructor(e,t,i){var n,r,a;if(this.supabaseUrl=e,this.supabaseKey=t,!e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supabaseKey is required.");const o=Sh(e);this.realtimeUrl=`${o}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${o}/auth/v1`,this.storageUrl=`${o}/storage/v1`,this.functionsUrl=`${o}/functions/v1`;const l=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,c={db:ph,realtime:gh,auth:Object.assign(Object.assign({},mh),{storageKey:l}),global:fh},d=wh(i??{},c);this.storageKey=(n=d.auth.storageKey)!==null&&n!==void 0?n:"",this.headers=(r=d.global.headers)!==null&&r!==void 0?r:{},d.accessToken?(this.accessToken=d.accessToken,this.auth=new Proxy({},{get:(u,h)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(h)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((a=d.auth)!==null&&a!==void 0?a:{},this.headers,d.global.fetch),this.fetch=bh(t,this._getAccessToken.bind(this),d.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers,accessToken:this._getAccessToken.bind(this)},d.realtime)),this.rest=new Uu(`${o}/rest/v1`,{headers:this.headers,schema:d.db.schema,fetch:this.fetch}),d.accessToken||this._listenForAuthEvents()}get functions(){return new xu(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new dh(this.storageUrl,this.headers,this.fetch)}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},i={}){return this.rest.rpc(e,t,i)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return _f(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();const{data:i}=yield this.auth.getSession();return(t=(e=i.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:null})}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:n,storageKey:r,flowType:a,lock:o,debug:l},c,d){const u={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new gf({url:this.authUrl,headers:Object.assign(Object.assign({},u),c),storageKey:r,autoRefreshToken:e,persistSession:t,detectSessionInUrl:i,storage:n,flowType:a,lock:o,debug:l,fetch:d,hasCustomAuthorizationHeader:"Authorization"in this.headers})}_initRealtimeClient(e){return new Ku(this.realtimeUrl,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,i)=>{this._handleTokenChanged(t,"CLIENT",i?.access_token)})}_handleTokenChanged(e,t,i){(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==i?this.changedAccessToken=i:e==="SIGNED_OUT"&&(this.realtime.setAuth(),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}}const yf=(s,e,t)=>new vf(s,e,t),Vo="Created & Developed by Sardar Mobeen",is={common:{label:"COMMON",color:"#94a3b8",bg:"rgba(148,163,184,0.16)",glow:"rgba(148,163,184,0.35)"},uncommon:{label:"UNCOMMON",color:"#22c55e",bg:"rgba(34,197,94,0.16)",glow:"rgba(34,197,94,0.4)"},rare:{label:"RARE",color:"#38bdf8",bg:"rgba(56,189,248,0.18)",glow:"rgba(56,189,248,0.45)"},epic:{label:"EPIC",color:"#a855f7",bg:"rgba(168,85,247,0.2)",glow:"rgba(168,85,247,0.5)"},legendary:{label:"LEGENDARY",color:"#facc15",bg:"rgba(250,204,21,0.2)",glow:"rgba(250,204,21,0.55)"},mythic:{label:"MYTHIC",color:"#ff2e63",bg:"rgba(255,46,99,0.22)",glow:"rgba(255,46,99,0.6)"}},$t=[{id:"viper_pistol",name:"Viper Pistol",slot:"secondary",category:"Tactical Sidearm",rarity:"common",description:"Standard-issue Mobeen Strike AR laser sidearm. Crisp recoil control, fast energy cell swap, and pinpoint close-range accuracy.",damage:25,accuracyStat:84,fireRateMs:250,ammoCapacity:15,reloadMs:1050,rangeMeters:35,pellets:1,spread:.014,precisionMultiplier:1.8,beamColor:"#00f0ff",bodyColor:"#1e293b",accentColor:"#00f0ff",unlockLevel:1,unlockCost:0,soundType:"pistol",modelShape:"pistol"},{id:"gaper",name:"Gaper",slot:"secondary",category:"High-Impact Sidearm",rarity:"uncommon",description:"Twin-capacitor heavy energy pistol built to punch through drone shields with wider plasma impact.",damage:36,accuracyStat:78,fireRateMs:340,ammoCapacity:12,reloadMs:1250,rangeMeters:40,pellets:1,spread:.02,precisionMultiplier:1.9,beamColor:"#22c55e",bodyColor:"#17261f",accentColor:"#22c55e",unlockLevel:2,unlockCost:420,soundType:"pistol",modelShape:"heavy_pistol"},{id:"onyx",name:"Onyx",slot:"secondary",category:"Stealth Precision Pistol",rarity:"rare",description:"Carbon-obsidian silenced rail pistol delivering high-velocity core-piercing bolts with minimal bloom.",damage:44,accuracyStat:92,fireRateMs:310,ammoCapacity:10,reloadMs:1180,rangeMeters:52,pellets:1,spread:.008,precisionMultiplier:2.15,beamColor:"#38bdf8",bodyColor:"#090d16",accentColor:"#38bdf8",unlockLevel:3,unlockCost:750,soundType:"pistol",modelShape:"heavy_pistol"},{id:"phantom_9",name:"Phantom-9 Burst",slot:"secondary",category:"Auto-Burst Pistol",rarity:"epic",description:"Rapid triple-diode sidearm engineered for aggressive close-quarters arena flanks.",damage:22,accuracyStat:80,fireRateMs:145,ammoCapacity:24,reloadMs:1300,rangeMeters:34,pellets:1,spread:.028,precisionMultiplier:1.65,beamColor:"#a855f7",bodyColor:"#1e1035",accentColor:"#c084fc",unlockLevel:5,unlockCost:1150,soundType:"smg",modelShape:"pistol"},{id:"solaris_sidearm",name:"Solaris Gold-X",slot:"secondary",category:"Legendary Hand Cannon",rarity:"legendary",description:"Superheated gold-alloy thermal emitter that melts boss armor plates on precision hits.",damage:62,accuracyStat:90,fireRateMs:420,ammoCapacity:8,reloadMs:1400,rangeMeters:58,pellets:1,spread:.01,precisionMultiplier:2.3,beamColor:"#facc15",bodyColor:"#29200b",accentColor:"#facc15",unlockLevel:7,unlockCost:1850,soundType:"sniper",modelShape:"heavy_pistol"},{id:"mythic_eclipse",name:"Eclipse Nova Mk-IX",slot:"secondary",category:"Mythic Plasma Sidearm",rarity:"mythic",description:"Experimental crimson-core dual-beam pistol forged in the Mobeen Factory with zero thermal falloff.",damage:42,accuracyStat:95,fireRateMs:210,ammoCapacity:18,reloadMs:1100,rangeMeters:62,pellets:2,spread:.014,precisionMultiplier:2.2,beamColor:"#ff2e63",bodyColor:"#240814",accentColor:"#ff2e63",unlockLevel:10,unlockCost:3200,soundType:"dual",modelShape:"heavy_pistol"},{id:"vanguard_plasma",name:"Vanguard Plasma Rifle",slot:"primary",category:"Assault Blaster",rarity:"common",description:"Balanced military-grade magnetic rail rifle tuned for mid-range AR skirmishes and drone waves.",damage:29,accuracyStat:83,fireRateMs:165,ammoCapacity:30,reloadMs:1500,rangeMeters:60,pellets:1,spread:.02,precisionMultiplier:1.7,beamColor:"#00ffd5",bodyColor:"#132238",accentColor:"#00ffd5",unlockLevel:1,unlockCost:0,soundType:"rifle",modelShape:"rifle"},{id:"hyperion_smg",name:"Hyperion Laser SMG",slot:"primary",category:"Rapid Photon SMG",rarity:"uncommon",description:"Ultra-high fire-rate photon carbine that saturates fast-moving scout drones and arena opponents.",damage:18,accuracyStat:74,fireRateMs:88,ammoCapacity:42,reloadMs:1320,rangeMeters:34,pellets:1,spread:.038,precisionMultiplier:1.48,beamColor:"#ff2e93",bodyColor:"#25122b",accentColor:"#ff2e93",unlockLevel:2,unlockCost:480,soundType:"smg",modelShape:"smg"},{id:"nova_scatter",name:"Nova Scatter Blaster",slot:"primary",category:"CQB Energy Shotgun",rarity:"rare",description:"Six-beam wide plasma burst emitter devastating against close-range drone swarms.",damage:17,accuracyStat:66,fireRateMs:650,ammoCapacity:8,reloadMs:1850,rangeMeters:24,pellets:6,spread:.09,precisionMultiplier:1.38,beamColor:"#f97316",bodyColor:"#29170b",accentColor:"#f97316",unlockLevel:3,unlockCost:720,soundType:"shotgun",modelShape:"shotgun"},{id:"helios_carbine",name:"Helios Tactical Carbine",slot:"primary",category:"Precision Pulse Rifle",rarity:"rare",description:"Stabilized burst-capable military laser carbine with integrated holographic optics.",damage:35,accuracyStat:89,fireRateMs:185,ammoCapacity:26,reloadMs:1420,rangeMeters:72,pellets:1,spread:.012,precisionMultiplier:1.9,beamColor:"#38bdf8",bodyColor:"#102138",accentColor:"#38bdf8",unlockLevel:4,unlockCost:960,soundType:"rifle",modelShape:"rifle"},{id:"spectre_precision",name:"Spectre Precision Rail",slot:"primary",category:"Marksman Rail Blaster",rarity:"epic",description:"Long-barrel coherent plasma railgun built for massive critical core multiplier strikes.",damage:86,accuracyStat:97,fireRateMs:880,ammoCapacity:6,reloadMs:2050,rangeMeters:110,pellets:1,spread:.004,precisionMultiplier:2.45,beamColor:"#a855f7",bodyColor:"#19112b",accentColor:"#c084fc",unlockLevel:5,unlockCost:1350,soundType:"sniper",modelShape:"sniper"},{id:"gemini_dual",name:"Gemini Dual Blasters",slot:"primary",category:"Synchronized Akimbo",rarity:"legendary",description:"Paired left/right twin photon blasters alternating relentless dual energy arcs.",damage:23,accuracyStat:79,fireRateMs:110,ammoCapacity:38,reloadMs:1620,rangeMeters:42,pellets:2,spread:.04,precisionMultiplier:1.55,beamColor:"#facc15",bodyColor:"#26210c",accentColor:"#facc15",unlockLevel:6,unlockCost:1950,soundType:"dual",modelShape:"dual"},{id:"titan_cannon",name:"Titan Ion Cannon",slot:"primary",category:"Mythic Heavy Siege",rarity:"mythic",description:"Apex heavy ion accelerator engineered to shatter multi-phase Boss Drone shields.",damage:112,accuracyStat:85,fireRateMs:1080,ammoCapacity:5,reloadMs:2350,rangeMeters:85,pellets:1,spread:.015,precisionMultiplier:1.75,beamColor:"#ff2e63",bodyColor:"#260b14",accentColor:"#ff2e63",unlockLevel:8,unlockCost:2800,soundType:"cannon",modelShape:"cannon"}];function bi(s){return $t.find(e=>e.id===s)||$t.find(e=>e.id==="vanguard_plasma")}const ii=[{id:"energy_grenade",name:"Energy Grenade",kind:"grenade",rarity:"common",icon:"💥",description:"Virtual plasma charge triggering a 3D shockwave dealing heavy AoE damage to nearby drones.",cooldownSec:12,durationSec:1.2,maxChargesPerMatch:5,unlockCost:0,color:"#ff6b35"},{id:"flashbang",name:"Photon Flashbang",kind:"grenade",rarity:"uncommon",icon:"✨",description:"Blinding holographic flashburst that disorients enemy drones and interrupts incoming fire for 3.5s.",cooldownSec:13,durationSec:3.5,maxChargesPerMatch:5,unlockCost:280,color:"#fef08a"},{id:"emp_pulse",name:"EMP Pulse",kind:"grenade",rarity:"rare",icon:"⚡",description:"Electromagnetic shockwave that strips enemy shields instantly and stuns drones for 4.5s.",cooldownSec:15,durationSec:4.5,maxChargesPerMatch:4,unlockCost:450,color:"#38bdf8"},{id:"shield_device",name:"Shield Device",kind:"tactical",rarity:"common",icon:"🛡️",description:"Projects a hexagonal frontal holographic barrier reducing incoming virtual blasts by 70% for 6s.",cooldownSec:14,durationSec:6,maxChargesPerMatch:6,unlockCost:0,color:"#00f0ff"},{id:"repair_module",name:"Healing / Repair Module",kind:"tactical",rarity:"uncommon",icon:"💚",description:"Suit nanobots immediately restore +48 HP and +30 Shield energy during intense waves.",cooldownSec:16,durationSec:2,maxChargesPerMatch:5,unlockCost:340,color:"#10b981"},{id:"tactical_scanner",name:"Tactical Scanner",kind:"tactical",rarity:"rare",icon:"📡",description:"Sweeps the room with 3D AR pulse highlighting stealth drones, piercing cover, and granting +25% damage.",cooldownSec:14,durationSec:7,maxChargesPerMatch:6,unlockCost:480,color:"#a855f7"},{id:"drone_disruptor",name:"Drone Disruptor",kind:"tactical",rarity:"epic",icon:"🧲",description:"Hacks hostile drone navigation, slowing all targets by 65% and exposing critical cores for 6s.",cooldownSec:17,durationSec:6,maxChargesPerMatch:4,unlockCost:650,color:"#facc15"},{id:"decoy_device",name:"Decoy Device",kind:"tactical",rarity:"epic",icon:"👤",description:"Deploys a 3D holographic operator decoy that attracts hostile laser fire away from you for 6.5s.",cooldownSec:15,durationSec:6.5,maxChargesPerMatch:5,unlockCost:560,color:"#ec4899"}],Pr=[{id:"vanguard_ops",name:"Commander Vanguard",callsign:"UNIT-01",rarity:"common",description:"Frontline futuristic military operator outfitted in balanced titanium-composite AR armor.",primaryColor:"#1e3a5f",visorColor:"#00f0ff",unlockCost:0,bonusText:"+5% Reload Stability"},{id:"ghost_recon",name:"Spectre Recon",callsign:"GHOST-7",rarity:"rare",description:"Stealth cyber-infiltrator with optical HUD visor and lightweight carbon exosuit.",primaryColor:"#23163b",visorColor:"#a855f7",unlockCost:750,bonusText:"+8% Precision Core Bonus"},{id:"aegis_titan",name:"Aegis Heavy",callsign:"TITAN-4",rarity:"epic",description:"Reinforced defense specialist engineered for prolonged Drone Survival & Boss Hunt raids.",primaryColor:"#0f3329",visorColor:"#10b981",unlockCost:1100,bonusText:"+15 Max Shield Capacity"},{id:"valkyrie_prime",name:"Valkyrie Prime",callsign:"APEX-9",rarity:"legendary",description:"Elite gold-and-crimson tactical commander forged for Ranked Season champions.",primaryColor:"#36101e",visorColor:"#facc15",unlockCost:1800,bonusText:"+10% Match XP Boost"}],Xn=[{id:"scout_orb",name:"Scout Orb Mk-I",role:"Recon Assist",rarity:"common",description:"Orbits your 3D AR field and fires automated pulse tags every 2.2 seconds.",damagePerShot:14,fireIntervalMs:2200,shieldRegenBonus:1,unlockCost:0,color:"#00f0ff"},{id:"aegis_drone",name:"Aegis Guardian",role:"Shield Support",rarity:"rare",description:"Reinforces suit shield recharge and intercepts hostile drone volleys.",damagePerShot:12,fireIntervalMs:2400,shieldRegenBonus:4,unlockCost:650,color:"#10b981"},{id:"striker_wasp",name:"Striker Wasp X",role:"Heavy Offense",rarity:"epic",description:"Twin-emitter autonomous combat drone locking onto elite & boss weakpoints.",damagePerShot:24,fireIntervalMs:1450,shieldRegenBonus:1,unlockCost:980,color:"#f97316"}],Ns=[{id:"obsidian_neon",name:"Obsidian Neon",color:"#00f0ff",body:"#0f172a",rarity:"common",cost:0},{id:"crimson_vanguard",name:"Crimson Vanguard",color:"#ff2e63",body:"#2a0c16",rarity:"rare",cost:450},{id:"emerald_phantom",name:"Emerald Phantom",color:"#10b981",body:"#09241d",rarity:"rare",cost:520},{id:"quantum_violet",name:"Quantum Violet",color:"#a855f7",body:"#1f1038",rarity:"epic",cost:800},{id:"solar_apex",name:"Solar Apex Gold",color:"#facc15",body:"#2b2009",rarity:"legendary",cost:1200}],$a=[{id:"tactical_alloy",name:"Tactical Alloy",body:"#1e293b",energy:"#00f0ff",finish:"none",rarity:"common",cost:0},{id:"cyber_magenta",name:"Cyber Magenta",body:"#2b0f26",energy:"#ff2e93",finish:"plasma_pulse",rarity:"rare",cost:350},{id:"aurora_emerald",name:"Aurora Matrix",body:"#0c2620",energy:"#00ffd5",finish:"holo_grid",rarity:"epic",cost:550},{id:"solar_forge",name:"Solar Forge",body:"#2b1e08",energy:"#facc15",finish:"solar_flux",rarity:"legendary",cost:900},{id:"crimson_myth",name:"Crimson Overdrive",body:"#290710",energy:"#ff2e63",finish:"plasma_pulse",rarity:"mythic",cost:1450}],Va=[{id:"factory_steel",name:"Military Alloy",color:"#00f0ff",rarity:"common",cost:0},{id:"stealth_carbon",name:"Stealth Carbon",color:"#a855f7",rarity:"rare",cost:420},{id:"golden_sentinel",name:"Golden Sentinel",color:"#facc15",rarity:"legendary",cost:880}],bd=[{id:"bundle_viper_elite",name:"Viper & Gaper Recon Pack",rarity:"rare",description:"Unlocks Gaper Sidearm + Cyber Magenta Skin + EMP Pulse at 25% discount.",items:["gaper","cyber_magenta","emp_pulse"],cost:890,originalCost:1220},{id:"bundle_onyx_ops",name:"Onyx Stealth Operations Pack",rarity:"epic",description:"Unlocks Onyx Pistol + Spectre Recon Character + Tactical Scanner.",items:["onyx","ghost_recon","tactical_scanner"],cost:1490,originalCost:1980}],xd=[{id:"cyber_striker",label:"Cyber Striker",emoji:"🦾",color:"#00f0ff"},{id:"neon_recon",label:"Neon Recon",emoji:"🕶️",color:"#a855f7"},{id:"aegis_titan",label:"Aegis Titan",emoji:"🛡️",color:"#10b981"},{id:"plasma_ace",label:"Plasma Ace",emoji:"⚡",color:"#facc15"},{id:"valkyrie_op",label:"Valkyrie Op",emoji:"🎯",color:"#ff2e63"},{id:"drone_master",label:"Drone Master",emoji:"🤖",color:"#38bdf8"}],bf=["Rookie Striker","Viper Specialist","Onyx Sharpshooter","AR Drone Hunter","Boss Slayer","Squad Commander","Season 1 Legend"],xf=[{id:"starter_bolt",label:"Starter Bolt",icon:"⚡"},{id:"precision_eye",label:"Precision Eye",icon:"🎯"},{id:"shield_wall",label:"Aegis Wall",icon:"🛡️"},{id:"boss_crown",label:"Boss Crown",icon:"👑"},{id:"streak_flame",label:"Streak Flame",icon:"🔥"},{id:"squad_star",label:"Squad Alpha",icon:"🌟"}],Sd=[{tier:1,title:"200 Arena Coins",type:"coins",value:200,rarity:"common",icon:"🪙"},{tier:2,title:"Title: Viper Specialist",type:"title",value:"Viper Specialist",rarity:"uncommon",icon:"🏷️"},{tier:3,title:"350 Arena Coins",type:"coins",value:350,rarity:"uncommon",icon:"🪙"},{tier:4,title:"Skin: Cyber Magenta",type:"skin",value:"cyber_magenta",rarity:"rare",icon:"🎨"},{tier:5,title:"Drone Skin: Stealth Carbon",type:"drone_skin",value:"stealth_carbon",rarity:"rare",icon:"🤖"},{tier:6,title:"500 Arena Coins",type:"coins",value:500,rarity:"rare",icon:"🪙"},{tier:7,title:"Weapon: Onyx Pistol",type:"weapon",value:"onyx",rarity:"rare",icon:"🔫"},{tier:8,title:"Badge: Boss Crown",type:"badge",value:"boss_crown",rarity:"epic",icon:"👑"},{tier:9,title:"Skin: Aurora Matrix",type:"skin",value:"aurora_emerald",rarity:"epic",icon:"✨"},{tier:10,title:"750 Arena Coins",type:"coins",value:750,rarity:"epic",icon:"🪙"},{tier:11,title:"Drone Skin: Golden Sentinel",type:"drone_skin",value:"golden_sentinel",rarity:"legendary",icon:"🛸"},{tier:12,title:"Skin: Solar Forge",type:"skin",value:"solar_forge",rarity:"legendary",icon:"🔥"},{tier:13,title:"1000 Arena Coins",type:"coins",value:1e3,rarity:"legendary",icon:"🪙"},{tier:14,title:"Title: Season 1 Legend",type:"title",value:"Season 1 Legend",rarity:"mythic",icon:"🏆"},{tier:15,title:"Skin: Crimson Overdrive",type:"skin",value:"crimson_myth",rarity:"mythic",icon:"💎"}],Ga={omega_sentinel:{id:"omega_sentinel",name:"OMEGA SENTINEL MK-IV",subtitle:"Tri-Phase Orbital Command Core",maxHp:950,maxShield:380,phases:3,color:"#ff2e63",xpReward:460,coinReward:290,description:"Cycles through Plasma Barrage, Rotating 3D Holo-Shield, and Overdrive Drone Summon phases."},plasma_leviathan:{id:"plasma_leviathan",name:"PLASMA LEVIATHAN",subtitle:"Heavy Siege Dreadnought",maxHp:1300,maxShield:520,phases:3,color:"#f97316",xpReward:600,coinReward:380,description:"Armored 3D dreadnought with exposed thermal vents and EMP shockwave pulses."},cyber_valkyrie:{id:"cyber_valkyrie",name:"CYBER VALKYRIE APEX",subtitle:"High-Mobility Stealth Commander",maxHp:1100,maxShield:450,phases:3,color:"#a855f7",xpReward:680,coinReward:440,description:"Rapid lateral dashes, optical stealth cloaking intervals, and precision laser volleys."}},Hl=[{id:"m01_basic_training",order:1,title:"01. AR Room Calibration & First Contact",category:"training",difficulty:"Beginner",description:"Calibrate your real-world 3D AR room view and neutralize 6 scout drones.",objectiveText:"Eliminate 6 3D Scout Drones",requiredLevel:1,targetKills:6,timeLimitSec:90,enemyTypes:["practice_target","scout_drone"],xpReward:130,coinReward:90},{id:"m02_aim_calibration",order:2,title:"02. Precision Aim Training",category:"aim",difficulty:"Beginner",description:"Track fast-strafing 3D drones across your room using device gyro or touch.",objectiveText:"Destroy 10 moving targets",requiredLevel:1,targetKills:10,timeLimitSec:80,enemyTypes:["practice_target","scout_drone"],xpReward:160,coinReward:110},{id:"m03_accuracy_trial",order:3,title:"03. Viper Marksman Accuracy Trial",category:"accuracy",difficulty:"Standard",description:"Neutralize 8 drones while maintaining at least 55% accuracy.",objectiveText:"8 Eliminations with >= 55% Accuracy",requiredLevel:1,targetKills:8,timeLimitSec:90,minAccuracy:55,enemyTypes:["scout_drone","striker_drone"],xpReward:195,coinReward:135},{id:"m04_reload_drill",order:4,title:"04. Tactical Reload Mastery",category:"reload",difficulty:"Standard",description:"Perform 3 tactical reloads under pressure and eliminate 10 drones.",objectiveText:"10 Kills + 3 Tactical Reloads",requiredLevel:1,targetKills:10,timeLimitSec:100,requiredReloads:3,enemyTypes:["scout_drone","striker_drone"],xpReward:210,coinReward:145},{id:"m05_drone_sweep",order:5,title:"05. Sector Alpha Drone Sweep",category:"elimination",difficulty:"Standard",description:"Clear a mixed Scout and Striker drone squad invading your room.",objectiveText:"Eliminate 14 Hostile Drones",requiredLevel:2,targetKills:14,timeLimitSec:110,enemyTypes:["scout_drone","striker_drone"],xpReward:240,coinReward:165},{id:"m06_relay_defense",order:6,title:"06. Relay Core Defense",category:"defense",difficulty:"Standard",description:"Defend the 3D holographic Relay Core from striker and heavy waves.",objectiveText:"Defend Core & Eliminate 15 Drones",requiredLevel:2,targetKills:15,timeLimitSec:120,defenseCoreHp:320,enemyTypes:["scout_drone","striker_drone","heavy_shield_drone"],xpReward:275,coinReward:190},{id:"m07_shield_breakers",order:7,title:"07. Heavy Shield Breakers",category:"elimination",difficulty:"Hard",description:"Armored Heavy Shield Drones deployed! Use EMP Pulse or core hits.",objectiveText:"Destroy 12 Heavy & Striker Drones",requiredLevel:3,targetKills:12,timeLimitSec:120,enemyTypes:["heavy_shield_drone","striker_drone"],xpReward:310,coinReward:220},{id:"m08_blitz_timer",order:8,title:"08. 60-Second Blitz Challenge",category:"timed",difficulty:"Hard",description:"High-speed arena blitz: clear 12 drones before the countdown hits zero.",objectiveText:"12 Eliminations within 60 seconds",requiredLevel:3,targetKills:12,timeLimitSec:60,enemyTypes:["scout_drone","striker_drone"],xpReward:330,coinReward:235},{id:"m09_boss_omega",order:9,title:"09. BOSS HUNT: Omega Sentinel",category:"boss",difficulty:"Boss",description:"Confront the 3D Omega Sentinel Mk-IV across 3 combat phases.",objectiveText:"Defeat Omega Sentinel Mk-IV",requiredLevel:4,targetKills:1,timeLimitSec:180,bossId:"omega_sentinel",enemyTypes:["boss_omega","scout_drone"],xpReward:500,coinReward:340},{id:"m10_boss_leviathan",order:10,title:"10. BOSS HUNT: Plasma Leviathan",category:"boss",difficulty:"Boss",description:"Shatter the siege shield of the Plasma Leviathan Dreadnought.",objectiveText:"Defeat Plasma Leviathan",requiredLevel:5,targetKills:1,timeLimitSec:200,bossId:"plasma_leviathan",enemyTypes:["boss_leviathan","heavy_shield_drone"],xpReward:650,coinReward:430},{id:"m11_boss_valkyrie",order:11,title:"11. APEX BOSS: Cyber Valkyrie",category:"boss",difficulty:"Boss",description:"Defeat the fastest cloaked 3D drone commander in Mobeen Strike AR.",objectiveText:"Defeat Cyber Valkyrie Apex",requiredLevel:6,targetKills:1,timeLimitSec:210,bossId:"cyber_valkyrie",enemyTypes:["boss_valkyrie","stealth_assassin"],xpReward:820,coinReward:560}],$l=[{id:"daily_elim_15",type:"daily",title:"Daily AR Sweep",description:"Score 15 eliminations in any 3D AR mode today.",progress:0,target:15,xpReward:180,coinReward:140,claimed:!1},{id:"daily_precision_5",type:"daily",title:"Core Precision",description:"Land 5 critical core hits today.",progress:0,target:5,xpReward:150,coinReward:110,claimed:!1},{id:"daily_mission_1",type:"daily",title:"Solo Operation",description:"Complete 1 Solo AR or Mission run.",progress:0,target:1,xpReward:160,coinReward:120,claimed:!1},{id:"weekly_wins_5",type:"weekly",title:"Weekly Champion",description:"Win 5 matches across Solo, FFA, Teams, or Boss Hunt.",progress:0,target:5,xpReward:500,coinReward:380,claimed:!1},{id:"weekly_kills_60",type:"weekly",title:"Drone Terminator",description:"Reach 60 eliminations this week.",progress:0,target:60,xpReward:540,coinReward:420,claimed:!1},{id:"event_neon_surge",type:"event",title:"Special Event: Cyber Vanguard",description:"Defeat any 3D Boss Drone during Season 1.",progress:0,target:1,xpReward:700,coinReward:550,claimed:!1},{id:"col_weapons_4",type:"collection",title:"Arsenal Collector",description:"Unlock 4 weapons in your Army collection.",progress:2,target:4,xpReward:400,coinReward:320,claimed:!1},{id:"ach_first_blood",type:"achievement",title:"First Contact",description:"Complete your first 3D AR combat match.",progress:0,target:1,xpReward:140,coinReward:110,claimed:!1},{id:"ach_boss_slayer",type:"achievement",title:"Apex Boss Slayer",description:"Defeat 3 Boss Drones.",progress:0,target:3,xpReward:650,coinReward:500,claimed:!1}],Sf={default:{hit:"#00f0ff",precision:"#facc15",damage:"#ff2e63",friendly:"#10b981",enemy:"#ff2e63"},protanopia:{hit:"#38bdf8",precision:"#fde047",damage:"#f97316",friendly:"#06b6d4",enemy:"#eab308"},deuteranopia:{hit:"#60a5fa",precision:"#facc15",damage:"#ec4899",friendly:"#38bdf8",enemy:"#f97316"},tritanopia:{hit:"#22d3ee",precision:"#fb7185",damage:"#ef4444",friendly:"#2dd4bf",enemy:"#f43f5e"}},Vl={};class wf{constructor(){F(this,"webVideoEl",null);F(this,"webStream",null);F(this,"cameraActive",!1)}get isAndroid(){return typeof window<"u"&&!!window.MobeenNative?.isNativeAndroid?.()}getAppInfo(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getAppInfo())}catch{}return{appName:"Mobeen Strike AR",packageName:"com.sardarmobeen.mobeenstrikear",versionName:"1.0.0",versionCode:1,creator:"Created & Developed by Sardar Mobeen"}}getBuildSupabaseConfig(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getBuildSupabaseConfig())}catch{return{url:"",anonKey:""}}return{url:Vl?.VITE_SUPABASE_URL||"",anonKey:Vl?.VITE_SUPABASE_ANON_KEY||""}}getDeviceCapabilities(){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.getDeviceCapabilities())}catch{}const e=typeof navigator<"u"?navigator:{},t=!!(e.mediaDevices&&e.mediaDevices.getUserMedia),i=e.hardwareConcurrency||4,n=(e.deviceMemory||4)*1024,r=n<=4096||i<=4;return{manufacturer:"Web Preview",model:"Browser Runtime",device:"web",androidVersion:"N/A (Install APK on Android 12-16 for CameraX & ARCore)",sdkInt:0,totalRamMb:n,availableRamMb:Math.round(n*.55),isLowRamDevice:r,cpuCores:i,hasCamera:t,hasBackCamera:t,cameraHardwareLevel:t?"WEB_MEDIA_DEVICES":"NONE",hasGyroscope:typeof DeviceOrientationEvent<"u",hasRotationVector:typeof DeviceOrientationEvent<"u",hasAccelerometer:typeof DeviceMotionEvent<"u",arCoreSupported:!1,arCoreStatus:"ANDROID_APK_REQUIRED",depthSupported:!1,recommendedArMode:t?"estimated_vision":"practice_fallback",modeExplanation:t?"Browser preview mode: real CameraX and Google ARCore activate automatically inside the Android APK.":"No camera detected. Running Non-AR Practice Arena fallback.",recommendedGraphics:r?"low":"medium",recommendedFps:r?30:60,android12Plus:!1}}hasCameraPermission(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.hasCameraPermission():this.cameraActive}requestCameraPermission(){return this.isAndroid&&window.MobeenNative?new Promise(e=>{const t=i=>{window.removeEventListener("native:cameraPermission",t);const n=i.detail;e(!!n?.granted)};window.addEventListener("native:cameraPermission",t),window.MobeenNative.requestCameraPermission()}):this.startCamera("medium")}async startCamera(e){if(document.body.classList.add("ar-camera-active"),this.isAndroid&&window.MobeenNative)return window.MobeenNative.startCamera(e),window.MobeenNative.startSensors(),this.cameraActive=!0,!0;if(navigator.mediaDevices?.getUserMedia)try{const t=e==="low"?{width:640,height:480}:e==="high"?{width:1280,height:720}:{width:960,height:540};return this.webStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},...t},audio:!1}),this.webVideoEl||(this.webVideoEl=document.createElement("video"),this.webVideoEl.id="web-camera-bg",this.webVideoEl.autoplay=!0,this.webVideoEl.muted=!0,this.webVideoEl.playsInline=!0,document.body.prepend(this.webVideoEl)),this.webVideoEl.srcObject=this.webStream,await this.webVideoEl.play(),this.cameraActive=!0,!0}catch{return this.cameraActive=!1,!1}return!1}stopCamera(){if(document.body.classList.remove("ar-camera-active"),this.cameraActive=!1,this.isAndroid&&window.MobeenNative){window.MobeenNative.stopCamera(),window.MobeenNative.stopSensors();return}this.webStream&&(this.webStream.getTracks().forEach(e=>e.stop()),this.webStream=null),this.webVideoEl&&(this.webVideoEl.remove(),this.webVideoEl=null)}setCameraQuality(e){this.isAndroid&&window.MobeenNative&&window.MobeenNative.setCameraQuality(e)}triggerHaptic(e,t){if(t){if(this.isAndroid&&window.MobeenNative)window.MobeenNative.triggerHaptic(e);else if(typeof navigator<"u"&&navigator.vibrate){const i=e==="heavy_fire"?35:e==="damage"?[40,30,50]:18;navigator.vibrate(i)}}}openExternalAuthUrl(e){this.isAndroid&&window.MobeenNative?window.MobeenNative.openExternalAuthUrl(e):window.location.href=e}getLocalIp(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.getLocalIp():"192.168.1.100"}startLanHost(e,t,i){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.startLanHost(e,t,i))}catch(n){return{ok:!1,error:n.message}}return{ok:!1,error:"LAN Wi-Fi/Hotspot hosting requires the Android APK"}}connectLanHost(e,t){if(this.isAndroid&&window.MobeenNative)try{return JSON.parse(window.MobeenNative.connectLanHost(e,t))}catch(i){return{ok:!1,error:i.message}}return{ok:!1,error:"LAN Wi-Fi connection requires the Android APK"}}sendLanMessage(e){return this.isAndroid&&window.MobeenNative?window.MobeenNative.sendLanMessage(JSON.stringify(e)):!1}startLanDiscovery(){this.isAndroid&&window.MobeenNative&&window.MobeenNative.startLanDiscovery()}stopLan(){this.isAndroid&&window.MobeenNative&&window.MobeenNative.stopLan()}clearCache(){return this.isAndroid&&window.MobeenNative?window.MobeenNative.clearAppCache():!0}onSensor(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n&&e(n)};return window.addEventListener("native:sensor",t),()=>window.removeEventListener("native:sensor",t)}onCoverFrame(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n&&e(n)};return window.addEventListener("native:coverFrame",t),()=>window.removeEventListener("native:coverFrame",t)}onOAuthCallback(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n?.url&&e(n.url)};return window.addEventListener("native:oauthCallback",t),()=>window.removeEventListener("native:oauthCallback",t)}onLanMessage(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n&&e(n)};return window.addEventListener("native:lan:message",t),()=>window.removeEventListener("native:lan:message",t)}onLanRooms(e){if(typeof window>"u")return()=>{};const t=i=>{const n=i.detail;n?.rooms&&e(n.rooms)};return window.addEventListener("native:lan:rooms",t),()=>window.removeEventListener("native:lan:rooms",t)}}const Ve=new wf,Zr="https://ecuzkxkprmjhkesczccp.supabase.co",Qr="sb_publishable_Z7cA3CldyWWrf5qNMHt-pw_r1LhIQQi",wi={cloudConfig:"msar_cloud_config_v2",localState:"msar_local_state_v2",settings:"msar_settings_v2"},Gl={graphics:"medium",fpsLimit:60,batterySaver:!1,cameraQuality:"medium",masterVolume:.85,sfxVolume:.9,musicVolume:.35,hapticsEnabled:!0,crosshairStyle:"tactical_cross",crosshairColor:"#00f0ff",crosshairSize:1,cameraSensitivity:1,aimSensitivity:1,leftHanded:!1,autoRotation:!0,hudOpacity:.9,colorblindMode:"default",language:"en",showCoverOverlay:!0,safePlayAcknowledged:!1};function Mf(s,e){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let i=s;for(let n=0;n<e;n++)i+=t[Math.floor(Math.random()*t.length)];return i}function ys(s){return Math.max(1,Math.floor(Math.sqrt(Math.max(0,s)/180))+1)}function Ef(s){return s>=3200?"Apex Legend":s>=2600?"Cyber Master":s>=2100?"Diamond I":s>=1750?"Platinum I":s>=1450?"Gold I":s>=1200?"Silver I":"Bronze I"}function ql(){return[{item_type:"primary",item_id:"vanguard_plasma",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"primary"},{item_type:"secondary",item_id:"viper_pistol",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"secondary"},{item_type:"tactical",item_id:"shield_device",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"tactical"},{item_type:"grenade",item_id:"energy_grenade",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"grenade"},{item_type:"character",item_id:"vanguard_ops",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"character"},{item_type:"skin",item_id:"obsidian_neon",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"armor_skin"},{item_type:"weapon_skin",item_id:"tactical_alloy",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{}},{item_type:"drone_skin",item_id:"factory_steel",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{}},{item_type:"companion",item_id:"scout_orb",rarity:"common",upgrade_level:1,mastery_xp:0,custom_config:{},equipped_slot:"companion"}]}function Wl(){return[{name:"Alpha Assault",primary:"vanguard_plasma",secondary:"viper_pistol",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"},{name:"Recon Strike",primary:"vanguard_plasma",secondary:"viper_pistol",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"},{name:"Boss Siege",primary:"vanguard_plasma",secondary:"viper_pistol",tactical:"shield_device",grenade:"energy_grenade",character:"vanguard_ops"}]}function ea(s,e,t=!0){const i=e||`guest_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,n=(s||`Striker_${Math.floor(1e3+Math.random()*9e3)}`).replace(/[^a-zA-Z0-9_]/g,"").slice(0,20)||"Striker01";return{id:i,player_code:Mf("MS-",6),username:n,display_name:n,country_code:"PK",avatar_id:"cyber_striker",character_id:"vanguard_ops",armor_skin:"obsidian_neon",drone_skin:"factory_steel",title:"Rookie Striker",badge:"starter_bolt",squad_id:null,squad_name:null,squad_tag:null,is_guest:t,email:null,email_verified:!1,google_linked:!1,level:1,xp:0,coins:850,battle_pass_xp:0,battle_pass_tier:1,daily_login_streak:1,last_daily_claim_date:null,rank_points:1e3,rank_tier:"Bronze I",wins:0,losses:0,draws:0,matches_played:0,kills:0,deaths:0,shots_fired:0,shots_hit:0,precision_hits:0,win_streak:0,best_win_streak:0,total_play_seconds:0,armor_level:1,shield_level:1,active_companion:"scout_orb",online_status:"online",privacy_settings:{profileVisibility:"public",showOnline:!0,allowFriendRequests:!0,allowInvites:!0,showMatchHistory:!0,safePlayParentalLock:!1},alert_settings:{matchInvites:!0,friendRequests:!0,dailyRewards:!0,missionReminders:!0,squadAlerts:!0,events:!0}}}class Af{constructor(){F(this,"supabase",null);F(this,"cloudConfig",{url:Zr,anonKey:Qr});F(this,"state");F(this,"settings");F(this,"listeners",new Set);this.settings=this.loadSettings(),this.state=this.loadLocalState(),this.initCloudClient(),this.bindOAuthDeepLink()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){this.saveLocalState(),this.listeners.forEach(e=>e())}get client(){return this.supabase}get isCloudConnected(){return this.supabase!==null}get isSignedInCloud(){return this.supabase!==null&&!!(this.state.profile&&!this.state.profile.is_guest)}getCloudConfig(){return{...this.cloudConfig}}setCloudConfig(e,t){const i=e.trim().replace(/\/+$/,""),n=t.trim();return!i||!n?(localStorage.removeItem(wi.cloudConfig),this.cloudConfig={url:Zr,anonKey:Qr},this.initCloudClient(),this.emit(),{ok:!0}):i.startsWith("https://")?n.includes("service_role")||n.startsWith("sb_secret_")?{ok:!1,error:"Security block: never enter a service_role or secret key in the client app."}:(this.cloudConfig={url:i,anonKey:n},localStorage.setItem(wi.cloudConfig,JSON.stringify(this.cloudConfig)),this.initCloudClient(),this.emit(),{ok:!0}):{ok:!1,error:"Supabase URL must start with https://"}}initCloudClient(){const e=Ve.getBuildSupabaseConfig();let t={};try{const r=localStorage.getItem(wi.cloudConfig);r&&(t=JSON.parse(r))}catch{}const i=t.url||e.url||Zr,n=t.anonKey||e.anonKey||Qr;this.cloudConfig={url:i,anonKey:n},this.supabase=yf(i,n,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,flowType:"pkce"},realtime:{params:{eventsPerSecond:20}}})}bindOAuthDeepLink(){Ve.onOAuthCallback(async e=>{await this.handleOAuthCallbackUrl(e)})}async handleOAuthCallbackUrl(e){if(!this.supabase)return{ok:!1,error:"Cloud client unavailable"};try{const t=new URL(e),i=t.searchParams.get("code"),n=t.searchParams.get("error_description")||t.searchParams.get("error");if(n)return{ok:!1,error:decodeURIComponent(n)};if(i){const{data:r,error:a}=await this.supabase.auth.exchangeCodeForSession(i);if(a)return{ok:!1,error:a.message};if(r.user)return await this.hydrateFromCloudUser(r.user),this.emit(),{ok:!0}}if(t.hash&&t.hash.includes("access_token=")){const r=new URLSearchParams(t.hash.slice(1)),a=r.get("access_token"),o=r.get("refresh_token");if(a&&o){const{data:l,error:c}=await this.supabase.auth.setSession({access_token:a,refresh_token:o});if(c)return{ok:!1,error:c.message};if(l.user)return await this.hydrateFromCloudUser(l.user),this.emit(),{ok:!0}}}return{ok:!1,error:"OAuth callback contained no authorization code"}}catch(t){return{ok:!1,error:t.message}}}async restoreSession(){if(this.supabase)try{typeof window<"u"&&window.location.search.includes("code=")&&await this.handleOAuthCallbackUrl(window.location.href);const{data:e}=await this.supabase.auth.getUser();if(e.user)return await this.hydrateFromCloudUser(e.user),this.emit(),this.state.profile}catch{}return this.state.profile}async hydrateFromCloudUser(e){if(!this.supabase)return;const t=this.state.profile?.is_guest?{...this.state.profile}:null,i=t?[...this.state.inventory]:[],{data:n}=await this.supabase.from("msar_profiles").select("*, msar_squads(name, tag)").eq("id",e.id).maybeSingle(),r=!!(e.app_metadata?.provider==="google"||e.identities?.some(u=>u.provider==="google"));if(n){const u=n.msar_squads,h=t?Math.max(Number(n.coins),Number(n.coins)+Math.max(0,t.coins-850)):Number(n.coins),f=t?Number(n.xp)+t.xp:Number(n.xp);this.state.profile={...ea(n.username,e.id,!1),...n,coins:h,xp:f,level:ys(f),squad_name:u?.name||null,squad_tag:u?.tag||null,email:e.email||null,email_verified:!!e.email_confirmed_at,google_linked:r,is_guest:!1},t&&(t.xp>0||t.coins>850)&&await this.supabase.from("msar_profiles").update({xp:f,coins:h,level:ys(f),updated_at:new Date().toISOString()}).eq("id",e.id)}else{const u=(t?.username||e.user_metadata?.username||e.user_metadata?.full_name||e.email?.split("@")[0]||"Striker").replace(/[^a-zA-Z0-9_]/g,"").slice(0,15),h=`${u.length>=3?u:"Striker"}_${e.id.slice(0,5)}`,f=ea(h,e.id,!1);f.display_name=e.user_metadata?.full_name||t?.display_name||h,f.avatar_url=e.user_metadata?.avatar_url||null,f.email=e.email||null,f.email_verified=!!e.email_confirmed_at,f.google_linked=r,t&&(f.xp=t.xp,f.level=ys(t.xp),f.coins=Math.max(f.coins,t.coins),f.wins=t.wins,f.kills=t.kills,f.matches_played=t.matches_played),await this.supabase.from("msar_profiles").upsert({id:e.id,player_code:f.player_code,username:f.username,display_name:f.display_name,avatar_url:f.avatar_url,country_code:f.country_code,level:f.level,xp:f.xp,coins:f.coins,wins:f.wins,kills:f.kills,matches_played:f.matches_played,is_guest:!1,online_status:"online"}),this.state.profile=f;const p=i.length>0?i:ql();for(const _ of p)await this.supabase.from("msar_inventory").upsert({user_id:e.id,..._},{onConflict:"user_id,item_type,item_id"})}const[a,o,l,c,d]=await Promise.all([this.supabase.from("msar_inventory").select("*").eq("user_id",e.id),this.supabase.from("msar_mission_progress").select("*").eq("user_id",e.id),this.supabase.from("msar_battle_pass_claims").select("tier").eq("user_id",e.id),this.supabase.from("msar_match_participants").select("*, msar_matches(game_mode, is_multiplayer, is_ranked, ar_mode, duration_seconds, server_validated, metadata)").eq("user_id",e.id).order("created_at",{ascending:!1}).limit(25),this.supabase.from("msar_transactions").select("*").eq("user_id",e.id).order("created_at",{ascending:!1}).limit(30)]);if(a.data&&a.data.length>0&&(this.state.inventory=a.data),o.data){const u={};for(const h of o.data)u[h.mission_id]=h;this.state.missions=u}l.data&&(this.state.claimedBattlePassTiers=l.data.map(u=>Number(u.tier))),d.data&&(this.state.transactions=d.data),c.data&&(this.state.matches=c.data.map(u=>{const h=u.msar_matches||{},f=h.metadata||{};return{id:String(u.match_id||u.id),game_mode:String(h.game_mode||"solo"),is_multiplayer:!!h.is_multiplayer,is_ranked:!!h.is_ranked,ar_mode:h.ar_mode||"estimated_vision",duration_seconds:Number(h.duration_seconds||0),outcome:u.outcome||"win",kills:Number(u.kills||0),deaths:Number(u.deaths||0),shots_fired:Number(u.shots_fired||0),shots_hit:Number(u.shots_hit||0),precision_hits:Number(u.precision_hits||0),accuracy:Number(u.accuracy||0),damage_dealt:Number(u.damage_dealt||0),xp_earned:Number(u.xp_earned||0),coins_earned:Number(u.coins_earned||0),rank_delta:Number(u.rank_delta||0),server_validated:!!h.server_validated,mission_id:f.mission_id||null,waves_cleared:Number(f.waves_cleared||0),boss_defeated:!!f.boss_defeated,opponents:Array.isArray(u.opponents)?u.opponents:[],created_at:String(u.created_at||new Date().toISOString())}})),await this.supabase.from("msar_profiles").update({online_status:"online",last_seen_at:new Date().toISOString()}).eq("id",e.id),this.pushLocalNotification("system","Cloud Account Synced",`Welcome back, ${this.state.profile?.display_name}!`)}async signInWithGoogle(){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const e=Ve.isAndroid?"com.sardarmobeen.mobeenstrikear://auth/callback":window.location.origin+window.location.pathname,{data:t,error:i}=await this.supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:e,skipBrowserRedirect:Ve.isAndroid,queryParams:{prompt:"select_account",access_type:"offline"}}});return i?{ok:!1,error:i.message}:(t?.url&&Ve.isAndroid&&Ve.openExternalAuthUrl(t.url),{ok:!0,message:"Opening Google Sign-In..."})}async signInEmail(e,t){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const{data:i,error:n}=await this.supabase.auth.signInWithPassword({email:e.trim(),password:t});return n?{ok:!1,error:n.message}:(i.user&&(await this.hydrateFromCloudUser(i.user),this.emit()),{ok:!0})}async signUpEmail(e,t,i){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const n=i.trim().replace(/[^a-zA-Z0-9_]/g,"").slice(0,20);if(n.length<3)return{ok:!1,error:"Username must be at least 3 characters."};const{data:r,error:a}=await this.supabase.auth.signUp({email:e.trim(),password:t,options:{data:{username:n,full_name:n},emailRedirectTo:Ve.isAndroid?"com.sardarmobeen.mobeenstrikear://auth/callback":window.location.origin}});return a?{ok:!1,error:a.message}:r.user&&r.session?(await this.hydrateFromCloudUser(r.user),this.emit(),{ok:!0,message:"Account created & signed in!"}):{ok:!0,message:"Account created! Please verify your email inbox to finish signing in."}}async signInGuest(e){return(!this.state.profile||!this.state.profile.is_guest)&&(this.state.profile=ea(e?.trim()||void 0,void 0,!0)),this.emit(),{ok:!0,message:"Offline Guest Mode active — Solo 3D AR, Army, Factory & Coins work offline and merge automatically when you link Google/Email!"}}async linkGuestWithEmail(e,t){const i=this.state.profile?.username||"Striker";return this.signUpEmail(e,t,i)}async resetPassword(e){if(!this.supabase)return{ok:!1,error:"Cloud backend not configured."};const{error:t}=await this.supabase.auth.resetPasswordForEmail(e.trim(),{redirectTo:Ve.isAndroid?"com.sardarmobeen.mobeenstrikear://auth/callback":window.location.origin});return t?{ok:!1,error:t.message}:{ok:!0,message:"Password reset link sent to your email."}}async updatePassword(e){if(!this.supabase)return{ok:!1,error:"Cloud account required."};const{error:t}=await this.supabase.auth.updateUser({password:e});return t?{ok:!1,error:t.message}:{ok:!0}}async signOut(){this.supabase&&this.state.profile&&!this.state.profile.is_guest&&(await this.supabase.from("msar_profiles").update({online_status:"offline",last_seen_at:new Date().toISOString()}).eq("id",this.state.profile.id),await this.supabase.auth.signOut()),this.state.profile=null,this.emit()}async deleteAccount(){if(this.supabase&&this.state.profile&&!this.state.profile.is_guest){const{error:e}=await this.supabase.functions.invoke("msar-delete-account",{body:{}});if(e)return{ok:!1,error:e.message};await this.supabase.auth.signOut()}return localStorage.removeItem(wi.localState),this.state=this.createEmptyState(),this.emit(),{ok:!0}}getState(){return this.state}getProfile(){return this.state.profile}getSettings(){return{...this.settings}}getActiveLoadout(){return this.state.loadouts[this.state.activeLoadoutIndex]||this.state.loadouts[0]}selectLoadout(e){e>=0&&e<this.state.loadouts.length&&(this.state.activeLoadoutIndex=e,this.emit())}updateActiveLoadout(e){const t=this.getActiveLoadout();this.state.loadouts[this.state.activeLoadoutIndex]={...t,...e},e.character&&this.state.profile&&(this.state.profile.character_id=e.character),this.isSignedInCloud&&this.state.profile&&this.supabase.from("msar_profiles").update({loadouts:this.state.loadouts,active_loadout_index:this.state.activeLoadoutIndex,character_id:this.state.profile.character_id}).eq("id",this.state.profile.id),this.emit()}updateSettings(e){return this.settings={...this.settings,...e},localStorage.setItem(wi.settings,JSON.stringify(this.settings)),this.emit(),this.settings}async updateProfile(e){if(!this.state.profile)return{ok:!1,error:"Not signed in"};if(this.state.profile={...this.state.profile,...e},this.isSignedInCloud){const t=this.state.profile,{error:i}=await this.supabase.from("msar_profiles").update({display_name:t.display_name,country_code:t.country_code,avatar_id:t.avatar_id,character_id:t.character_id,armor_skin:t.armor_skin,title:t.title,badge:t.badge,armor_level:t.armor_level,shield_level:t.shield_level,active_companion:t.active_companion,privacy_settings:t.privacy_settings,alert_settings:t.alert_settings,updated_at:new Date().toISOString()}).eq("id",t.id);if(i)return{ok:!1,error:i.message}}return this.emit(),{ok:!0}}isItemUnlocked(e,t){return this.state.inventory.some(i=>i.item_type===e&&i.item_id===t)}getInventoryItem(e,t){return this.state.inventory.find(i=>i.item_type===e&&i.item_id===t)}getWeaponCustomization(e){const t=$t.find(r=>r.id===e)||$t[0],n=this.getInventoryItem(t.slot,e)?.custom_config||{};return{skinId:n.skinId||"tactical_alloy",primaryColor:n.primaryColor||t.bodyColor,energyColor:n.energyColor||t.beamColor,animatedFinish:n.animatedFinish||"none",optics:!!n.optics,energyCore:!!n.energyCore,coolingVent:!!n.coolingVent}}async saveWeaponCustomization(e,t){const i=$t.find(r=>r.id===e);if(!i)return;const n=this.getInventoryItem(i.slot,e);n&&(n.custom_config={...n.custom_config,...t},this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_inventory").update({custom_config:n.custom_config}).eq("user_id",this.state.profile.id).eq("item_type",i.slot).eq("item_id",e),this.emit())}async purchaseItem(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};if(this.isItemUnlocked(e.type,e.id))return{ok:!0};if(e.requiredLevel&&t.level<e.requiredLevel)return{ok:!1,error:`Requires Level ${e.requiredLevel}`};if(t.coins<e.cost)return{ok:!1,error:`Insufficient coins (need ${e.cost}, have ${t.coins})`};t.coins-=e.cost;const i={item_type:e.type,item_id:e.id,rarity:e.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}};this.state.inventory.push(i);const n={id:`tx_${Date.now()}`,item_id:e.id,item_name:e.name,category:e.type,coins_spent:e.cost,coins_earned:0,balance_after:t.coins,created_at:new Date().toISOString()};this.state.transactions=[n,...this.state.transactions].slice(0,40);const r=this.state.challenges.find(a=>a.id==="col_weapons_4");if(r&&(e.type==="primary"||e.type==="secondary")){const a=this.state.inventory.filter(o=>o.item_type==="primary"||o.item_type==="secondary").length;r.progress=Math.min(r.target,a)}return this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_profiles").update({coins:t.coins}).eq("id",t.id),this.supabase.from("msar_inventory").upsert({user_id:t.id,...i},{onConflict:"user_id,item_type,item_id"}),this.supabase.from("msar_transactions").insert({user_id:t.id,item_id:e.id,item_name:e.name,category:e.type,coins_spent:e.cost,balance_after:t.coins})]),this.emit(),{ok:!0}}async purchaseBundle(e){const t=bd.find(r=>r.id===e),i=this.state.profile;if(!t||!i)return{ok:!1,error:"Bundle unavailable"};if(i.coins<t.cost)return{ok:!1,error:`Need ${t.cost} coins`};i.coins-=t.cost;const n={gaper:{type:"secondary",rarity:"uncommon"},onyx:{type:"secondary",rarity:"rare"},cyber_magenta:{type:"weapon_skin",rarity:"rare"},emp_pulse:{type:"grenade",rarity:"rare"},ghost_recon:{type:"character",rarity:"rare"},tactical_scanner:{type:"tactical",rarity:"rare"}};for(const r of t.items){const a=n[r];a&&!this.isItemUnlocked(a.type,r)&&this.state.inventory.push({item_type:a.type,item_id:r,rarity:a.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}})}return this.state.transactions=[{id:`tx_${Date.now()}`,item_id:t.id,item_name:t.name,category:"bundle",coins_spent:t.cost,coins_earned:0,balance_after:i.coins,created_at:new Date().toISOString()},...this.state.transactions].slice(0,40),this.isSignedInCloud&&await this.supabase.from("msar_profiles").update({coins:i.coins}).eq("id",i.id),this.emit(),{ok:!0}}async upgradeWeapon(e){const t=$t.find(a=>a.id===e),i=this.state.profile;if(!t||!i)return{ok:!1,error:"Weapon not found"};const n=this.getInventoryItem(t.slot,e);if(!n)return{ok:!1,error:"Unlock weapon first"};if(n.upgrade_level>=5)return{ok:!1,error:"Max upgrade level (5)"};const r=n.upgrade_level*220;return i.coins<r?{ok:!1,error:`Need ${r} coins`}:(i.coins-=r,n.upgrade_level+=1,this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_profiles").update({coins:i.coins}).eq("id",i.id),this.supabase.from("msar_inventory").update({upgrade_level:n.upgrade_level}).eq("user_id",i.id).eq("item_type",t.slot).eq("item_id",e)]),this.emit(),{ok:!0})}async claimDailyLoginReward(){const e=this.state.profile;if(!e)return{ok:!1,error:"Sign in required"};const t=new Date().toISOString().slice(0,10);if(e.last_daily_claim_date===t)return{ok:!1,error:"Already claimed today! Come back tomorrow."};const i=150+Math.min(6,e.daily_login_streak)*50;return e.coins+=i,e.daily_login_streak+=1,e.last_daily_claim_date=t,this.state.transactions=[{id:`daily_${Date.now()}`,item_id:"daily_login",item_name:`Day ${e.daily_login_streak} Login Bonus`,category:"daily_reward",coins_spent:0,coins_earned:i,balance_after:e.coins,created_at:new Date().toISOString()},...this.state.transactions].slice(0,40),this.isSignedInCloud&&await this.supabase.from("msar_profiles").update({coins:e.coins,daily_login_streak:e.daily_login_streak,last_daily_claim_date:t}).eq("id",e.id),this.emit(),{ok:!0,coins:i}}async claimBattlePassTier(e){const t=this.state.profile,i=Sd.find(n=>n.tier===e);if(!t||!i)return{ok:!1,error:"Reward unavailable"};if(t.battle_pass_tier<e)return{ok:!1,error:`Reach Battle Pass Tier ${e} first`};if(this.state.claimedBattlePassTiers.includes(e))return{ok:!1,error:"Already claimed"};if(this.state.claimedBattlePassTiers.push(e),i.type==="coins")t.coins+=Number(i.value);else if(i.type==="skin")this.isItemUnlocked("weapon_skin",String(i.value))||this.state.inventory.push({item_type:"weapon_skin",item_id:String(i.value),rarity:i.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}});else if(i.type==="drone_skin")this.isItemUnlocked("drone_skin",String(i.value))||this.state.inventory.push({item_type:"drone_skin",item_id:String(i.value),rarity:i.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}});else if(i.type==="weapon"){const n=$t.find(r=>r.id===i.value);n&&!this.isItemUnlocked(n.slot,n.id)&&this.state.inventory.push({item_type:n.slot,item_id:n.id,rarity:n.rarity,upgrade_level:1,mastery_xp:0,custom_config:{}})}else i.type==="title"?t.title=String(i.value):i.type==="badge"&&(t.badge=String(i.value));return this.isSignedInCloud&&await Promise.all([this.supabase.from("msar_battle_pass_claims").upsert({user_id:t.id,season_id:"S1_CYBER_VANGUARD",tier:e},{onConflict:"user_id,season_id,tier"}),this.supabase.from("msar_profiles").update({coins:t.coins,title:t.title,badge:t.badge}).eq("id",t.id)]),this.emit(),{ok:!0,message:`Claimed Tier ${e}: ${i.title}!`}}getWeaponStats(e){const t=$t.find(a=>a.id===e)||$t[0],i=this.getInventoryItem(t.slot,e),n=i?.upgrade_level||1,r=i?.custom_config||{};return{damage:Math.round(t.damage*(1+(n-1)*.12)*(r.energyCore?1.15:1)),accuracyStat:Math.min(99,t.accuracyStat+(n-1)*2+(r.optics?6:0)),fireRateMs:Math.round(t.fireRateMs*(r.coolingVent?.88:1)),ammoCapacity:t.ammoCapacity+(n-1)*2,reloadMs:Math.round(t.reloadMs*(r.coolingVent?.85:1)),precisionMultiplier:Number((t.precisionMultiplier+(r.optics?.25:0)).toFixed(2))}}async submitMatchResult(e){const t=this.state.profile,i=e.shots_fired>0?Number((e.shots_hit/e.shots_fired*100).toFixed(1)):0,n=`msar_${Date.now()}_${Math.random().toString(36).slice(2,10)}`;let r=!1,a=(e.outcome==="win"?180:e.outcome==="draw"?95:55)+e.kills*24+e.precision_hits*12+(e.waves_cleared||0)*40+(e.boss_defeated?180:0),o=(e.outcome==="win"?95:e.outcome==="draw"?50:30)+e.kills*10+(e.waves_cleared||0)*20+(e.boss_defeated?150:0),l=Math.round(a*.65),c=e.is_ranked||e.is_multiplayer?e.outcome==="win"?30:e.outcome==="draw"?6:-16:e.outcome==="win"?10:0,d=n;if(this.isSignedInCloud&&t)try{const{data:h,error:f}=await this.supabase.functions.invoke("msar-validate-match",{body:{...e,client_match_nonce:n}});!f&&h&&!h.duplicate&&(r=!!h.validated,a=Number(h.xp_earned??a),o=Number(h.coins_earned??o),l=Number(h.bp_xp_earned??l),c=Number(h.rank_delta??c),d=String(h.match_id||d))}catch{}const u={id:d,game_mode:e.game_mode,is_multiplayer:e.is_multiplayer,is_ranked:e.is_ranked,ar_mode:e.ar_mode,duration_seconds:e.duration_seconds,outcome:e.outcome,kills:e.kills,deaths:e.deaths,shots_fired:e.shots_fired,shots_hit:e.shots_hit,precision_hits:e.precision_hits,accuracy:i,damage_dealt:e.damage_dealt,xp_earned:a,coins_earned:o,rank_delta:c,server_validated:r,mission_id:e.mission_id||null,waves_cleared:e.waves_cleared||0,boss_defeated:e.boss_defeated||!1,opponents:e.opponents||[],created_at:new Date().toISOString()};if(t){t.xp+=a,t.level=ys(t.xp),t.coins+=o,t.battle_pass_xp+=l,t.battle_pass_tier=Math.min(15,Math.floor(t.battle_pass_xp/450)+1),t.rank_points=Math.max(0,t.rank_points+c),t.rank_tier=Ef(t.rank_points),t.matches_played+=1,e.outcome==="win"?(t.wins+=1,t.win_streak+=1,t.best_win_streak=Math.max(t.best_win_streak,t.win_streak)):e.outcome==="loss"?(t.losses+=1,t.win_streak=0):t.draws+=1,t.kills+=e.kills,t.deaths+=e.deaths,t.shots_fired+=e.shots_fired,t.shots_hit+=e.shots_hit,t.precision_hits+=e.precision_hits,t.total_play_seconds+=e.duration_seconds;const h=this.getActiveLoadout(),f=this.getInventoryItem("primary",h.primary);f&&(f.mastery_xp=(f.mastery_xp||0)+e.kills*15+25)}if(e.mission_id){const h=this.state.missions[e.mission_id],f=e.mission_stars||(e.outcome==="win"?1:0);this.state.missions[e.mission_id]={mission_id:e.mission_id,completed:!!(h?.completed||e.outcome==="win"),stars:Math.max(h?.stars||0,f),best_score:Math.max(h?.best_score||0,e.damage_dealt+e.kills*100),best_time_seconds:e.outcome==="win"?h?.best_time_seconds?Math.min(h.best_time_seconds,e.duration_seconds):e.duration_seconds:h?.best_time_seconds||null,attempts:(h?.attempts||0)+1}}for(const h of this.state.challenges)h.id==="daily_elim_15"||h.id==="weekly_kills_60"?h.progress=Math.min(h.target,h.progress+e.kills):h.id==="daily_precision_5"?h.progress=Math.min(h.target,h.progress+e.precision_hits):(h.id==="daily_mission_1"&&e.outcome==="win"||h.id==="weekly_wins_5"&&e.outcome==="win"||(h.id==="event_neon_surge"||h.id==="ach_boss_slayer")&&e.boss_defeated||h.id==="ach_first_blood")&&(h.progress=Math.min(h.target,h.progress+1));return this.state.matches=[u,...this.state.matches].slice(0,50),this.state.rewards=[{id:`rew_${Date.now()}`,source:e.game_mode,title:`${e.game_mode.toUpperCase()} (${e.outcome.toUpperCase()})`,xp_delta:a,coins_delta:o,created_at:new Date().toISOString()},...this.state.rewards].slice(0,50),this.emit(),u}claimChallenge(e){const t=this.state.challenges.find(n=>n.id===e),i=this.state.profile;return!t||!i?{ok:!1,error:"Challenge not found"}:t.claimed?{ok:!1,error:"Already claimed"}:t.progress<t.target?{ok:!1,error:"Complete objective first"}:(t.claimed=!0,i.xp+=t.xpReward,i.coins+=t.coinReward,i.level=ys(i.xp),this.isSignedInCloud&&this.supabase.from("msar_profiles").update({xp:i.xp,coins:i.coins,level:i.level}).eq("id",i.id),this.emit(),{ok:!0})}async createSquad(e,t,i){const n=this.state.profile;if(!n)return{ok:!1,error:"Sign in required"};const r=e.trim().slice(0,28),a=t.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5);if(r.length<3||a.length<2)return{ok:!1,error:"Squad name (3+ chars) and tag (2-5 chars) required."};let o=`sq_${Date.now()}`;if(this.isSignedInCloud){const{data:l,error:c}=await this.supabase.from("msar_squads").insert({name:r,tag:a,badge:i,leader_id:n.id}).select("id").single();if(c||!l)return{ok:!1,error:c?.message||"Could not create squad"};o=l.id,await Promise.all([this.supabase.from("msar_squad_members").upsert({squad_id:o,user_id:n.id,role:"leader"}),this.supabase.from("msar_profiles").update({squad_id:o}).eq("id",n.id)])}return n.squad_id=o,n.squad_name=r,n.squad_tag=a,this.state.mySquad={id:o,name:r,tag:a,badge:i,description:"Elite AR Strike Squad",leader_id:n.id,total_xp:n.xp,total_wins:n.wins,total_matches:n.matches_played,member_count:1,members:[{user_id:n.id,username:n.username,role:"leader",level:n.level}]},this.emit(),{ok:!0}}async fetchPublicSquads(){if(this.isSignedInCloud){const{data:e}=await this.supabase.from("msar_squad_leaderboard").select("*").limit(30);if(e&&e.length>0)return e}return this.state.mySquad?[this.state.mySquad]:[]}async joinSquad(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};if(this.isSignedInCloud){const{error:i}=await this.supabase.from("msar_squad_members").upsert({squad_id:e.id,user_id:t.id,role:"member"},{onConflict:"user_id"});if(i)return{ok:!1,error:i.message};await this.supabase.from("msar_profiles").update({squad_id:e.id}).eq("id",t.id)}return t.squad_id=e.id,t.squad_name=e.name,t.squad_tag=e.tag,this.state.mySquad=e,this.emit(),{ok:!0}}async leaveSquad(){const e=this.state.profile;e&&(this.isSignedInCloud&&e.squad_id&&await Promise.all([this.supabase.from("msar_squad_members").delete().eq("user_id",e.id),this.supabase.from("msar_profiles").update({squad_id:null}).eq("id",e.id)]),e.squad_id=null,e.squad_name=null,e.squad_tag=null,this.state.mySquad=null,this.emit())}async searchPlayers(e){if(!this.isSignedInCloud||!e.trim())return[];const t=e.trim(),{data:i}=await this.supabase.from("msar_profiles").select("*").or(`username.ilike.%${t}%,player_code.ilike.%${t}%`).limit(15),n=this.state.profile?.id;return(i||[]).filter(r=>r.id!==n&&!this.state.blockedIds.includes(r.id))}async loadFriends(){const e=this.state.profile;if(!this.isSignedInCloud||!e)return this.state.friends;const{data:t}=await this.supabase.from("msar_friendships").select("id, requester_id, addressee_id, status").or(`requester_id.eq.${e.id},addressee_id.eq.${e.id}`).in("status",["pending","accepted"]);if(!t||t.length===0)return this.state.friends=[],this.emit(),[];const i=t.map(a=>a.requester_id===e.id?a.addressee_id:a.requester_id),{data:n}=await this.supabase.from("msar_profiles").select("id, username, display_name, player_code, level, rank_tier, online_status").in("id",i),r=new Map((n||[]).map(a=>[a.id,a]));return this.state.friends=t.map(a=>{const o=a.requester_id===e.id?a.addressee_id:a.requester_id,l=r.get(o);return l?{friendship_id:String(a.id),user_id:o,username:l.username,display_name:l.display_name,player_code:l.player_code,level:l.level,rank_tier:l.rank_tier,online_status:l.online_status,status:a.status==="accepted"?"accepted":a.addressee_id===e.id?"pending_incoming":"pending_outgoing"}:null}).filter(a=>a!==null),this.emit(),this.state.friends}async sendFriendRequest(e){const t=this.state.profile;if(!this.isSignedInCloud||!t)return{ok:!1,error:"Sign in with Google or Email to add online friends."};const{error:i}=await this.supabase.from("msar_friendships").insert({requester_id:t.id,addressee_id:e,status:"pending"});return i?{ok:!1,error:i.message}:(await this.loadFriends(),{ok:!0})}async respondFriendRequest(e,t){this.isSignedInCloud&&(await this.supabase.from("msar_friendships").update({status:t?"accepted":"rejected"}).eq("id",Number(e)),await this.loadFriends())}async removeFriend(e){this.isSignedInCloud?(await this.supabase.from("msar_friendships").delete().eq("id",Number(e)),await this.loadFriends()):(this.state.friends=this.state.friends.filter(t=>t.friendship_id!==e),this.emit())}async blockPlayer(e){this.state.blockedIds.includes(e)||this.state.blockedIds.push(e),this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_blocked_players").upsert({blocker_id:this.state.profile.id,blocked_id:e},{onConflict:"blocker_id,blocked_id"}),this.emit()}async reportPlayer(e,t,i){this.isSignedInCloud&&this.state.profile&&await this.supabase.from("msar_reports").insert({reporter_id:this.state.profile.id,reported_id:e,reason:t,details:i.slice(0,480)})}async sendRoomInvite(e,t){const i=this.state.profile;if(!this.isSignedInCloud||!i)return{ok:!1,error:"Online account required for cloud invites."};const{error:n}=await this.supabase.from("msar_room_invites").insert({room_id:e,sender_id:i.id,recipient_id:t});return n?{ok:!1,error:n.message}:{ok:!0}}async fetchWorldLeaderboard(){if(this.isSignedInCloud){const{data:i}=await this.supabase.from("msar_world_leaderboard").select("*").limit(50);if(i&&i.length>0)return{live:!0,rows:i}}const e=this.state.profile;if(!e)return{live:!1,rows:[]};const t=e.shots_fired>0?Number((e.shots_hit/e.shots_fired*100).toFixed(1)):0;return{live:!1,rows:[{id:e.id,player_code:e.player_code,username:e.username,display_name:e.display_name,country_code:e.country_code,avatar_id:e.avatar_id,level:e.level,xp:e.xp,rank_points:e.rank_points,rank_tier:e.rank_tier,wins:e.wins,kills:e.kills,squad_name:e.squad_name,accuracy:t}]}}pushLocalNotification(e,t,i){this.state.notifications=[{id:`n_${Date.now()}_${Math.random()}`,category:e,title:t,body:i,is_read:!1,created_at:new Date().toISOString()},...this.state.notifications].slice(0,25),this.emit()}markAllNotificationsRead(){this.state.notifications.forEach(e=>e.is_read=!0),this.emit()}async upgradeSuit(e){const t=this.state.profile;if(!t)return{ok:!1,error:"Sign in required"};const i=e==="armor"?t.armor_level:t.shield_level;if(i>=10)return{ok:!1,error:"Already Max Level (10)"};const n=i*200;return t.coins<n?{ok:!1,error:`Need ${n} coins`}:(t.coins-=n,e==="armor"?t.armor_level+=1:t.shield_level+=1,await this.updateProfile({coins:t.coins,armor_level:t.armor_level,shield_level:t.shield_level}),{ok:!0})}clearAllCache(){Ve.clearCache(),localStorage.removeItem(wi.settings),this.settings=this.loadSettings(),this.emit()}createEmptyState(){return{profile:null,inventory:ql(),loadouts:Wl(),activeLoadoutIndex:0,missions:{},matches:[],rewards:[],transactions:[],claimedBattlePassTiers:[],challenges:$l.map(e=>({...e})),notifications:[{id:"welcome_1",category:"daily_reward",title:"Daily Login Bonus Ready!",body:"Claim your free Arena Coins in the Store.",is_read:!1,created_at:new Date().toISOString()},{id:"welcome_2",category:"event",title:"Season 1: Cyber Vanguard Live",body:"Earn free Battle Pass rewards including Onyx Pistol & Crimson Overdrive skin.",is_read:!1,created_at:new Date().toISOString()}],friends:[],blockedIds:[],mySquad:null}}loadLocalState(){try{const e=localStorage.getItem(wi.localState);if(e){const t=JSON.parse(e);return{...this.createEmptyState(),...t,loadouts:t.loadouts&&t.loadouts.length>0?t.loadouts:Wl(),challenges:t.challenges&&t.challenges.length>0?t.challenges:$l.map(i=>({...i}))}}}catch{}return this.createEmptyState()}saveLocalState(){try{localStorage.setItem(wi.localState,JSON.stringify(this.state))}catch{}}loadSettings(){try{const t=localStorage.getItem(wi.settings);if(t)return{...Gl,...JSON.parse(t)}}catch{}const e=Ve.getDeviceCapabilities();return{...Gl,graphics:e.recommendedGraphics,fpsLimit:e.recommendedFps,cameraQuality:e.isLowRamDevice?"low":"medium",batterySaver:e.isLowRamDevice}}}const N=new Af;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Go="171",Tf=0,jl=1,Cf=2,wd=1,Rf=2,Ri=3,Ki=0,Vt=1,Li=2,Xi=0,Jn=1,Xl=2,Yl=3,Kl=4,Pf=5,pn=100,Lf=101,Df=102,If=103,kf=104,Uf=200,Nf=201,Of=202,Ff=203,qa=204,Wa=205,Bf=206,zf=207,Hf=208,$f=209,Vf=210,Gf=211,qf=212,Wf=213,jf=214,ja=0,Xa=1,Ya=2,ns=3,Ka=4,Ja=5,Za=6,Qa=7,Md=0,Xf=1,Yf=2,Yi=0,Kf=1,Jf=2,Zf=3,Fr=4,Qf=5,ep=6,tp=7,Ed=300,ss=301,rs=302,eo=303,to=304,Br=306,Os=1e3,gn=1001,io=1002,fi=1003,ip=1004,Zs=1005,vi=1006,ta=1007,_n=1008,Ni=1009,Ad=1010,Td=1011,Fs=1012,qo=1013,yn=1014,Di=1015,zs=1016,Wo=1017,jo=1018,as=1020,Cd=35902,Rd=1021,Pd=1022,hi=1023,Ld=1024,Dd=1025,Zn=1026,os=1027,Id=1028,Xo=1029,kd=1030,Yo=1031,Ko=1033,wr=33776,Mr=33777,Er=33778,Ar=33779,no=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,uo=37808,ho=37809,fo=37810,po=37811,mo=37812,go=37813,_o=37814,vo=37815,yo=37816,bo=37817,xo=37818,So=37819,wo=37820,Mo=37821,Tr=36492,Eo=36494,Ao=36495,Ud=36283,To=36284,Co=36285,Ro=36286,np=3200,sp=3201,Nd=0,rp=1,ji="",ti="srgb",ls="srgb-linear",Lr="linear",it="srgb",Dn=7680,Jl=519,ap=512,op=513,lp=514,Od=515,cp=516,dp=517,up=518,hp=519,Zl=35044,Ql="300 es",Ii=2e3,Dr=2001;class ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ia=Math.PI/180,Po=180/Math.PI;function Hs(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[s&255]+Ct[s>>8&255]+Ct[s>>16&255]+Ct[s>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Ge(s,e,t){return Math.max(e,Math.min(t,s))}function fp(s,e){return(s%e+e)%e}function na(s,e,t){return(1-t)*s+t*e}function bs(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ht(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class He{constructor(e=0,t=0){He.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(e,t,i,n,r,a,o,l,c){Ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=n,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],f=i[5],p=i[8],_=n[0],g=n[3],m=n[6],M=n[1],S=n[4],v=n[7],T=n[2],A=n[5],C=n[8];return r[0]=a*_+o*M+l*T,r[3]=a*g+o*S+l*A,r[6]=a*m+o*v+l*C,r[1]=c*_+d*M+u*T,r[4]=c*g+d*S+u*A,r[7]=c*m+d*v+u*C,r[2]=h*_+f*M+p*T,r[5]=h*g+f*S+p*A,r[8]=h*m+f*v+p*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+n*r*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,f=c*r-a*l,p=t*u+i*h+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(n*c-d*i)*_,e[2]=(o*i-n*a)*_,e[3]=h*_,e[4]=(d*t-n*l)*_,e[5]=(n*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sa.makeScale(e,t)),this}rotate(e){return this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new Ne;function Fd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pp(){const s=Ir("canvas");return s.style.display="block",s}const ec={};function jn(s){s in ec||(ec[s]=!0,console.warn(s))}function mp(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function gp(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _p(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const tc=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){const s={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(n.r=ki(n.r),n.g=ki(n.g),n.b=ki(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b))),n},fromWorkingColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},toWorkingColorSpace:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ji?Lr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ls]:{primaries:e,whitePoint:i,transfer:Lr,toXYZ:tc,fromXYZ:ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:i,transfer:it,toXYZ:tc,fromXYZ:ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),s}const Ze=vp();function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let In;class yp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{In===void 0&&(In=Ir("canvas")),In.width=e.width,In.height=e.height;const i=In.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=In}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ir("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bp=0;class Bd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ra(n[a].image)):r.push(ra(n[a]))}else r=ra(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function ra(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xp=0;class Ot extends ps{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=gn,n=gn,r=vi,a=_n,o=hi,l=Ni,c=Ot.DEFAULT_ANISOTROPY,d=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Hs(),this.name="",this.source=new Bd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Ed;Ot.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,i=0,n=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(f+1)/2,T=(m+1)/2,A=(d+h)/4,C=(u+_)/4,L=(p+g)/4;return S>v&&S>T?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=A/i,r=C/i):v>T?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=A/n,r=L/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=C/r,n=L/r),this.set(i,n,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-_)/M,this.z=(h-d)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sp extends ps{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ot(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Bd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Sp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class zd extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=fi,this.minFilter=fi,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wp extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=fi,this.minFilter=fi,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $s{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],d=i[n+2],u=i[n+3];const h=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(u!==_||l!==h||c!==f||d!==p){let g=1-o;const m=l*h+c*f+d*p+u*_,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const T=Math.sqrt(S),A=Math.atan2(T,m*M);g=Math.sin(g*A)/T,o=Math.sin(o*A)/T}const v=o*M;if(l=l*g+h*v,c=c*g+f*v,d=d*g+p*v,u=u*g+_*v,g===1-o){const T=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=T,c*=T,d*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],d=i[n+3],u=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+d*u+l*f-c*h,e[t+1]=l*p+d*h+c*u-o*f,e[t+2]=c*p+d*f+o*h-l*u,e[t+3]=d*p-o*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(n/2),u=o(r/2),h=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u-h*f*p;break;case"YXZ":this._x=h*d*u+c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u+h*f*p;break;case"ZXY":this._x=h*d*u-c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u-h*f*p;break;case"ZYX":this._x=h*d*u-c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u+h*f*p;break;case"YZX":this._x=h*d*u+c*f*p,this._y=c*f*u+h*d*p,this._z=c*d*p-h*f*u,this._w=c*d*u-h*f*p;break;case"XZY":this._x=h*d*u-c*f*p,this._y=c*f*u-h*d*p,this._z=c*d*p+h*f*u,this._w=c*d*u+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+n*c-r*l,this._y=n*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-n*o,this._w=a*d-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=n*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),d=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=n+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const aa=new D,nc=new $s;class Vs{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qs.copy(i.boundingBox)),Qs.applyMatrix4(e.matrixWorld),this.union(Qs)}const n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),er.subVectors(this.max,xs),kn.subVectors(e.a,xs),Un.subVectors(e.b,xs),Nn.subVectors(e.c,xs),Oi.subVectors(Un,kn),Fi.subVectors(Nn,Un),sn.subVectors(kn,Nn);let t=[0,-Oi.z,Oi.y,0,-Fi.z,Fi.y,0,-sn.z,sn.y,Oi.z,0,-Oi.x,Fi.z,0,-Fi.x,sn.z,0,-sn.x,-Oi.y,Oi.x,0,-Fi.y,Fi.x,0,-sn.y,sn.x,0];return!oa(t,kn,Un,Nn,er)||(t=[1,0,0,0,1,0,0,0,1],!oa(t,kn,Un,Nn,er))?!1:(tr.crossVectors(Oi,Fi),t=[tr.x,tr.y,tr.z],oa(t,kn,Un,Nn,er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Mi=[new D,new D,new D,new D,new D,new D,new D,new D],ai=new D,Qs=new Vs,kn=new D,Un=new D,Nn=new D,Oi=new D,Fi=new D,sn=new D,xs=new D,er=new D,tr=new D,rn=new D;function oa(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){rn.fromArray(s,r);const o=n.x*Math.abs(rn.x)+n.y*Math.abs(rn.y)+n.z*Math.abs(rn.z),l=e.dot(rn),c=t.dot(rn),d=i.dot(rn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Mp=new Vs,Ss=new D,la=new D;class Gs{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Mp.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);const t=Ss.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ss,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(la)),this.expandByPoint(Ss.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new D,ca=new D,ir=new D,Bi=new D,da=new D,nr=new D,ua=new D;class zr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ca.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(ca);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ir),o=Bi.dot(this.direction),l=-Bi.dot(ir),c=Bi.lengthSq(),d=Math.abs(1-a*a);let u,h,f,p;if(d>0)if(u=a*l-o,h=a*o-l,p=r*d,u>=0)if(h>=-p)if(h<=p){const _=1/d;u*=_,h*=_,f=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ca).addScaledVector(ir,h),f}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const i=Ei.dot(this.direction),n=Ei.dot(Ei)-i*i,r=e.radius*e.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,n,r){da.subVectors(t,e),nr.subVectors(i,e),ua.crossVectors(da,nr);let a=this.direction.dot(ua),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,e);const l=o*this.direction.dot(nr.crossVectors(Bi,nr));if(l<0)return null;const c=o*this.direction.dot(da.cross(Bi));if(c<0||l+c>a)return null;const d=-o*Bi.dot(ua);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,i,n,r,a,o,l,c,d,u,h,f,p,_,g){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,d,u,h,f,p,_,g)}set(e,t,i,n,r,a,o,l,c,d,u,h,f,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/On.setFromMatrixColumn(e,0).length(),r=1/On.setFromMatrixColumn(e,1).length(),a=1/On.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,f=a*u,p=o*d,_=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,f=l*u,p=c*d,_=c*u;t[0]=h+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=f*o-p,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,f=l*u,p=c*d,_=c*u;t[0]=h-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*d,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,f=a*u,p=o*d,_=o*u;t[0]=l*d,t[4]=p*c-f,t[8]=h*c+_,t[1]=l*u,t[5]=_*c+h,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*d,t[4]=_-h*u,t[8]=p*u+f,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*u+p,t[10]=h-_*u}else if(e.order==="XZY"){const h=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+_,t[5]=a*d,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*d,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ep,e,Ap)}lookAt(e,t,i){const n=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),zi.crossVectors(i,jt),zi.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),zi.crossVectors(i,jt)),zi.normalize(),sr.crossVectors(jt,zi),n[0]=zi.x,n[4]=sr.x,n[8]=jt.x,n[1]=zi.y,n[5]=sr.y,n[9]=jt.y,n[2]=zi.z,n[6]=sr.z,n[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],M=i[3],S=i[7],v=i[11],T=i[15],A=n[0],C=n[4],L=n[8],w=n[12],b=n[1],R=n[5],$=n[9],B=n[13],q=n[2],Z=n[6],V=n[10],ee=n[14],G=n[3],se=n[7],he=n[11],Se=n[15];return r[0]=a*A+o*b+l*q+c*G,r[4]=a*C+o*R+l*Z+c*se,r[8]=a*L+o*$+l*V+c*he,r[12]=a*w+o*B+l*ee+c*Se,r[1]=d*A+u*b+h*q+f*G,r[5]=d*C+u*R+h*Z+f*se,r[9]=d*L+u*$+h*V+f*he,r[13]=d*w+u*B+h*ee+f*Se,r[2]=p*A+_*b+g*q+m*G,r[6]=p*C+_*R+g*Z+m*se,r[10]=p*L+_*$+g*V+m*he,r[14]=p*w+_*B+g*ee+m*Se,r[3]=M*A+S*b+v*q+T*G,r[7]=M*C+S*R+v*Z+T*se,r[11]=M*L+S*$+v*V+T*he,r[15]=M*w+S*B+v*ee+T*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*l*u-n*c*u-r*o*h+i*c*h+n*o*f-i*l*f)+_*(+t*l*f-t*c*h+r*a*h-n*a*f+n*c*d-r*l*d)+g*(+t*c*u-t*o*f-r*a*u+i*a*f+r*o*d-i*c*d)+m*(-n*o*d-t*l*u+t*o*h+n*a*u-i*a*h+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],M=u*g*c-_*h*c+_*l*f-o*g*f-u*l*m+o*h*m,S=p*h*c-d*g*c-p*l*f+a*g*f+d*l*m-a*h*m,v=d*_*c-p*u*c+p*o*f-a*_*f-d*o*m+a*u*m,T=p*u*l-d*_*l-p*o*h+a*_*h+d*o*g-a*u*g,A=t*M+i*S+n*v+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=M*C,e[1]=(_*h*r-u*g*r-_*n*f+i*g*f+u*n*m-i*h*m)*C,e[2]=(o*g*r-_*l*r+_*n*c-i*g*c-o*n*m+i*l*m)*C,e[3]=(u*l*r-o*h*r-u*n*c+i*h*c+o*n*f-i*l*f)*C,e[4]=S*C,e[5]=(d*g*r-p*h*r+p*n*f-t*g*f-d*n*m+t*h*m)*C,e[6]=(p*l*r-a*g*r-p*n*c+t*g*c+a*n*m-t*l*m)*C,e[7]=(a*h*r-d*l*r+d*n*c-t*h*c-a*n*f+t*l*f)*C,e[8]=v*C,e[9]=(p*u*r-d*_*r-p*i*f+t*_*f+d*i*m-t*u*m)*C,e[10]=(a*_*r-p*o*r+p*i*c-t*_*c-a*i*m+t*o*m)*C,e[11]=(d*o*r-a*u*r-d*i*c+t*u*c+a*i*f-t*o*f)*C,e[12]=T*C,e[13]=(d*_*n-p*u*n+p*i*h-t*_*h-d*i*g+t*u*g)*C,e[14]=(p*o*n-a*_*n-p*i*l+t*_*l+a*i*g-t*o*g)*C,e[15]=(a*u*n-d*o*n+d*i*l-t*u*l-a*i*h+t*o*h)*C,this}scale(e){const t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,d*o+i,d*l-n*a,0,c*l-n*o,d*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,f=r*d,p=r*u,_=a*d,g=a*u,m=o*u,M=l*c,S=l*d,v=l*u,T=i.x,A=i.y,C=i.z;return n[0]=(1-(_+m))*T,n[1]=(f+v)*T,n[2]=(p-S)*T,n[3]=0,n[4]=(f-v)*A,n[5]=(1-(h+m))*A,n[6]=(g+M)*A,n[7]=0,n[8]=(p+S)*C,n[9]=(g-M)*C,n[10]=(1-(h+_))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let r=On.set(n[0],n[1],n[2]).length();const a=On.set(n[4],n[5],n[6]).length(),o=On.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],oi.copy(this);const c=1/r,d=1/a,u=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=d,oi.elements[5]*=d,oi.elements[6]*=d,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=Ii){const l=this.elements,c=2*r/(t-e),d=2*r/(i-n),u=(t+e)/(t-e),h=(i+n)/(i-n);let f,p;if(o===Ii)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Dr)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Ii){const l=this.elements,c=1/(t-e),d=1/(i-n),u=1/(a-r),h=(t+e)*c,f=(i+n)*d;let p,_;if(o===Ii)p=(a+r)*u,_=-2*u;else if(o===Dr)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const On=new D,oi=new lt,Ep=new D(0,0,0),Ap=new D(1,1,1),zi=new D,sr=new D,jt=new D,sc=new lt,rc=new $s;class xi{constructor(e=0,t=0,i=0,n=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],d=n[9],u=n[2],h=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rc.setFromEuler(this),this.setFromQuaternion(rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tp=0;const ac=new D,Fn=new $s,Ai=new lt,rr=new D,ws=new D,Cp=new D,Rp=new $s,oc=new D(1,0,0),lc=new D(0,1,0),cc=new D(0,0,1),dc={type:"added"},Pp={type:"removed"},Bn={type:"childadded",child:null},ha={type:"childremoved",child:null};class Mt extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new D,t=new xi,i=new $s,n=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ne}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fn.setFromAxisAngle(e,t),this.quaternion.multiply(Fn),this}rotateOnWorldAxis(e,t){return Fn.setFromAxisAngle(e,t),this.quaternion.premultiply(Fn),this}rotateX(e){return this.rotateOnAxis(oc,e)}rotateY(e){return this.rotateOnAxis(lc,e)}rotateZ(e){return this.rotateOnAxis(cc,e)}translateOnAxis(e,t){return ac.copy(e).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oc,e)}translateY(e){return this.translateOnAxis(lc,e)}translateZ(e){return this.translateOnAxis(cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rr.copy(e):rr.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(ws,rr,this.up):Ai.lookAt(rr,ws,this.up),this.quaternion.setFromRotationMatrix(Ai),n&&(Ai.extractRotation(n.matrixWorld),Fn.setFromRotationMatrix(Ai),this.quaternion.premultiply(Fn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dc),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pp),ha.child=e,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dc),Bn.child=e,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}Mt.DEFAULT_UP=new D(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new D,Ti=new D,fa=new D,Ci=new D,zn=new D,Hn=new D,uc=new D,pa=new D,ma=new D,ga=new D,_a=new nt,va=new nt,ya=new nt;class ui{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),li.subVectors(e,t),n.cross(li);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){li.subVectors(n,t),Ti.subVectors(i,t),fa.subVectors(e,t);const a=li.dot(li),o=li.dot(Ti),l=li.dot(fa),c=Ti.dot(Ti),d=Ti.dot(fa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(c*l-o*d)*h,p=(a*d-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return _a.setScalar(0),va.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(e,t),va.fromBufferAttribute(e,i),ya.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(_a,r.x),a.addScaledVector(va,r.y),a.addScaledVector(ya,r.z),a}static isFrontFacing(e,t,i,n){return li.subVectors(i,t),Ti.subVectors(e,t),li.cross(Ti).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),li.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return ui.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,r=this.c;let a,o;zn.subVectors(n,i),Hn.subVectors(r,i),pa.subVectors(e,i);const l=zn.dot(pa),c=Hn.dot(pa);if(l<=0&&c<=0)return t.copy(i);ma.subVectors(e,n);const d=zn.dot(ma),u=Hn.dot(ma);if(d>=0&&u<=d)return t.copy(n);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(zn,a);ga.subVectors(e,r);const f=zn.dot(ga),p=Hn.dot(ga);if(p>=0&&f<=p)return t.copy(r);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Hn,o);const g=d*p-f*u;if(g<=0&&u-d>=0&&f-p>=0)return uc.subVectors(r,n),o=(u-d)/(u-d+(f-p)),t.copy(n).addScaledVector(uc,o);const m=1/(g+_+h);return a=_*m,o=h*m,t.copy(i).addScaledVector(zn,a).addScaledVector(Hn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ar={h:0,s:0,l:0};function ba(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Te{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ze.workingColorSpace){if(e=fp(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ba(a,r,e+1/3),this.g=ba(a,r,e),this.b=ba(a,r,e-1/3)}return Ze.toWorkingColorSpace(this,n),this}setStyle(e,t=ti){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){const i=Hd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Ze.fromWorkingColorSpace(Rt.copy(this),e),Math.round(Ge(Rt.r*255,0,255))*65536+Math.round(Ge(Rt.g*255,0,255))*256+Math.round(Ge(Rt.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Rt.copy(this),t);const i=Rt.r,n=Rt.g,r=Rt.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=ti){Ze.fromWorkingColorSpace(Rt.copy(this),e);const t=Rt.r,i=Rt.g,n=Rt.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(ar);const i=na(Hi.h,ar.h,t),n=na(Hi.s,ar.s,t),r=na(Hi.l,ar.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new Te;Te.NAMES=Hd;let Lp=0;class Sn extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Jn,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Wa,this.blendEquation=pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dn,this.stencilZFail=Dn,this.stencilZPass=Dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qa&&(i.blendSrc=this.blendSrc),this.blendDst!==Wa&&(i.blendDst=this.blendDst),this.blendEquation!==pn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Dn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Dn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ui extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new D,or=new He;class pi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zl,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=bs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),n=Ht(n,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zl&&(e.usage=this.usage),e}}class $d extends pi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Vd extends pi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends pi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Dp=0;const ei=new lt,xa=new Mt,$n=new D,Xt=new Vs,Ms=new Vs,xt=new D;class Lt extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fd(e)?Vd:$d)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ne().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return xa.lookAt(e),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,r=e.length;n<r;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const r=t[i];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Xt.min,Ms.min),Xt.expandByPoint(xt),xt.addVectors(Xt.max,Ms.max),Xt.expandByPoint(xt)):(Xt.expandByPoint(Ms.min),Xt.expandByPoint(Ms.max))}Xt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)xt.fromBufferAttribute(o,c),l&&($n.fromBufferAttribute(e,c),xt.add($n)),n=Math.max(n,i.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pi(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new D,l[L]=new D;const c=new D,d=new D,u=new D,h=new He,f=new He,p=new He,_=new D,g=new D;function m(L,w,b){c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),h.fromBufferAttribute(r,L),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),d.sub(c),u.sub(c),f.sub(h),p.sub(h);const R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(_.copy(d).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-p.x).multiplyScalar(R),o[L].add(_),o[w].add(_),o[b].add(_),l[L].add(g),l[w].add(g),l[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,w=M.length;L<w;++L){const b=M[L],R=b.start,$=b.count;for(let B=R,q=R+$;B<q;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const S=new D,v=new D,T=new D,A=new D;function C(L){T.fromBufferAttribute(n,L),A.copy(T);const w=o[L];S.copy(w),S.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(A,w);const R=v.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,R)}for(let L=0,w=M.length;L<w;++L){const b=M[L],R=b.start,$=b.count;for(let B=R,q=R+$;B<q;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const n=new D,r=new D,a=new D,o=new D,l=new D,c=new D,d=new D,u=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){const p=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(n,r),d.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)n.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(n,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*d;for(let m=0;m<d;m++)h[p++]=c[f++]}return new pi(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(n[l]=d,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const d=n[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hc=new lt,an=new zr,lr=new Gs,fc=new D,cr=new D,dr=new D,ur=new D,Sa=new D,hr=new D,pc=new D,fr=new D;class xe extends Mt{constructor(e=new Lt,t=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(r&&o){hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],u=r[l];d!==0&&(Sa.fromBufferAttribute(u,e),a?hr.addScaledVector(Sa,d):hr.addScaledVector(Sa.sub(t),d))}t.add(hr)}return t}raycast(e,t){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lr.copy(i.boundingSphere),lr.applyMatrix4(r),an.copy(e.ray).recast(e.near),!(lr.containsPoint(an.origin)===!1&&(an.intersectSphere(lr,fc)===null||an.origin.distanceToSquared(fc)>(e.far-e.near)**2))&&(hc.copy(r).invert(),an.copy(e.ray).applyMatrix4(hc),!(i.boundingBox!==null&&an.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,an)))}_computeIntersections(e,t,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,T=S;v<T;v+=3){const A=o.getX(v),C=o.getX(v+1),L=o.getX(v+2);n=pr(this,m,e,i,c,d,u,A,C,L),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const M=o.getX(g),S=o.getX(g+1),v=o.getX(g+2);n=pr(this,a,e,i,c,d,u,M,S,v),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,T=S;v<T;v+=3){const A=v,C=v+1,L=v+2;n=pr(this,m,e,i,c,d,u,A,C,L),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const M=g,S=g+1,v=g+2;n=pr(this,a,e,i,c,d,u,M,S,v),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}}function Ip(s,e,t,i,n,r,a,o){let l;if(e.side===Vt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Ki,o),l===null)return null;fr.copy(o),fr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(fr);return c<t.near||c>t.far?null:{distance:c,point:fr.clone(),object:s}}function pr(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,cr),s.getVertexPosition(l,dr),s.getVertexPosition(c,ur);const d=Ip(s,e,t,i,cr,dr,ur,pc);if(d){const u=new D;ui.getBarycoord(pc,cr,dr,ur,u),n&&(d.uv=ui.getInterpolatedAttribute(n,o,l,c,u,new He)),r&&(d.uv1=ui.getInterpolatedAttribute(r,o,l,c,u,new He)),a&&(d.normal=ui.getInterpolatedAttribute(a,o,l,c,u,new D),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new D,materialIndex:0};ui.getNormal(cr,dr,ur,h.normal),d.face=h,d.barycoord=u}return d}class rt extends Lt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(u,2));function p(_,g,m,M,S,v,T,A,C,L,w){const b=v/C,R=T/L,$=v/2,B=T/2,q=A/2,Z=C+1,V=L+1;let ee=0,G=0;const se=new D;for(let he=0;he<V;he++){const Se=he*R-B;for(let Be=0;Be<Z;Be++){const st=Be*b-$;se[_]=st*M,se[g]=Se*S,se[m]=q,c.push(se.x,se.y,se.z),se[_]=0,se[g]=0,se[m]=A>0?1:-1,d.push(se.x,se.y,se.z),u.push(Be/C),u.push(1-he/L),ee+=1}}for(let he=0;he<L;he++)for(let Se=0;Se<C;Se++){const Be=h+Se+Z*he,st=h+Se+Z*(he+1),Y=h+(Se+1)+Z*(he+1),ne=h+(Se+1)+Z*he;l.push(Be,st,ne),l.push(st,Y,ne),G+=6}o.addGroup(f,G,w),f+=G,h+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cs(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function It(s){const e={};for(let t=0;t<s.length;t++){const i=cs(s[t]);for(const n in i)e[n]=i[n]}return e}function kp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gd(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Up={clone:cs,merge:It};var Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ji extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class qd extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new D,mc=new He,gc=new He;class Ut extends qd{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,mc,gc),t.subVectors(gc,mc)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ia*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vn=-90,Gn=1;class Fp extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ut(Vn,Gn,e,t);n.layers=this.layers,this.add(n);const r=new Ut(Vn,Gn,e,t);r.layers=this.layers,this.add(r);const a=new Ut(Vn,Gn,e,t);a.layers=this.layers,this.add(a);const o=new Ut(Vn,Gn,e,t);o.layers=this.layers,this.add(o);const l=new Ut(Vn,Gn,e,t);l.layers=this.layers,this.add(l);const c=new Ut(Vn,Gn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,n),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Wd extends Ot{constructor(e,t,i,n,r,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:ss,super(e,t,i,n,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bp extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Wd(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new rt(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Xi});r.uniforms.tEquirect.value=t;const a=new xe(n,r),o=t.minFilter;return t.minFilter===_n&&(t.minFilter=vi),new Fp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}class Zo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new Zo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qo extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wa=new D,zp=new D,Hp=new Ne;class un{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=wa.subVectors(i,t).cross(zp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(wa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hp.getNormalMatrix(e),n=this.coplanarPoint(wa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const on=new Gs,mr=new D;class el{constructor(e=new un,t=new un,i=new un,n=new un,r=new un,a=new un){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii){const i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],d=n[5],u=n[6],h=n[7],f=n[8],p=n[9],_=n[10],g=n[11],m=n[12],M=n[13],S=n[14],v=n[15];if(i[0].setComponents(l-r,h-c,g-f,v-m).normalize(),i[1].setComponents(l+r,h+c,g+f,v+m).normalize(),i[2].setComponents(l+a,h+d,g+p,v+M).normalize(),i[3].setComponents(l-a,h-d,g-p,v-M).normalize(),i[4].setComponents(l-o,h-u,g-_,v-S).normalize(),t===Ii)i[5].setComponents(l+o,h+u,g+_,v+S).normalize();else if(t===Dr)i[5].setComponents(o,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),on.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),on.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(on)}intersectsSprite(e){return on.center.set(0,0,0),on.radius=.7071067811865476,on.applyMatrix4(e.matrixWorld),this.intersectsSphere(on)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(mr.x=n.normal.x>0?e.max.x:e.min.x,mr.y=n.normal.y>0?e.max.y:e.min.y,mr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(mr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jd extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const kr=new D,Ur=new D,_c=new lt,Es=new zr,gr=new Gs,Ma=new D,vc=new D;class $p extends Mt{constructor(e=new Lt,t=new jd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)kr.fromBufferAttribute(t,n-1),Ur.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=kr.distanceTo(Ur);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(n),gr.radius+=r,e.ray.intersectsSphere(gr)===!1)return;_c.copy(n).invert(),Es.copy(e.ray).applyMatrix4(_c);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){const m=d.getX(_),M=d.getX(_+1),S=_r(this,e,Es,l,m,M);S&&t.push(S)}if(this.isLineLoop){const _=d.getX(p-1),g=d.getX(f),m=_r(this,e,Es,l,_,g);m&&t.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){const m=_r(this,e,Es,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){const _=_r(this,e,Es,l,p-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function _r(s,e,t,i,n,r){const a=s.geometry.attributes.position;if(kr.fromBufferAttribute(a,n),Ur.fromBufferAttribute(a,r),t.distanceSqToSegment(kr,Ur,Ma,vc)>i)return;Ma.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ma);if(!(l<e.near||l>e.far))return{distance:l,point:vc.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const yc=new D,bc=new D;class Vp extends $p{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)yc.fromBufferAttribute(t,n),bc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+yc.distanceTo(bc);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xd extends Sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xc=new lt,Lo=new zr,vr=new Gs,yr=new D;class Gp extends Mt{constructor(e=new Lt,t=new Xd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(n),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;xc.copy(n).invert(),Lo.copy(e.ray).applyMatrix4(xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,_=f;p<_;p++){const g=c.getX(p);yr.fromBufferAttribute(u,g),Sc(yr,g,l,n,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=h,_=f;p<_;p++)yr.fromBufferAttribute(u,p),Sc(yr,p,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sc(s,e,t,i,n,r,a){const o=Lo.distanceSqToPoint(s);if(o<t){const l=new D;Lo.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ni extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class qp extends Ot{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yd extends Ot{constructor(e,t,i,n,r,a,o,l,c,d=Zn){if(d!==Zn&&d!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Zn&&(i=yn),i===void 0&&d===os&&(i=as),super(null,n,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:fi,this.minFilter=l!==void 0?l:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class tl extends Lt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,d=new He;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class mi extends Lt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const d=[],u=[],h=[],f=[];let p=0;const _=[],g=i/2;let m=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function M(){const v=new D,T=new D;let A=0;const C=(t-e)/i;for(let L=0;L<=r;L++){const w=[],b=L/r,R=b*(t-e)+e;for(let $=0;$<=n;$++){const B=$/n,q=B*l+o,Z=Math.sin(q),V=Math.cos(q);T.x=R*Z,T.y=-b*i+g,T.z=R*V,u.push(T.x,T.y,T.z),v.set(Z,C,V).normalize(),h.push(v.x,v.y,v.z),f.push(B,1-b),w.push(p++)}_.push(w)}for(let L=0;L<n;L++)for(let w=0;w<r;w++){const b=_[w][L],R=_[w+1][L],$=_[w+1][L+1],B=_[w][L+1];(e>0||w!==0)&&(d.push(b,R,B),A+=3),(t>0||w!==r-1)&&(d.push(R,$,B),A+=3)}c.addGroup(m,A,0),m+=A}function S(v){const T=p,A=new He,C=new D;let L=0;const w=v===!0?e:t,b=v===!0?1:-1;for(let $=1;$<=n;$++)u.push(0,g*b,0),h.push(0,b,0),f.push(.5,.5),p++;const R=p;for(let $=0;$<=n;$++){const q=$/n*l+o,Z=Math.cos(q),V=Math.sin(q);C.x=w*V,C.y=g*b,C.z=w*Z,u.push(C.x,C.y,C.z),h.push(0,b,0),A.x=Z*.5+.5,A.y=V*.5*b+.5,f.push(A.x,A.y),p++}for(let $=0;$<n;$++){const B=T+$,q=R+$;v===!0?d.push(q,q+1,B):d.push(q+1,q,B),L+=3}c.addGroup(m,L,v===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class il extends mi{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new il(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hr extends Lt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const r=[],a=[];o(n),c(i),d(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new D,v=new D,T=new D;for(let A=0;A<t.length;A+=3)f(t[A+0],S),f(t[A+1],v),f(t[A+2],T),l(S,v,T,M)}function l(M,S,v,T){const A=T+1,C=[];for(let L=0;L<=A;L++){C[L]=[];const w=M.clone().lerp(v,L/A),b=S.clone().lerp(v,L/A),R=A-L;for(let $=0;$<=R;$++)$===0&&L===A?C[L][$]=w:C[L][$]=w.clone().lerp(b,$/R)}for(let L=0;L<A;L++)for(let w=0;w<2*(A-L)-1;w++){const b=Math.floor(w/2);w%2===0?(h(C[L][b+1]),h(C[L+1][b]),h(C[L][b])):(h(C[L][b+1]),h(C[L+1][b+1]),h(C[L+1][b]))}}function c(M){const S=new D;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(M),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function d(){const M=new D;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const v=g(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;a.push(v,1-T)}p(),u()}function u(){for(let M=0;M<a.length;M+=6){const S=a[M+0],v=a[M+2],T=a[M+4],A=Math.max(S,v,T),C=Math.min(S,v,T);A>.9&&C<.1&&(S<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,S){const v=M*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function p(){const M=new D,S=new D,v=new D,T=new D,A=new He,C=new He,L=new He;for(let w=0,b=0;w<r.length;w+=9,b+=6){M.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),A.set(a[b+0],a[b+1]),C.set(a[b+2],a[b+3]),L.set(a[b+4],a[b+5]),T.copy(M).add(S).add(v).divideScalar(3);const R=g(T);_(A,b+0,M,R),_(C,b+2,S,R),_(L,b+4,v,R)}}function _(M,S,v,T){T<0&&M.x===1&&(a[S]=M.x-1),v.x===0&&v.z===0&&(a[S]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.vertices,e.indices,e.radius,e.details)}}class Nr extends Hr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nr(e.radius,e.detail)}}class ds extends Hr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ds(e.radius,e.detail)}}class $r extends Lt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,d=l+1,u=e/o,h=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<d;m++){const M=m*h-a;for(let S=0;S<c;S++){const v=S*u-r;p.push(v,-M,0),_.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const S=M+c*m,v=M+c*(m+1),T=M+1+c*(m+1),A=M+1+c*m;f.push(S,v,A),f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.width,e.height,e.widthSegments,e.heightSegments)}}class us extends Lt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new D,h=new D,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){const M=[],S=m/i;let v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const A=T/t;u.x=-e*Math.cos(n+A*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(n+A*r)*Math.sin(a+S*o),p.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),g.push(A+v,1-S),M.push(c++)}d.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){const S=d[m][M+1],v=d[m][M],T=d[m+1][M],A=d[m+1][M+1];(m!==0||a>0)&&f.push(S,v,A),(m!==i-1||l<Math.PI)&&f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zi extends Lt{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],d=new D,u=new D,h=new D;for(let f=0;f<=i;f++)for(let p=0;p<=n;p++){const _=p/n*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(p/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=n;p++){const _=(n+1)*f+p-1,g=(n+1)*(f-1)+p-1,m=(n+1)*(f-1)+p,M=(n+1)*f+p;a.push(_,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nt extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nd,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wp extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jp extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class nl extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Ea=new lt,wc=new D,Mc=new D;class Kd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(wc),Mc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mc),t.updateMatrixWorld(),Ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ec=new lt,As=new D,Aa=new D;class Xp extends Kd{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),i.position.copy(As),Aa.copy(i.position),Aa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Aa),i.updateMatrixWorld(),n.makeTranslation(-As.x,-As.y,-As.z),Ec.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec)}}class sl extends nl{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Jd extends qd{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yp extends Kd{constructor(){super(new Jd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hs extends nl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Yp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rl extends nl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Kp extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Ac=new lt;class Jp{constructor(e,t,i=0,n=1/0){this.ray=new zr(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ac.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ac),this}intersectObject(e,t=!0,i=[]){return Do(e,this,i,t),i.sort(Tc),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Do(e[n],this,i,t);return i.sort(Tc),i}}function Tc(s,e){return s.distance-e.distance}function Do(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Do(r[a],e,t,!0)}}class Io extends Vp{constructor(e=10,t=10,i=4473924,n=8947848){i=new Te(i),n=new Te(n);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let h=0,f=0,p=-o;h<=t;h++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);const _=h===r?i:n;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}const d=new Lt;d.setAttribute("position",new ct(l,3)),d.setAttribute("color",new ct(c,3));const u=new jd({vertexColors:!0,toneMapped:!1});super(d,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Cc(s,e,t,i){const n=Zp(i);switch(t){case Rd:return s*e;case Ld:return s*e;case Dd:return s*e*2;case Id:return s*e/n.components*n.byteLength;case Xo:return s*e/n.components*n.byteLength;case kd:return s*e*2/n.components*n.byteLength;case Yo:return s*e*2/n.components*n.byteLength;case Pd:return s*e*3/n.components*n.byteLength;case hi:return s*e*4/n.components*n.byteLength;case Ko:return s*e*4/n.components*n.byteLength;case wr:case Mr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Er:case Ar:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case so:case ao:return Math.max(s,16)*Math.max(e,8)/4;case no:case ro:return Math.max(s,8)*Math.max(e,8)/2;case oo:case lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _o:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case vo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case bo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case xo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Tr:case Eo:case Ao:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ud:case To:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Co:case Ro:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zp(s){switch(s){case Ni:case Ad:return{byteLength:1,components:1};case Fs:case Td:case zs:return{byteLength:2,components:1};case Wo:case jo:return{byteLength:2,components:4};case yn:case qo:case Di:return{byteLength:4,components:1};case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Go);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zd(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qp(s){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const d=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,d);else{u.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<u.length;f++){const p=u[h],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,u[h]=_)}u.length=h+1;for(let f=0,p=u.length;f<p;f++){const _=u[f];s.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Zm=`struct PhysicalMaterial {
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
}`,Qm=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e_=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,x_=`#define PHONG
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
}`,S_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,E_=`#define TOON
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
}`,A_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,C_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,P_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:em,alphahash_pars_fragment:tm,alphamap_fragment:im,alphamap_pars_fragment:nm,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:dm,beginnormal_vertex:um,bsdfs:hm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:bm,color_pars_vertex:xm,color_vertex:Sm,common:wm,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Am,displacementmap_vertex:Tm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Rm,colorspace_fragment:Pm,colorspace_pars_fragment:Lm,envmap_fragment:Dm,envmap_common_pars_fragment:Im,envmap_pars_fragment:km,envmap_pars_vertex:Um,envmap_physical_pars_fragment:Wm,envmap_vertex:Nm,fog_vertex:Om,fog_pars_vertex:Fm,fog_fragment:Bm,fog_pars_fragment:zm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:$m,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:qm,lights_toon_fragment:jm,lights_toon_pars_fragment:Xm,lights_phong_fragment:Ym,lights_phong_pars_fragment:Km,lights_physical_fragment:Jm,lights_physical_pars_fragment:Zm,lights_fragment_begin:Qm,lights_fragment_maps:eg,lights_fragment_end:tg,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:ag,map_pars_fragment:og,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:ug,morphinstance_vertex:hg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:bg,normal_vertex:xg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Ag,opaque_fragment:Tg,packing:Cg,premultiplied_alpha_fragment:Rg,project_vertex:Pg,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Ng,shadowmap_vertex:Og,shadowmask_pars_fragment:Fg,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:Hg,skinnormal_vertex:$g,specularmap_fragment:Vg,specularmap_pars_fragment:Gg,tonemapping_fragment:qg,tonemapping_pars_fragment:Wg,transmission_fragment:jg,transmission_pars_fragment:Xg,uv_pars_fragment:Yg,uv_pars_vertex:Kg,uv_vertex:Jg,worldpos_vertex:Zg,background_vert:Qg,background_frag:e_,backgroundCube_vert:t_,backgroundCube_frag:i_,cube_vert:n_,cube_frag:s_,depth_vert:r_,depth_frag:a_,distanceRGBA_vert:o_,distanceRGBA_frag:l_,equirect_vert:c_,equirect_frag:d_,linedashed_vert:u_,linedashed_frag:h_,meshbasic_vert:f_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:__,meshmatcap_frag:v_,meshnormal_vert:y_,meshnormal_frag:b_,meshphong_vert:x_,meshphong_frag:S_,meshphysical_vert:w_,meshphysical_frag:M_,meshtoon_vert:E_,meshtoon_frag:A_,points_vert:T_,points_frag:C_,shadow_vert:R_,shadow_frag:P_,sprite_vert:L_,sprite_frag:D_},re={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},_i={basic:{uniforms:It([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:It([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Te(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:It([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:It([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:It([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Te(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:It([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:It([re.points,re.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:It([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:It([re.common,re.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:It([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:It([re.sprite,re.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:It([re.common,re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:It([re.lights,re.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};_i.physical={uniforms:It([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const br={r:0,b:0,g:0},ln=new xi,I_=new lt;function k_(s,e,t,i,n,r,a){const o=new Te(0);let l=r===!0?0:1,c,d,u=null,h=0,f=null;function p(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function _(S){let v=!1;const T=p(S);T===null?m(o,l):T&&T.isColor&&(m(T,1),v=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,v){const T=p(v);T&&(T.isCubeTexture||T.mapping===Br)?(d===void 0&&(d=new xe(new rt(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:cs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),ln.copy(v.backgroundRotation),ln.x*=-1,ln.y*=-1,ln.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ln.y*=-1,ln.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(ln)),d.material.toneMapped=Ze.getTransfer(T.colorSpace)!==it,(u!==T||h!==T.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,u=T,h=T.version,f=s.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new xe(new $r(2,2),new Ji({name:"BackgroundMaterial",uniforms:cs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(T.colorSpace)!==it,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||h!==T.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,h=T.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,v){S.getRGB(br,Gd(s)),i.buffers.color.setClear(br.r,br.g,br.b,v,a)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:_,addToRenderList:g,dispose:M}}function U_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null);let r=n,a=!1;function o(b,R,$,B,q){let Z=!1;const V=u(B,$,R);r!==V&&(r=V,c(r.object)),Z=f(b,B,$,q),Z&&p(b,B,$,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(b,R,$,B),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function d(b){return s.deleteVertexArray(b)}function u(b,R,$){const B=$.wireframe===!0;let q=i[b.id];q===void 0&&(q={},i[b.id]=q);let Z=q[R.id];Z===void 0&&(Z={},q[R.id]=Z);let V=Z[B];return V===void 0&&(V=h(l()),Z[B]=V),V}function h(b){const R=[],$=[],B=[];for(let q=0;q<t;q++)R[q]=0,$[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:$,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,R,$,B){const q=r.attributes,Z=R.attributes;let V=0;const ee=$.getAttributes();for(const G in ee)if(ee[G].location>=0){const he=q[G];let Se=Z[G];if(Se===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor)),he===void 0||he.attribute!==Se||Se&&he.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function p(b,R,$,B){const q={},Z=R.attributes;let V=0;const ee=$.getAttributes();for(const G in ee)if(ee[G].location>=0){let he=Z[G];he===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(he=b.instanceColor));const Se={};Se.attribute=he,he&&he.data&&(Se.data=he.data),q[G]=Se,V++}r.attributes=q,r.attributesNum=V,r.index=B}function _(){const b=r.newAttributes;for(let R=0,$=b.length;R<$;R++)b[R]=0}function g(b){m(b,0)}function m(b,R){const $=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;$[b]=1,B[b]===0&&(s.enableVertexAttribArray(b),B[b]=1),q[b]!==R&&(s.vertexAttribDivisor(b,R),q[b]=R)}function M(){const b=r.newAttributes,R=r.enabledAttributes;for(let $=0,B=R.length;$<B;$++)R[$]!==b[$]&&(s.disableVertexAttribArray($),R[$]=0)}function S(b,R,$,B,q,Z,V){V===!0?s.vertexAttribIPointer(b,R,$,q,Z):s.vertexAttribPointer(b,R,$,B,q,Z)}function v(b,R,$,B){_();const q=B.attributes,Z=$.getAttributes(),V=R.defaultAttributeValues;for(const ee in Z){const G=Z[ee];if(G.location>=0){let se=q[ee];if(se===void 0&&(ee==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),ee==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){const he=se.normalized,Se=se.itemSize,Be=e.get(se);if(Be===void 0)continue;const st=Be.buffer,Y=Be.type,ne=Be.bytesPerElement,ye=Y===s.INT||Y===s.UNSIGNED_INT||se.gpuType===qo;if(se.isInterleavedBufferAttribute){const le=se.data,Re=le.stride,Ie=se.offset;if(le.isInstancedInterleavedBuffer){for(let ze=0;ze<G.locationSize;ze++)m(G.location+ze,le.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ze=0;ze<G.locationSize;ze++)g(G.location+ze);s.bindBuffer(s.ARRAY_BUFFER,st);for(let ze=0;ze<G.locationSize;ze++)S(G.location+ze,Se/G.locationSize,Y,he,Re*ne,(Ie+Se/G.locationSize*ze)*ne,ye)}else{if(se.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)m(G.location+le,se.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let le=0;le<G.locationSize;le++)g(G.location+le);s.bindBuffer(s.ARRAY_BUFFER,st);for(let le=0;le<G.locationSize;le++)S(G.location+le,Se/G.locationSize,Y,he,Se*ne,Se/G.locationSize*le*ne,ye)}}else if(V!==void 0){const he=V[ee];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(G.location,he);break;case 3:s.vertexAttrib3fv(G.location,he);break;case 4:s.vertexAttrib4fv(G.location,he);break;default:s.vertexAttrib1fv(G.location,he)}}}}M()}function T(){L();for(const b in i){const R=i[b];for(const $ in R){const B=R[$];for(const q in B)d(B[q].object),delete B[q];delete R[$]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const R=i[b.id];for(const $ in R){const B=R[$];for(const q in B)d(B[q].object),delete B[q];delete R[$]}delete i[b.id]}function C(b){for(const R in i){const $=i[R];if($[b.id]===void 0)continue;const B=$[b.id];for(const q in B)d(B[q].object),delete B[q];delete $[b.id]}}function L(){w(),a=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function N_(s,e,t){let i;function n(c){i=c}function r(c,d){s.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,u){u!==0&&(s.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let f=0;for(let p=0;p<u;p++)f+=d[p];t.update(f,i,1)}function l(c,d,u,h){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],d[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=d[_]*h[_];t.update(p,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function O_(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(C){return!(C!==hi&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ni&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Di&&!L)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function F_(s){const e=this;let t=null,i=0,n=!1,r=!1;const a=new un,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||i!==0||n;return n=h,i=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?d(null):c();else{const M=r?0:i,S=M*4;let v=m.clippingState||null;l.value=v,v=d(p,h,S,f);for(let T=0;T!==S;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,f,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=f+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,v=f;S!==_;++S,v+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function B_(s){let e=new WeakMap;function t(a,o){return o===eo?a.mapping=ss:o===to&&(a.mapping=rs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===eo||o===to)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Bp(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Yn=4,Rc=[.125,.215,.35,.446,.526,.582],mn=20,Ta=new Jd,Pc=new Te;let Ca=null,Ra=0,Pa=0,La=!1;const hn=(1+Math.sqrt(5))/2,qn=1/hn,Lc=[new D(-hn,qn,0),new D(hn,qn,0),new D(-qn,0,hn),new D(qn,0,hn),new D(0,hn,-qn),new D(0,hn,qn),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Dc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Ca=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ca,Ra,Pa),this._renderer.xr.enabled=La,e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ca=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:zs,format:hi,colorSpace:ls,depthBuffer:!1},n=Ic(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z_(r)),this._blurMaterial=H_(r,e,t)}return n}_compileMaterial(e){const t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,Ta)}_sceneToCubeUV(e,t,i,n){const o=new Ut(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(Pc),d.toneMapping=Yi,d.autoClear=!1;const f=new Ui({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),p=new xe(new rt,f);let _=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(Pc),_=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const S=this._cubeSize;xr(n,M*S,m>2?S:0,S,S),d.setRenderTarget(n),_&&d.render(p,o),d.render(e,o)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=h,d.autoClear=u,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===ss||e.mapping===rs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kc());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;xr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ta)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lc[(n-r-1)%Lc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new xe(this._lodPlanes[n],c),h=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*mn-1),_=r/p,g=isFinite(r)?1+Math.floor(d*_):mn;g>mn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mn}`);const m=[];let M=0;for(let C=0;C<mn;++C){const L=C/_,w=Math.exp(-L*L/2);m.push(w),C===0?M+=w:C<g&&(M+=2*w)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:S}=this;h.dTheta.value=p,h.mipInt.value=S-i;const v=this._sizeLods[n],T=3*v*(n>S-Yn?n-S+Yn:0),A=4*(this._cubeSize-v);xr(t,T,A,3*v,2*v),l.setRenderTarget(t),l.render(u,Ta)}}function z_(s){const e=[],t=[],i=[];let n=s;const r=s-Yn+1+Rc.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);t.push(o);let l=1/o;a>s-Yn?l=Rc[a-s+Yn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,p=6,_=3,g=2,m=1,M=new Float32Array(_*p*f),S=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,L=A>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];M.set(w,_*p*A),S.set(h,g*p*A);const b=[A,A,A,A,A,A];v.set(b,m*p*A)}const T=new Lt;T.setAttribute("position",new pi(M,_)),T.setAttribute("uv",new pi(S,g)),T.setAttribute("faceIndex",new pi(v,m)),e.push(T),n>Yn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ic(s,e,t){const i=new bn(s,e,t);return i.texture.mapping=Br,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function H_(s,e,t){const i=new Float32Array(mn),n=new D(0,1,0);return new Ji({name:"SphericalGaussianBlur",defines:{n:mn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:al(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function kc(){return new Ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Uc(){return new Ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function al(){return`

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
	`}function $_(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===eo||l===to,d=l===ss||l===rs;if(c||d){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Dc(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||d&&f&&n(f)?(t===null&&(t=new Dc(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function V_(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&jn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function G_(s,e,t,i){const n={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete n[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const f in h)e.update(h[f],s.ARRAY_BUFFER)}function c(u){const h=[],f=u.index,p=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let S=0,v=M.length;S<v;S+=3){const T=M[S+0],A=M[S+1],C=M[S+2];h.push(T,A,A,C,C,T)}}else if(p!==void 0){const M=p.array;_=p.version;for(let S=0,v=M.length/3-1;S<v;S+=3){const T=S+0,A=S+1,C=S+2;h.push(T,A,A,C,C,T)}}else return;const g=new(Fd(h)?Vd:$d)(h,1);g.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function d(u){const h=r.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function q_(s,e,t){let i;function n(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(i,f,r,h*a),t.update(f,i,1)}function c(h,f,p){p!==0&&(s.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function d(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,i,1)}function u(h,f,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/a,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,_,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*_[M];t.update(m,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function W_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function j_(s,e,t){const i=new WeakMap,n=new nt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let w=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const A=new Float32Array(v*T*4*u),C=new zd(A,v,T,u);C.type=Di,C.needsUpdate=!0;const L=S*4;for(let b=0;b<u;b++){const R=g[b],$=m[b],B=M[b],q=v*T*4*b;for(let Z=0;Z<R.count;Z++){const V=Z*L;f===!0&&(n.fromBufferAttribute(R,Z),A[q+V+0]=n.x,A[q+V+1]=n.y,A[q+V+2]=n.z,A[q+V+3]=0),p===!0&&(n.fromBufferAttribute($,Z),A[q+V+4]=n.x,A[q+V+5]=n.y,A[q+V+6]=n.z,A[q+V+7]=0),_===!0&&(n.fromBufferAttribute(B,Z),A[q+V+8]=n.x,A[q+V+9]=n.y,A[q+V+10]=n.z,A[q+V+11]=B.itemSize===4?n.w:1)}}h={count:u,texture:C,size:new He(v,T)},i.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function X_(s,e,t,i){let n=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,u=e.get(l,d);if(n.get(u)!==c&&(e.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;n.get(h)!==c&&(h.update(),n.set(h,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Qd=new Ot,Nc=new Yd(1,1),eu=new zd,tu=new wp,iu=new Wd,Oc=[],Fc=[],Bc=new Float32Array(16),zc=new Float32Array(9),Hc=new Float32Array(4);function ms(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let r=Oc[n];if(r===void 0&&(r=new Float32Array(n),Oc[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function vt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function yt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Vr(s,e){let t=Fc[e];t===void 0&&(t=new Int32Array(e),Fc[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Y_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function K_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;s.uniform2fv(this.addr,e),yt(t,e)}}function J_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;s.uniform3fv(this.addr,e),yt(t,e)}}function Z_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;s.uniform4fv(this.addr,e),yt(t,e)}}function Q_(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,i))return;Hc.set(i),s.uniformMatrix2fv(this.addr,!1,Hc),yt(t,i)}}function ev(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,i))return;zc.set(i),s.uniformMatrix3fv(this.addr,!1,zc),yt(t,i)}}function tv(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,i))return;Bc.set(i),s.uniformMatrix4fv(this.addr,!1,Bc),yt(t,i)}}function iv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function nv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;s.uniform2iv(this.addr,e),yt(t,e)}}function sv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;s.uniform3iv(this.addr,e),yt(t,e)}}function rv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;s.uniform4iv(this.addr,e),yt(t,e)}}function av(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ov(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;s.uniform2uiv(this.addr,e),yt(t,e)}}function lv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;s.uniform3uiv(this.addr,e),yt(t,e)}}function cv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;s.uniform4uiv(this.addr,e),yt(t,e)}}function dv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Nc.compareFunction=Od,r=Nc):r=Qd,t.setTexture2D(e||r,n)}function uv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||tu,n)}function hv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||iu,n)}function fv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||eu,n)}function pv(s){switch(s){case 5126:return Y_;case 35664:return K_;case 35665:return J_;case 35666:return Z_;case 35674:return Q_;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return iv;case 35667:case 35671:return nv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(s,e){s.uniform1fv(this.addr,e)}function gv(s,e){const t=ms(e,this.size,2);s.uniform2fv(this.addr,t)}function _v(s,e){const t=ms(e,this.size,3);s.uniform3fv(this.addr,t)}function vv(s,e){const t=ms(e,this.size,4);s.uniform4fv(this.addr,t)}function yv(s,e){const t=ms(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function bv(s,e){const t=ms(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function xv(s,e){const t=ms(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Sv(s,e){s.uniform1iv(this.addr,e)}function wv(s,e){s.uniform2iv(this.addr,e)}function Mv(s,e){s.uniform3iv(this.addr,e)}function Ev(s,e){s.uniform4iv(this.addr,e)}function Av(s,e){s.uniform1uiv(this.addr,e)}function Tv(s,e){s.uniform2uiv(this.addr,e)}function Cv(s,e){s.uniform3uiv(this.addr,e)}function Rv(s,e){s.uniform4uiv(this.addr,e)}function Pv(s,e,t){const i=this.cache,n=e.length,r=Vr(t,n);vt(i,r)||(s.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Qd,r[a])}function Lv(s,e,t){const i=this.cache,n=e.length,r=Vr(t,n);vt(i,r)||(s.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||tu,r[a])}function Dv(s,e,t){const i=this.cache,n=e.length,r=Vr(t,n);vt(i,r)||(s.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||iu,r[a])}function Iv(s,e,t){const i=this.cache,n=e.length,r=Vr(t,n);vt(i,r)||(s.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||eu,r[a])}function kv(s){switch(s){case 5126:return mv;case 35664:return gv;case 35665:return _v;case 35666:return vv;case 35674:return yv;case 35675:return bv;case 35676:return xv;case 5124:case 35670:return Sv;case 35667:case 35671:return wv;case 35668:case 35672:return Mv;case 35669:case 35673:return Ev;case 5125:return Av;case 36294:return Tv;case 36295:return Cv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Iv}}class Uv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=pv(t.type)}}class Nv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kv(t.type)}}class Ov{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(e,t[o.id],i)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function $c(s,e){s.seq.push(e),s.map[e.id]=e}function Fv(s,e,t){const i=s.name,n=i.length;for(Da.lastIndex=0;;){const r=Da.exec(i),a=Da.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){$c(t,c===void 0?new Uv(o,s,e):new Nv(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Ov(o),$c(t,u)),t=u}}}class Cr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=e.getActiveUniform(t,n),a=e.getUniformLocation(t,r.name);Fv(r,a,this)}}setValue(e,t,i,n){const r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,r=e.length;n!==r;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Vc(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Bv=37297;let zv=0;function Hv(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Gc=new Ne;function $v(s){Ze._getMatrix(Gc,Ze.workingColorSpace,s);const e=`mat3( ${Gc.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case Lr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function qc(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+Hv(s.getShaderSource(e),a)}else return n}function Vv(s,e){const t=$v(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gv(s,e){let t;switch(e){case Kf:t="Linear";break;case Jf:t="Reinhard";break;case Zf:t="Cineon";break;case Fr:t="ACESFilmic";break;case ep:t="AgX";break;case tp:t="Neutral";break;case Qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sr=new D;function qv(){Ze.getLuminanceCoefficients(Sr);const s=Sr.x.toFixed(4),e=Sr.y.toFixed(4),t=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function jv(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xv(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(e,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Cs(s){return s!==""}function Wc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ko(s){return s.replace(Yv,Jv)}const Kv=new Map;function Jv(s,e){let t=Fe[e];if(t===void 0){const i=Kv.get(e);if(i!==void 0)t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ko(t)}const Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xc(s){return s.replace(Zv,Qv)}function Qv(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Yc(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function e0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===wd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function t0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ss:case rs:e="ENVMAP_TYPE_CUBE";break;case Br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function n0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Md:e="ENVMAP_BLENDING_MULTIPLY";break;case Xf:e="ENVMAP_BLENDING_MIX";break;case Yf:e="ENVMAP_BLENDING_ADD";break}return e}function s0(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function r0(s,e,t,i){const n=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=e0(t),c=t0(t),d=i0(t),u=n0(t),h=s0(t),f=Wv(t),p=jv(r),_=n.createProgram();let g,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Cs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Cs).join(`
`),m.length>0&&(m+=`
`)):(g=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),m=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Yi?Gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Vv("linearToOutputTexel",t.outputColorSpace),qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),a=ko(a),a=Wc(a,t),a=jc(a,t),o=ko(o),o=Wc(o,t),o=jc(o,t),a=Xc(a),o=Xc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=M+g+a,v=M+m+o,T=Vc(n,n.VERTEX_SHADER,S),A=Vc(n,n.FRAGMENT_SHADER,v);n.attachShader(_,T),n.attachShader(_,A),t.index0AttributeName!==void 0?n.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function C(R){if(s.debug.checkShaderErrors){const $=n.getProgramInfoLog(_).trim(),B=n.getShaderInfoLog(T).trim(),q=n.getShaderInfoLog(A).trim();let Z=!0,V=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,T,A);else{const ee=qc(n,T,"vertex"),G=qc(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+$+`
`+ee+`
`+G)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(B===""||q==="")&&(V=!1);V&&(R.diagnostics={runnable:Z,programLog:$,vertexShader:{log:B,prefix:g},fragmentShader:{log:q,prefix:m}})}n.deleteShader(T),n.deleteShader(A),L=new Cr(n,_),w=Xv(n,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(_,Bv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let a0=0;class o0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new l0(e),t.set(e,i)),i}}class l0{constructor(e){this.id=a0++,this.code=e,this.usedTimes=0}}function c0(s,e,t,i,n,r,a){const o=new Jo,l=new o0,c=new Set,d=[],u=n.logarithmicDepthBuffer,h=n.vertexTextures;let f=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,R,$,B){const q=$.fog,Z=B.geometry,V=w.isMeshStandardMaterial?$.environment:null,ee=(w.isMeshStandardMaterial?t:e).get(w.envMap||V),G=ee&&ee.mapping===Br?ee.image.height:null,se=p[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const he=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Se=he!==void 0?he.length:0;let Be=0;Z.morphAttributes.position!==void 0&&(Be=1),Z.morphAttributes.normal!==void 0&&(Be=2),Z.morphAttributes.color!==void 0&&(Be=3);let st,Y,ne,ye;if(se){const tt=_i[se];st=tt.vertexShader,Y=tt.fragmentShader}else st=w.vertexShader,Y=w.fragmentShader,l.update(w),ne=l.getVertexShaderID(w),ye=l.getFragmentShaderID(w);const le=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Ie=B.isInstancedMesh===!0,ze=B.isBatchedMesh===!0,ht=!!w.map,Xe=!!w.matcap,mt=!!ee,P=!!w.aoMap,Jt=!!w.lightMap,qe=!!w.bumpMap,We=!!w.normalMap,we=!!w.displacementMap,dt=!!w.emissiveMap,Me=!!w.metalnessMap,E=!!w.roughnessMap,y=w.anisotropy>0,O=w.clearcoat>0,K=w.dispersion>0,Q=w.iridescence>0,X=w.sheen>0,be=w.transmission>0,ce=y&&!!w.anisotropyMap,pe=O&&!!w.clearcoatMap,Ye=O&&!!w.clearcoatNormalMap,ie=O&&!!w.clearcoatRoughnessMap,ge=Q&&!!w.iridescenceMap,Ce=Q&&!!w.iridescenceThicknessMap,Pe=X&&!!w.sheenColorMap,_e=X&&!!w.sheenRoughnessMap,je=!!w.specularMap,Oe=!!w.specularColorMap,at=!!w.specularIntensityMap,I=be&&!!w.transmissionMap,ae=be&&!!w.thicknessMap,W=!!w.gradientMap,J=!!w.alphaMap,ue=w.alphaTest>0,de=!!w.alphaHash,ke=!!w.extensions;let ft=Yi;w.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ft=s.toneMapping);const Tt={shaderID:se,shaderType:w.type,shaderName:w.name,vertexShader:st,fragmentShader:Y,defines:w.defines,customVertexShaderID:ne,customFragmentShaderID:ye,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:ze,batchingColor:ze&&B._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&B.instanceColor!==null,instancingMorph:Ie&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ls,alphaToCoverage:!!w.alphaToCoverage,map:ht,matcap:Xe,envMap:mt,envMapMode:mt&&ee.mapping,envMapCubeUVHeight:G,aoMap:P,lightMap:Jt,bumpMap:qe,normalMap:We,displacementMap:h&&we,emissiveMap:dt,normalMapObjectSpace:We&&w.normalMapType===rp,normalMapTangentSpace:We&&w.normalMapType===Nd,metalnessMap:Me,roughnessMap:E,anisotropy:y,anisotropyMap:ce,clearcoat:O,clearcoatMap:pe,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ie,dispersion:K,iridescence:Q,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:X,sheenColorMap:Pe,sheenRoughnessMap:_e,specularMap:je,specularColorMap:Oe,specularIntensityMap:at,transmission:be,transmissionMap:I,thicknessMap:ae,gradientMap:W,opaque:w.transparent===!1&&w.blending===Jn&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:ue,alphaHash:de,combine:w.combine,mapUv:ht&&_(w.map.channel),aoMapUv:P&&_(w.aoMap.channel),lightMapUv:Jt&&_(w.lightMap.channel),bumpMapUv:qe&&_(w.bumpMap.channel),normalMapUv:We&&_(w.normalMap.channel),displacementMapUv:we&&_(w.displacementMap.channel),emissiveMapUv:dt&&_(w.emissiveMap.channel),metalnessMapUv:Me&&_(w.metalnessMap.channel),roughnessMapUv:E&&_(w.roughnessMap.channel),anisotropyMapUv:ce&&_(w.anisotropyMap.channel),clearcoatMapUv:pe&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(w.sheenRoughnessMap.channel),specularMapUv:je&&_(w.specularMap.channel),specularColorMapUv:Oe&&_(w.specularColorMap.channel),specularIntensityMapUv:at&&_(w.specularIntensityMap.channel),transmissionMapUv:I&&_(w.transmissionMap.channel),thicknessMapUv:ae&&_(w.thicknessMap.channel),alphaMapUv:J&&_(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(We||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(ht||J),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ft,decodeVideoTexture:ht&&w.map.isVideoTexture===!0&&Ze.getTransfer(w.map.colorSpace)===it,decodeVideoTextureEmissive:dt&&w.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(w.emissiveMap.colorSpace)===it,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Li,flipSided:w.side===Vt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function m(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)b.push(R),b.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(M(b,w),S(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function S(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const b=p[w.type];let R;if(b){const $=_i[b];R=Up.clone($.uniforms)}else R=w.uniforms;return R}function T(w,b){let R;for(let $=0,B=d.length;$<B;$++){const q=d[$];if(q.cacheKey===b){R=q,++R.usedTimes;break}}return R===void 0&&(R=new r0(s,b,w,r),d.push(R)),R}function A(w){if(--w.usedTimes===0){const b=d.indexOf(w);d[b]=d[d.length-1],d.pop(),w.destroy()}}function C(w){l.remove(w)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:d,dispose:L}}function d0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function u0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Kc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Jc(){const s=[];let e=0;const t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(u,h,f,p,_,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function o(u,h,f,p,_,g){const m=a(u,h,f,p,_,g);f.transmission>0?i.push(m):f.transparent===!0?n.push(m):t.push(m)}function l(u,h,f,p,_,g){const m=a(u,h,f,p,_,g);f.transmission>0?i.unshift(m):f.transparent===!0?n.unshift(m):t.unshift(m)}function c(u,h){t.length>1&&t.sort(u||u0),i.length>1&&i.sort(h||Kc),n.length>1&&n.sort(h||Kc)}function d(){for(let u=e,h=s.length;u<h;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:d,sort:c}}function h0(){let s=new WeakMap;function e(i,n){const r=s.get(i);let a;return r===void 0?(a=new Jc,s.set(i,[a])):n>=r.length?(a=new Jc,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function f0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Te};break;case"SpotLight":t={position:new D,direction:new D,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function p0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let m0=0;function g0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function _0(s){const e=new f0,t=p0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const n=new D,r=new lt,a=new lt;function o(c){let d=0,u=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,M=0,S=0,v=0,T=0,A=0,C=0;c.sort(g0);for(let w=0,b=c.length;w<b;w++){const R=c[w],$=R.color,B=R.intensity,q=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=$.r*B,u+=$.g*B,h+=$.b*B;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],B);C++}else if(R.isDirectionalLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const ee=R.shadow,G=t.get(R);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=R.shadow.matrix,M++}i.directional[f]=V,f++}else if(R.isSpotLight){const V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy($).multiplyScalar(B),V.distance=q,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[_]=V;const ee=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,ee.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[_]=ee.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=Z,v++}_++}else if(R.isRectAreaLight){const V=e.get(R);V.color.copy($).multiplyScalar(B),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=V,g++}else if(R.isPointLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const ee=R.shadow,G=t.get(R);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,G.shadowCameraNear=ee.camera.near,G.shadowCameraFar=ee.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=Z,i.pointShadowMatrix[p]=R.shadow.matrix,S++}i.point[p]=V,p++}else if(R.isHemisphereLight){const V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(B),V.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[m]=V,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const L=i.hash;(L.directionalLength!==f||L.pointLength!==p||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==M||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==T||L.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,L.directionalLength=f,L.pointLength=p,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=M,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=T,L.numLightProbes=C,i.version=m0++)}function l(c,d){let u=0,h=0,f=0,p=0,_=0;const g=d.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const S=c[m];if(S.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),u++}else if(S.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const v=i.rectArea[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function Zc(s){const e=new _0(s),t=[],i=[];function n(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function v0(s){let e=new WeakMap;function t(n,r=0){const a=e.get(n);let o;return a===void 0?(o=new Zc(s),e.set(n,[o])):r>=a.length?(o=new Zc(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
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
}`;function x0(s,e,t){let i=new el;const n=new He,r=new He,a=new nt,o=new Wp({depthPacking:sp}),l=new jp,c={},d=t.maxTextureSize,u={[Ki]:Vt,[Vt]:Ki,[Li]:Li},h=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:y0,fragmentShader:b0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const p=new Lt;p.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xe(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wd;let m=this.type;this.render=function(A,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const w=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),$=s.state;$.setBlending(Xi),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const B=m!==Ri&&this.type===Ri,q=m===Ri&&this.type!==Ri;for(let Z=0,V=A.length;Z<V;Z++){const ee=A[Z],G=ee.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const se=G.getFrameExtents();if(n.multiply(se),r.copy(G.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/se.x),n.x=r.x*se.x,G.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/se.y),n.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||B===!0||q===!0){const Se=this.type!==Ri?{minFilter:fi,magFilter:fi}:{};G.map!==null&&G.map.dispose(),G.map=new bn(n.x,n.y,Se),G.map.texture.name=ee.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const he=G.getViewportCount();for(let Se=0;Se<he;Se++){const Be=G.getViewport(Se);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),$.viewport(a),G.updateMatrices(ee,Se),i=G.getFrustum(),v(C,L,G.camera,ee,this.type)}G.isPointLightShadow!==!0&&this.type===Ri&&M(G,L),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,b,R)};function M(A,C){const L=e.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bn(n.x,n.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,L,h,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,L,f,_,null)}function S(A,C,L,w){let b=null;const R=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)b=R;else if(b=L.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const $=b.uuid,B=C.uuid;let q=c[$];q===void 0&&(q={},c[$]=q);let Z=q[B];Z===void 0&&(Z=b.clone(),q[B]=Z,C.addEventListener("dispose",T)),b=Z}if(b.visible=C.visible,b.wireframe=C.wireframe,w===Ri?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const $=s.properties.get(b);$.light=L}return b}function v(A,C,L,w,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const B=e.update(A),q=A.material;if(Array.isArray(q)){const Z=B.groups;for(let V=0,ee=Z.length;V<ee;V++){const G=Z[V],se=q[G.materialIndex];if(se&&se.visible){const he=S(A,se,w,b);A.onBeforeShadow(s,A,C,L,B,he,G),s.renderBufferDirect(L,null,B,he,A,G),A.onAfterShadow(s,A,C,L,B,he,G)}}}else if(q.visible){const Z=S(A,q,w,b);A.onBeforeShadow(s,A,C,L,B,Z,null),s.renderBufferDirect(L,null,B,Z,A,null),A.onAfterShadow(s,A,C,L,B,Z,null)}}const $=A.children;for(let B=0,q=$.length;B<q;B++)v($[B],C,L,w,b)}function T(A){A.target.removeEventListener("dispose",T);for(const L in c){const w=c[L],b=A.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const S0={[ja]:Xa,[Ya]:Za,[Ka]:Qa,[ns]:Ja,[Xa]:ja,[Za]:Ya,[Qa]:Ka,[Ja]:ns};function w0(s,e){function t(){let I=!1;const ae=new nt;let W=null;const J=new nt(0,0,0,0);return{setMask:function(ue){W!==ue&&!I&&(s.colorMask(ue,ue,ue,ue),W=ue)},setLocked:function(ue){I=ue},setClear:function(ue,de,ke,ft,Tt){Tt===!0&&(ue*=ft,de*=ft,ke*=ft),ae.set(ue,de,ke,ft),J.equals(ae)===!1&&(s.clearColor(ue,de,ke,ft),J.copy(ae))},reset:function(){I=!1,W=null,J.set(-1,0,0,0)}}}function i(){let I=!1,ae=!1,W=null,J=null,ue=null;return{setReversed:function(de){if(ae!==de){const ke=e.get("EXT_clip_control");ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const ft=ue;ue=null,this.setClear(ft)}ae=de},getReversed:function(){return ae},setTest:function(de){de?le(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(de){W!==de&&!I&&(s.depthMask(de),W=de)},setFunc:function(de){if(ae&&(de=S0[de]),J!==de){switch(de){case ja:s.depthFunc(s.NEVER);break;case Xa:s.depthFunc(s.ALWAYS);break;case Ya:s.depthFunc(s.LESS);break;case ns:s.depthFunc(s.LEQUAL);break;case Ka:s.depthFunc(s.EQUAL);break;case Ja:s.depthFunc(s.GEQUAL);break;case Za:s.depthFunc(s.GREATER);break;case Qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=de}},setLocked:function(de){I=de},setClear:function(de){ue!==de&&(ae&&(de=1-de),s.clearDepth(de),ue=de)},reset:function(){I=!1,W=null,J=null,ue=null,ae=!1}}}function n(){let I=!1,ae=null,W=null,J=null,ue=null,de=null,ke=null,ft=null,Tt=null;return{setTest:function(tt){I||(tt?le(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(tt){ae!==tt&&!I&&(s.stencilMask(tt),ae=tt)},setFunc:function(tt,si,Si){(W!==tt||J!==si||ue!==Si)&&(s.stencilFunc(tt,si,Si),W=tt,J=si,ue=Si)},setOp:function(tt,si,Si){(de!==tt||ke!==si||ft!==Si)&&(s.stencilOp(tt,si,Si),de=tt,ke=si,ft=Si)},setLocked:function(tt){I=tt},setClear:function(tt){Tt!==tt&&(s.clearStencil(tt),Tt=tt)},reset:function(){I=!1,ae=null,W=null,J=null,ue=null,de=null,ke=null,ft=null,Tt=null}}}const r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,f=[],p=null,_=!1,g=null,m=null,M=null,S=null,v=null,T=null,A=null,C=new Te(0,0,0),L=0,w=!1,b=null,R=null,$=null,B=null,q=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ee=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=ee>=2);let se=null,he={};const Se=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),st=new nt().fromArray(Se),Y=new nt().fromArray(Be);function ne(I,ae,W,J){const ue=new Uint8Array(4),de=s.createTexture();s.bindTexture(I,de),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<W;ke++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ue):s.texImage2D(ae+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ue);return de}const ye={};ye[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),ye[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ye[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(s.DEPTH_TEST),a.setFunc(ns),qe(!1),We(jl),le(s.CULL_FACE),P(Xi);function le(I){d[I]!==!0&&(s.enable(I),d[I]=!0)}function Re(I){d[I]!==!1&&(s.disable(I),d[I]=!1)}function Ie(I,ae){return u[I]!==ae?(s.bindFramebuffer(I,ae),u[I]=ae,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ae),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ae),!0):!1}function ze(I,ae){let W=f,J=!1;if(I){W=h.get(ae),W===void 0&&(W=[],h.set(ae,W));const ue=I.textures;if(W.length!==ue.length||W[0]!==s.COLOR_ATTACHMENT0){for(let de=0,ke=ue.length;de<ke;de++)W[de]=s.COLOR_ATTACHMENT0+de;W.length=ue.length,J=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,J=!0);J&&s.drawBuffers(W)}function ht(I){return p!==I?(s.useProgram(I),p=I,!0):!1}const Xe={[pn]:s.FUNC_ADD,[Lf]:s.FUNC_SUBTRACT,[Df]:s.FUNC_REVERSE_SUBTRACT};Xe[If]=s.MIN,Xe[kf]=s.MAX;const mt={[Uf]:s.ZERO,[Nf]:s.ONE,[Of]:s.SRC_COLOR,[qa]:s.SRC_ALPHA,[Vf]:s.SRC_ALPHA_SATURATE,[Hf]:s.DST_COLOR,[Bf]:s.DST_ALPHA,[Ff]:s.ONE_MINUS_SRC_COLOR,[Wa]:s.ONE_MINUS_SRC_ALPHA,[$f]:s.ONE_MINUS_DST_COLOR,[zf]:s.ONE_MINUS_DST_ALPHA,[Gf]:s.CONSTANT_COLOR,[qf]:s.ONE_MINUS_CONSTANT_COLOR,[Wf]:s.CONSTANT_ALPHA,[jf]:s.ONE_MINUS_CONSTANT_ALPHA};function P(I,ae,W,J,ue,de,ke,ft,Tt,tt){if(I===Xi){_===!0&&(Re(s.BLEND),_=!1);return}if(_===!1&&(le(s.BLEND),_=!0),I!==Pf){if(I!==g||tt!==w){if((m!==pn||v!==pn)&&(s.blendEquation(s.FUNC_ADD),m=pn,v=pn),tt)switch(I){case Jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xl:s.blendFunc(s.ONE,s.ONE);break;case Yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,S=null,T=null,A=null,C.set(0,0,0),L=0,g=I,w=tt}return}ue=ue||ae,de=de||W,ke=ke||J,(ae!==m||ue!==v)&&(s.blendEquationSeparate(Xe[ae],Xe[ue]),m=ae,v=ue),(W!==M||J!==S||de!==T||ke!==A)&&(s.blendFuncSeparate(mt[W],mt[J],mt[de],mt[ke]),M=W,S=J,T=de,A=ke),(ft.equals(C)===!1||Tt!==L)&&(s.blendColor(ft.r,ft.g,ft.b,Tt),C.copy(ft),L=Tt),g=I,w=!1}function Jt(I,ae){I.side===Li?Re(s.CULL_FACE):le(s.CULL_FACE);let W=I.side===Vt;ae&&(W=!W),qe(W),I.blending===Jn&&I.transparent===!1?P(Xi):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),dt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function qe(I){b!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),b=I)}function We(I){I!==Tf?(le(s.CULL_FACE),I!==R&&(I===jl?s.cullFace(s.BACK):I===Cf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),R=I}function we(I){I!==$&&(V&&s.lineWidth(I),$=I)}function dt(I,ae,W){I?(le(s.POLYGON_OFFSET_FILL),(B!==ae||q!==W)&&(s.polygonOffset(ae,W),B=ae,q=W)):Re(s.POLYGON_OFFSET_FILL)}function Me(I){I?le(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function E(I){I===void 0&&(I=s.TEXTURE0+Z-1),se!==I&&(s.activeTexture(I),se=I)}function y(I,ae,W){W===void 0&&(se===null?W=s.TEXTURE0+Z-1:W=se);let J=he[W];J===void 0&&(J={type:void 0,texture:void 0},he[W]=J),(J.type!==I||J.texture!==ae)&&(se!==W&&(s.activeTexture(W),se=W),s.bindTexture(I,ae||ye[I]),J.type=I,J.texture=ae)}function O(){const I=he[se];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ce(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ye(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(I){st.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),st.copy(I))}function _e(I){Y.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function je(I,ae){let W=c.get(ae);W===void 0&&(W=new WeakMap,c.set(ae,W));let J=W.get(I);J===void 0&&(J=s.getUniformBlockIndex(ae,I.name),W.set(I,J))}function Oe(I,ae){const J=c.get(ae).get(I);l.get(ae)!==J&&(s.uniformBlockBinding(ae,J,I.__bindingPointIndex),l.set(ae,J))}function at(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},se=null,he={},u={},h=new WeakMap,f=[],p=null,_=!1,g=null,m=null,M=null,S=null,v=null,T=null,A=null,C=new Te(0,0,0),L=0,w=!1,b=null,R=null,$=null,B=null,q=null,st.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Re,bindFramebuffer:Ie,drawBuffers:ze,useProgram:ht,setBlending:P,setMaterial:Jt,setFlipSided:qe,setCullFace:We,setLineWidth:we,setPolygonOffset:dt,setScissorTest:Me,activeTexture:E,bindTexture:y,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:ge,texImage3D:Ce,updateUBOMapping:je,uniformBlockBinding:Oe,texStorage2D:Ye,texStorage3D:ie,texSubImage2D:X,texSubImage3D:be,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Pe,viewport:_e,reset:at}}function M0(s,e,t,i,n,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return f?new OffscreenCanvas(E,y):Ir("canvas")}function _(E,y,O){let K=1;const Q=Me(E);if((Q.width>O||Q.height>O)&&(K=O/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const X=Math.floor(K*Q.width),be=Math.floor(K*Q.height);u===void 0&&(u=p(X,be));const ce=y?p(X,be):u;return ce.width=X,ce.height=be,ce.getContext("2d").drawImage(E,0,0,X,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+be+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function g(E){return E.generateMipmaps}function m(E){s.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(E,y,O,K,Q=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=y;if(y===s.RED&&(O===s.FLOAT&&(X=s.R32F),O===s.HALF_FLOAT&&(X=s.R16F),O===s.UNSIGNED_BYTE&&(X=s.R8)),y===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.R8UI),O===s.UNSIGNED_SHORT&&(X=s.R16UI),O===s.UNSIGNED_INT&&(X=s.R32UI),O===s.BYTE&&(X=s.R8I),O===s.SHORT&&(X=s.R16I),O===s.INT&&(X=s.R32I)),y===s.RG&&(O===s.FLOAT&&(X=s.RG32F),O===s.HALF_FLOAT&&(X=s.RG16F),O===s.UNSIGNED_BYTE&&(X=s.RG8)),y===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RG8UI),O===s.UNSIGNED_SHORT&&(X=s.RG16UI),O===s.UNSIGNED_INT&&(X=s.RG32UI),O===s.BYTE&&(X=s.RG8I),O===s.SHORT&&(X=s.RG16I),O===s.INT&&(X=s.RG32I)),y===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGB8UI),O===s.UNSIGNED_SHORT&&(X=s.RGB16UI),O===s.UNSIGNED_INT&&(X=s.RGB32UI),O===s.BYTE&&(X=s.RGB8I),O===s.SHORT&&(X=s.RGB16I),O===s.INT&&(X=s.RGB32I)),y===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),O===s.UNSIGNED_INT&&(X=s.RGBA32UI),O===s.BYTE&&(X=s.RGBA8I),O===s.SHORT&&(X=s.RGBA16I),O===s.INT&&(X=s.RGBA32I)),y===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),y===s.RGBA){const be=Q?Lr:Ze.getTransfer(K);O===s.FLOAT&&(X=s.RGBA32F),O===s.HALF_FLOAT&&(X=s.RGBA16F),O===s.UNSIGNED_BYTE&&(X=be===it?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(E,y){let O;return E?y===null||y===yn||y===as?O=s.DEPTH24_STENCIL8:y===Di?O=s.DEPTH32F_STENCIL8:y===Fs&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===yn||y===as?O=s.DEPTH_COMPONENT24:y===Di?O=s.DEPTH_COMPONENT32F:y===Fs&&(O=s.DEPTH_COMPONENT16),O}function T(E,y){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==fi&&E.minFilter!==vi?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){const y=E.target;y.removeEventListener("dispose",A),L(y),y.isVideoTexture&&d.delete(y)}function C(E){const y=E.target;y.removeEventListener("dispose",C),b(y)}function L(E){const y=i.get(E);if(y.__webglInit===void 0)return;const O=E.source,K=h.get(O);if(K){const Q=K[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(E),Object.keys(K).length===0&&h.delete(O)}i.remove(E)}function w(E){const y=i.get(E);s.deleteTexture(y.__webglTexture);const O=E.source,K=h.get(O);delete K[y.__cacheKey],a.memory.textures--}function b(E){const y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let Q=0;Q<y.__webglFramebuffer[K].length;Q++)s.deleteFramebuffer(y.__webglFramebuffer[K][Q]);else s.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)s.deleteFramebuffer(y.__webglFramebuffer[K]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=E.textures;for(let K=0,Q=O.length;K<Q;K++){const X=i.get(O[K]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(O[K])}i.remove(E)}let R=0;function $(){R=0}function B(){const E=R;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),R+=1,E}function q(E){const y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Z(E,y){const O=i.get(E);if(E.isVideoTexture&&we(E),E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){const K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,E,y);return}}t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+y)}function V(E,y){const O=i.get(E);if(E.version>0&&O.__version!==E.version){Y(O,E,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+y)}function ee(E,y){const O=i.get(E);if(E.version>0&&O.__version!==E.version){Y(O,E,y);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+y)}function G(E,y){const O=i.get(E);if(E.version>0&&O.__version!==E.version){ne(O,E,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+y)}const se={[Os]:s.REPEAT,[gn]:s.CLAMP_TO_EDGE,[io]:s.MIRRORED_REPEAT},he={[fi]:s.NEAREST,[ip]:s.NEAREST_MIPMAP_NEAREST,[Zs]:s.NEAREST_MIPMAP_LINEAR,[vi]:s.LINEAR,[ta]:s.LINEAR_MIPMAP_NEAREST,[_n]:s.LINEAR_MIPMAP_LINEAR},Se={[ap]:s.NEVER,[hp]:s.ALWAYS,[op]:s.LESS,[Od]:s.LEQUAL,[lp]:s.EQUAL,[up]:s.GEQUAL,[cp]:s.GREATER,[dp]:s.NOTEQUAL};function Be(E,y){if(y.type===Di&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===vi||y.magFilter===ta||y.magFilter===Zs||y.magFilter===_n||y.minFilter===vi||y.minFilter===ta||y.minFilter===Zs||y.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,se[y.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,se[y.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,se[y.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,he[y.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,he[y.minFilter]),y.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Se[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===fi||y.minFilter!==Zs&&y.minFilter!==_n||y.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function st(E,y){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));const K=y.source;let Q=h.get(K);Q===void 0&&(Q={},h.set(K,Q));const X=q(y);if(X!==E.__cacheKey){Q[X]===void 0&&(Q[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[X].usedTimes++;const be=Q[E.__cacheKey];be!==void 0&&(Q[E.__cacheKey].usedTimes--,be.usedTimes===0&&w(y)),E.__cacheKey=X,E.__webglTexture=Q[X].texture}return O}function Y(E,y,O){let K=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=s.TEXTURE_3D);const Q=st(E,y),X=y.source;t.bindTexture(K,E.__webglTexture,s.TEXTURE0+O);const be=i.get(X);if(X.version!==be.__version||Q===!0){t.activeTexture(s.TEXTURE0+O);const ce=Ze.getPrimaries(Ze.workingColorSpace),pe=y.colorSpace===ji?null:Ze.getPrimaries(y.colorSpace),Ye=y.colorSpace===ji||ce===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ie=_(y.image,!1,n.maxTextureSize);ie=dt(y,ie);const ge=r.convert(y.format,y.colorSpace),Ce=r.convert(y.type);let Pe=S(y.internalFormat,ge,Ce,y.colorSpace,y.isVideoTexture);Be(K,y);let _e;const je=y.mipmaps,Oe=y.isVideoTexture!==!0,at=be.__version===void 0||Q===!0,I=X.dataReady,ae=T(y,ie);if(y.isDepthTexture)Pe=v(y.format===os,y.type),at&&(Oe?t.texStorage2D(s.TEXTURE_2D,1,Pe,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Pe,ie.width,ie.height,0,ge,Ce,null));else if(y.isDataTexture)if(je.length>0){Oe&&at&&t.texStorage2D(s.TEXTURE_2D,ae,Pe,je[0].width,je[0].height);for(let W=0,J=je.length;W<J;W++)_e=je[W],Oe?I&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,_e.width,_e.height,ge,Ce,_e.data):t.texImage2D(s.TEXTURE_2D,W,Pe,_e.width,_e.height,0,ge,Ce,_e.data);y.generateMipmaps=!1}else Oe?(at&&t.texStorage2D(s.TEXTURE_2D,ae,Pe,ie.width,ie.height),I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,ge,Ce,ie.data)):t.texImage2D(s.TEXTURE_2D,0,Pe,ie.width,ie.height,0,ge,Ce,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Oe&&at&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Pe,je[0].width,je[0].height,ie.depth);for(let W=0,J=je.length;W<J;W++)if(_e=je[W],y.format!==hi)if(ge!==null)if(Oe){if(I)if(y.layerUpdates.size>0){const ue=Cc(_e.width,_e.height,y.format,y.type);for(const de of y.layerUpdates){const ke=_e.data.subarray(de*ue/_e.data.BYTES_PER_ELEMENT,(de+1)*ue/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,de,_e.width,_e.height,1,ge,ke)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,_e.width,_e.height,ie.depth,ge,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Pe,_e.width,_e.height,ie.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?I&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,_e.width,_e.height,ie.depth,ge,Ce,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,W,Pe,_e.width,_e.height,ie.depth,0,ge,Ce,_e.data)}else{Oe&&at&&t.texStorage2D(s.TEXTURE_2D,ae,Pe,je[0].width,je[0].height);for(let W=0,J=je.length;W<J;W++)_e=je[W],y.format!==hi?ge!==null?Oe?I&&t.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,_e.width,_e.height,ge,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,W,Pe,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?I&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,_e.width,_e.height,ge,Ce,_e.data):t.texImage2D(s.TEXTURE_2D,W,Pe,_e.width,_e.height,0,ge,Ce,_e.data)}else if(y.isDataArrayTexture)if(Oe){if(at&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Pe,ie.width,ie.height,ie.depth),I)if(y.layerUpdates.size>0){const W=Cc(ie.width,ie.height,y.format,y.type);for(const J of y.layerUpdates){const ue=ie.data.subarray(J*W/ie.data.BYTES_PER_ELEMENT,(J+1)*W/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,ge,Ce,ue)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,Ce,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Pe,ie.width,ie.height,ie.depth,0,ge,Ce,ie.data);else if(y.isData3DTexture)Oe?(at&&t.texStorage3D(s.TEXTURE_3D,ae,Pe,ie.width,ie.height,ie.depth),I&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,Ce,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Pe,ie.width,ie.height,ie.depth,0,ge,Ce,ie.data);else if(y.isFramebufferTexture){if(at)if(Oe)t.texStorage2D(s.TEXTURE_2D,ae,Pe,ie.width,ie.height);else{let W=ie.width,J=ie.height;for(let ue=0;ue<ae;ue++)t.texImage2D(s.TEXTURE_2D,ue,Pe,W,J,0,ge,Ce,null),W>>=1,J>>=1}}else if(je.length>0){if(Oe&&at){const W=Me(je[0]);t.texStorage2D(s.TEXTURE_2D,ae,Pe,W.width,W.height)}for(let W=0,J=je.length;W<J;W++)_e=je[W],Oe?I&&t.texSubImage2D(s.TEXTURE_2D,W,0,0,ge,Ce,_e):t.texImage2D(s.TEXTURE_2D,W,Pe,ge,Ce,_e);y.generateMipmaps=!1}else if(Oe){if(at){const W=Me(ie);t.texStorage2D(s.TEXTURE_2D,ae,Pe,W.width,W.height)}I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,Ce,ie)}else t.texImage2D(s.TEXTURE_2D,0,Pe,ge,Ce,ie);g(y)&&m(K),be.__version=X.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ne(E,y,O){if(y.image.length!==6)return;const K=st(E,y),Q=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+O);const X=i.get(Q);if(Q.version!==X.__version||K===!0){t.activeTexture(s.TEXTURE0+O);const be=Ze.getPrimaries(Ze.workingColorSpace),ce=y.colorSpace===ji?null:Ze.getPrimaries(y.colorSpace),pe=y.colorSpace===ji||be===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ye=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!Ye&&!ie?ge[J]=_(y.image[J],!0,n.maxCubemapSize):ge[J]=ie?y.image[J].image:y.image[J],ge[J]=dt(y,ge[J]);const Ce=ge[0],Pe=r.convert(y.format,y.colorSpace),_e=r.convert(y.type),je=S(y.internalFormat,Pe,_e,y.colorSpace),Oe=y.isVideoTexture!==!0,at=X.__version===void 0||K===!0,I=Q.dataReady;let ae=T(y,Ce);Be(s.TEXTURE_CUBE_MAP,y);let W;if(Ye){Oe&&at&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,je,Ce.width,Ce.height);for(let J=0;J<6;J++){W=ge[J].mipmaps;for(let ue=0;ue<W.length;ue++){const de=W[ue];y.format!==hi?Pe!==null?Oe?I&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,de.width,de.height,Pe,de.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,je,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,de.width,de.height,Pe,_e,de.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,je,de.width,de.height,0,Pe,_e,de.data)}}}else{if(W=y.mipmaps,Oe&&at){W.length>0&&ae++;const J=Me(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,je,J.width,J.height)}for(let J=0;J<6;J++)if(ie){Oe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Pe,_e,ge[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,ge[J].width,ge[J].height,0,Pe,_e,ge[J].data);for(let ue=0;ue<W.length;ue++){const ke=W[ue].image[J].image;Oe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,ke.width,ke.height,Pe,_e,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,je,ke.width,ke.height,0,Pe,_e,ke.data)}}else{Oe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pe,_e,ge[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,Pe,_e,ge[J]);for(let ue=0;ue<W.length;ue++){const de=W[ue];Oe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,Pe,_e,de.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,je,Pe,_e,de.image[J])}}}g(y)&&m(s.TEXTURE_CUBE_MAP),X.__version=Q.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ye(E,y,O,K,Q,X){const be=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),pe=S(O.internalFormat,be,ce,O.colorSpace),Ye=i.get(y),ie=i.get(O);if(ie.__renderTarget=y,!Ye.__hasExternalTextures){const ge=Math.max(1,y.width>>X),Ce=Math.max(1,y.height>>X);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,pe,ge,Ce,y.depth,0,be,ce,null):t.texImage2D(Q,X,pe,ge,Ce,0,be,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),We(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Q,ie.__webglTexture,0,qe(y)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Q,ie.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(E,y,O){if(s.bindRenderbuffer(s.RENDERBUFFER,E),y.depthBuffer){const K=y.depthTexture,Q=K&&K.isDepthTexture?K.type:null,X=v(y.stencilBuffer,Q),be=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=qe(y);We(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,X,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,X,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,X,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,E)}else{const K=y.textures;for(let Q=0;Q<K.length;Q++){const X=K[Q],be=r.convert(X.format,X.colorSpace),ce=r.convert(X.type),pe=S(X.internalFormat,be,ce,X.colorSpace),Ye=qe(y);O&&We(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,pe,y.width,y.height):We(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,pe,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,pe,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);const Q=K.__webglTexture,X=qe(y);if(y.depthTexture.format===Zn)We(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(y.depthTexture.format===os)We(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ie(E){const y=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){const K=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Re(y.__webglFramebuffer,E)}else if(O){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=s.createRenderbuffer(),le(y.__webglDepthbuffer[K],E,!1);else{const Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,X)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),le(y.__webglDepthbuffer,E,!1);else{const K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(E,y,O){const K=i.get(E);y!==void 0&&ye(K.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ie(E)}function ht(E){const y=E.texture,O=i.get(E),K=i.get(y);E.addEventListener("dispose",C);const Q=E.textures,X=E.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=y.version,a.memory.textures++),X){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let pe=0;pe<y.mipmaps.length;pe++)O.__webglFramebuffer[ce][pe]=s.createFramebuffer()}else O.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)O.__webglFramebuffer[ce]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(be)for(let ce=0,pe=Q.length;ce<pe;ce++){const Ye=i.get(Q[ce]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&We(E)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const pe=Q[ce];O.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);const Ye=r.convert(pe.format,pe.colorSpace),ie=r.convert(pe.type),ge=S(pe.internalFormat,Ye,ie,pe.colorSpace,E.isXRRenderTarget===!0),Ce=qe(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,ge,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),le(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Be(s.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)ye(O.__webglFramebuffer[ce][pe],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else ye(O.__webglFramebuffer[ce],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(y)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ce=0,pe=Q.length;ce<pe;ce++){const Ye=Q[ce],ie=i.get(Ye);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),Be(s.TEXTURE_2D,Ye),ye(O.__webglFramebuffer,E,Ye,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),g(Ye)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),Be(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)ye(O.__webglFramebuffer[pe],E,y,s.COLOR_ATTACHMENT0,ce,pe);else ye(O.__webglFramebuffer,E,y,s.COLOR_ATTACHMENT0,ce,0);g(y)&&m(ce),t.unbindTexture()}E.depthBuffer&&Ie(E)}function Xe(E){const y=E.textures;for(let O=0,K=y.length;O<K;O++){const Q=y[O];if(g(Q)){const X=M(E),be=i.get(Q).__webglTexture;t.bindTexture(X,be),m(X),t.unbindTexture()}}}const mt=[],P=[];function Jt(E){if(E.samples>0){if(We(E)===!1){const y=E.textures,O=E.width,K=E.height;let Q=s.COLOR_BUFFER_BIT;const X=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=i.get(E),ce=y.length>1;if(ce)for(let pe=0;pe<y.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let pe=0;pe<y.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[pe]);const Ye=i.get(y[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,O,K,0,0,O,K,Q,s.NEAREST),l===!0&&(mt.length=0,P.length=0,mt.push(s.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(mt.push(X),P.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<y.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,be.__webglColorRenderbuffer[pe]);const Ye=i.get(y[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function qe(E){return Math.min(n.maxSamples,E.samples)}function We(E){const y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(E){const y=a.render.frame;d.get(E)!==y&&(d.set(E,y),E.update())}function dt(E,y){const O=E.colorSpace,K=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==ls&&O!==ji&&(Ze.getTransfer(O)===it?(K!==hi||Q!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Me(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=$,this.setTexture2D=Z,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=G,this.rebindTextures=ze,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=We}function E0(s,e){function t(i,n=ji){let r;const a=Ze.getTransfer(n);if(i===Ni)return s.UNSIGNED_BYTE;if(i===Wo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===jo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Cd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return s.BYTE;if(i===Td)return s.SHORT;if(i===Fs)return s.UNSIGNED_SHORT;if(i===qo)return s.INT;if(i===yn)return s.UNSIGNED_INT;if(i===Di)return s.FLOAT;if(i===zs)return s.HALF_FLOAT;if(i===Rd)return s.ALPHA;if(i===Pd)return s.RGB;if(i===hi)return s.RGBA;if(i===Ld)return s.LUMINANCE;if(i===Dd)return s.LUMINANCE_ALPHA;if(i===Zn)return s.DEPTH_COMPONENT;if(i===os)return s.DEPTH_STENCIL;if(i===Id)return s.RED;if(i===Xo)return s.RED_INTEGER;if(i===kd)return s.RG;if(i===Yo)return s.RG_INTEGER;if(i===Ko)return s.RGBA_INTEGER;if(i===wr||i===Mr||i===Er||i===Ar)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===no||i===so||i===ro||i===ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oo||i===lo||i===co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oo||i===lo)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===co)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===_o||i===vo||i===yo||i===bo||i===xo||i===So||i===wo||i===Mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===po)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===go)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_o)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===So)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tr||i===Eo||i===Ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tr)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ud||i===To||i===Co||i===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const A0={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C0=`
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

}`;class R0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Ot,r=e.properties.get(n);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ji({vertexShader:T0,fragmentShader:C0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new $r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P0 extends ps{constructor(e,t){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,p=null;const _=new R0,g=t.getContextAttributes();let m=null,M=null;const S=[],v=[],T=new He;let A=null;const C=new Ut;C.viewport=new nt;const L=new Ut;L.viewport=new nt;const w=[C,L],b=new Kp;let R=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=S[Y];return ne===void 0&&(ne=new Ia,S[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=S[Y];return ne===void 0&&(ne=new Ia,S[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=S[Y];return ne===void 0&&(ne=new Ia,S[Y]=ne),ne.getHandSpace()};function B(Y){const ne=v.indexOf(Y.inputSource);if(ne===-1)return;const ye=S[ne];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,c||a),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<S.length;Y++){const ne=v[Y];ne!==null&&(v[Y]=null,S[Y].disconnect(ne))}R=null,$=null,_.reset(),e.setRenderTarget(m),f=null,h=null,u=null,n=null,M=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",q),n.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),n.renderState.layers===void 0){const ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,ne),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new bn(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,ye=null,le=null;g.depth&&(le=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?os:Zn,ye=g.stencil?as:yn);const Re={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(n,t),h=u.createProjectionLayer(Re),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new bn(h.textureWidth,h.textureHeight,{format:hi,type:Ni,depthTexture:new Yd(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),st.setContext(n),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(Y){for(let ne=0;ne<Y.removed.length;ne++){const ye=Y.removed[ne],le=v.indexOf(ye);le>=0&&(v[le]=null,S[le].disconnect(ye))}for(let ne=0;ne<Y.added.length;ne++){const ye=Y.added[ne];let le=v.indexOf(ye);if(le===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=v.length){v.push(ye),le=Ie;break}else if(v[Ie]===null){v[Ie]=ye,le=Ie;break}if(le===-1)break}const Re=S[le];Re&&Re.connect(ye)}}const V=new D,ee=new D;function G(Y,ne,ye){V.setFromMatrixPosition(ne.matrixWorld),ee.setFromMatrixPosition(ye.matrixWorld);const le=V.distanceTo(ee),Re=ne.projectionMatrix.elements,Ie=ye.projectionMatrix.elements,ze=Re[14]/(Re[10]-1),ht=Re[14]/(Re[10]+1),Xe=(Re[9]+1)/Re[5],mt=(Re[9]-1)/Re[5],P=(Re[8]-1)/Re[0],Jt=(Ie[8]+1)/Ie[0],qe=ze*P,We=ze*Jt,we=le/(-P+Jt),dt=we*-P;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(dt),Y.translateZ(we),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Re[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Me=ze+we,E=ht+we,y=qe-dt,O=We+(le-dt),K=Xe*ht/E*Me,Q=mt*ht/E*Me;Y.projectionMatrix.makePerspective(y,O,K,Q,Me,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function se(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let ne=Y.near,ye=Y.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(ye=_.depthFar)),b.near=L.near=C.near=ne,b.far=L.far=C.far=ye,(R!==b.near||$!==b.far)&&(n.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,$=b.far),C.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,b.layers.mask=C.layers.mask|L.layers.mask;const le=Y.parent,Re=b.cameras;se(b,le);for(let Ie=0;Ie<Re.length;Ie++)se(Re[Ie],le);Re.length===2?G(b,C,L):b.projectionMatrix.copy(C.projectionMatrix),he(Y,b,le)};function he(Y,ne,ye){ye===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Po*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Se=null;function Be(Y,ne){if(d=ne.getViewerPose(c||a),p=ne,d!==null){const ye=d.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let le=!1;ye.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let Ie=0;Ie<ye.length;Ie++){const ze=ye[Ie];let ht=null;if(f!==null)ht=f.getViewport(ze);else{const mt=u.getViewSubImage(h,ze);ht=mt.viewport,Ie===0&&(e.setRenderTargetTextures(M,mt.colorTexture,h.ignoreDepthValues?void 0:mt.depthStencilTexture),e.setRenderTarget(M))}let Xe=w[Ie];Xe===void 0&&(Xe=new Ut,Xe.layers.enable(Ie),Xe.viewport=new nt,w[Ie]=Xe),Xe.matrix.fromArray(ze.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(ze.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ht.x,ht.y,ht.width,ht.height),Ie===0&&(b.matrix.copy(Xe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(Xe)}const Re=n.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Ie=u.getDepthInformation(ye[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,n.renderState)}}for(let ye=0;ye<S.length;ye++){const le=v[ye],Re=S[ye];le!==null&&Re!==void 0&&Re.update(le,ne,c||a)}Se&&Se(Y,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),p=null}const st=new Zd;st.setAnimationLoop(Be),this.setAnimationLoop=function(Y){Se=Y},this.dispose=function(){}}}const cn=new xi,L0=new lt;function D0(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Gd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,M,S,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Vt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Vt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=e.get(m),S=M.envMap,v=M.envMapRotation;S&&(g.envMap.value=S,cn.copy(v),cn.x*=-1,cn.y*=-1,cn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(cn.y*=-1,cn.z*=-1),g.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(cn)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function I0(s,e,t,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const v=S.program;i.uniformBlockBinding(M,v)}function c(M,S){let v=n[M.id];v===void 0&&(p(M),v=d(M),n[M.id]=v,M.addEventListener("dispose",g));const T=S.program;i.updateUBOMapping(M,T);const A=e.render.frame;r[M.id]!==A&&(h(M),r[M.id]=A)}function d(M){const S=u();M.__bindingPointIndex=S;const v=s.createBuffer(),T=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const S=n[M.id],v=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,C=v.length;A<C;A++){const L=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,b=L.length;w<b;w++){const R=L[w];if(f(R,A,w,T)===!0){const $=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let q=0;for(let Z=0;Z<B.length;Z++){const V=B[Z],ee=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,$+q,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,q),q+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,$,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,S,v,T){const A=M.value,C=S+"_"+v;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const L=T[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return T[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function p(M){const S=M.uniforms;let v=0;const T=16;for(let C=0,L=S.length;C<L;C++){const w=Array.isArray(S[C])?S[C]:[S[C]];for(let b=0,R=w.length;b<R;b++){const $=w[b],B=Array.isArray($.value)?$.value:[$.value];for(let q=0,Z=B.length;q<Z;q++){const V=B[q],ee=_(V),G=v%T,se=G%ee.boundary,he=G+se;v+=se,he!==0&&T-he<ee.storage&&(v+=T-he),$.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=v,v+=ee.storage}}}const A=v%T;return A>0&&(v+=T-A),M.__size=v,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){const S=M.target;S.removeEventListener("dispose",g);const v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function m(){for(const M in n)s.deleteBuffer(n[M]);a=[],n={},r={}}return{bind:l,update:c,dispose:m}}class ol{constructor(e={}){const{canvas:t=pp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ti,this.toneMapping=Yi,this.toneMappingExposure=1;const v=this;let T=!1,A=0,C=0,L=null,w=-1,b=null;const R=new nt,$=new nt;let B=null;const q=new Te(0);let Z=0,V=t.width,ee=t.height,G=1,se=null,he=null;const Se=new nt(0,0,V,ee),Be=new nt(0,0,V,ee);let st=!1;const Y=new el;let ne=!1,ye=!1;const le=new lt,Re=new lt,Ie=new D,ze=new nt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function mt(){return L===null?G:1}let P=i;function Jt(x,k){return t.getContext(x,k)}try{const x={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Go}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",de,!1),P===null){const k="webgl2";if(P=Jt(k,x),P===null)throw Jt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let qe,We,we,dt,Me,E,y,O,K,Q,X,be,ce,pe,Ye,ie,ge,Ce,Pe,_e,je,Oe,at,I;function ae(){qe=new V_(P),qe.init(),Oe=new E0(P,qe),We=new O_(P,qe,e,Oe),we=new w0(P,qe),We.reverseDepthBuffer&&h&&we.buffers.depth.setReversed(!0),dt=new W_(P),Me=new d0,E=new M0(P,qe,we,Me,We,Oe,dt),y=new B_(v),O=new $_(v),K=new Qp(P),at=new U_(P,K),Q=new G_(P,K,dt,at),X=new X_(P,Q,K,dt),Pe=new j_(P,We,E),ie=new F_(Me),be=new c0(v,y,O,qe,We,at,ie),ce=new D0(v,Me),pe=new h0,Ye=new v0(qe),Ce=new k_(v,y,O,we,X,f,l),ge=new x0(v,X,We),I=new I0(P,dt,We,we),_e=new N_(P,qe,dt),je=new q_(P,qe,dt),dt.programs=be.programs,v.capabilities=We,v.extensions=qe,v.properties=Me,v.renderLists=pe,v.shadowMap=ge,v.state=we,v.info=dt}ae();const W=new P0(v,P);this.xr=W,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const x=qe.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=qe.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(x){x!==void 0&&(G=x,this.setSize(V,ee,!1))},this.getSize=function(x){return x.set(V,ee)},this.setSize=function(x,k,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=x,ee=k,t.width=Math.floor(x*G),t.height=Math.floor(k*G),z===!0&&(t.style.width=x+"px",t.style.height=k+"px"),this.setViewport(0,0,x,k)},this.getDrawingBufferSize=function(x){return x.set(V*G,ee*G).floor()},this.setDrawingBufferSize=function(x,k,z){V=x,ee=k,G=z,t.width=Math.floor(x*z),t.height=Math.floor(k*z),this.setViewport(0,0,x,k)},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(Se)},this.setViewport=function(x,k,z,H){x.isVector4?Se.set(x.x,x.y,x.z,x.w):Se.set(x,k,z,H),we.viewport(R.copy(Se).multiplyScalar(G).round())},this.getScissor=function(x){return x.copy(Be)},this.setScissor=function(x,k,z,H){x.isVector4?Be.set(x.x,x.y,x.z,x.w):Be.set(x,k,z,H),we.scissor($.copy(Be).multiplyScalar(G).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(x){we.setScissorTest(st=x)},this.setOpaqueSort=function(x){se=x},this.setTransparentSort=function(x){he=x},this.getClearColor=function(x){return x.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(x=!0,k=!0,z=!0){let H=0;if(x){let U=!1;if(L!==null){const te=L.texture.format;U=te===Ko||te===Yo||te===Xo}if(U){const te=L.texture.type,oe=te===Ni||te===yn||te===Fs||te===as||te===Wo||te===jo,fe=Ce.getClearColor(),ve=Ce.getClearAlpha(),Le=fe.r,De=fe.g,Ee=fe.b;oe?(p[0]=Le,p[1]=De,p[2]=Ee,p[3]=ve,P.clearBufferuiv(P.COLOR,0,p)):(_[0]=Le,_[1]=De,_[2]=Ee,_[3]=ve,P.clearBufferiv(P.COLOR,0,_))}else H|=P.COLOR_BUFFER_BIT}k&&(H|=P.DEPTH_BUFFER_BIT),z&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ce.dispose(),pe.dispose(),Ye.dispose(),Me.dispose(),y.dispose(),O.dispose(),X.dispose(),at.dispose(),I.dispose(),be.dispose(),W.dispose(),W.removeEventListener("sessionstart",dl),W.removeEventListener("sessionend",ul),en.stop()};function J(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const x=dt.autoReset,k=ge.enabled,z=ge.autoUpdate,H=ge.needsUpdate,U=ge.type;ae(),dt.autoReset=x,ge.enabled=k,ge.autoUpdate=z,ge.needsUpdate=H,ge.type=U}function de(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ke(x){const k=x.target;k.removeEventListener("dispose",ke),ft(k)}function ft(x){Tt(x),Me.remove(x)}function Tt(x){const k=Me.get(x).programs;k!==void 0&&(k.forEach(function(z){be.releaseProgram(z)}),x.isShaderMaterial&&be.releaseShaderCache(x))}this.renderBufferDirect=function(x,k,z,H,U,te){k===null&&(k=ht);const oe=U.isMesh&&U.matrixWorld.determinant()<0,fe=au(x,k,z,H,U);we.setMaterial(H,oe);let ve=z.index,Le=1;if(H.wireframe===!0){if(ve=Q.getWireframeAttribute(z),ve===void 0)return;Le=2}const De=z.drawRange,Ee=z.attributes.position;let Ke=De.start*Le,Qe=(De.start+De.count)*Le;te!==null&&(Ke=Math.max(Ke,te.start*Le),Qe=Math.min(Qe,(te.start+te.count)*Le)),ve!==null?(Ke=Math.max(Ke,0),Qe=Math.min(Qe,ve.count)):Ee!=null&&(Ke=Math.max(Ke,0),Qe=Math.min(Qe,Ee.count));const gt=Qe-Ke;if(gt<0||gt===1/0)return;at.setup(U,H,fe,z,ve);let pt,Je=_e;if(ve!==null&&(pt=K.get(ve),Je=je,Je.setIndex(pt)),U.isMesh)H.wireframe===!0?(we.setLineWidth(H.wireframeLinewidth*mt()),Je.setMode(P.LINES)):Je.setMode(P.TRIANGLES);else if(U.isLine){let Ae=H.linewidth;Ae===void 0&&(Ae=1),we.setLineWidth(Ae*mt()),U.isLineSegments?Je.setMode(P.LINES):U.isLineLoop?Je.setMode(P.LINE_LOOP):Je.setMode(P.LINE_STRIP)}else U.isPoints?Je.setMode(P.POINTS):U.isSprite&&Je.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Je.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))Je.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ae=U._multiDrawStarts,Et=U._multiDrawCounts,et=U._multiDrawCount,ri=ve?K.get(ve).bytesPerElement:1,wn=Me.get(H).currentProgram.getUniforms();for(let Wt=0;Wt<et;Wt++)wn.setValue(P,"_gl_DrawID",Wt),Je.render(Ae[Wt]/ri,Et[Wt])}else if(U.isInstancedMesh)Je.renderInstances(Ke,gt,U.count);else if(z.isInstancedBufferGeometry){const Ae=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Et=Math.min(z.instanceCount,Ae);Je.renderInstances(Ke,gt,Et)}else Je.render(Ke,gt)};function tt(x,k,z){x.transparent===!0&&x.side===Li&&x.forceSinglePass===!1?(x.side=Vt,x.needsUpdate=!0,Ws(x,k,z),x.side=Ki,x.needsUpdate=!0,Ws(x,k,z),x.side=Li):Ws(x,k,z)}this.compile=function(x,k,z=null){z===null&&(z=x),m=Ye.get(z),m.init(k),S.push(m),z.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),x!==z&&x.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();const H=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const te=U.material;if(te)if(Array.isArray(te))for(let oe=0;oe<te.length;oe++){const fe=te[oe];tt(fe,z,U),H.add(fe)}else tt(te,z,U),H.add(te)}),S.pop(),m=null,H},this.compileAsync=function(x,k,z=null){const H=this.compile(x,k,z);return new Promise(U=>{function te(){if(H.forEach(function(oe){Me.get(oe).currentProgram.isReady()&&H.delete(oe)}),H.size===0){U(x);return}setTimeout(te,10)}qe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let si=null;function Si(x){si&&si(x)}function dl(){en.stop()}function ul(){en.start()}const en=new Zd;en.setAnimationLoop(Si),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(x){si=x,W.setAnimationLoop(x),x===null?en.stop():en.start()},W.addEventListener("sessionstart",dl),W.addEventListener("sessionend",ul),this.render=function(x,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(k),k=W.getCamera()),x.isScene===!0&&x.onBeforeRender(v,x,k,L),m=Ye.get(x,S.length),m.init(k),S.push(m),Re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(Re),ye=this.localClippingEnabled,ne=ie.init(this.clippingPlanes,ye),g=pe.get(x,M.length),g.init(),M.push(g),W.enabled===!0&&W.isPresenting===!0){const te=v.xr.getDepthSensingMesh();te!==null&&Gr(te,k,-1/0,v.sortObjects)}Gr(x,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(se,he),Xe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Xe&&Ce.addToRenderList(g,x),this.info.render.frame++,ne===!0&&ie.beginShadows();const z=m.state.shadowsArray;ge.render(z,x,k),ne===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,U=g.transmissive;if(m.setupLights(),k.isArrayCamera){const te=k.cameras;if(U.length>0)for(let oe=0,fe=te.length;oe<fe;oe++){const ve=te[oe];fl(H,U,x,ve)}Xe&&Ce.render(x);for(let oe=0,fe=te.length;oe<fe;oe++){const ve=te[oe];hl(g,x,ve,ve.viewport)}}else U.length>0&&fl(H,U,x,k),Xe&&Ce.render(x),hl(g,x,k);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),x.isScene===!0&&x.onAfterRender(v,x,k),at.resetDefaultState(),w=-1,b=null,S.pop(),S.length>0?(m=S[S.length-1],ne===!0&&ie.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Gr(x,k,z,H){if(x.visible===!1)return;if(x.layers.test(k.layers)){if(x.isGroup)z=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(k);else if(x.isLight)m.pushLight(x),x.castShadow&&m.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Y.intersectsSprite(x)){H&&ze.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Re);const oe=X.update(x),fe=x.material;fe.visible&&g.push(x,oe,fe,z,ze.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Y.intersectsObject(x))){const oe=X.update(x),fe=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ze.copy(x.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),ze.copy(oe.boundingSphere.center)),ze.applyMatrix4(x.matrixWorld).applyMatrix4(Re)),Array.isArray(fe)){const ve=oe.groups;for(let Le=0,De=ve.length;Le<De;Le++){const Ee=ve[Le],Ke=fe[Ee.materialIndex];Ke&&Ke.visible&&g.push(x,oe,Ke,z,ze.z,Ee)}}else fe.visible&&g.push(x,oe,fe,z,ze.z,null)}}const te=x.children;for(let oe=0,fe=te.length;oe<fe;oe++)Gr(te[oe],k,z,H)}function hl(x,k,z,H){const U=x.opaque,te=x.transmissive,oe=x.transparent;m.setupLightsView(z),ne===!0&&ie.setGlobalState(v.clippingPlanes,z),H&&we.viewport(R.copy(H)),U.length>0&&qs(U,k,z),te.length>0&&qs(te,k,z),oe.length>0&&qs(oe,k,z),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function fl(x,k,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new bn(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?zs:Ni,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const te=m.state.transmissionRenderTarget[H.id],oe=H.viewport||R;te.setSize(oe.z,oe.w);const fe=v.getRenderTarget();v.setRenderTarget(te),v.getClearColor(q),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Xe&&Ce.render(z);const ve=v.toneMapping;v.toneMapping=Yi;const Le=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),ne===!0&&ie.setGlobalState(v.clippingPlanes,H),qs(x,z,H),E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te),qe.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Ee=0,Ke=k.length;Ee<Ke;Ee++){const Qe=k[Ee],gt=Qe.object,pt=Qe.geometry,Je=Qe.material,Ae=Qe.group;if(Je.side===Li&&gt.layers.test(H.layers)){const Et=Je.side;Je.side=Vt,Je.needsUpdate=!0,pl(gt,z,H,pt,Je,Ae),Je.side=Et,Je.needsUpdate=!0,De=!0}}De===!0&&(E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te))}v.setRenderTarget(fe),v.setClearColor(q,Z),Le!==void 0&&(H.viewport=Le),v.toneMapping=ve}function qs(x,k,z){const H=k.isScene===!0?k.overrideMaterial:null;for(let U=0,te=x.length;U<te;U++){const oe=x[U],fe=oe.object,ve=oe.geometry,Le=H===null?oe.material:H,De=oe.group;fe.layers.test(z.layers)&&pl(fe,k,z,ve,Le,De)}}function pl(x,k,z,H,U,te){x.onBeforeRender(v,k,z,H,U,te),x.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(v,k,z,H,x,te),U.transparent===!0&&U.side===Li&&U.forceSinglePass===!1?(U.side=Vt,U.needsUpdate=!0,v.renderBufferDirect(z,k,H,U,x,te),U.side=Ki,U.needsUpdate=!0,v.renderBufferDirect(z,k,H,U,x,te),U.side=Li):v.renderBufferDirect(z,k,H,U,x,te),x.onAfterRender(v,k,z,H,U,te)}function Ws(x,k,z){k.isScene!==!0&&(k=ht);const H=Me.get(x),U=m.state.lights,te=m.state.shadowsArray,oe=U.state.version,fe=be.getParameters(x,U.state,te,k,z),ve=be.getProgramCacheKey(fe);let Le=H.programs;H.environment=x.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(x.isMeshStandardMaterial?O:y).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?k.environmentRotation:x.envMapRotation,Le===void 0&&(x.addEventListener("dispose",ke),Le=new Map,H.programs=Le);let De=Le.get(ve);if(De!==void 0){if(H.currentProgram===De&&H.lightsStateVersion===oe)return gl(x,fe),De}else fe.uniforms=be.getUniforms(x),x.onBeforeCompile(fe,v),De=be.acquireProgram(fe,ve),Le.set(ve,De),H.uniforms=fe.uniforms;const Ee=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ee.clippingPlanes=ie.uniform),gl(x,fe),H.needsLights=lu(x),H.lightsStateVersion=oe,H.needsLights&&(Ee.ambientLightColor.value=U.state.ambient,Ee.lightProbe.value=U.state.probe,Ee.directionalLights.value=U.state.directional,Ee.directionalLightShadows.value=U.state.directionalShadow,Ee.spotLights.value=U.state.spot,Ee.spotLightShadows.value=U.state.spotShadow,Ee.rectAreaLights.value=U.state.rectArea,Ee.ltc_1.value=U.state.rectAreaLTC1,Ee.ltc_2.value=U.state.rectAreaLTC2,Ee.pointLights.value=U.state.point,Ee.pointLightShadows.value=U.state.pointShadow,Ee.hemisphereLights.value=U.state.hemi,Ee.directionalShadowMap.value=U.state.directionalShadowMap,Ee.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ee.spotShadowMap.value=U.state.spotShadowMap,Ee.spotLightMatrix.value=U.state.spotLightMatrix,Ee.spotLightMap.value=U.state.spotLightMap,Ee.pointShadowMap.value=U.state.pointShadowMap,Ee.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=De,H.uniformsList=null,De}function ml(x){if(x.uniformsList===null){const k=x.currentProgram.getUniforms();x.uniformsList=Cr.seqWithValue(k.seq,x.uniforms)}return x.uniformsList}function gl(x,k){const z=Me.get(x);z.outputColorSpace=k.outputColorSpace,z.batching=k.batching,z.batchingColor=k.batchingColor,z.instancing=k.instancing,z.instancingColor=k.instancingColor,z.instancingMorph=k.instancingMorph,z.skinning=k.skinning,z.morphTargets=k.morphTargets,z.morphNormals=k.morphNormals,z.morphColors=k.morphColors,z.morphTargetsCount=k.morphTargetsCount,z.numClippingPlanes=k.numClippingPlanes,z.numIntersection=k.numClipIntersection,z.vertexAlphas=k.vertexAlphas,z.vertexTangents=k.vertexTangents,z.toneMapping=k.toneMapping}function au(x,k,z,H,U){k.isScene!==!0&&(k=ht),E.resetTextureUnits();const te=k.fog,oe=H.isMeshStandardMaterial?k.environment:null,fe=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ls,ve=(H.isMeshStandardMaterial?O:y).get(H.envMap||oe),Le=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,De=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!z.morphAttributes.position,Ke=!!z.morphAttributes.normal,Qe=!!z.morphAttributes.color;let gt=Yi;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(gt=v.toneMapping);const pt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Je=pt!==void 0?pt.length:0,Ae=Me.get(H),Et=m.state.lights;if(ne===!0&&(ye===!0||x!==b)){const Dt=x===b&&H.id===w;ie.setState(H,x,Dt)}let et=!1;H.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Et.state.version||Ae.outputColorSpace!==fe||U.isBatchedMesh&&Ae.batching===!1||!U.isBatchedMesh&&Ae.batching===!0||U.isBatchedMesh&&Ae.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ae.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ae.instancing===!1||!U.isInstancedMesh&&Ae.instancing===!0||U.isSkinnedMesh&&Ae.skinning===!1||!U.isSkinnedMesh&&Ae.skinning===!0||U.isInstancedMesh&&Ae.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ae.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ae.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ae.instancingMorph===!1&&U.morphTexture!==null||Ae.envMap!==ve||H.fog===!0&&Ae.fog!==te||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==Le||Ae.vertexTangents!==De||Ae.morphTargets!==Ee||Ae.morphNormals!==Ke||Ae.morphColors!==Qe||Ae.toneMapping!==gt||Ae.morphTargetsCount!==Je)&&(et=!0):(et=!0,Ae.__version=H.version);let ri=Ae.currentProgram;et===!0&&(ri=Ws(H,k,U));let wn=!1,Wt=!1,gs=!1;const ut=ri.getUniforms(),Zt=Ae.uniforms;if(we.useProgram(ri.program)&&(wn=!0,Wt=!0,gs=!0),H.id!==w&&(w=H.id,Wt=!0),wn||b!==x){we.buffers.depth.getReversed()?(le.copy(x.projectionMatrix),gp(le),_p(le),ut.setValue(P,"projectionMatrix",le)):ut.setValue(P,"projectionMatrix",x.projectionMatrix),ut.setValue(P,"viewMatrix",x.matrixWorldInverse);const Bt=ut.map.cameraPosition;Bt!==void 0&&Bt.setValue(P,Ie.setFromMatrixPosition(x.matrixWorld)),We.logarithmicDepthBuffer&&ut.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ut.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),b!==x&&(b=x,Wt=!0,gs=!0)}if(U.isSkinnedMesh){ut.setOptional(P,U,"bindMatrix"),ut.setOptional(P,U,"bindMatrixInverse");const Dt=U.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ut.setValue(P,"boneTexture",Dt.boneTexture,E))}U.isBatchedMesh&&(ut.setOptional(P,U,"batchingTexture"),ut.setValue(P,"batchingTexture",U._matricesTexture,E),ut.setOptional(P,U,"batchingIdTexture"),ut.setValue(P,"batchingIdTexture",U._indirectTexture,E),ut.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&ut.setValue(P,"batchingColorTexture",U._colorsTexture,E));const Qt=z.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&Pe.update(U,z,ri),(Wt||Ae.receiveShadow!==U.receiveShadow)&&(Ae.receiveShadow=U.receiveShadow,ut.setValue(P,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Zt.envMap.value=ve,Zt.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(Zt.envMapIntensity.value=k.environmentIntensity),Wt&&(ut.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ae.needsLights&&ou(Zt,gs),te&&H.fog===!0&&ce.refreshFogUniforms(Zt,te),ce.refreshMaterialUniforms(Zt,H,G,ee,m.state.transmissionRenderTarget[x.id]),Cr.upload(P,ml(Ae),Zt,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Cr.upload(P,ml(Ae),Zt,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ut.setValue(P,"center",U.center),ut.setValue(P,"modelViewMatrix",U.modelViewMatrix),ut.setValue(P,"normalMatrix",U.normalMatrix),ut.setValue(P,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Dt=H.uniformsGroups;for(let Bt=0,qr=Dt.length;Bt<qr;Bt++){const tn=Dt[Bt];I.update(tn,ri),I.bind(tn,ri)}}return ri}function ou(x,k){x.ambientLightColor.needsUpdate=k,x.lightProbe.needsUpdate=k,x.directionalLights.needsUpdate=k,x.directionalLightShadows.needsUpdate=k,x.pointLights.needsUpdate=k,x.pointLightShadows.needsUpdate=k,x.spotLights.needsUpdate=k,x.spotLightShadows.needsUpdate=k,x.rectAreaLights.needsUpdate=k,x.hemisphereLights.needsUpdate=k}function lu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,k,z){Me.get(x.texture).__webglTexture=k,Me.get(x.depthTexture).__webglTexture=z;const H=Me.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,k){const z=Me.get(x);z.__webglFramebuffer=k,z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(x,k=0,z=0){L=x,A=k,C=z;let H=!0,U=null,te=!1,oe=!1;if(x){const ve=Me.get(x);if(ve.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(ve.__webglFramebuffer===void 0)E.setupRenderTarget(x);else if(ve.__hasExternalTextures)E.rebindTextures(x,Me.get(x.texture).__webglTexture,Me.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Ee=x.depthTexture;if(ve.__boundDepthTexture!==Ee){if(Ee!==null&&Me.has(Ee)&&(x.width!==Ee.image.width||x.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(x)}}const Le=x.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(oe=!0);const De=Me.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(De[k])?U=De[k][z]:U=De[k],te=!0):x.samples>0&&E.useMultisampledRTT(x)===!1?U=Me.get(x).__webglMultisampledFramebuffer:Array.isArray(De)?U=De[z]:U=De,R.copy(x.viewport),$.copy(x.scissor),B=x.scissorTest}else R.copy(Se).multiplyScalar(G).floor(),$.copy(Be).multiplyScalar(G).floor(),B=st;if(we.bindFramebuffer(P.FRAMEBUFFER,U)&&H&&we.drawBuffers(x,U),we.viewport(R),we.scissor($),we.setScissorTest(B),te){const ve=Me.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,ve.__webglTexture,z)}else if(oe){const ve=Me.get(x.texture),Le=k||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ve.__webglTexture,z||0,Le)}w=-1},this.readRenderTargetPixels=function(x,k,z,H,U,te,oe){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&oe!==void 0&&(fe=fe[oe]),fe){we.bindFramebuffer(P.FRAMEBUFFER,fe);try{const ve=x.texture,Le=ve.format,De=ve.type;if(!We.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=x.width-H&&z>=0&&z<=x.height-U&&P.readPixels(k,z,H,U,Oe.convert(Le),Oe.convert(De),te)}finally{const ve=L!==null?Me.get(L).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(x,k,z,H,U,te,oe){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&oe!==void 0&&(fe=fe[oe]),fe){const ve=x.texture,Le=ve.format,De=ve.type;if(!We.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=x.width-H&&z>=0&&z<=x.height-U){we.bindFramebuffer(P.FRAMEBUFFER,fe);const Ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),P.readPixels(k,z,H,U,Oe.convert(Le),Oe.convert(De),0);const Ke=L!==null?Me.get(L).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,Ke);const Qe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await mp(P,Qe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(Ee),P.deleteSync(Qe),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,k=null,z=0){x.isTexture!==!0&&(jn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,x=arguments[1]);const H=Math.pow(2,-z),U=Math.floor(x.image.width*H),te=Math.floor(x.image.height*H),oe=k!==null?k.x:0,fe=k!==null?k.y:0;E.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,oe,fe,U,te),we.unbindTexture()};const cu=P.createFramebuffer(),du=P.createFramebuffer();this.copyTextureToTexture=function(x,k,z=null,H=null,U=0,te=null){x.isTexture!==!0&&(jn("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],k=arguments[2],te=arguments[3]||0,z=null),te===null&&(U!==0?(jn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=U,U=0):te=0);let oe,fe,ve,Le,De,Ee,Ke,Qe,gt;const pt=x.isCompressedTexture?x.mipmaps[te]:x.image;if(z!==null)oe=z.max.x-z.min.x,fe=z.max.y-z.min.y,ve=z.isBox3?z.max.z-z.min.z:1,Le=z.min.x,De=z.min.y,Ee=z.isBox3?z.min.z:0;else{const Qt=Math.pow(2,-U);oe=Math.floor(pt.width*Qt),fe=Math.floor(pt.height*Qt),x.isDataArrayTexture?ve=pt.depth:x.isData3DTexture?ve=Math.floor(pt.depth*Qt):ve=1,Le=0,De=0,Ee=0}H!==null?(Ke=H.x,Qe=H.y,gt=H.z):(Ke=0,Qe=0,gt=0);const Je=Oe.convert(k.format),Ae=Oe.convert(k.type);let Et;k.isData3DTexture?(E.setTexture3D(k,0),Et=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),Et=P.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),Et=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);const et=P.getParameter(P.UNPACK_ROW_LENGTH),ri=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wn=P.getParameter(P.UNPACK_SKIP_PIXELS),Wt=P.getParameter(P.UNPACK_SKIP_ROWS),gs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,pt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Le),P.pixelStorei(P.UNPACK_SKIP_ROWS,De),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ee);const ut=x.isDataArrayTexture||x.isData3DTexture,Zt=k.isDataArrayTexture||k.isData3DTexture;if(x.isDepthTexture){const Qt=Me.get(x),Dt=Me.get(k),Bt=Me.get(Qt.__renderTarget),qr=Me.get(Dt.__renderTarget);we.bindFramebuffer(P.READ_FRAMEBUFFER,Bt.__webglFramebuffer),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let tn=0;tn<ve;tn++)ut&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(x).__webglTexture,U,Ee+tn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(k).__webglTexture,te,gt+tn)),P.blitFramebuffer(Le,De,oe,fe,Ke,Qe,oe,fe,P.DEPTH_BUFFER_BIT,P.NEAREST);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(U!==0||x.isRenderTargetTexture||Me.has(x)){const Qt=Me.get(x),Dt=Me.get(k);we.bindFramebuffer(P.READ_FRAMEBUFFER,cu),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,du);for(let Bt=0;Bt<ve;Bt++)ut?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qt.__webglTexture,U,Ee+Bt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qt.__webglTexture,U),Zt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dt.__webglTexture,te,gt+Bt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dt.__webglTexture,te),U!==0?P.blitFramebuffer(Le,De,oe,fe,Ke,Qe,oe,fe,P.COLOR_BUFFER_BIT,P.NEAREST):Zt?P.copyTexSubImage3D(Et,te,Ke,Qe,gt+Bt,Le,De,oe,fe):P.copyTexSubImage2D(Et,te,Ke,Qe,Le,De,oe,fe);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Zt?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(Et,te,Ke,Qe,gt,oe,fe,ve,Je,Ae,pt.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(Et,te,Ke,Qe,gt,oe,fe,ve,Je,pt.data):P.texSubImage3D(Et,te,Ke,Qe,gt,oe,fe,ve,Je,Ae,pt):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,te,Ke,Qe,oe,fe,Je,Ae,pt.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,te,Ke,Qe,pt.width,pt.height,Je,pt.data):P.texSubImage2D(P.TEXTURE_2D,te,Ke,Qe,oe,fe,Je,Ae,pt);P.pixelStorei(P.UNPACK_ROW_LENGTH,et),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ri),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,gs),te===0&&k.generateMipmaps&&P.generateMipmap(Et),we.unbindTexture()},this.copyTextureToTexture3D=function(x,k,z=null,H=null,U=0){return x.isTexture!==!0&&(jn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,x=arguments[2],k=arguments[3],U=arguments[4]||0),jn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,k,z,H,U)},this.initRenderTarget=function(x){Me.get(x).__webglFramebuffer===void 0&&E.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?E.setTextureCube(x,0):x.isData3DTexture?E.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?E.setTexture2DArray(x,0):E.setTexture2D(x,0),we.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,we.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const k0=["badword","hack","cheat","scam"];function Qc(s){let e=s.replace(/[<>]/g,"").trim().slice(0,180);for(const t of k0)e=e.replace(new RegExp(t,"gi"),"***");return e}function U0(){const s="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<6;t++)e+=s[Math.floor(Math.random()*s.length)];return e}class N0{constructor(){F(this,"activeRoom",null);F(this,"channel",null);F(this,"chatMessages",[]);F(this,"pingMs",0);F(this,"pingTimer",null);F(this,"connectionState","idle");F(this,"listeners",new Set);F(this,"eventListeners",new Set);F(this,"unsubLan",null)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onCombatEvent(e){return this.eventListeners.add(e),()=>this.eventListeners.delete(e)}emit(){this.listeners.forEach(e=>e())}emitEvent(e){this.eventListeners.forEach(t=>t(e))}getRoom(){return this.activeRoom}getChat(){return this.chatMessages}getPingMs(){return this.pingMs}getConnectionState(){return this.connectionState}async createRoom(e){const t=N.getProfile();if(!t)return{ok:!1,error:"Sign in required"};await this.leaveRoom();const i=U0(),n={user_id:t.id,username:t.username,player_code:t.player_code,team:e.gameMode==="ffa"?"ffa":"alpha",is_ready:!0,is_connected:!0,ping_ms:0};let r=`room_${Date.now()}`,a,o;if(e.transport==="lan_wifi"){const l=Ve.startLanHost(i,t.username,e.gameMode);if(!l.ok)return{ok:!1,error:l.error||"LAN Wi-Fi host unavailable"};a=l.ip,o=l.port}else if(e.transport==="supabase_realtime"){if(!N.isSignedInCloud||!N.client)return{ok:!1,error:"Sign in with Google or Email for Online Cloud Rooms (or use Local Wi-Fi LAN / Bots)."};let l=null;if(e.password?.trim()){const u=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(`${i}:${e.password.trim()}`));l=Array.from(new Uint8Array(u)).map(h=>h.toString(16).padStart(2,"0")).join("")}const{data:c,error:d}=await N.client.from("msar_rooms").insert({room_code:i,host_id:t.id,room_name:e.roomName.trim()||`${t.username}'s Arena`,game_mode:e.gameMode,is_private:e.isPrivate,password_hash:l,max_players:e.maxPlayers,allow_spectators:e.allowSpectators,custom_rules:e.customRules,status:"waiting"}).select("id").single();if(d||!c)return{ok:!1,error:d?.message||"Could not create online room"};r=c.id,await N.client.from("msar_room_participants").upsert({room_id:r,user_id:t.id,team:n.team,is_ready:!0,is_connected:!0},{onConflict:"room_id,user_id"})}return this.activeRoom={id:r,room_code:i,host_id:t.id,room_name:e.roomName.trim()||`${t.username}'s Arena`,game_mode:e.gameMode,is_private:e.isPrivate,has_password:!!e.password?.trim(),max_players:e.maxPlayers,allow_spectators:e.allowSpectators,custom_rules:e.customRules,status:"waiting",transport:e.transport,lan_ip:a,lan_port:o,participants:[n],rematch_votes:[]},this.chatMessages=[{id:`sys_${Date.now()}`,sender_id:"system",sender_name:"COMMAND",body:`Match Code ${i} active (${e.transport==="lan_wifi"?`LAN ${a}:${o}`:e.transport==="supabase_realtime"?"Online Cloud Sync":"AI Squad Skirmish"}).`,created_at:new Date().toISOString()}],e.transport==="supabase_realtime"?this.connectRealtimeChannel(i):e.transport==="lan_wifi"?this.bindLanListener():this.populatePracticeBots(),this.emit(),{ok:!0,room:this.activeRoom}}async joinRoomByCode(e,t="",i=!1){const n=N.getProfile();if(!n||!N.isSignedInCloud||!N.client)return{ok:!1,error:"Sign in with Google or Email to join Online Room Codes."};const r=e.trim().toUpperCase(),{data:a,error:o}=await N.client.functions.invoke("msar-room-action",{body:{action:"join_by_code",room_code:r,password:t,as_spectator:i}});if(o||!a?.room)return{ok:!1,error:o?.message||a?.error||"Room not found"};await this.leaveRoom();const l=a.room;return this.activeRoom={id:l.id,room_code:l.room_code,host_id:l.host_id,room_name:l.room_name,game_mode:l.game_mode,is_private:l.is_private,has_password:!!l.password_hash,max_players:l.max_players,allow_spectators:l.allow_spectators,custom_rules:l.custom_rules,status:l.status,transport:"supabase_realtime",participants:[{user_id:n.id,username:n.username,player_code:n.player_code,team:i?"spectator":l.game_mode==="ffa"?"ffa":"omega",is_ready:!1,is_connected:!0,ping_ms:0}],rematch_votes:l.rematch_votes||[]},this.connectRealtimeChannel(l.room_code),this.emit(),{ok:!0}}joinLanRoom(e,t,i){const n=N.getProfile();if(!n)return{ok:!1,error:"Sign in required"};const r=Ve.connectLanHost(e,t);return r.ok?(this.activeRoom={id:`lan_${Date.now()}`,room_code:i||"LAN",host_id:"lan_host",room_name:`Wi-Fi Arena (${e})`,game_mode:"tdm",is_private:!0,has_password:!1,max_players:12,allow_spectators:!0,custom_rules:{scoreLimit:15,timeLimitSec:180,friendlyFire:!1,abilitiesEnabled:!0},status:"waiting",transport:"lan_wifi",lan_ip:e,lan_port:t,participants:[{user_id:n.id,username:n.username,player_code:n.player_code,team:"omega",is_ready:!1,is_connected:!0,ping_ms:6}],rematch_votes:[]},this.bindLanListener(),this.broadcast({type:"ready",senderId:n.id,senderName:n.username,payload:{player_code:n.player_code,team:"omega",is_ready:!1},ts:Date.now()}),this.emit(),{ok:!0}):{ok:!1,error:r.error||"Unable to connect to LAN host"}}populatePracticeBots(){if(!this.activeRoom)return;const e=this.activeRoom.game_mode,t=Math.min(this.activeRoom.max_players-1,e==="6v6"?11:e==="4v4"?7:3),i=["ViperBot","OnyxUnit","ValkyrieAI","NovaDroid","TitanBot","ApexUnit","PulseAI","SpectreBot","HeliosAI","GaperUnit","CipherBot"];for(let n=0;n<t;n++)this.activeRoom.participants.push({user_id:`bot_${n+1}`,username:i[n%i.length],player_code:`BOT-${n+1}`,team:e==="ffa"?"ffa":n%2===0?"omega":"alpha",is_ready:!0,is_connected:!0,ping_ms:10+n*2,is_bot:!0})}connectRealtimeChannel(e){const t=N.client,i=N.getProfile();if(!t||!i)return;this.connectionState="connecting";const n=t.channel(`msar_room_${e}`,{config:{presence:{key:i.id},broadcast:{self:!1}}});n.on("broadcast",{event:"combat"},({payload:r})=>this.handleIncomingEvent(r)).on("presence",{event:"sync"},()=>{if(!this.activeRoom)return;const r=n.presenceState(),a=[];for(const[o,l]of Object.entries(r)){const c=l[0]||{};a.push({user_id:o,username:String(c.username||"Player"),player_code:String(c.player_code||"MS-000000"),team:c.team||"alpha",is_ready:!!c.is_ready,is_connected:!0,ping_ms:Number(c.ping_ms||this.pingMs)})}a.length>0&&(this.activeRoom.participants=a,this.emit())}).subscribe(async r=>{if(r==="SUBSCRIBED"){this.connectionState="connected";const a=this.activeRoom?.participants.find(o=>o.user_id===i.id);await n.track({username:i.username,player_code:i.player_code,team:a?.team||"alpha",is_ready:!!a?.is_ready,ping_ms:this.pingMs}),this.startPingLoop(),this.emit()}else(r==="CHANNEL_ERROR"||r==="TIMED_OUT")&&(this.connectionState="reconnecting",this.emit())}),this.channel=n}bindLanListener(){this.unsubLan?.(),this.connectionState="connected",this.pingMs=6,this.unsubLan=Ve.onLanMessage(e=>this.handleIncomingEvent(e))}startPingLoop(){this.pingTimer&&clearInterval(this.pingTimer),this.pingTimer=window.setInterval(()=>{const e=N.getProfile();!e||!this.activeRoom||this.broadcast({type:"ping",senderId:e.id,senderName:e.username,payload:{sentAt:Date.now()},ts:Date.now()})},3500)}handleIncomingEvent(e){if(!this.activeRoom)return;const t=N.getProfile();if(e.type==="ping"&&t&&e.senderId!==t.id){this.broadcast({type:"pong",senderId:t.id,senderName:t.username,payload:{sentAt:e.payload.sentAt,targetId:e.senderId},ts:Date.now()});return}if(e.type==="pong"&&t&&e.payload.targetId===t.id){const i=Number(e.payload.sentAt||0);i>0&&(this.pingMs=Math.max(4,Math.min(999,Math.round((Date.now()-i)/2))),this.emit());return}if(e.type==="chat"){this.chatMessages=[...this.chatMessages,{id:`m_${e.ts}`,sender_id:e.senderId,sender_name:e.senderName,body:Qc(String(e.payload.body||"")),created_at:new Date(e.ts).toISOString()}].slice(-40),this.emit();return}if(e.type==="ready"||e.type==="team"){const i=this.activeRoom.participants.find(n=>n.user_id===e.senderId);i?(typeof e.payload.is_ready=="boolean"&&(i.is_ready=e.payload.is_ready),typeof e.payload.team=="string"&&(i.team=e.payload.team)):this.activeRoom.participants.push({user_id:e.senderId,username:e.senderName,player_code:String(e.payload.player_code||"LAN"),team:e.payload.team||"omega",is_ready:!!e.payload.is_ready,is_connected:!0,ping_ms:this.pingMs||10}),this.emit();return}this.emitEvent(e)}broadcast(e){this.activeRoom&&(this.activeRoom.transport==="supabase_realtime"&&this.channel?this.channel.send({type:"broadcast",event:"combat",payload:e}):this.activeRoom.transport==="lan_wifi"&&Ve.sendLanMessage(e))}toggleReady(){const e=N.getProfile();if(!this.activeRoom||!e)return;const t=this.activeRoom.participants.find(i=>i.user_id===e.id);t&&(t.is_ready=!t.is_ready,this.broadcast({type:"ready",senderId:e.id,senderName:e.username,payload:{is_ready:t.is_ready,team:t.team,player_code:e.player_code},ts:Date.now()}),this.emit())}switchTeam(e){const t=N.getProfile();if(!this.activeRoom||!t)return;const i=this.activeRoom.participants.find(n=>n.user_id===t.id);i&&(i.team=e,this.broadcast({type:"team",senderId:t.id,senderName:t.username,payload:{team:e,is_ready:i.is_ready,player_code:t.player_code},ts:Date.now()}),this.emit())}sendChatMessage(e){const t=N.getProfile();if(!this.activeRoom||!t)return;const i=Qc(e);i&&(this.chatMessages.push({id:`m_${Date.now()}`,sender_id:t.id,sender_name:t.username,body:i,created_at:new Date().toISOString()}),this.broadcast({type:"chat",senderId:t.id,senderName:t.username,payload:{body:i},ts:Date.now()}),this.emit())}voteRematch(){const e=N.getProfile();!this.activeRoom||!e||(this.activeRoom.rematch_votes.includes(e.id)||this.activeRoom.rematch_votes.push(e.id),this.broadcast({type:"rematch",senderId:e.id,senderName:e.username,payload:{},ts:Date.now()}),N.isSignedInCloud&&N.client&&this.activeRoom.transport==="supabase_realtime"&&N.client.functions.invoke("msar-room-action",{body:{action:"vote_rematch",room_id:this.activeRoom.id}}),this.emit())}async leaveRoom(){this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null),this.channel&&(await this.channel.unsubscribe(),this.channel=null),this.unsubLan?.(),this.unsubLan=null,Ve.stopLan(),this.activeRoom=null,this.chatMessages=[],this.connectionState="idle",this.emit()}}const St=new N0;function O0(s){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.fillStyle="#0e172a",t.fillRect(0,0,128,128),t.strokeStyle="rgba(255,255,255,0.08)",t.lineWidth=2;for(let n=0;n<=128;n+=32)t.beginPath(),t.moveTo(n,0),t.lineTo(n,128),t.moveTo(0,n),t.lineTo(128,n),t.stroke();t.strokeStyle=s,t.globalAlpha=.35,t.strokeRect(4,4,120,120);const i=new qp(e);return i.wrapS=Os,i.wrapT=Os,i}function ll(s,e,t=!1){const i=bi(s),n=new ni,r=[],a=e?.primaryColor||i.bodyColor,o=e?.energyColor||i.beamColor,l=is[i.rarity].color,c=new Nt({color:new Te(a),metalness:.78,roughness:.28,map:e?.animatedFinish==="holo_grid"?O0(o):null}),d=new Nt({color:725280,metalness:.65,roughness:.45}),u=new Nt({color:new Te(o),emissive:new Te(o),emissiveIntensity:1.6,metalness:.2,roughness:.15});r.push(u);const h=new Nt({color:new Te(l),emissive:new Te(l),emissiveIntensity:.55,metalness:.85,roughness:.2}),f=(_=0)=>{const g=new ni;g.position.x=_;const m=i.modelShape,M=m==="pistol"||m==="heavy_pistol",S=m==="sniper"||m==="rifle"||m==="cannon",v=m==="sniper"?1.55:m==="cannon"?1.25:m==="rifle"?1.15:m==="shotgun"?.95:m==="smg"?.78:m==="heavy_pistol"?.68:.56,T=m==="cannon"?.3:m==="shotgun"?.22:M?.16:.2,A=m==="cannon"?.26:m==="heavy_pistol"?.13:M?.1:.16,C=new xe(new rt(A,T,v),c);C.position.set(0,0,-v*.15),g.add(C);const L=new xe(new rt(A*.65,.04,v*.82),d);L.position.set(0,T*.5+.02,-v*.12),g.add(L);const w=new rt(A+.018,.035,v*.76),b=new xe(w,u);b.position.set(0,.015,-v*.2),g.add(b);const R=m==="cannon"?.095:m==="shotgun"?.065:M?.036:.048,$=new xe(new mi(R,R*1.1,v*.55,12),d);$.rotation.x=Math.PI/2,$.position.set(0,.02,-v*.68),g.add($);const B=new xe(new Zi(R*1.15,.016,8,16),u);B.position.set(0,.02,-v*.96),g.add(B);const q=new xe(new rt(A*.72,.28,.13),d);q.position.set(0,-T*.5-.11,v*.18),q.rotation.x=.28,g.add(q);const Z=new xe(new rt(A*.55,M?.14:.22,.11),h);if(Z.position.set(0,-T*.5-.06,M?v*.18:-v*.06),g.add(Z),S||m==="shotgun"){const V=new xe(new rt(A*.7,T*.82,.42),d);V.position.set(0,-.02,v*.5),g.add(V)}if(e?.optics||m==="sniper"){const V=new xe(new mi(.042,.048,.34,12),d);V.rotation.x=Math.PI/2,V.position.set(0,T*.5+.09,-v*.08),g.add(V);const ee=new xe(new tl(.038,12),u);ee.position.set(0,T*.5+.09,-v*.08-.172),ee.rotation.y=Math.PI,g.add(ee)}if(e?.energyCore||i.rarity==="legendary"||i.rarity==="mythic"){const V=new xe(new Zi(A*.55,.018,8,16),u);V.position.set(0,.01,-v*.35),g.add(V)}if(e?.coolingVent)for(let V=0;V<3;V++){const ee=new xe(new rt(A+.05,.015,.04),h);ee.position.set(0,T*.35,-v*(.28+V*.12)),g.add(ee)}if(t){const V=new Nt({color:1450035,metalness:.4,roughness:.65}),ee=new Nt({color:988970,metalness:.75,roughness:.35}),G=new xe(new rt(.14,.14,.18),V);G.position.set(0,-T*.5-.12,v*.22),g.add(G);const se=new xe(new mi(.075,.09,.52,10),ee);se.rotation.x=Math.PI*.42,se.position.set(.04,-T*.5-.24,v*.48),g.add(se);const he=new xe(new rt(.06,.02,.12),u);he.position.set(.02,-T*.5-.12,v*.36),g.add(he)}return{unit:g,barrelLen:v}};let p=-.7;if(i.modelShape==="dual"){const _=f(-.26),g=f(.26);n.add(_.unit,g.unit),p=-_.barrelLen}else{const _=f(0);n.add(_.unit),p=-_.barrelLen}return{group:n,energyMats:r,muzzlePos:new D(0,.02,p)}}function Rs(s,e,t=!1){const i=new ni,n=new Nt({color:t?1316904:1582138,metalness:.82,roughness:.26}),r=new Te(e),a=new Nt({color:r,emissive:r,emissiveIntensity:1.25,metalness:.4,roughness:.2}),o=new Nt({color:16436245,emissive:16436245,emissiveIntensity:1.8}),l=t?1.85:s==="heavy_shield_drone"?1.25:1;let c,d,u;if(s==="virtual_opponent"){const h=new xe(new rt(.62,.78,.34),n),f=new xe(new us(.22,14,14),n);f.position.y=.56;const p=new xe(new rt(.32,.1,.22),a);p.position.set(0,.58,.12),c=new xe(new ds(.14),o),c.position.set(0,.12,.2);const _=new xe(new rt(.24,.22,.36),a);_.position.set(-.44,.28,0);const g=_.clone();g.position.x=.44,i.add(h,f,p,c,_,g)}else{const h=t?new ds(.62,1):s==="stealth_assassin"?new il(.55,.9,4):new Nr(.45,1),f=new xe(h,n);s==="stealth_assassin"&&(f.rotation.x=Math.PI/2),i.add(f);const p=new rt(t?1.9:1.35,.09,.34),_=new xe(p,n);i.add(_);for(const g of[-1,1]){const m=new xe(new mi(.09,.12,.32,10),a);m.rotation.x=Math.PI/2,m.position.set(g*(t?.92:.66),0,.05),i.add(m)}if(u=new xe(new Zi(t?.95:.58,t?.045:.028,8,24),a),i.add(u),c=new xe(new us(t?.24:.16,12,12),o),c.position.z=t?.48:.32,i.add(c),t||s==="heavy_shield_drone"||s==="emp_disruptor"){const g=new Nt({color:61695,emissive:61695,emissiveIntensity:.65,transparent:!0,opacity:.24,wireframe:!0});d=new xe(new Nr(t?1.15:.72,1),g),i.add(d)}}return i.scale.setScalar(l),{group:i,coreMesh:c,shieldMesh:d,ringMesh:u}}function F0(s,e,t){const i=Pr.find(p=>p.id===s)||Pr[0],n=new ni,r=new Nt({color:new Te(i.primaryColor),metalness:.78,roughness:.28}),a=new Nt({color:659487,metalness:.5,roughness:.55}),o=new Nt({color:new Te(e||i.visorColor),emissive:new Te(e||i.visorColor),emissiveIntensity:1.5});for(const p of[-.18,.18]){const _=new xe(new mi(.1,.085,.85,10),a);_.position.set(p,.42,0);const g=new xe(new rt(.16,.18,.18),r);g.position.set(p,.46,.05);const m=new xe(new rt(.18,.14,.28),r);m.position.set(p,.07,.05),n.add(_,g,m)}const l=new xe(new rt(.56,.7,.32),r);l.position.set(0,1.18,0);const c=new xe(new ds(.11),o);c.position.set(0,1.24,.17);const d=new xe(new rt(.58,.1,.34),a);d.position.set(0,.84,0),n.add(l,c,d);for(const p of[-1,1]){const _=new xe(new rt(.24,.24,.34),r);_.position.set(p*.41,1.42,0);const g=new xe(new rt(.26,.04,.36),o);g.position.set(p*.41,1.5,0);const m=new xe(new mi(.08,.07,.56,10),a);m.position.set(p*.42,1.1,p===1?.14:0),p===1&&(m.rotation.x=-.65),n.add(_,g,m)}const u=new xe(new us(.21,16,16),r);u.position.set(0,1.72,0);const h=new xe(new rt(.32,.095,.2),o);h.position.set(0,1.74,.12),n.add(u,h);const{group:f}=ll(t);return f.scale.setScalar(.75),f.position.set(.38,1.05,.42),f.rotation.set(.08,-.22,0),n.add(f),n}class B0{constructor(e,t,i,n){F(this,"canvas");F(this,"renderer");F(this,"scene");F(this,"camera");F(this,"config");F(this,"settings");F(this,"onHudUpdate");F(this,"onMatchComplete");F(this,"weaponPivot",new ni);F(this,"weaponMuzzleLocal",new D(.28,-.22,-.95));F(this,"muzzleLight",new sl(61695,0,5));F(this,"companionMesh",new ni);F(this,"decoyMesh",null);F(this,"fallbackGrid",null);F(this,"running",!1);F(this,"rafId",0);F(this,"lastFrameMs",0);F(this,"startTimeMs",0);F(this,"lastHudPushMs",0);F(this,"fpsCounter",60);F(this,"cameraActive",!1);F(this,"arMode","estimated_vision");F(this,"coverFrame",null);F(this,"calibrated",!1);F(this,"baseYaw",null);F(this,"basePitch",null);F(this,"targetYaw",0);F(this,"targetPitch",0);F(this,"dragYaw",0);F(this,"dragPitch",0);F(this,"isDragging",!1);F(this,"lastTouchX",0);F(this,"lastTouchY",0);F(this,"hp",100);F(this,"maxHp",100);F(this,"shield",60);F(this,"maxShield",60);F(this,"lastDamagedAt",0);F(this,"damageFlashUntil",0);F(this,"hitMarkerUntil",0);F(this,"hitMarkerPrecision",!1);F(this,"flashbangUntil",0);F(this,"activeSlot","primary");F(this,"ammoMap",{primary:30,secondary:15});F(this,"reloading",!1);F(this,"reloadStartMs",0);F(this,"reloadDurationMs",1400);F(this,"lastFireMs",0);F(this,"recoil",0);F(this,"isFiringHeld",!1);F(this,"abilityReadyAt",{});F(this,"abilityCharges",{});F(this,"tempShieldUntil",0);F(this,"scannerUntil",0);F(this,"decoyUntil",0);F(this,"companionNextShot",0);F(this,"kills",0);F(this,"deaths",0);F(this,"shotsFired",0);F(this,"shotsHit",0);F(this,"precisionHits",0);F(this,"damageDealt",0);F(this,"reloadsCompleted",0);F(this,"wave",1);F(this,"scoreAlpha",0);F(this,"scoreOmega",0);F(this,"defenseCoreHp",0);F(this,"defenseCoreMaxHp",0);F(this,"bossDefeated",!1);F(this,"timeLimitSec",180);F(this,"killFeed",[]);F(this,"entities",[]);F(this,"bolts",[]);F(this,"debris",[]);F(this,"nextNetSyncMs",0);F(this,"raycaster",new Jp);F(this,"unsubSensor",null);F(this,"unsubCover",null);F(this,"unsubNet",null);F(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(240,e.width),i=Math.max(240,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()});F(this,"onDown",e=>{this.isDragging=!0,this.lastTouchX=e.clientX,this.lastTouchY=e.clientY});F(this,"onMove",e=>{if(!this.isDragging)return;const t=e.clientX-this.lastTouchX,i=e.clientY-this.lastTouchY;this.lastTouchX=e.clientX,this.lastTouchY=e.clientY;const n=.0042*this.settings.aimSensitivity;this.dragYaw=Math.max(-1.6,Math.min(1.6,this.dragYaw-t*n)),this.dragPitch=Math.max(-.7,Math.min(.7,this.dragPitch-i*n)),this.targetYaw=this.dragYaw,this.targetPitch=this.dragPitch});F(this,"onUp",()=>{this.isDragging=!1});F(this,"loop",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.loop);const t=this.settings.fpsLimit===30||this.settings.batterySaver?31:14,i=e-this.lastFrameMs;if(i<t)return;this.lastFrameMs=e;const n=Math.min(.05,i/1e3);this.fpsCounter=Math.round(this.fpsCounter*.85+1e3/Math.max(1,i)*.15),this.update(n,e),this.renderer.render(this.scene,this.camera),e-this.lastHudPushMs>90&&(this.lastHudPushMs=e,this.pushHud(e))});this.canvas=e,this.config=t,this.settings=N.getSettings(),this.onHudUpdate=i,this.onMatchComplete=n,this.renderer=new ol({canvas:e,alpha:!0,antialias:this.settings.graphics!=="low",powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(this.settings.graphics==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),this.renderer.toneMapping=Fr,this.renderer.toneMappingExposure=1.2,this.scene=new Qo,this.camera=new Ut(62,1,.1,120),this.scene.add(this.camera),this.scene.add(new rl(12113141,1.1));const r=new hs(16777215,2);r.position.set(4,8,5),this.scene.add(r);const a=new hs(61695,1.35);a.position.set(-5,-2,-4),this.scene.add(a),this.camera.add(this.weaponPivot),this.muzzleLight.position.set(.25,-.18,-1.1),this.camera.add(this.muzzleLight);const o=N.getProfile();this.maxHp=100+((o?.armor_level||1)-1)*14,this.maxShield=60+((o?.shield_level||1)-1)*12+(o?.character_id==="aegis_titan"?15:0),this.hp=this.maxHp,this.shield=this.maxShield;const l=N.getActiveLoadout();this.ammoMap.primary=N.getWeaponStats(l.primary).ammoCapacity,this.ammoMap.secondary=N.getWeaponStats(l.secondary).ammoCapacity;for(const c of ii)this.abilityCharges[c.id]=c.maxChargesPerMatch;t.mission?(this.timeLimitSec=t.mission.timeLimitSec,t.mission.defenseCoreHp&&(this.defenseCoreHp=t.mission.defenseCoreHp,this.defenseCoreMaxHp=t.mission.defenseCoreHp)):t.customRules?this.timeLimitSec=t.customRules.timeLimitSec:t.mode==="drone_survival"||t.mode==="solo"?this.timeLimitSec=600:t.mode==="training_ground"&&(this.timeLimitSec=300),this.rebuildFirstPersonWeapon(),this.buildCompanionDrone()}getActiveWeaponId(){const e=N.getActiveLoadout();return this.activeSlot==="primary"?e.primary:e.secondary}rebuildFirstPersonWeapon(){for(;this.weaponPivot.children.length>0;)this.weaponPivot.remove(this.weaponPivot.children[0]);if(this.config.spectator)return;const e=this.getActiveWeaponId(),t=N.getWeaponCustomization(e),{group:i,muzzlePos:n}=ll(e,t,!0),r=this.settings.leftHanded?-1:1;i.scale.setScalar(.55),i.position.set(r*.27,-.27,-.58),i.rotation.set(.04,r*.08,0),this.weaponPivot.add(i),this.weaponMuzzleLocal.set(r*.24,-.2,-.85+n.z*.35),this.muzzleLight.color=new Te(t.energyColor||bi(e).beamColor)}buildCompanionDrone(){const e=N.getProfile(),t=Xn.find(n=>n.id===(e?.active_companion||"scout_orb"))||Xn[0],{group:i}=Rs("scout_drone",t.color,!1);i.scale.setScalar(.24),this.companionMesh=i,this.scene.add(this.companionMesh)}buildNonArFallbackRoom(){if(this.fallbackGrid)return;const e=new ni,t=new Io(40,40,61695,1058114);t.position.y=-2.2,e.add(t);const i=new Io(40,24,11032055,924214);i.position.y=6.5,e.add(i),this.fallbackGrid=e,this.scene.add(e),this.renderer.setClearColor(330264,1)}async start(){this.running=!0,this.startTimeMs=performance.now(),this.lastFrameMs=this.startTimeMs,this.resize(),window.addEventListener("resize",this.resize),this.bindTouchAiming();const e=Ve.getDeviceCapabilities(),t=await Ve.startCamera(this.settings.cameraQuality);this.cameraActive=t,this.arMode=t?e.recommendedArMode:"practice_fallback",t||this.buildNonArFallbackRoom(),this.unsubSensor=Ve.onSensor(i=>{this.baseYaw===null&&(this.baseYaw=i.yaw,this.basePitch=i.pitch,this.calibrated=!0);const n=this.settings.cameraSensitivity,r=-this.normalizeDeg(i.yaw-this.baseYaw)*(Math.PI/180)*n,a=(i.pitch-(this.basePitch||0))*(Math.PI/180)*.75*n;this.targetYaw=Math.max(-1.65,Math.min(1.65,r+this.dragYaw)),this.targetPitch=Math.max(-.75,Math.min(.75,a+this.dragPitch))}),this.unsubCover=Ve.onCoverFrame(i=>{this.coverFrame=i}),this.unsubNet=St.onCombatEvent(i=>this.handleNetEvent(i)),this.initializeEntities(),kt.startAmbientPulse(),this.pushHud(performance.now()),this.rafId=requestAnimationFrame(this.loop)}stop(e=!1){this.running&&(this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),this.unbindTouchAiming(),this.unsubSensor?.(),this.unsubCover?.(),this.unsubNet?.(),kt.stopAmbientPulse(),Ve.stopCamera(),this.renderer.dispose())}calibrateRoom(){this.baseYaw=null,this.basePitch=null,this.dragYaw=0,this.dragPitch=0,this.targetYaw=0,this.targetPitch=0,this.calibrated=!0,kt.playUiClick(),Ve.triggerHaptic("ui",this.settings.hapticsEnabled)}bindTouchAiming(){this.canvas.addEventListener("pointerdown",this.onDown),this.canvas.addEventListener("pointermove",this.onMove),this.canvas.addEventListener("pointerup",this.onUp),this.canvas.addEventListener("pointercancel",this.onUp)}unbindTouchAiming(){this.canvas.removeEventListener("pointerdown",this.onDown),this.canvas.removeEventListener("pointermove",this.onMove),this.canvas.removeEventListener("pointerup",this.onUp),this.canvas.removeEventListener("pointercancel",this.onUp)}normalizeDeg(e){let t=e;for(;t>180;)t-=360;for(;t<-180;)t+=360;return t}setFiringHeld(e){this.config.spectator||(this.isFiringHeld=e,e&&this.tryFire(performance.now()))}triggerReload(){if(this.config.spectator||this.reloading)return;const e=N.getWeaponStats(this.getActiveWeaponId());this.ammoMap[this.activeSlot]>=e.ammoCapacity||(this.reloading=!0,this.reloadStartMs=performance.now(),this.reloadDurationMs=e.reloadMs,kt.playReload(),Ve.triggerHaptic("ui",this.settings.hapticsEnabled))}swapWeapon(){this.config.spectator||(this.reloading=!1,this.activeSlot=this.activeSlot==="primary"?"secondary":"primary",this.rebuildFirstPersonWeapon(),kt.playUiClick(),Ve.triggerHaptic("ui",this.settings.hapticsEnabled))}triggerAbility(e){if(this.config.spectator)return;const t=performance.now();if((this.abilityReadyAt[e]||0)>t||(this.abilityCharges[e]||0)<=0)return;const i=ii.find(n=>n.id===e);if(i)switch(this.abilityReadyAt[e]=t+i.cooldownSec*1e3,this.abilityCharges[e]-=1,kt.playAbility(),Ve.triggerHaptic("hit",this.settings.hapticsEnabled),e){case"energy_grenade":this.killFeed=["💥 Plasma Energy Grenade detonated!",...this.killFeed].slice(0,4);for(const n of[...this.entities])n.team!=="alpha"&&(this.spawnExplosion3D(n.mesh.position,16739125,14),this.damageEntity(n,120,!1,t));break;case"flashbang":this.flashbangUntil=t+260,this.killFeed=["✨ Photon Flashbang blinded hostiles!",...this.killFeed].slice(0,4);for(const n of this.entities)n.team!=="alpha"&&(n.stunUntil=t+i.durationSec*1e3);break;case"emp_pulse":this.killFeed=["⚡ EMP Pulse stripped all shields!",...this.killFeed].slice(0,4);for(const n of this.entities)n.team!=="alpha"&&(n.shield=0,n.shieldMesh&&(n.shieldMesh.visible=!1),n.stunUntil=t+i.durationSec*1e3);break;case"shield_device":this.tempShieldUntil=t+i.durationSec*1e3,this.shield=Math.min(this.maxShield,this.shield+45),this.killFeed=["🛡️ Aegis Shield Device activated",...this.killFeed].slice(0,4);break;case"repair_module":this.hp=Math.min(this.maxHp,this.hp+48),this.shield=Math.min(this.maxShield,this.shield+30),this.killFeed=["💚 Repair Module restored +48 HP",...this.killFeed].slice(0,4);break;case"tactical_scanner":this.scannerUntil=t+i.durationSec*1e3,this.killFeed=["📡 Tactical AR Scanner active (+25% DMG)",...this.killFeed].slice(0,4);break;case"drone_disruptor":this.killFeed=["🧲 Drone Disruptor slowed targets by 65%",...this.killFeed].slice(0,4);for(const n of this.entities)n.team!=="alpha"&&(n.slowUntil=t+i.durationSec*1e3);break;case"decoy_device":this.decoyUntil=t+i.durationSec*1e3,this.decoyMesh&&this.scene.remove(this.decoyMesh),this.decoyMesh=Rs("virtual_opponent","#ec4899",!1).group,this.decoyMesh.position.set(2.5,-.3,-7),this.scene.add(this.decoyMesh),this.killFeed=["👤 Hologram Decoy deployed",...this.killFeed].slice(0,4);break}}finishEarly(){const e=this.config.mode==="training_ground"||this.config.mode==="solo"||this.config.mode==="drone_survival"?this.kills>=5?"win":"draw":"loss";this.finishMatch(e)}initializeEntities(){if(this.config.mode==="boss_hunt"||this.config.mission?.bossId){this.spawnBoss(this.config.bossId||this.config.mission?.bossId||"omega_sentinel"),this.spawnEnemy("scout_drone"),this.spawnEnemy("scout_drone");return}if(this.config.mode==="training_ground"){for(let n=0;n<4;n++)this.spawnEnemy("practice_target");this.config.practiceBots&&this.spawnEnemy("striker_drone");return}if(this.config.mode==="mission"&&this.config.mission){const n=Math.min(4,this.config.mission.targetKills);for(let r=0;r<n;r++)this.spawnEnemy(this.config.mission.enemyTypes[r%this.config.mission.enemyTypes.length]);return}if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="daily_challenge"||this.config.mode==="special_event"){this.spawnWave(1);return}const e=this.config.room,t=N.getProfile()?.id,i=e?.participants.filter(n=>n.user_id!==t&&n.team!=="spectator")||[];if(i.length>0)for(const n of i){const r=n.team==="alpha"&&this.config.mode!=="ffa";this.spawnEnemy("virtual_opponent",{id:n.user_id,name:n.username,team:r?"alpha":"omega",isRemote:!n.is_bot})}else for(let n=0;n<4;n++)this.spawnEnemy("virtual_opponent")}spawnWave(e){if(this.wave=e,this.killFeed=[`🛸 WAVE ${e} — 3D DRONES DEPLOYED`,...this.killFeed].slice(0,4),e%4===0){const n=["omega_sentinel","plasma_leviathan","cyber_valkyrie"];this.spawnBoss(n[(e/4-1)%n.length])}const t=["scout_drone","striker_drone"];e>=2&&t.push("heavy_shield_drone"),e>=3&&t.push("emp_disruptor","stealth_assassin");const i=Math.min(6,2+e);for(let n=0;n<i;n++)this.spawnEnemy(t[Math.floor(Math.random()*t.length)])}spawnBoss(e){const t=Ga[e],i={omega_sentinel:"boss_omega",plasma_leviathan:"boss_leviathan",cyber_valkyrie:"boss_valkyrie"},n=Rs(i[e],t.color,!0),r=new D(0,.5,-13);n.group.position.copy(r),this.scene.add(n.group),this.entities.push({id:`boss_${e}_${Date.now()}`,name:t.name,type:i[e],team:"enemy",mesh:n.group,coreMesh:n.coreMesh,shieldMesh:n.shieldMesh,ringMesh:n.ringMesh,anchorPos:r.clone(),velocity:new D(e==="cyber_valkyrie"?2.4:1.3,.45,0),hp:t.maxHp,maxHp:t.maxHp,shield:t.maxShield,maxShield:t.maxShield,hitRadius:2.1,color:t.color,isBoss:!0,bossPhase:1,stunUntil:0,slowUntil:0,nextShotAt:performance.now()+1800,hitFlashUntil:0})}spawnEnemy(e,t){const i=Sf[this.settings.colorblindMode],r={practice_target:{name:"Holo Target 3D",hp:55,shield:0,speed:1,color:"#00f0ff",radius:1.05},scout_drone:{name:"Scout Drone",hp:70,shield:20,speed:1.7,color:"#38bdf8",radius:1},striker_drone:{name:"Striker Drone",hp:100,shield:40,speed:2,color:i.enemy,radius:1.1},heavy_shield_drone:{name:"Heavy Shield Drone",hp:165,shield:120,speed:.95,color:"#f97316",radius:1.35},emp_disruptor:{name:"EMP Disruptor",hp:115,shield:65,speed:1.85,color:"#a855f7",radius:1.1},stealth_assassin:{name:"Stealth Assassin",hp:95,shield:30,speed:2.5,color:"#ec4899",radius:1},virtual_opponent:{name:`Unit-${Math.floor(10+Math.random()*89)}`,hp:115,shield:55,speed:1.65,color:t?.team==="alpha"?i.friendly:i.enemy,radius:1.15},boss_omega:{name:"Omega Sentinel",hp:950,shield:380,speed:1.4,color:"#ff2e63",radius:2.1},boss_leviathan:{name:"Plasma Leviathan",hp:1300,shield:520,speed:1.1,color:"#f97316",radius:2.2},boss_valkyrie:{name:"Cyber Valkyrie",hp:1100,shield:450,speed:2.2,color:"#a855f7",radius:2}}[e],a=Rs(e,r.color,!1),o=(Math.random()-.5)*1.45,l=8.5+Math.random()*6.5,c=new D(Math.sin(o)*l,(Math.random()-.5)*3+.3,-Math.cos(o)*l);a.group.position.copy(c),this.scene.add(a.group),this.entities.push({id:t?.id||`e3d_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,name:t?.name||r.name,type:e,team:t?.team||"enemy",mesh:a.group,coreMesh:a.coreMesh,shieldMesh:a.shieldMesh,ringMesh:a.ringMesh,anchorPos:c.clone(),velocity:new D((Math.random()>.5?1:-1)*r.speed,(Math.random()-.5)*.7,0),hp:r.hp,maxHp:r.hp,shield:r.shield,maxShield:r.shield,hitRadius:r.radius,color:r.color,stunUntil:0,slowUntil:0,nextShotAt:performance.now()+1400+Math.random()*1800,hitFlashUntil:0,isRemotePlayer:t?.isRemote})}tryFire(e){if(this.reloading)return;const t=this.getActiveWeaponId(),i=bi(t),n=N.getWeaponStats(t),r=N.getWeaponCustomization(t);if(e-this.lastFireMs<n.fireRateMs)return;if(this.ammoMap[this.activeSlot]<=0){this.triggerReload();return}this.lastFireMs=e,this.ammoMap[this.activeSlot]-=1,this.shotsFired+=1,this.recoil=1,this.muzzleLight.intensity=6,kt.playWeaponFire(i.soundType),Ve.triggerHaptic(i.soundType==="cannon"||i.soundType==="shotgun"?"heavy_fire":"fire",this.settings.hapticsEnabled);const a=r.energyColor||i.beamColor,o=this.weaponMuzzleLocal.clone().applyMatrix4(this.camera.matrixWorld);let l=!1;for(let c=0;c<i.pellets;c++){const d=new He((Math.random()-.5)*i.spread*2,(Math.random()-.5)*i.spread*2);this.raycaster.setFromCamera(d,this.camera);const u=this.raycaster.ray.direction.clone().normalize(),h=new Ui({color:new Te(a)}),f=new mi(.025,.025,.9,6);f.rotateX(Math.PI/2);const p=new xe(f,h);p.position.copy(o),p.lookAt(o.clone().add(u)),this.scene.add(p),this.bolts.push({mesh:p,vel:u.clone().multiplyScalar(54),expiresAt:e+380});const _=this.entities.filter(g=>g.team!=="alpha").sort((g,m)=>g.mesh.position.distanceTo(this.camera.position)-m.mesh.position.distanceTo(this.camera.position));for(const g of _)if(this.raycaster.ray.distanceToPoint(g.mesh.position)<=g.hitRadius){const M=new D;g.coreMesh.getWorldPosition(M);const S=this.raycaster.ray.distanceToPoint(M)<=g.hitRadius*.42,v=e<this.scannerUntil?1.25:1,T=Math.round(n.damage*(S?n.precisionMultiplier:1)*v);l=!0,this.damageEntity(g,T,S,e),this.spawnExplosion3D(g.mesh.position,S?16436245:new Te(a).getHex(),8);break}}l&&(this.shotsHit+=1),this.ammoMap[this.activeSlot]<=0&&this.triggerReload()}damageEntity(e,t,i,n){this.damageDealt+=t,e.hitFlashUntil=n+130,this.hitMarkerUntil=n+180,this.hitMarkerPrecision=i,i&&(this.precisionHits+=1),kt.playHit(i),Ve.triggerHaptic("hit",this.settings.hapticsEnabled);let r=t;if(e.shield>0){const o=Math.min(e.shield,r);e.shield-=o,r-=o,e.shield<=0&&e.shieldMesh&&(e.shieldMesh.visible=!1)}e.hp=Math.max(0,e.hp-r);const a=N.getProfile();if(this.config.room&&a&&St.broadcast({type:"hit",senderId:a.id,senderName:a.username,payload:{targetId:e.id,damage:t,hpAfter:e.hp,shieldAfter:e.shield},ts:Date.now()}),e.isBoss&&e.hp>0){const o=e.hp/e.maxHp;o<=.66&&(e.bossPhase||1)===1?(e.bossPhase=2,e.shield=Math.round(e.maxShield*.65),e.shieldMesh&&(e.shieldMesh.visible=!0),this.killFeed=[`👑 ${e.name} entered PHASE 2!`,...this.killFeed].slice(0,4),this.spawnEnemy("striker_drone")):o<=.33&&(e.bossPhase||1)===2&&(e.bossPhase=3,e.shield=Math.round(e.maxShield*.85),e.shieldMesh&&(e.shieldMesh.visible=!0),e.velocity.multiplyScalar(1.35),this.killFeed=[`🔥 ${e.name} entered FINAL PHASE 3!`,...this.killFeed].slice(0,4),this.spawnEnemy("emp_disruptor"))}e.hp<=0&&this.handleEliminated(e)}handleEliminated(e){if(this.kills+=1,this.scoreAlpha+=1,kt.playKill(),Ve.triggerHaptic("kill",this.settings.hapticsEnabled),this.spawnExplosion3D(e.mesh.position,new Te(e.color).getHex(),this.settings.graphics==="low"?12:24),this.killFeed=[`⚡ Neutralized ${e.name}`,...this.killFeed].slice(0,4),e.isBoss&&(this.bossDefeated=!0),this.scene.remove(e.mesh),this.entities=this.entities.filter(i=>i.id!==e.id),this.config.mode==="boss_hunt"&&e.isBoss){setTimeout(()=>this.finishMatch("win"),750);return}if(this.config.mode==="mission"&&this.config.mission){const i=this.config.mission,n=this.shotsFired>0?this.shotsHit/this.shotsFired*100:100,r=i.bossId?this.bossDefeated:this.kills>=i.targetKills,a=!i.requiredReloads||this.reloadsCompleted>=i.requiredReloads;if(r&&a){setTimeout(()=>this.finishMatch(!i.minAccuracy||n>=i.minAccuracy?"win":"loss"),700);return}i.bossId||this.spawnEnemy(i.enemyTypes[Math.floor(Math.random()*i.enemyTypes.length)]);return}if(this.config.mode==="training_ground"){this.spawnEnemy(e.type);return}if(this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="daily_challenge"||this.config.mode==="special_event"){this.entities.length===0&&this.spawnWave(this.wave+1);return}const t=this.config.customRules?.scoreLimit||15;if(this.scoreAlpha>=t){setTimeout(()=>this.finishMatch("win"),600);return}setTimeout(()=>{this.running&&this.spawnEnemy("virtual_opponent")},1700)}spawnExplosion3D(e,t,i){const n=new Ui({color:t}),r=new ds(.11),a=performance.now();for(let o=0;o<i;o++){const l=new xe(r,n);l.position.copy(e),this.scene.add(l),this.debris.push({mesh:l,vel:new D((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),expiresAt:a+480+Math.random()*220})}}applyPlayerDamage(e,t){if(this.config.spectator)return;const i=performance.now();if(i<this.decoyUntil&&Math.random()<.72)return;const n=i<this.tempShieldUntil?Math.round(e*.3):e;this.lastDamagedAt=i,this.damageFlashUntil=i+220,kt.playDamage(),Ve.triggerHaptic("damage",this.settings.hapticsEnabled);let r=n;if(this.shield>0){const a=Math.min(this.shield,r);this.shield-=a,r-=a}this.hp=Math.max(0,this.hp-r),this.hp<=0&&(this.deaths+=1,this.scoreOmega+=1,this.killFeed=[`💥 ${t} downed you`,...this.killFeed].slice(0,4),this.config.mode==="solo"||this.config.mode==="drone_survival"||this.config.mode==="boss_hunt"||this.config.mode==="mission"?this.finishMatch("loss"):(this.hp=this.maxHp,this.shield=this.maxShield,this.scoreOmega>=(this.config.customRules?.scoreLimit||15)&&this.finishMatch("loss")))}handleNetEvent(e){const t=N.getProfile()?.id;if(!(!t||e.senderId===t)){if(e.type==="hit"&&e.payload.targetId===t)this.applyPlayerDamage(Number(e.payload.damage||15),e.senderName);else if(e.type==="hit"){const i=this.entities.find(n=>n.id===e.payload.targetId);i&&(i.hp=Math.max(0,Number(e.payload.hpAfter??i.hp)),i.shield=Math.max(0,Number(e.payload.shieldAfter??i.shield)),i.hp<=0&&this.handleEliminated(i))}}}update(e,t){if((t-this.startTimeMs)/1e3>=this.timeLimitSec){this.finishMatch(this.scoreAlpha>this.scoreOmega?"win":this.scoreAlpha===this.scoreOmega?"draw":"loss");return}if(this.camera.rotation.order="YXZ",this.camera.rotation.y+=(this.targetYaw-this.camera.rotation.y)*Math.min(1,e*14),this.camera.rotation.x+=(this.targetPitch-this.camera.rotation.x)*Math.min(1,e*14),this.isFiringHeld&&this.tryFire(t),this.reloading){const a=Math.min(1,(t-this.reloadStartMs)/Math.max(1,this.reloadDurationMs));this.weaponPivot.rotation.x=-Math.sin(a*Math.PI)*.65,a>=1&&(this.ammoMap[this.activeSlot]=N.getWeaponStats(this.getActiveWeaponId()).ammoCapacity,this.reloading=!1,this.reloadsCompleted+=1,this.weaponPivot.rotation.x=0)}else this.recoil=Math.max(0,this.recoil-e*7),this.muzzleLight.intensity=Math.max(0,this.muzzleLight.intensity-e*45),this.weaponPivot.position.z=this.recoil*.08,this.weaponPivot.rotation.x=this.recoil*.12+Math.sin(t*.003)*.01;this.decoyMesh&&t>this.decoyUntil&&(this.scene.remove(this.decoyMesh),this.decoyMesh=null);const n=N.getProfile(),r=Xn.find(a=>a.id===(n?.active_companion||"scout_orb"))||Xn[0];if(t-this.lastDamagedAt>3500&&this.shield<this.maxShield&&(this.shield=Math.min(this.maxShield,this.shield+(7+r.shieldRegenBonus*2)*e)),this.companionMesh.position.set(Math.cos(t*.002)*2.2-1.4,.85+Math.sin(t*.003)*.25,-4.5),this.companionMesh.rotation.y=t*.002,!this.config.spectator&&t>=this.companionNextShot&&this.entities.length>0){const a=this.entities.find(o=>o.team!=="alpha");a&&(this.companionNextShot=t+r.fireIntervalMs,this.damageEntity(a,r.damagePerShot,!1,t))}for(const a of this.entities){if(a.ringMesh&&(a.ringMesh.rotation.z+=e*2.2),a.shieldMesh&&(a.shieldMesh.rotation.y+=e*1.1),t<a.stunUntil)continue;const o=t<a.slowUntil?.35:1;if(a.mesh.position.x+=a.velocity.x*e*o,a.mesh.position.y+=a.velocity.y*e*o,Math.abs(a.mesh.position.x)>7.5&&(a.velocity.x*=-1),(a.mesh.position.y>3.2||a.mesh.position.y<-1.5)&&(a.velocity.y*=-1),a.mesh.lookAt(this.camera.position),a.type!=="practice_target"&&!a.isRemotePlayer&&t>=a.nextShotAt){a.nextShotAt=t+(a.isBoss?1450:2100)+Math.random()*1400;const l=this.camera.position.clone().sub(a.mesh.position).normalize(),c=new Ui({color:new Te(a.color)}),d=new us(a.isBoss?.16:.09,8,8),u=new xe(d,c);if(u.position.copy(a.mesh.position),this.scene.add(u),this.bolts.push({mesh:u,vel:l.multiplyScalar(22),expiresAt:t+750}),this.defenseCoreMaxHp>0&&Math.random()<.45){if(this.defenseCoreHp=Math.max(0,this.defenseCoreHp-(a.isBoss?24:14)),this.defenseCoreHp<=0){this.finishMatch("loss");return}}else this.applyPlayerDamage(a.isBoss?18:a.type==="heavy_shield_drone"?14:9,a.name)}}this.bolts=this.bolts.filter(a=>t>a.expiresAt?(this.scene.remove(a.mesh),!1):(a.mesh.position.addScaledVector(a.vel,e),!0)),this.debris=this.debris.filter(a=>t>a.expiresAt?(this.scene.remove(a.mesh),!1):(a.mesh.position.addScaledVector(a.vel,e),a.mesh.rotation.x+=e*6,a.mesh.rotation.y+=e*5,!0)),this.config.room&&n&&t>=this.nextNetSyncMs&&(this.nextNetSyncMs=t+120,St.broadcast({type:"state",senderId:n.id,senderName:n.username,payload:{yaw:this.camera.rotation.y,pitch:this.camera.rotation.x,hp:Math.round(this.hp),shield:Math.round(this.shield)},ts:Date.now()}))}pushHud(e){const t=this.getActiveWeaponId(),i=bi(t),n=N.getWeaponStats(t),r=Math.max(0,Math.ceil(this.timeLimitSec-(e-this.startTimeMs)/1e3)),a=this.shotsFired>0?Math.round(this.shotsHit/this.shotsFired*100):100,o=this.entities.find(f=>f.isBoss),l={};for(const f of ii)l[f.id]=Math.max(0,Math.ceil(((this.abilityReadyAt[f.id]||0)-e)/1e3));const c=[];e<this.tempShieldUntil&&c.push("🛡️ SHIELD"),e<this.scannerUntil&&c.push("📡 SCANNER"),e<this.decoyUntil&&c.push("👤 DECOY");let d=this.config.title;if(this.config.mission){const f=this.config.mission;d=f.bossId?f.objectiveText:`${f.objectiveText} (${this.kills}/${f.targetKills})`}else this.config.mode==="solo"||this.config.mode==="drone_survival"?d=`WAVE ${this.wave} • ${this.entities.length} 3D DRONES ACTIVE`:this.config.room&&(d=`${this.config.room.game_mode.toUpperCase()} • ALPHA ${this.scoreAlpha} - ${this.scoreOmega} OMEGA`);const u=this.arMode==="arcore_depth"?"3D ARCore + Depth":this.arMode==="arcore_planes"?"3D ARCore Planes":this.arMode==="estimated_vision"?"3D CameraX AR":"3D Practice Arena",h=this.arMode==="practice_fallback"?"No Camera Fallback":this.coverFrame&&this.coverFrame.centerCoverType!=="clear"?`Est. Cover: ${this.coverFrame.centerCoverType.replace(/_/g," ")}`:"Room Clear";this.onHudUpdate({hp:Math.round(this.hp),maxHp:this.maxHp,shield:Math.round(this.shield),maxShield:this.maxShield,ammo:this.ammoMap[this.activeSlot],maxAmmo:n.ammoCapacity,reloading:this.reloading,reloadProgress:this.reloading?Math.min(1,(e-this.reloadStartMs)/Math.max(1,this.reloadDurationMs)):0,weaponName:i.name,weaponId:t,activeSlot:this.activeSlot,kills:this.kills,deaths:this.deaths,accuracy:a,timeRemainingSec:r,objectiveBanner:d,wave:this.wave,scoreAlpha:this.scoreAlpha,scoreOmega:this.scoreOmega,defenseCoreHp:this.defenseCoreMaxHp>0?Math.round(this.defenseCoreHp):void 0,defenseCoreMaxHp:this.defenseCoreMaxHp>0?this.defenseCoreMaxHp:void 0,bossName:o?.name,bossHpPct:o?Math.round(o.hp/o.maxHp*100):void 0,bossShieldPct:o&&o.maxShield>0?Math.round(o.shield/o.maxShield*100):void 0,bossPhase:o?.bossPhase,abilityCooldowns:l,abilityCharges:{...this.abilityCharges},activeEffects:c,killFeed:this.killFeed,arModeLabel:u,coverStatus:h,calibrated:this.calibrated,pingMs:St.getPingMs(),fps:this.fpsCounter,hitMarker:e<this.hitMarkerUntil?this.hitMarkerPrecision?"precision":"normal":"none",damageFlash:e<this.damageFlashUntil,flashbangActive:e<this.flashbangUntil,spectator:!!this.config.spectator})}finishMatch(e){if(!this.running)return;this.stop(!0);const t=Math.max(1,Math.round((performance.now()-this.startTimeMs)/1e3)),i=this.shotsFired>0?this.shotsHit/this.shotsFired*100:0;let n=0;e==="win"&&(n=1,i>=45&&this.hp>=this.maxHp*.4&&(n=2),i>=62&&this.hp>=this.maxHp*.7&&(n=3)),this.onMatchComplete({config:this.config,outcome:e,duration_seconds:t,kills:this.kills,deaths:this.deaths,shots_fired:this.shotsFired,shots_hit:this.shotsHit,precision_hits:this.precisionHits,damage_dealt:this.damageDealt,reloads_completed:this.reloadsCompleted,waves_cleared:this.config.mode==="solo"||this.config.mode==="drone_survival"?Math.max(0,this.wave-1):0,boss_defeated:this.bossDefeated,mission_stars:n,ar_mode:this.arMode,opponents:this.config.room?.participants.filter(r=>r.user_id!==N.getProfile()?.id).map(r=>({id:r.user_id,username:r.username,kills:Math.floor(Math.random()*6),deaths:Math.floor(Math.random()*6),team:r.team}))||[]})}}class nu{constructor(e,t,i){F(this,"renderer");F(this,"scene");F(this,"camera");F(this,"pivot");F(this,"energyMats",[]);F(this,"muzzleFlash");F(this,"finishMode","none");F(this,"recoil",0);F(this,"rotY",.65);F(this,"rotX",.12);F(this,"dragging",!1);F(this,"lastX",0);F(this,"lastY",0);F(this,"rafId",0);F(this,"running",!1);F(this,"canvas");F(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(120,e.width),i=Math.max(120,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()});F(this,"onDown",e=>{this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY});F(this,"onMove",e=>{this.dragging&&(this.rotY+=(e.clientX-this.lastX)*.014,this.rotX=Math.max(-.6,Math.min(.6,this.rotX+(e.clientY-this.lastY)*.01)),this.lastX=e.clientX,this.lastY=e.clientY)});F(this,"onUp",()=>{this.dragging=!1});F(this,"animate",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.animate);const t=e*.001;if(this.dragging||(this.rotY+=.006),this.recoil=Math.max(0,this.recoil-.08),this.muzzleFlash.intensity=Math.max(0,this.muzzleFlash.intensity-.45),this.pivot.rotation.set(this.rotX-this.recoil*.14,this.rotY,0),this.pivot.position.z=this.recoil*.14,this.pivot.position.y=Math.sin(t*2.2)*.03,this.finishMode==="plasma_pulse"){const i=1.1+Math.sin(t*5.5)*.9;this.energyMats.forEach(n=>n.emissiveIntensity=i)}else if(this.finishMode==="solar_flux"){const i=t*.12%1;this.energyMats.forEach(n=>n.emissive.setHSL(.08+i*.12,1,.55))}this.renderer.render(this.scene,this.camera)});this.canvas=e,this.renderer=new ol({canvas:e,alpha:!0,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.toneMapping=Fr,this.renderer.toneMappingExposure=1.3,this.scene=new Qo,this.camera=new Ut(38,1,.1,30),this.camera.position.set(0,.25,2.35),this.scene.add(new rl(6583435,1.1));const n=new hs(61695,2.2);n.position.set(2.5,3,3),this.scene.add(n);const r=new hs(16436245,1.4);r.position.set(-2.5,-1,-2.5),this.scene.add(r),this.muzzleFlash=new sl(61695,0,5),this.scene.add(this.muzzleFlash);const a=new xe(new Zi(.9,.012,8,48),new Ui({color:61695,transparent:!0,opacity:.35}));a.rotation.x=Math.PI/2,a.position.y=-.45,this.scene.add(a),this.pivot=new ni,this.scene.add(this.pivot),this.setWeapon(t,i),this.resize(),window.addEventListener("resize",this.resize),this.canvas.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),this.running=!0,this.animate(0)}setWeapon(e,t){for(;this.pivot.children.length>0;)this.pivot.remove(this.pivot.children[0]);const i=ll(e,t,!1);i.group.scale.setScalar(1.25),this.pivot.add(i.group),this.energyMats=i.energyMats,this.finishMode=t?.animatedFinish||"none",this.muzzleFlash.position.copy(i.muzzlePos),t?.energyColor&&(this.muzzleFlash.color=new Te(t.energyColor))}triggerTestFire(){this.recoil=1,this.muzzleFlash.intensity=6}dispose(){this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),this.canvas.removeEventListener("pointerdown",this.onDown),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose()}}function j(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function me(s,e=3e3){document.querySelectorAll(".toast").forEach(i=>i.remove());const t=document.createElement("div");t.className="toast",t.textContent=s,document.body.appendChild(t),window.setTimeout(()=>t.remove(),e)}function cl(s){return xd.find(e=>e.id===s)?.emoji||"🦾"}function di(s){const e=is[s]||is.common;return`<span class="pill" style="color:${e.color};background:${e.bg};border-color:${e.color};">${e.label}</span>`}function Gt(s,e=!0){const t=N.getProfile();return`
    <div class="top-bar">
      <div class="row">
        ${e?'<button class="btn btn-sm btn-ghost" data-nav="lobby">←</button>':""}
        <span class="top-bar-title">${j(s)}</span>
      </div>
      <div class="row">
        ${t?`<span class="pill pill-gold">🪙 ${t.coins}</span><span class="pill">LV ${t.level}</span>`:""}
      </div>
    </div>
  `}function qt(s){return`
    <nav class="bottom-nav">
      ${[{id:"lobby",icon:"🏰",label:"LOBBY"},{id:"play",icon:"⚡",label:"PLAY"},{id:"army",icon:"🔫",label:"ARMY"},{id:"factory",icon:"🏭",label:"FACTORY"},{id:"store",icon:"🛒",label:"STORE"}].map(t=>`
          <button class="nav-item ${s===t.id?"active":""}" data-nav="${t.id}">
            <span class="nav-icon">${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `).join("")}
    </nav>
  `}function Kt(){return`<div class="brand-footer">${Vo}</div>`}function Ft(s,e){s.querySelectorAll("[data-nav]").forEach(t=>{t.addEventListener("click",()=>{kt.playUiClick();const i=t.getAttribute("data-nav");i&&e(i)})})}function z0(s,e){let t="secondary",i="viper_pistol",n=null;const r=()=>{n?.dispose(),n=null},a=()=>{r();const o=N.getProfile(),l=N.getState(),c=N.getActiveLoadout(),d=bi(i),u=N.getWeaponStats(i),h=l.inventory.filter(p=>p.item_type==="primary"||p.item_type==="secondary").length,f=t==="primary"||t==="secondary";if(s.innerHTML=`
      <div class="screen">
        ${Gt("ARMY • 3D Arsenal")}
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
                    <b style="font-size:15px;color:${is[d.rarity].color};">${j(d.name)}</b>
                    <span style="margin-left:6px;">${di(d.rarity)}</span>
                  </div>
                  <button id="btn-test-fire-3d" class="btn btn-sm btn-danger" style="min-height:30px;">🔥 Test Fire 3D</button>
                </div>
                <div style="position:relative;height:185px;border-radius:12px;background:radial-gradient(circle,#122444 0%,#060b18 80%);overflow:hidden;border:1px solid rgba(0,240,255,0.22);">
                  <canvas id="army-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
                  <div style="position:absolute;bottom:6px;left:8px;font-size:10px;color:#94a3b8;">↔ Drag to rotate 360° 3D model</div>
                  <div style="position:absolute;bottom:6px;right:8px;font-size:10px;color:#00f0ff;">Collection: ${h}/${$t.length}</div>
                </div>
                <div class="grid-3" style="margin-top:8px;">
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${u.damage}</div><div class="stat-lbl">Damage</div></div>
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${u.accuracyStat}%</div><div class="stat-lbl">Accuracy</div></div>
                  <div class="stat-box"><div class="stat-val" style="font-size:14px;">${u.ammoCapacity} • ${(u.reloadMs/1e3).toFixed(1)}s</div><div class="stat-lbl">Cap / Reload</div></div>
                </div>
              </div>
            `:""}

          ${t==="primary"||t==="secondary"?$t.filter(p=>p.slot===t).map(p=>{const _=N.isItemUnlocked(p.slot,p.id),g=N.getInventoryItem(p.slot,p.id),m=g?.upgrade_level||1,M=(p.slot==="primary"?c.primary:c.secondary)===p.id,S=is[p.rarity];return`
                      <div class="card" style="border-color:${i===p.id?S.color:"rgba(148,163,184,0.16)"};">
                        <div class="row-between" data-preview-w="${p.id}" style="cursor:pointer;">
                          <div>
                            <div style="font-weight:900;font-size:15px;color:${S.color};">${j(p.name)}</div>
                            <div style="font-size:11px;color:#94a3b8;">${j(p.category)} • ${_?`Upgrade LV ${m}/5 • Mastery ${g?.mastery_xp||0} XP`:`Unlock LV ${p.unlockLevel} • 🪙 ${p.unlockCost}`}</div>
                          </div>
                          ${di(p.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:6px 0 8px;">${j(p.description)}</div>
                        <div class="row wrap">
                          <button class="btn btn-sm btn-ghost" data-preview-w="${p.id}">👁️ 3D Inspect</button>
                          ${_?`
                            <button class="btn btn-sm ${M?"btn-primary":"btn-emerald"}" data-eq-w="${p.slot}:${p.id}">${M?"✓ Equipped":"Equip"}</button>
                            <button class="btn btn-sm btn-gold" data-upg-w="${p.id}" ${m>=5?"disabled":""}>⬆ Upgrade (${m*220}🪙)</button>
                            <button class="btn btn-sm btn-ghost" data-nav="factory">🏭 Customize</button>
                          `:`
                            <button class="btn btn-sm btn-gold" data-buy-w="${p.id}">🔓 Unlock (${p.unlockCost}🪙 • LV ${p.unlockLevel})</button>
                          `}
                        </div>
                      </div>
                    `}).join(""):t==="tactical"||t==="grenade"?ii.filter(p=>p.kind===t).map(p=>{const _=N.isItemUnlocked(p.kind,p.id),g=(p.kind==="tactical"?c.tactical:c.grenade)===p.id;return`
                      <div class="card ${g?"card-neon":""}">
                        <div class="row-between">
                          <div style="font-weight:800;font-size:15px;color:${p.color};">${p.icon} ${j(p.name)}</div>
                          ${di(p.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${j(p.description)}</div>
                        <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">Cooldown: ${p.cooldownSec}s • Duration: ${p.durationSec}s • Charges/Match: ${p.maxChargesPerMatch}</div>
                        ${_?`<button class="btn btn-sm ${g?"btn-primary":"btn-emerald"} btn-block" data-eq-eq="${p.kind}:${p.id}">${g?"✓ Equipped in Loadout":"Equip to Loadout"}</button>`:`<button class="btn btn-sm btn-gold btn-block" data-buy-eq="${p.id}">🔓 Unlock (${p.unlockCost}🪙)</button>`}
                      </div>
                    `}).join(""):t==="character"?`
                <div class="card">
                  <div class="card-title">🪖 3D Military Operators</div>
                  ${Pr.map(p=>{const _=p.unlockCost===0||N.isItemUnlocked("character",p.id),g=o.character_id===p.id;return`
                      <div class="card" style="background:rgba(6,11,24,0.85);border-color:${g?p.visorColor:"rgba(148,163,184,0.16)"};">
                        <div class="row-between">
                          <div><b style="color:${p.visorColor};">${j(p.name)}</b> <span style="font-size:11px;color:#94a3b8;">(${j(p.callsign)})</span></div>
                          ${di(p.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${j(p.description)}</div>
                        <div style="font-size:11px;color:#34d399;margin-bottom:8px;">Perk: ${j(p.bonusText)}</div>
                        ${_?`<button class="btn btn-sm ${g?"btn-primary":"btn-ghost"} btn-block" data-eq-char="${p.id}">${g?"✓ Active 3D Character":"Select Operator"}</button>`:`<button class="btn btn-sm btn-gold btn-block" data-buy-char="${p.id}">🔓 Unlock (${p.unlockCost}🪙)</button>`}
                      </div>
                    `}).join("")}
                </div>
                <div class="card">
                  <div class="card-title">🤖 Companion Drones & Exosuit Upgrades</div>
                  <div class="grid-2" style="margin-bottom:10px;">
                    <div class="stat-box"><div class="stat-val">LV ${o.armor_level}/10</div><div class="stat-lbl">Armor Plating</div><button id="btn-arm-upg" class="btn btn-emerald btn-sm btn-block" style="margin-top:6px;">+${o.armor_level*200}🪙</button></div>
                    <div class="stat-box"><div class="stat-val">LV ${o.shield_level}/10</div><div class="stat-lbl">Energy Shield</div><button id="btn-shd-upg" class="btn btn-primary btn-sm btn-block" style="margin-top:6px;">+${o.shield_level*200}🪙</button></div>
                  </div>
                  ${Xn.map(p=>{const _=p.unlockCost===0||N.isItemUnlocked("companion",p.id),g=o.active_companion===p.id;return`
                      <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                        <div><b style="color:${p.color};">${j(p.name)}</b><div style="font-size:11px;color:#94a3b8;">${j(p.role)} • DMG ${p.damagePerShot} • Shield +${p.shieldRegenBonus}/s</div></div>
                        ${_?`<button class="btn btn-sm ${g?"btn-primary":"btn-ghost"}" data-eq-comp="${p.id}">${g?"✓ Active":"Deploy"}</button>`:`<button class="btn btn-sm btn-gold" data-buy-comp="${p.id}">${p.unlockCost}🪙</button>`}
                      </div>
                    `}).join("")}
                </div>
              `:`
                <div class="card card-neon">
                  <div class="card-title">🎒 Custom Combat Loadouts (3 Slots)</div>
                  ${l.loadouts.map((p,_)=>`
                    <div class="card ${l.activeLoadoutIndex===_?"card-neon":""}" style="background:rgba(6,11,24,0.85);">
                      <div class="row-between">
                        <b>#${_+1} ${j(p.name)}</b>
                        <button class="btn btn-sm ${l.activeLoadoutIndex===_?"btn-primary":"btn-ghost"}" data-sel-lo="${_}">${l.activeLoadoutIndex===_?"✓ Active":"Select"}</button>
                      </div>
                      <div style="font-size:11px;color:#cbd5e1;margin-top:6px;line-height:1.6;">
                        Primary: <b>${j(bi(p.primary).name)}</b> • Secondary: <b>${j(bi(p.secondary).name)}</b><br/>
                        Tactical: <b>${j(ii.find(g=>g.id===p.tactical)?.name)}</b> • Grenade: <b>${j(ii.find(g=>g.id===p.grenade)?.name)}</b>
                      </div>
                    </div>
                  `).join("")}
                </div>
              `}
          ${Kt()}
        </div>
        ${qt("army")}
      </div>
    `,Ft(s,p=>{r(),e.navigate(p)}),f){const p=s.querySelector("#army-3d-canvas");if(p)try{n=new nu(p,i,N.getWeaponCustomization(i))}catch{}s.querySelector("#btn-test-fire-3d")?.addEventListener("click",()=>{kt.playWeaponFire(d.soundType),n?.triggerTestFire()})}s.querySelectorAll("[data-atab]").forEach(p=>p.addEventListener("click",()=>{t=p.getAttribute("data-atab"),t==="primary"&&(i=c.primary),t==="secondary"&&(i=c.secondary),a()})),s.querySelectorAll("[data-preview-w]").forEach(p=>p.addEventListener("click",()=>{i=p.getAttribute("data-preview-w"),a()})),s.querySelectorAll("[data-eq-w]").forEach(p=>p.addEventListener("click",()=>{const[_,g]=(p.getAttribute("data-eq-w")||"").split(":");N.updateActiveLoadout(_==="primary"?{primary:g}:{secondary:g}),me("Weapon equipped to active loadout!"),a()})),s.querySelectorAll("[data-upg-w]").forEach(p=>p.addEventListener("click",async()=>{const _=await N.upgradeWeapon(p.getAttribute("data-upg-w"));me(_.ok?"Weapon upgraded!":_.error||"Upgrade failed"),a()})),s.querySelectorAll("[data-buy-w]").forEach(p=>p.addEventListener("click",async()=>{const _=$t.find(m=>m.id===p.getAttribute("data-buy-w"));if(!_)return;const g=await N.purchaseItem({type:_.slot,id:_.id,name:_.name,rarity:_.rarity,cost:_.unlockCost,requiredLevel:_.unlockLevel});me(g.ok?`${_.name} unlocked!`:g.error||"Locked"),a()})),s.querySelectorAll("[data-eq-eq]").forEach(p=>p.addEventListener("click",()=>{const[_,g]=(p.getAttribute("data-eq-eq")||"").split(":");N.updateActiveLoadout(_==="tactical"?{tactical:g}:{grenade:g}),me("Equipment equipped!"),a()})),s.querySelectorAll("[data-buy-eq]").forEach(p=>p.addEventListener("click",async()=>{const _=ii.find(m=>m.id===p.getAttribute("data-buy-eq"));if(!_)return;const g=await N.purchaseItem({type:_.kind,id:_.id,name:_.name,rarity:_.rarity,cost:_.unlockCost});me(g.ok?`${_.name} unlocked!`:g.error||"Insufficient coins"),a()})),s.querySelectorAll("[data-eq-char]").forEach(p=>p.addEventListener("click",async()=>{const _=p.getAttribute("data-eq-char");N.updateActiveLoadout({character:_}),await N.updateProfile({character_id:_}),me("3D Character equipped!"),a()})),s.querySelectorAll("[data-buy-char]").forEach(p=>p.addEventListener("click",async()=>{const _=Pr.find(m=>m.id===p.getAttribute("data-buy-char"));if(!_)return;const g=await N.purchaseItem({type:"character",id:_.id,name:_.name,rarity:_.rarity,cost:_.unlockCost});me(g.ok?`${_.name} unlocked!`:g.error||"Insufficient coins"),a()})),s.querySelectorAll("[data-eq-comp]").forEach(p=>p.addEventListener("click",async()=>{await N.updateProfile({active_companion:p.getAttribute("data-eq-comp")}),me("Companion drone deployed!"),a()})),s.querySelectorAll("[data-buy-comp]").forEach(p=>p.addEventListener("click",async()=>{const _=Xn.find(m=>m.id===p.getAttribute("data-buy-comp"));if(!_)return;const g=await N.purchaseItem({type:"companion",id:_.id,name:_.name,rarity:_.rarity,cost:_.unlockCost});me(g.ok?`${_.name} unlocked!`:g.error||"Insufficient coins"),a()})),s.querySelector("#btn-arm-upg")?.addEventListener("click",async()=>{const p=await N.upgradeSuit("armor");me(p.ok?"Armor upgraded!":p.error||""),a()}),s.querySelector("#btn-shd-upg")?.addEventListener("click",async()=>{const p=await N.upgradeSuit("shield");me(p.ok?"Shield upgraded!":p.error||""),a()}),s.querySelectorAll("[data-sel-lo]").forEach(p=>p.addEventListener("click",()=>{N.selectLoadout(Number(p.getAttribute("data-sel-lo"))),me("Active loadout switched!"),a()}))};return a(),r}function H0(s,e){const t=$t.filter(o=>N.isItemUnlocked(o.slot,o.id));let i=t[0]?.id||"viper_pistol",n=null;const r=()=>{n?.dispose(),n=null},a=()=>{r();const o=N.getProfile(),l=N.getWeaponCustomization(i),c=bi(i);s.innerHTML=`
      <div class="screen">
        ${Gt("FACTORY • 3D Skin Workshop")}
        <div class="scroll-body">
          <div class="card card-neon" style="padding:10px;">
            <div class="row-between" style="margin-bottom:6px;">
              <select class="select" id="fac-weapon" style="flex:1;min-height:36px;">
                ${t.map(u=>`<option value="${u.id}" ${u.id===i?"selected":""}>${j(u.name)} (${u.slot.toUpperCase()})</option>`).join("")}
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
              ${$a.map(u=>{const h=u.cost===0||N.isItemUnlocked("weapon_skin",u.id);return`<button class="btn btn-sm ${l.skinId===u.id?"btn-primary":"btn-ghost"}" style="border-color:${u.energy};" data-fskin="${u.id}">${h?"":"🔒 "}${j(u.name)} ${h?"":`(${u.cost}🪙)`}</button>`}).join("")}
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
            <div class="card-title">🤖 Drone & Character Cosmetics</div>
            <div class="row wrap" style="margin-bottom:8px;">
              ${Va.map(u=>{const h=u.cost===0||N.isItemUnlocked("drone_skin",u.id);return`<button class="btn btn-sm ${o.drone_skin===u.id?"btn-primary":"btn-ghost"}" style="border-color:${u.color};" data-dskin="${u.id}">${h?"":"🔒 "}Drone: ${j(u.name)}</button>`}).join("")}
            </div>
            <div class="row wrap">
              ${Ns.map(u=>{const h=u.cost===0||N.isItemUnlocked("skin",u.id);return`<button class="btn btn-sm ${o.armor_skin===u.id?"btn-emerald":"btn-ghost"}" style="border-color:${u.color};" data-askin="${u.id}">${h?"":"🔒 "}Armor: ${j(u.name)}</button>`}).join("")}
            </div>
          </div>

          <div class="card" style="opacity:0.78;">
            <div class="card-title"><span>🧪 Future Workshop Modules</span><span class="pill pill-gold">UPCOMING</span></div>
            <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
              • <b>Custom Decal Layer Painter</b> — UPCOMING (Season 2)<br/>
              • <b>Physics Weapon Charms & Kill-Counter Holograms</b> — UPCOMING (Season 2)
            </div>
          </div>
          ${Kt()}
        </div>
        ${qt("factory")}
      </div>
    `,Ft(s,u=>{r(),e.navigate(u)});const d=s.querySelector("#factory-3d-canvas");if(d)try{n=new nu(d,i,l)}catch{}s.querySelector("#fac-weapon")?.addEventListener("change",u=>{i=u.target.value,a()}),s.querySelector("#fac-fire")?.addEventListener("click",()=>{kt.playWeaponFire(c.soundType),n?.triggerTestFire()}),s.querySelector("#fac-body-col")?.addEventListener("change",async u=>{await N.saveWeaponCustomization(i,{primaryColor:u.target.value}),a()}),s.querySelector("#fac-en-col")?.addEventListener("change",async u=>{await N.saveWeaponCustomization(i,{energyColor:u.target.value}),a()}),s.querySelector("#fac-finish")?.addEventListener("change",async u=>{await N.saveWeaponCustomization(i,{animatedFinish:u.target.value}),me("Animated finish applied!"),a()}),s.querySelectorAll("[data-fskin]").forEach(u=>u.addEventListener("click",async()=>{const h=$a.find(f=>f.id===u.getAttribute("data-fskin"));if(h){if(h.cost>0&&!N.isItemUnlocked("weapon_skin",h.id)){const f=await N.purchaseItem({type:"weapon_skin",id:h.id,name:h.name,rarity:h.rarity,cost:h.cost});if(!f.ok)return me(f.error||"Insufficient coins")}await N.saveWeaponCustomization(i,{skinId:h.id,primaryColor:h.body,energyColor:h.energy,animatedFinish:h.finish}),me(`${h.name} skin equipped!`),a()}})),s.querySelectorAll("[data-fatt]").forEach(u=>u.addEventListener("click",async()=>{const h=u.getAttribute("data-fatt"),f=!!l[h];if(!f){const p=N.getProfile();if(p.coins<180)return me("Need 180 coins to install attachment");await N.updateProfile({coins:p.coins-180})}await N.saveWeaponCustomization(i,{[h]:!f}),me(f?"Attachment removed":"3D Attachment installed!"),a()})),s.querySelectorAll("[data-dskin]").forEach(u=>u.addEventListener("click",async()=>{const h=Va.find(f=>f.id===u.getAttribute("data-dskin"));if(h){if(h.cost>0&&!N.isItemUnlocked("drone_skin",h.id)){const f=await N.purchaseItem({type:"drone_skin",id:h.id,name:h.name,rarity:h.rarity,cost:h.cost});if(!f.ok)return me(f.error||"Need more coins")}await N.updateProfile({drone_skin:h.id}),me(`Drone skin ${h.name} applied!`),a()}})),s.querySelectorAll("[data-askin]").forEach(u=>u.addEventListener("click",async()=>{const h=Ns.find(f=>f.id===u.getAttribute("data-askin"));if(h){if(h.cost>0&&!N.isItemUnlocked("skin",h.id)){const f=await N.purchaseItem({type:"skin",id:h.id,name:h.name,rarity:h.rarity,cost:h.cost});if(!f.ok)return me(f.error||"Need more coins")}await N.updateProfile({armor_skin:h.id}),me(`Armor skin ${h.name} applied!`),a()}}))};return a(),r}function $0(s,e){let t="featured";const i=()=>{const n=N.getProfile(),r=N.getState(),a=new Date().toISOString().slice(0,10),o=n.last_daily_claim_date===a;s.innerHTML=`
      <div class="screen">
        ${Gt("Armory Store & Economy")}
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
                ${bd.map(l=>`
                  <div class="card card-neon">
                    <div class="row-between"><b>${j(l.name)}</b>${di(l.rarity)}</div>
                    <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${j(l.description)}</div>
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
              `:t==="weapons"?$t.filter(l=>l.unlockCost>0).map(l=>{const c=N.isItemUnlocked(l.slot,l.id);return`
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;color:${is[l.rarity].color};">${j(l.name)} ${di(l.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${l.slot.toUpperCase()} • DMG ${l.damage} • ACC ${l.accuracyStat}% • Req LV ${l.unlockLevel}</div>
                        </div>
                        ${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="${l.slot}:${l.id}:${l.unlockCost}:${l.rarity}:${l.unlockLevel}:${j(l.name)}">${l.unlockCost}🪙</button>`}
                      </div>
                    `}).join(""):t==="tactical"?ii.filter(l=>l.unlockCost>0).map(l=>{const c=N.isItemUnlocked(l.kind,l.id);return`
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;">${l.icon} ${j(l.name)} ${di(l.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${j(l.description)}</div>
                        </div>
                        ${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="${l.kind}:${l.id}:${l.unlockCost}:${l.rarity}:1:${j(l.name)}">${l.unlockCost}🪙</button>`}
                      </div>
                    `}).join(""):t==="skins"?`
                ${$a.filter(l=>l.cost>0).map(l=>{const c=N.isItemUnlocked("weapon_skin",l.id);return`<div class="card row-between"><div><b style="color:${l.energy};">${j(l.name)}</b> (Weapon Skin) ${di(l.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="weapon_skin:${l.id}:${l.cost}:${l.rarity}:1:${j(l.name)}">${l.cost}🪙</button>`}</div>`}).join("")}
                ${Ns.filter(l=>l.cost>0).map(l=>{const c=N.isItemUnlocked("skin",l.id);return`<div class="card row-between"><div><b style="color:${l.color};">${j(l.name)}</b> (Armor Skin) ${di(l.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="skin:${l.id}:${l.cost}:${l.rarity}:1:${j(l.name)}">${l.cost}🪙</button>`}</div>`}).join("")}
                ${Va.filter(l=>l.cost>0).map(l=>{const c=N.isItemUnlocked("drone_skin",l.id);return`<div class="card row-between"><div><b style="color:${l.color};">${j(l.name)}</b> (Drone Cosmetic) ${di(l.rarity)}</div>${c?'<span class="pill pill-emerald">Owned</span>':`<button class="btn btn-gold btn-sm" data-st-buy="drone_skin:${l.id}:${l.cost}:${l.rarity}:1:${j(l.name)}">${l.cost}🪙</button>`}</div>`}).join("")}
              `:`
                <div class="card">
                  <div class="card-title">🧾 Transaction History</div>
                  ${r.transactions.length>0?r.transactions.map(l=>`<div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                              <div><b>${j(l.item_name)}</b><div style="font-size:10px;color:#94a3b8;">${new Date(l.created_at).toLocaleString()}</div></div>
                              <span style="color:${l.coins_earned>0?"#10b981":"#facc15"};font-weight:800;">${l.coins_earned>0?`+${l.coins_earned}`:`-${l.coins_spent}`}🪙</span>
                            </div>`).join(""):'<div class="empty-state">No store transactions yet.</div>'}
                </div>
              `}
          ${Kt()}
        </div>
        ${qt("store")}
      </div>
    `,Ft(s,e.navigate),s.querySelectorAll("[data-st]").forEach(l=>l.addEventListener("click",()=>{t=l.getAttribute("data-st"),i()})),s.querySelector("#btn-daily-claim")?.addEventListener("click",async()=>{const l=await N.claimDailyLoginReward();me(l.ok?`Claimed +${l.coins} Arena Coins!`:l.error||"Already claimed"),i()}),s.querySelectorAll("[data-buy-bundle]").forEach(l=>l.addEventListener("click",async()=>{if(!window.confirm("Confirm bundle purchase with your Arena Coins?"))return;const c=await N.purchaseBundle(l.getAttribute("data-buy-bundle")||"");me(c.ok?"Bundle unlocked & added to your Army!":c.error||"Purchase failed"),i()})),s.querySelectorAll("[data-st-buy]").forEach(l=>l.addEventListener("click",async()=>{const[c,d,u,h,f,p]=(l.getAttribute("data-st-buy")||"").split(":");if(!window.confirm(`Purchase ${p} for ${u} Arena Coins?`))return;const _=await N.purchaseItem({type:c,id:d,name:p,rarity:h,cost:Number(u),requiredLevel:Number(f)});me(_.ok?`Purchased ${p}!`:_.error||"Purchase failed"),i()}))};i()}function V0(s,e){const t=()=>{const i=N.getProfile(),n=N.getState(),r=Math.round(i.battle_pass_xp%450/450*100);s.innerHTML=`
      <div class="screen">
        ${Gt("Season 1 Battle Pass (FREE)")}
        <div class="scroll-body">
          <div class="hero-card">
            <div class="row-between"><span class="pill pill-emerald">100% FREE TRACK</span><span class="pill pill-gold">Tier ${i.battle_pass_tier} / 15</span></div>
            <h3 style="margin:6px 0 4px;">SEASON 1: CYBER VANGUARD</h3>
            <div class="bar-track" style="margin:8px 0 4px;"><div class="bar-fill bar-fill-gold" style="width:${r}%"></div></div>
            <div style="font-size:11px;color:#cbd5e1;">Pass XP: ${i.battle_pass_xp} • Next Tier at ${i.battle_pass_tier*450} XP</div>
          </div>

          <div class="card">
            <div class="card-title">🎁 Milestone Rewards (Unlock Onyx Pistol at Tier 7!)</div>
            ${Sd.map(a=>{const o=i.battle_pass_tier>=a.tier,l=n.claimedBattlePassTiers.includes(a.tier);return`
                <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                  <div>
                    <span class="pill" style="margin-right:6px;">T${a.tier}</span>
                    <b>${a.icon} ${j(a.title)}</b> ${di(a.rarity)}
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
                      <b>${j(a.title)}</b> <span style="font-size:10px;color:#94a3b8;">(${a.progress}/${a.target})</span>
                      <div style="font-size:11px;color:#94a3b8;">${j(a.description)}</div>
                    </div>
                    ${a.claimed?'<span class="pill pill-emerald">Done</span>':o?`<button class="btn btn-gold btn-sm" data-ch-claim="${a.id}">+${a.coinReward}🪙</button>`:`<span class="pill">+${a.xpReward} XP</span>`}
                  </div>
                `}).join("")}
          </div>
          ${Kt()}
        </div>
        ${qt("lobby")}
      </div>
    `,Ft(s,e.navigate),s.querySelectorAll("[data-bp-claim]").forEach(a=>a.addEventListener("click",async()=>{const o=await N.claimBattlePassTier(Number(a.getAttribute("data-bp-claim")));me(o.ok?o.message||"Claimed!":o.error||"Locked"),t()})),s.querySelectorAll("[data-ch-claim]").forEach(a=>a.addEventListener("click",()=>{const o=N.claimChallenge(a.getAttribute("data-ch-claim")||"");me(o.ok?"Challenge reward claimed!":o.error||""),t()}))};t()}function G0(s,e,t){const i=N.getSettings(),n=N.getActiveLoadout(),r=ii.find(d=>d.id===n.tactical)||ii[3],a=ii.find(d=>d.id===n.grenade)||ii[0];s.innerHTML=`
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
            <div style="font-size:11px;font-weight:900;color:#00f0ff;" id="hud-obj">${j(e.title)}</div>
            <div class="row">
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-cal" style="min-height:26px;padding:2px 8px;font-size:10px;">🧭 Calibrate AR</button>
              <span class="pill" id="hud-timer">03:00</span>
              <button class="btn btn-sm btn-danger hud-interactive" id="hud-exit" style="min-height:26px;padding:2px 8px;font-size:10px;">EXIT</button>
            </div>
          </div>

          <div class="row-between" style="font-size:10px;padding:0 4px;">
            <span class="pill" id="hud-ar-mode">3D AR Initializing...</span>
            <span class="pill pill-gold" id="hud-cover">Scanning Room...</span>
            <span class="pill" id="hud-net">60 FPS</span>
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

          <div id="hud-killfeed" style="font-size:11px;color:#e2e8f0;text-shadow:0 1px 4px #000;padding:0 4px;"></div>
        </div>

        <div class="hud-bottom">
          <div id="hud-effects" class="row wrap" style="justify-content:center;"></div>
          <div class="hud-pill-bar">
            <div style="flex:1;">
              <div class="row-between" style="font-size:11px;margin-bottom:3px;">
                <span>❤️ HP <b id="hud-hp">100</b></span>
                <span>🛡️ SHD <b id="hud-shd">60</b></span>
                <span>🎯 <b id="hud-acc">100%</b> • K:<b id="hud-kills">0</b></span>
              </div>
              <div class="bar-track" style="height:6px;margin-bottom:3px;"><div class="bar-fill bar-fill-hp" id="hud-hp-bar" style="width:100%"></div></div>
              <div class="bar-track" style="height:5px;"><div class="bar-fill" id="hud-shd-bar" style="width:100%"></div></div>
            </div>
          </div>

          <div class="hud-controls ${i.leftHanded?"left-handed":""}">
            <div class="hud-interactive" style="display:flex;flex-direction:column;gap:6px;">
              <div class="row">
                <button class="ability-btn" data-ab="${r.id}" title="${j(r.name)}">
                  <span>${r.icon}</span>
                  <span style="font-size:9px;color:#00f0ff;" id="ab-ch-${r.id}">x${r.maxChargesPerMatch}</span>
                  <span class="ability-cd" id="ab-cd-${r.id}" style="display:none;">0</span>
                </button>
                <button class="ability-btn" data-ab="${a.id}" title="${j(a.name)}">
                  <span>${a.icon}</span>
                  <span style="font-size:9px;color:#facc15;" id="ab-ch-${a.id}">x${a.maxChargesPerMatch}</span>
                  <span class="ability-cd" id="ab-cd-${a.id}" style="display:none;">0</span>
                </button>
              </div>
              <div class="row">
                <button class="btn btn-sm btn-ghost" id="hud-swap">🔄 SWAP</button>
                <button class="btn btn-sm btn-gold" id="hud-reload">🔋 RELOAD</button>
              </div>
              <div style="font-size:11px;font-weight:800;color:#00f0ff;text-shadow:0 1px 4px #000;" id="hud-ammo">30 / 30</div>
            </div>

            ${e.spectator?'<div class="pill pill-gold hud-interactive" style="padding:10px 14px;">👁️ SPECTATOR</div>':'<button class="fire-btn hud-interactive" id="hud-fire">FIRE</button>'}
          </div>
        </div>
      </div>
    </div>
  `;const o=s.querySelector("#ar-canvas"),l=new B0(o,e,d=>{const u=Math.floor(d.timeRemainingSec/60),h=String(d.timeRemainingSec%60).padStart(2,"0"),f=(T,A)=>{const C=s.querySelector(`#${T}`);C&&(C.textContent=A)};f("hud-obj",d.objectiveBanner),f("hud-timer",`${u}:${h}`),f("hud-ar-mode",d.arModeLabel),f("hud-cover",d.coverStatus),f("hud-net",`${d.fps} FPS${d.pingMs>0?` • ${d.pingMs}ms`:""}`),f("hud-hp",`${d.hp}/${d.maxHp}`),f("hud-shd",`${d.shield}/${d.maxShield}`),f("hud-acc",`${d.accuracy}%`),f("hud-kills",String(d.kills)),f("hud-ammo",d.reloading?`${d.weaponName} • RELOAD ${Math.round(d.reloadProgress*100)}%`:`${d.weaponName} • ${d.ammo}/${d.maxAmmo}`);const p=s.querySelector("#hud-hp-bar");p&&(p.style.width=`${Math.round(d.hp/Math.max(1,d.maxHp)*100)}%`);const _=s.querySelector("#hud-shd-bar");_&&(_.style.width=`${Math.round(d.shield/Math.max(1,d.maxShield)*100)}%`);const g=s.querySelector("#hud-hitx");g&&g.setAttribute("opacity",d.hitMarker==="none"?"0":"1");const m=s.querySelector("#hud-vignette");m&&(m.style.boxShadow=d.damageFlash?"inset 0 0 65px rgba(255,46,99,0.75)":"none",m.style.background=d.flashbangActive?"rgba(255,255,255,0.45)":"transparent");const M=s.querySelector("#hud-boss-bar");if(M)if(d.bossName){M.style.display="flex",f("hud-boss-name",`👑 ${d.bossName}`),f("hud-boss-phase",`PHASE ${d.bossPhase||1}/3`);const T=s.querySelector("#hud-boss-hp");T&&(T.style.width=`${d.bossHpPct??0}%`);const A=s.querySelector("#hud-boss-shd");A&&(A.style.width=`${d.bossShieldPct??0}%`)}else M.style.display="none";const S=s.querySelector("#hud-killfeed");S&&(S.innerHTML=d.killFeed.map(T=>`<div>${j(T)}</div>`).join(""));const v=s.querySelector("#hud-effects");v&&(v.innerHTML=d.activeEffects.map(T=>`<span class="pill">${j(T)}</span>`).join(""));for(const T of[r.id,a.id]){const A=s.querySelector(`#ab-cd-${T}`),C=d.abilityCooldowns[T]||0;A&&(A.style.display=C>0?"flex":"none",A.textContent=`${C}s`),f(`ab-ch-${T}`,`x${d.abilityCharges[T]??0}`)}},t);l.start();const c=s.querySelector("#hud-fire");return c?.addEventListener("pointerdown",d=>{d.preventDefault(),l.setFiringHeld(!0)}),c?.addEventListener("pointerup",()=>l.setFiringHeld(!1)),c?.addEventListener("pointercancel",()=>l.setFiringHeld(!1)),c?.addEventListener("pointerleave",()=>l.setFiringHeld(!1)),s.querySelector("#hud-reload")?.addEventListener("click",()=>l.triggerReload()),s.querySelector("#hud-swap")?.addEventListener("click",()=>l.swapWeapon()),s.querySelector("#hud-cal")?.addEventListener("click",()=>{l.calibrateRoom(),me("AR Horizon Calibrated!")}),s.querySelector("#hud-exit")?.addEventListener("click",()=>l.finishEarly()),s.querySelectorAll("[data-ab]").forEach(d=>d.addEventListener("click",()=>l.triggerAbility(d.getAttribute("data-ab")))),l}class q0{constructor(e,t){F(this,"renderer");F(this,"scene");F(this,"camera");F(this,"characterGroup");F(this,"patrolDrones",[]);F(this,"holoRing1");F(this,"holoRing2");F(this,"particles");F(this,"rafId",0);F(this,"running",!1);F(this,"userRotY",0);F(this,"dragging",!1);F(this,"lastX",0);F(this,"canvas");F(this,"resize",()=>{const e=this.canvas.getBoundingClientRect(),t=Math.max(120,e.width),i=Math.max(120,e.height);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()});F(this,"onDown",e=>{this.dragging=!0,this.lastX=e.clientX});F(this,"onMove",e=>{this.dragging&&(this.userRotY+=(e.clientX-this.lastX)*.012,this.lastX=e.clientX)});F(this,"onUp",()=>{this.dragging=!1});F(this,"animate",e=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.animate);const t=e*.001;this.characterGroup.rotation.y=this.userRotY+Math.sin(t*.65)*.25,this.characterGroup.position.y=.02+Math.sin(t*2.1)*.02,this.holoRing1.rotation.z=t*.5,this.holoRing2.rotation.z=-t*.35,this.particles.rotation.y=t*.06;for(const i of this.patrolDrones)i.angle+=.008*i.speed,i.group.position.set(Math.cos(i.angle)*i.radius,i.height+Math.sin(t*2+i.angle)*.12,Math.sin(i.angle)*i.radius-1.2),i.group.lookAt(0,1.3,0);this.renderer.render(this.scene,this.camera)});this.canvas=e,this.renderer=new ol({canvas:e,alpha:!0,antialias:t.graphics!=="low",powerPreference:"high-performance"}),this.renderer.setPixelRatio(t.graphics==="low"?1:Math.min(window.devicePixelRatio||1,1.75)),this.renderer.toneMapping=Fr,this.renderer.toneMappingExposure=1.25,this.scene=new Qo,this.scene.fog=new Zo(330264,.085),this.camera=new Ut(44,1,.1,60),this.camera.position.set(0,1.55,4.15),this.camera.lookAt(0,1.05,0),this.scene.add(new rl(5207208,.85));const i=new hs(61695,2.2);i.position.set(3,5,4),this.scene.add(i);const n=new hs(16723555,1.5);n.position.set(-4,3,-3),this.scene.add(n);const r=new sl(65493,2.2,8);r.position.set(0,.35,.5),this.scene.add(r);const a=new Io(18,28,61695,1189445);a.position.y=0,this.scene.add(a);const o=new Nt({color:792622,metalness:.85,roughness:.25}),l=new xe(new mi(1.05,1.25,.12,24),o);l.position.y=-.05,this.scene.add(l);const c=new Ui({color:61695,transparent:!0,opacity:.65});this.holoRing1=new xe(new Zi(1.18,.018,8,48),c),this.holoRing1.rotation.x=Math.PI/2,this.holoRing1.position.y=.04,this.scene.add(this.holoRing1);const d=new Ui({color:16436245,transparent:!0,opacity:.35});this.holoRing2=new xe(new Zi(1.52,.012,8,48),d),this.holoRing2.rotation.x=Math.PI/2,this.holoRing2.position.y=.06,this.scene.add(this.holoRing2);const u=new Nt({color:791590,metalness:.75,roughness:.35}),h=new Ui({color:61695});for(const M of[-3.4,-1.9,1.9,3.4]){const S=new xe(new rt(.42,4.8,.5),u);S.position.set(M,2.2,-3.8);const v=new xe(new rt(.06,3.6,.52),h);v.position.set(M,2.2,-3.79),this.scene.add(S,v)}this.characterGroup=F0(t.characterId,t.armorColor,t.weaponId),this.characterGroup.position.set(0,.02,0),this.scene.add(this.characterGroup);const f=[{type:"scout_drone",color:"#00f0ff",radius:2.6,height:2.15,speed:.55,angle:.4},{type:"striker_drone",color:"#ff2e63",radius:3.3,height:2.55,speed:-.4,angle:2.8}];for(const M of f){const{group:S}=Rs(M.type,M.color,!1);S.scale.setScalar(.45),this.scene.add(S),this.patrolDrones.push({group:S,angle:M.angle,radius:M.radius,height:M.height,speed:M.speed})}const p=t.graphics==="low"?60:140,_=new Float32Array(p*3);for(let M=0;M<p;M++)_[M*3]=(Math.random()-.5)*8,_[M*3+1]=Math.random()*4,_[M*3+2]=(Math.random()-.5)*6;const g=new Lt;g.setAttribute("position",new pi(_,3));const m=new Xd({color:61695,size:.035,transparent:!0,opacity:.6});this.particles=new Gp(g,m),this.scene.add(this.particles),this.resize(),window.addEventListener("resize",this.resize),this.canvas.addEventListener("pointerdown",this.onDown),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp),this.running=!0,this.animate(0)}dispose(){this.running=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.resize),this.canvas.removeEventListener("pointerdown",this.onDown),window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),this.renderer.dispose()}}function W0(s,e){let t="login";const i=()=>{s.innerHTML=`
      <div class="screen">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="hero-card" style="text-align:center;">
            <div style="font-size:38px;margin-bottom:4px;">⚡🛸🎯</div>
            <h1 style="margin:0;font-size:24px;letter-spacing:1.4px;color:#00f0ff;">MOBEEN STRIKE AR</h1>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">3D Augmented Reality Military Laser-Tag Arena</div>
            <div style="margin-top:8px;">
              <span class="pill pill-emerald">☁️ Cloud Auth Live (Google + Email)</span>
            </div>
            <div class="brand-footer" style="padding-bottom:0;margin-top:6px;">${Vo}</div>
          </div>

          <div class="card card-neon">
            <button id="btn-google" class="btn btn-google btn-block" style="margin-bottom:10px;">
              <span>🔵</span> Continue with Google / Gmail
            </button>
            <button id="btn-guest" class="btn btn-emerald btn-block" style="margin-bottom:12px;">
              <span>🕶️</span> Play Offline Guest Mode (Zero Internet Needed)
            </button>
            <div style="font-size:11px;color:#94a3b8;text-align:center;margin-bottom:12px;">
              Offline Guest progress (Coins, XP, Viper/Gaper/Onyx unlocks & Missions) automatically merges when you link Google or Email later.
            </div>

            <div class="tabs">
              <button class="tab ${t==="login"?"active":""}" data-at="login">Email Login</button>
              <button class="tab ${t==="signup"?"active":""}" data-at="signup">Create Account</button>
              <button class="tab ${t==="forgot"?"active":""}" data-at="forgot">Password Reset</button>
            </div>

            ${t==="login"?`<form id="form-login">
                    <div class="field"><label>Email</label><input class="input" type="email" id="l-email" required placeholder="commander@gmail.com" /></div>
                    <div class="field"><label>Password</label><input class="input" type="password" id="l-pass" required placeholder="••••••••" /></div>
                    <button type="submit" class="btn btn-primary btn-block">Sign In</button>
                  </form>`:t==="signup"?`<form id="form-signup">
                    <div class="field"><label>Callsign / Username</label><input class="input" id="s-user" required minlength="3" maxlength="20" placeholder="SardarMobeen" /></div>
                    <div class="field"><label>Email</label><input class="input" type="email" id="s-email" required placeholder="commander@gmail.com" /></div>
                    <div class="field"><label>Password (6+ chars)</label><input class="input" type="password" id="s-pass" required minlength="6" placeholder="••••••••" /></div>
                    <button type="submit" class="btn btn-primary btn-block">Create Permanent Account</button>
                  </form>`:`<form id="form-forgot">
                    <div class="field"><label>Registered Email</label><input class="input" type="email" id="f-email" required placeholder="commander@gmail.com" /></div>
                    <button type="submit" class="btn btn-gold btn-block">Send Reset Email</button>
                  </form>`}
          </div>

          <div class="card">
            <div class="card-title">🛡️ Safe Play & Privacy</div>
            <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
              Stand comfortably in a clear room. Your rear camera feed remains 100% on-device for 3D AR gameplay and is never recorded or uploaded.
            </div>
          </div>
        </div>
      </div>
    `,s.querySelectorAll("[data-at]").forEach(n=>{n.addEventListener("click",()=>{t=n.getAttribute("data-at"),i()})}),s.querySelector("#btn-google")?.addEventListener("click",async()=>{const n=await N.signInWithGoogle();me(n.ok?n.message||"Launching Google Sign-In...":n.error||"Google sign-in error")}),s.querySelector("#btn-guest")?.addEventListener("click",async()=>{const n=await N.signInGuest();me(n.message||"Entered Offline Guest Mode!"),e.navigate("lobby")}),s.querySelector("#form-login")?.addEventListener("submit",async n=>{n.preventDefault();const r=await N.signInEmail(s.querySelector("#l-email").value,s.querySelector("#l-pass").value);r.ok?(me("Signed in successfully!"),e.navigate("lobby")):me(r.error||"Invalid email or password")}),s.querySelector("#form-signup")?.addEventListener("submit",async n=>{n.preventDefault();const r=await N.signUpEmail(s.querySelector("#s-email").value,s.querySelector("#s-pass").value,s.querySelector("#s-user").value);me(r.ok?r.message||"Account created!":r.error||"Sign up failed"),r.ok&&N.getProfile()&&e.navigate("lobby")}),s.querySelector("#form-forgot")?.addEventListener("submit",async n=>{n.preventDefault();const r=await N.resetPassword(s.querySelector("#f-email").value);me(r.ok?r.message||"Reset email sent!":r.error||"Reset failed")})};i()}function ed(s,e){const t=N.getProfile(),i=N.getState(),n=N.getSettings(),r=N.getActiveLoadout(),a=Ns.find(_=>_.id===t.armor_skin)||Ns[0],o=Math.pow(t.level,2)*180,l=Math.min(100,Math.round(t.xp/Math.max(1,o)*100)),c=i.notifications.filter(_=>!_.is_read).length,d=i.friends.filter(_=>_.status==="accepted"&&_.online_status==="online").length,u=new Date().toISOString().slice(0,10),h=t.last_daily_claim_date!==u;s.innerHTML=`
    <div class="screen" style="position:relative;">
      <!-- Fullscreen Live Animated Three.js 3D Military Base + Drones + Character -->
      <canvas id="lobby-3d-canvas" style="position:absolute;inset:0;width:100%;height:100%;z-index:0;"></canvas>

      <div style="position:relative;z-index:2;display:flex;flex-direction:column;height:100%;pointer-events:none;">
        <!-- Top Military Command HUD Bar -->
        <div class="top-bar" style="pointer-events:auto;background:rgba(5,10,24,0.82);">
          <div class="row" data-nav="profile" style="cursor:pointer;">
            <div style="width:40px;height:40px;border-radius:10px;border:1.5px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:20px;">
              ${cl(t.avatar_id)}
            </div>
            <div>
              <div style="font-weight:900;font-size:13px;letter-spacing:0.4px;">
                ${t.squad_tag?`<span style="color:#facc15;">[${j(t.squad_tag)}]</span> `:""}${j(t.display_name)}
              </div>
              <div style="font-size:10px;color:#00f0ff;">${j(t.rank_tier)} • LV ${t.level} • ${j(t.player_code)}</div>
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

        <!-- XP & Status Strip -->
        <div style="padding:6px 12px;pointer-events:auto;background:linear-gradient(180deg,rgba(5,10,24,0.75),transparent);">
          <div class="bar-track" style="height:5px;margin-bottom:4px;"><div class="bar-fill" style="width:${l}%"></div></div>
          <div class="row-between" style="font-size:10px;color:#cbd5e1;">
            <span>XP ${t.xp}/${o} • Season Pass Tier ${t.battle_pass_tier}/15</span>
            <span style="color:#00f0ff;font-weight:700;">${Vo}</span>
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
            <button class="btn btn-primary" data-nav="play" style="flex:1.35;min-height:50px;font-size:15px;">⚡ PLAY MODES</button>
          </div>
          <div class="grid-3">
            <button class="btn btn-sm btn-ghost" data-nav="army">🔫 Army</button>
            <button class="btn btn-sm btn-ghost" data-nav="factory">🏭 Factory</button>
            <button class="btn btn-sm btn-gold" data-nav="store">🛒 Store</button>
          </div>
        </div>
      </div>

      ${qt("lobby")}
    </div>
  `,Ft(s,e.navigate);const f=s.querySelector("#lobby-3d-canvas");let p=null;try{p=new q0(f,{characterId:t.character_id,armorColor:a.color,weaponId:r.primary,graphics:n.graphics})}catch{}return s.querySelector("#btn-instant-solo")?.addEventListener("click",()=>{e.launchMatch({mode:"solo",title:"SOLO 3D AR DRONE BATTLE"})}),s.querySelector("#btn-lobby-daily")?.addEventListener("click",async()=>{const _=await N.claimDailyLoginReward();me(_.ok?`Claimed +${_.coins} Daily Login Coins!`:_.error||"Already claimed"),e.refresh()}),()=>p?.dispose()}function j0(s,e){let t="solo",i=[],n=null;const r=Ve.onLanRooms(o=>{i=o,a()}),a=()=>{const o=St.getRoom(),l=N.getProfile(),c=N.getState();if(o){const d=o.participants.find(p=>p.user_id===l.id),u=o.host_id===l.id||o.transport==="local_bots",h=St.getChat(),f=c.friends.filter(p=>p.status==="accepted");s.innerHTML=`
        <div class="screen">
          ${Gt(`Match Lobby • ${o.room_code}`)}
          <div class="scroll-body">
            <div class="card card-neon">
              <div class="row-between">
                <div>
                  <div style="font-weight:900;font-size:16px;color:#00f0ff;">${j(o.room_name)}</div>
                  <div style="font-size:11px;color:#cbd5e1;">Mode: <b>${j(o.game_mode.toUpperCase())}</b> • ${j(o.transport.replace(/_/g," "))}</div>
                </div>
                <div style="text-align:right;">
                  <div class="pill pill-gold">CODE: ${j(o.room_code)}</div>
                  <div style="font-size:10px;color:#34d399;margin-top:4px;">Ping ${St.getPingMs()}ms • ${j(St.getConnectionState())}</div>
                </div>
              </div>
              ${o.lan_ip?`<div style="margin-top:8px;font-size:12px;color:#facc15;">📶 Wi-Fi/Hotspot IP: <b>${j(o.lan_ip)}:${o.lan_port}</b></div>`:""}
              <div class="row wrap" style="margin-top:10px;">
                <button id="btn-ready" class="btn btn-sm ${d?.is_ready?"btn-emerald":"btn-gold"}">${d?.is_ready?"✓ READY":"Mark Ready"}</button>
                <button class="btn btn-sm btn-ghost" data-team="alpha">Team Alpha</button>
                <button class="btn btn-sm btn-ghost" data-team="omega">Team Omega</button>
                <button class="btn btn-sm btn-ghost" data-team="spectator">👁️ Spectate</button>
                <button id="btn-leave-room" class="btn btn-sm btn-danger">Leave</button>
              </div>
            </div>

            <div class="card">
              <div class="card-title">Connected Players (${o.participants.length} / ${o.max_players})</div>
              ${o.participants.map(p=>`
                  <div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div><span class="status-dot dot-online"></span> <b style="margin-left:4px;">${j(p.username)}</b> <span style="font-size:11px;color:#94a3b8;">(${j(p.player_code)})</span></div>
                    <div class="row">
                      <span class="pill ${p.team==="alpha"?"pill-emerald":p.team==="omega"?"pill-magenta":"pill-gold"}">${j(p.team.toUpperCase())}</span>
                      <span class="pill">${p.is_ready?"READY":"WAIT"}</span>
                    </div>
                  </div>
                `).join("")}
            </div>

            ${f.length>0?`<div class="card"><div class="card-title">Invite Friends</div><div class="row wrap">${f.map(p=>`<button class="btn btn-sm btn-ghost" data-inv="${p.user_id}">➕ ${j(p.username)}</button>`).join("")}</div></div>`:""}

            <div class="card">
              <div class="card-title">💬 Safe Match Lobby Chat</div>
              <div class="chat-box">${h.map(p=>`<div><b style="color:#00f0ff;">${j(p.sender_name)}:</b> ${j(p.body)}</div>`).join("")}</div>
              <form id="form-lchat" class="row">
                <input class="input" id="lchat-in" placeholder="Type message..." style="flex:1;min-height:36px;" maxlength="180" />
                <button type="submit" class="btn btn-primary btn-sm">Send</button>
              </form>
            </div>

            ${n!==null?`<div class="hero-card" style="text-align:center;font-size:26px;font-weight:900;color:#facc15;">DEPLOYING IN ${n}...</div>`:u?'<button id="btn-start-mp" class="btn btn-primary btn-block">⚡ LAUNCH 3D AR MATCH</button>':'<div class="card" style="text-align:center;color:#94a3b8;">Waiting for match host to deploy...</div>'}
          </div>
          ${qt("play")}
        </div>
      `,Ft(s,p=>{r(),e.navigate(p)}),s.querySelector("#btn-ready")?.addEventListener("click",()=>{St.toggleReady(),a()}),s.querySelectorAll("[data-team]").forEach(p=>p.addEventListener("click",()=>{St.switchTeam(p.getAttribute("data-team")),a()})),s.querySelectorAll("[data-inv]").forEach(p=>p.addEventListener("click",async()=>{const _=await N.sendRoomInvite(o.id,p.getAttribute("data-inv")||"");me(_.ok?"Invite sent!":_.error||"Error")})),s.querySelector("#form-lchat")?.addEventListener("submit",p=>{p.preventDefault();const _=s.querySelector("#lchat-in");_.value.trim()&&(St.sendChatMessage(_.value),_.value="",a())}),s.querySelector("#btn-leave-room")?.addEventListener("click",async()=>{await St.leaveRoom(),a()}),s.querySelector("#btn-start-mp")?.addEventListener("click",()=>{n=3,a();const p=window.setInterval(()=>{if(n===null)return clearInterval(p);n-=1,n<=0?(clearInterval(p),n=null,r(),e.launchMatch({mode:o.game_mode,title:`${o.room_name} (${o.room_code})`,isRanked:o.game_mode==="ranked",room:o,spectator:d?.team==="spectator",customRules:o.custom_rules})):a()},700)});return}s.innerHTML=`
      <div class="screen">
        ${Gt("Select Combat Mode")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="solo"?"active":""}" data-pt="solo">SOLO AR</button>
            <button class="tab ${t==="ffa"?"active":""}" data-pt="ffa">FREE FOR ALL</button>
            <button class="tab ${t==="teams"?"active":""}" data-pt="teams">TEAMS</button>
            <button class="tab ${t==="missions"?"active":""}" data-pt="missions">MISSIONS & EVENTS</button>
          </div>

          ${t==="solo"?`
              <div class="hero-card">
                <div class="row-between"><span class="pill pill-emerald">📷 Real Camera 3D AR</span><span class="pill pill-gold">Offline & Online</span></div>
                <h3 style="margin:8px 0 4px;">SOLO 3D AR OPERATION</h3>
                <div style="font-size:12px;color:#cbd5e1;margin-bottom:12px;">
                  Activate your rear phone camera immediately. Battle realistic 3D Scout, Striker, Heavy Shield, EMP, Stealth & Boss drones right inside your real room.
                </div>
                <button id="btn-solo-go" class="btn btn-primary btn-block">⚡ LAUNCH SOLO 3D AR</button>
              </div>

              <div class="grid-2" style="margin-bottom:12px;">
                <button class="mode-tile" id="btn-survival-go">
                  <span class="mode-tile-icon">🛸</span>
                  <span class="mode-tile-title">Drone Survival</span>
                  <span class="mode-tile-sub">Endless 3D waves + Boss every 4th</span>
                </button>
                <button class="mode-tile" id="btn-training-go">
                  <span class="mode-tile-icon">🎯</span>
                  <span class="mode-tile-title">Training Ground</span>
                  <span class="mode-tile-sub">3D targets, bots & AR calibration</span>
                </button>
                <button class="mode-tile" id="btn-daily-go">
                  <span class="mode-tile-icon">📅</span>
                  <span class="mode-tile-title">Daily Challenge</span>
                  <span class="mode-tile-sub">Bonus XP & Coins objective</span>
                </button>
                <button class="mode-tile" id="btn-event-go">
                  <span class="mode-tile-icon">🌟</span>
                  <span class="mode-tile-title">Special Event</span>
                  <span class="mode-tile-sub">Season 1 Cyber Vanguard Raid</span>
                </button>
              </div>

              <div class="card">
                <div class="card-title">👑 BOSS HUNT — 3D Multi-Phase Encounters</div>
                ${Object.values(Ga).map(d=>`
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <div style="font-weight:800;color:${d.color};">${j(d.name)}</div>
                      <div style="font-size:11px;color:#94a3b8;">${j(d.subtitle)} • +${d.xpReward} XP • +${d.coinReward}🪙</div>
                    </div>
                    <button class="btn btn-danger btn-sm" data-boss="${d.id}">Hunt</button>
                  </div>
                `).join("")}
              </div>
            `:t==="ffa"?`
              <div class="card card-neon">
                <div class="card-title">⚔️ Create Free For All Match (4–8 Players)</div>
                <form id="form-ffa">
                  <div class="field"><label>Match Name</label><input class="input" id="ffa-name" value="${j(l.username)}'s FFA Arena" /></div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Network</label>
                      <select class="select" id="ffa-net">
                        <option value="supabase_realtime">Online Cloud (Match Code)</option>
                        <option value="lan_wifi">Local Wi-Fi / Hotspot LAN</option>
                        <option value="local_bots">Instant Skirmish (AI Bots)</option>
                      </select>
                    </div>
                    <div class="field"><label>Max Players</label><select class="select" id="ffa-max"><option value="4">4 Players</option><option value="6">6 Players</option><option value="8">8 Players</option></select></div>
                  </div>
                  <div class="field"><label>Optional Password</label><input class="input" type="password" id="ffa-pass" placeholder="Leave empty for Match Code only" /></div>
                  <button type="submit" class="btn btn-primary btn-block">🚀 Create FFA & Generate Match Code</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title">🔑 Join Match by Code</div>
                <form id="form-join-code" class="row">
                  <input class="input" id="j-code" placeholder="Enter 6-char code" style="flex:1.4;" required />
                  <input class="input" id="j-pass" type="password" placeholder="Pass (opt)" style="flex:1;" />
                  <button type="submit" class="btn btn-emerald btn-sm">Join</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title"><span>📶 Wi-Fi / Hotspot LAN Discovery</span><button id="btn-lan-scan" class="btn btn-sm btn-ghost">Scan</button></div>
                <div style="font-size:11px;color:#94a3b8;margin-bottom:6px;">Your IP: <b>${j(Ve.getLocalIp())}</b></div>
                ${i.map(d=>`<div class="row-between" style="padding:5px 0;"><span>📡 ${j(d.serviceName)} (${j(d.ip)}:${d.port})</span><button class="btn btn-sm btn-emerald" data-jlan="${d.ip}:${d.port}:${d.serviceName}">Join</button></div>`).join("")}
                <form id="form-lan-join" class="row" style="margin-top:6px;">
                  <input class="input" id="lj-ip" placeholder="Host IP" style="flex:2;min-height:36px;" />
                  <input class="input" id="lj-port" type="number" placeholder="Port" style="flex:1;min-height:36px;" />
                  <button type="submit" class="btn btn-gold btn-sm">Connect</button>
                </form>
              </div>
            `:t==="teams"?`
              <div class="card card-neon">
                <div class="card-title">🛡️ Create Team Battle (2v2 / 4v4 / 6v6 / Ranked / Casual)</div>
                <form id="form-teams">
                  <div class="field"><label>Match Name</label><input class="input" id="tm-name" value="${j(l.squad_name||l.username+" Squad")} Battle" /></div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Team Size / Queue</label>
                      <select class="select" id="tm-mode">
                        <option value="2v2">2v2 Tactical</option>
                        <option value="4v4">4v4 Squad War</option>
                        <option value="6v6">6v6 Full Arena</option>
                        <option value="ranked">Ranked Competitive</option>
                        <option value="casual">Casual Team Match</option>
                        <option value="private_friends">Private Friends Match</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Connection</label>
                      <select class="select" id="tm-net">
                        <option value="supabase_realtime">Online Cloud (Supabase)</option>
                        <option value="lan_wifi">Local Wi-Fi / Hotspot LAN</option>
                        <option value="local_bots">Instant Team vs AI</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary btn-block">⚔️ Create Team Room</button>
                </form>
              </div>
              <div class="card">
                <div class="card-title">🤝 Manage Your Squad</div>
                <div class="row-between">
                  <div>Current Squad: <b>${j(l.squad_name||"None")}</b></div>
                  <button class="btn btn-sm btn-ghost" data-nav="squads">Open Squads</button>
                </div>
              </div>
            `:`
              ${Hl.map(d=>{const u=c.missions[d.id],h=l.level>=d.requiredLevel,f=u?.stars||0;return`
                  <div class="card ${u?.completed?"card-neon":""}">
                    <div class="row-between">
                      <div style="font-weight:800;">${j(d.title)}</div>
                      <span class="pill ${d.difficulty==="Boss"?"pill-magenta":""}">${j(d.difficulty)}</span>
                    </div>
                    <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${j(d.description)}</div>
                    <div class="row-between" style="margin-top:6px;">
                      <span>${"⭐".repeat(f)}${"☆".repeat(3-f)} <span style="font-size:11px;color:#facc15;">+${d.xpReward} XP • +${d.coinReward}🪙</span></span>
                      <button class="btn btn-sm ${h?"btn-primary":"btn-ghost"}" data-mis="${d.id}" ${h?"":"disabled"}>${h?"▶ Play":`🔒 LV ${d.requiredLevel}`}</button>
                    </div>
                  </div>
                `}).join("")}
            `}
          ${Kt()}
        </div>
        ${qt("play")}
      </div>
    `,Ft(s,d=>{r(),e.navigate(d)}),s.querySelectorAll("[data-pt]").forEach(d=>d.addEventListener("click",()=>{t=d.getAttribute("data-pt"),a()})),s.querySelector("#btn-solo-go")?.addEventListener("click",()=>{r(),e.launchMatch({mode:"solo",title:"SOLO 3D AR DRONE BATTLE"})}),s.querySelector("#btn-survival-go")?.addEventListener("click",()=>{r(),e.launchMatch({mode:"drone_survival",title:"3D DRONE SURVIVAL"})}),s.querySelector("#btn-training-go")?.addEventListener("click",()=>{r(),e.launchMatch({mode:"training_ground",title:"3D AR TRAINING GROUND",practiceBots:!0})}),s.querySelector("#btn-daily-go")?.addEventListener("click",()=>{r(),e.launchMatch({mode:"daily_challenge",title:"DAILY AR CHALLENGE"})}),s.querySelector("#btn-event-go")?.addEventListener("click",()=>{r(),e.launchMatch({mode:"special_event",title:"SEASON 1: CYBER VANGUARD EVENT",bossId:"omega_sentinel"})}),s.querySelectorAll("[data-boss]").forEach(d=>d.addEventListener("click",()=>{const u=d.getAttribute("data-boss");r(),e.launchMatch({mode:"boss_hunt",title:`BOSS HUNT: ${Ga[u].name}`,bossId:u})})),s.querySelectorAll("[data-mis]").forEach(d=>d.addEventListener("click",()=>{const u=Hl.find(h=>h.id===d.getAttribute("data-mis"));u&&(r(),e.launchMatch({mode:"mission",title:u.title,mission:u,bossId:u.bossId}))})),s.querySelector("#form-ffa")?.addEventListener("submit",async d=>{d.preventDefault();const u=await St.createRoom({roomName:s.querySelector("#ffa-name").value,gameMode:"ffa",isPrivate:!0,password:s.querySelector("#ffa-pass").value,maxPlayers:Number(s.querySelector("#ffa-max").value)||4,allowSpectators:!0,transport:s.querySelector("#ffa-net").value,customRules:{scoreLimit:15,timeLimitSec:180,friendlyFire:!1,abilitiesEnabled:!0}});me(u.ok?`FFA Match Code ${u.room?.room_code} created!`:u.error||"Error"),a()}),s.querySelector("#form-teams")?.addEventListener("submit",async d=>{d.preventDefault();const u=s.querySelector("#tm-mode").value,h=u==="6v6"?12:u==="4v4"?8:4,f=await St.createRoom({roomName:s.querySelector("#tm-name").value,gameMode:u,isPrivate:u==="private_friends",maxPlayers:h,allowSpectators:!0,transport:s.querySelector("#tm-net").value,customRules:{scoreLimit:20,timeLimitSec:210,friendlyFire:!1,abilitiesEnabled:!0}});me(f.ok?`Team Room ${f.room?.room_code} created!`:f.error||"Error"),a()}),s.querySelector("#form-join-code")?.addEventListener("submit",async d=>{d.preventDefault();const u=await St.joinRoomByCode(s.querySelector("#j-code").value,s.querySelector("#j-pass").value);me(u.ok?"Joined match!":u.error||"Join failed"),a()}),s.querySelector("#btn-lan-scan")?.addEventListener("click",()=>{Ve.startLanDiscovery(),me("Scanning Wi-Fi LAN...")}),s.querySelectorAll("[data-jlan]").forEach(d=>d.addEventListener("click",()=>{const[u,h,f]=(d.getAttribute("data-jlan")||"").split(":"),p=St.joinLanRoom(u,Number(h),f);me(p.ok?"Connected to LAN!":p.error||"Failed"),a()})),s.querySelector("#form-lan-join")?.addEventListener("submit",d=>{d.preventDefault();const u=St.joinLanRoom(s.querySelector("#lj-ip").value,Number(s.querySelector("#lj-port").value),"LAN");me(u.ok?"Connected to LAN!":u.error||"Failed"),a()})};a()}function su(s,e){const t=N.getState().notifications;s.innerHTML=`
    <div class="screen">
      ${Gt("Command Notifications")}
      <div class="scroll-body">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12px;color:#94a3b8;">${t.length} notifications</span>
          <button id="btn-mark-read" class="btn btn-sm btn-ghost">Mark All Read</button>
        </div>
        ${t.map(i=>`
          <div class="card ${i.is_read?"":"card-neon"}">
            <div class="row-between"><b>${j(i.title)}</b><span class="pill">${j(i.category.replace(/_/g," "))}</span></div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">${j(i.body)}</div>
          </div>
        `).join("")}
        ${Kt()}
      </div>
      ${qt("lobby")}
    </div>
  `,Ft(s,e.navigate),s.querySelector("#btn-mark-read")?.addEventListener("click",()=>{N.markAllNotificationsRead(),su(s,e)})}function ru(s,e){const t=Ve.getDeviceCapabilities(),i=Ve.hasCameraPermission();s.innerHTML=`
    <div class="screen">
      ${Gt("AR & Device Compatibility")}
      <div class="scroll-body">
        <div class="card card-neon">
          <div class="card-title"><span>📱 Hardware Diagnostic</span><span class="pill ${t.arCoreSupported?"pill-emerald":"pill-gold"}">${j(t.recommendedArMode.toUpperCase())}</span></div>
          <div style="font-size:13px;color:#e2e8f0;line-height:1.5;margin-bottom:10px;">${j(t.modeExplanation)}</div>
          <div class="row wrap">
            <button id="btn-cam-perm" class="btn btn-primary btn-sm">📷 ${i?"Camera Ready":"Grant Camera Permission"}</button>
            <button id="btn-apply-opt" class="btn btn-emerald btn-sm">Apply Optimal (${t.recommendedGraphics.toUpperCase()} / ${t.recommendedFps} FPS)</button>
          </div>
        </div>
        <div class="card">
          <div class="grid-2">
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${j(t.manufacturer)} ${j(t.model)}</div><div class="stat-lbl">Device</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">Android ${j(t.androidVersion)} (API ${t.sdkInt})</div><div class="stat-lbl">OS (12–16 Target)</div></div>
            <div class="stat-box"><div class="stat-val">${t.totalRamMb} MB</div><div class="stat-lbl">RAM</div></div>
            <div class="stat-box"><div class="stat-val">${t.cpuCores} Cores</div><div class="stat-lbl">CPU</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${t.arCoreSupported?"Supported":"Compat Mode"}</div><div class="stat-lbl">ARCore (${j(t.arCoreStatus)})</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${t.depthSupported?"Confirmed":"Unavailable"}</div><div class="stat-lbl">Depth API</div></div>
          </div>
        </div>
        ${Kt()}
      </div>
      ${qt("lobby")}
    </div>
  `,Ft(s,e.navigate),s.querySelector("#btn-cam-perm")?.addEventListener("click",async()=>{const n=await Ve.requestCameraPermission();me(n?"Camera granted!":"Camera declined — 3D Practice Arena fallback active."),ru(s,e)}),s.querySelector("#btn-apply-opt")?.addEventListener("click",()=>{N.updateSettings({graphics:t.recommendedGraphics,fpsLimit:t.recommendedFps,batterySaver:t.isLowRamDevice,cameraQuality:t.isLowRamDevice?"low":"medium"}),me("Optimal hardware preset applied!")})}function X0(s,e,t,i){const n=e.outcome==="win"?"#10b981":e.outcome==="draw"?"#facc15":"#ff2e63";s.innerHTML=`
    <div class="screen">
      ${Gt("Match Debrief",!1)}
      <div class="scroll-body">
        <div class="hero-card" style="text-align:center;border-color:${n};">
          <div style="font-size:36px;">${e.outcome==="win"?"🏆":e.outcome==="draw"?"🤝":"💥"}</div>
          <h2 style="margin:6px 0 2px;font-size:26px;color:${n};">${e.outcome.toUpperCase()}</h2>
          <div style="font-size:13px;color:#cbd5e1;">${j(e.config.title)}</div>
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
        <div class="row" style="margin-bottom:10px;">
          <button id="btn-replay" class="btn btn-primary" style="flex:1;">🔁 Rematch</button>
          <button class="btn btn-ghost" data-nav="lobby" style="flex:1;">🏰 Return to Lobby</button>
        </div>
        ${Kt()}
      </div>
    </div>
  `,Ft(s,i.navigate),s.querySelector("#btn-replay")?.addEventListener("click",()=>i.launchMatch(e.config))}function Y0(s,e){let t="world",i=!1,n=[],r=[];const a=async()=>{const[l,c]=await Promise.all([N.fetchWorldLeaderboard(),N.fetchPublicSquads()]);i=l.live,n=l.rows,r=c,o()},o=()=>{const l=N.getProfile(),c=new Set(N.getState().friends.filter(u=>u.status==="accepted").map(u=>u.user_id)),d=t==="friends"?n.filter(u=>u.id===l.id||c.has(String(u.id))):t==="country"?n.filter(u=>String(u.country_code||"PK")===l.country_code):n;s.innerHTML=`
      <div class="screen">
        ${Gt("Standing & Leaderboards")}
        <div class="scroll-body">
          <div class="card" style="padding:10px 12px;">
            <div class="row-between">
              <span class="pill ${i?"pill-emerald":"pill-gold"}">${i?"☁️ Live Cloud Rankings":"📱 Local Player Data (Sign in for Live World Rankings)"}</span>
              <span class="pill">${j(l.rank_tier)} • ${l.rank_points} RP</span>
            </div>
          </div>

          <div class="tabs">
            <button class="tab ${t==="world"?"active":""}" data-lt="world">World</button>
            <button class="tab ${t==="friends"?"active":""}" data-lt="friends">Friends</button>
            <button class="tab ${t==="country"?"active":""}" data-lt="country">Country (${j(l.country_code)})</button>
            <button class="tab ${t==="squad"?"active":""}" data-lt="squad">Squads</button>
            <button class="tab ${t==="weekly"?"active":""}" data-lt="weekly">Weekly</button>
            <button class="tab ${t==="seasonal"?"active":""}" data-lt="seasonal">Season 1</button>
          </div>

          <div class="card">
            ${t==="squad"?r.length>0?r.map((u,h)=>`
                    <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                      <div><span class="pill pill-gold">#${h+1}</span> <b style="margin-left:6px;">[${j(u.tag)}] ${j(u.name)}</b><div style="font-size:10px;color:#94a3b8;">Members: ${u.member_count} • Wins: ${u.total_wins}</div></div>
                      <b style="color:#00f0ff;">${u.total_xp} XP</b>
                    </div>
                  `).join(""):'<div class="empty-state">No squads ranked yet. Create a Squad in the Squads hub!</div>':d.length>0?d.map((u,h)=>`
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row">
                      <span class="pill ${h===0?"pill-gold":""}">#${h+1}</span>
                      <span style="font-size:18px;">${cl(String(u.avatar_id||"cyber_striker"))}</span>
                      <div>
                        <div style="font-weight:800;">${j(u.display_name||u.username)} ${u.squad_tag?`<span style="color:#facc15;font-size:11px;">[${j(u.squad_tag)}]</span>`:""}</div>
                        <div style="font-size:10px;color:#94a3b8;">${j(u.rank_tier)} • LV ${u.level} • ${u.wins}W • ${u.accuracy}% ACC • ${j(u.country_code||"PK")}</div>
                      </div>
                    </div>
                    <b style="color:#00f0ff;">${u.rank_points} RP</b>
                  </div>
                `).join(""):'<div class="empty-state">No players in this ranking filter yet.</div>'}
          </div>
          ${Kt()}
        </div>
        ${qt("lobby")}
      </div>
    `,Ft(s,e.navigate),s.querySelectorAll("[data-lt]").forEach(u=>u.addEventListener("click",()=>{t=u.getAttribute("data-lt"),o()}))};o(),a()}function K0(s,e){let t=[];const i=async()=>{t=await N.fetchPublicSquads(),n()},n=()=>{const r=N.getProfile(),a=N.getState().mySquad;s.innerHTML=`
      <div class="screen">
        ${Gt("Squads & Clans")}
        <div class="scroll-body">
          ${a?`
              <div class="card card-neon">
                <div class="row-between">
                  <div>
                    <div style="font-size:18px;font-weight:900;color:#00f0ff;">[${j(a.tag)}] ${j(a.name)}</div>
                    <div style="font-size:11px;color:#94a3b8;">${j(a.description)}</div>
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
                    <div><b>[${j(o.tag)}] ${j(o.name)}</b><div style="font-size:10px;color:#94a3b8;">${o.total_xp} XP • ${o.total_wins} Wins • ${o.member_count} Members</div></div>
                    ${r.squad_id===o.id?'<span class="pill pill-emerald">Joined</span>':`<button class="btn btn-sm btn-emerald" data-join-sq="${o.id}">Join</button>`}
                  </div>
                `).join(""):'<div class="empty-state">No public squads yet. Be the first to found one!</div>'}
          </div>
          ${Kt()}
        </div>
        ${qt("lobby")}
      </div>
    `,Ft(s,e.navigate),s.querySelector("#form-create-sq")?.addEventListener("submit",async o=>{o.preventDefault();const l=await N.createSquad(s.querySelector("#sq-name").value,s.querySelector("#sq-tag").value,"shield_apex");me(l.ok?"Squad created!":l.error||"Error"),i()}),s.querySelector("#btn-leave-sq")?.addEventListener("click",async()=>{await N.leaveSquad(),me("Left squad"),i()}),s.querySelectorAll("[data-join-sq]").forEach(o=>o.addEventListener("click",async()=>{const l=t.find(d=>d.id===o.getAttribute("data-join-sq"));if(!l)return;const c=await N.joinSquad(l);me(c.ok?`Joined [${l.tag}] ${l.name}!`:c.error||"Error"),i()}))};n(),i()}function J0(s,e){let t="friends",i=[];N.loadFriends().catch(()=>{});const n=()=>{const r=N.getState(),a=r.friends.filter(l=>l.status==="accepted"),o=r.friends.filter(l=>l.status==="pending_incoming");s.innerHTML=`
      <div class="screen">
        ${Gt("Friends & Invites")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="friends"?"active":""}" data-ft="friends">Friends (${a.length})</button>
            <button class="tab ${t==="requests"?"active":""}" data-ft="requests">Requests (${o.length})</button>
            <button class="tab ${t==="search"?"active":""}" data-ft="search">Find Player</button>
          </div>
          ${t==="friends"?a.length>0?a.map(l=>`<div class="card">
                    <div class="row-between">
                      <div><span class="status-dot ${l.online_status==="online"?"dot-online":"dot-offline"}"></span> <b>${j(l.username)}</b> <span style="font-size:11px;color:#94a3b8;">(${j(l.player_code)})</span></div>
                      <span class="pill">${j(l.online_status)}</span>
                    </div>
                    <div class="row wrap" style="margin-top:8px;">
                      <button class="btn btn-sm btn-primary" data-inv="${l.user_id}">⚔️ Invite Match</button>
                      <button class="btn btn-sm btn-ghost" data-rem="${l.friendship_id}">Remove</button>
                      <button class="btn btn-sm btn-danger" data-blk="${l.user_id}:${j(l.username)}">Block & Report</button>
                    </div>
                  </div>`).join(""):'<div class="card empty-state">No friends added yet. Search by username or Player ID (MS-XXXXXX).</div>':t==="requests"?o.length>0?o.map(l=>`<div class="card row-between"><div><b>${j(l.username)}</b> (${j(l.player_code)})</div><div class="row"><button class="btn btn-sm btn-emerald" data-acc="${l.friendship_id}">Accept</button><button class="btn btn-sm btn-danger" data-rej="${l.friendship_id}">Reject</button></div></div>`).join(""):'<div class="card empty-state">No incoming requests.</div>':`<div class="card card-neon">
                  <form id="form-fsearch" class="row">
                    <input class="input" id="fq" placeholder="Username or MS-XXXXXX" style="flex:1;" required />
                    <button type="submit" class="btn btn-primary">Search</button>
                  </form>
                  ${N.isSignedInCloud?"":'<div style="font-size:11px;color:#facc15;margin-top:8px;">Sign in with Google or Email to search & add online friends.</div>'}
                </div>
                ${i.map(l=>`<div class="card row-between"><div><b>${j(l.username)}</b> • ${j(l.player_code)} • LV ${l.level}</div><button class="btn btn-sm btn-emerald" data-add="${l.id}">➕ Add</button></div>`).join("")}`}
          ${Kt()}
        </div>
        ${qt("lobby")}
      </div>
    `,Ft(s,e.navigate),s.querySelectorAll("[data-ft]").forEach(l=>l.addEventListener("click",()=>{t=l.getAttribute("data-ft"),n()})),s.querySelector("#form-fsearch")?.addEventListener("submit",async l=>{l.preventDefault(),i=await N.searchPlayers(s.querySelector("#fq").value),i.length===0&&me("No players found."),n()}),s.querySelectorAll("[data-add]").forEach(l=>l.addEventListener("click",async()=>{const c=await N.sendFriendRequest(l.getAttribute("data-add")||"");me(c.ok?"Request sent!":c.error||""),n()})),s.querySelectorAll("[data-acc]").forEach(l=>l.addEventListener("click",async()=>{await N.respondFriendRequest(l.getAttribute("data-acc")||"",!0),n()})),s.querySelectorAll("[data-rej]").forEach(l=>l.addEventListener("click",async()=>{await N.respondFriendRequest(l.getAttribute("data-rej")||"",!1),n()})),s.querySelectorAll("[data-rem]").forEach(l=>l.addEventListener("click",async()=>{await N.removeFriend(l.getAttribute("data-rem")||""),n()})),s.querySelectorAll("[data-inv]").forEach(l=>l.addEventListener("click",async()=>{const c=St.getRoom();if(!c){me("Create a FFA or Team room in PLAY first!"),e.navigate("play");return}const d=await N.sendRoomInvite(c.id,l.getAttribute("data-inv")||"");me(d.ok?"Match invite sent!":d.error||"")})),s.querySelectorAll("[data-blk]").forEach(l=>l.addEventListener("click",async()=>{const[c,d]=(l.getAttribute("data-blk")||"").split(":");await N.blockPlayer(c),await N.reportPlayer(c,"unsportsmanlike",`Reported ${d}`),me(`${d} blocked & reported.`),n()}))};n()}function Z0(s,e){let t="stats";const i=()=>{const n=N.getProfile(),r=N.getState(),a=N.getActiveLoadout(),o=n.shots_fired>0?(n.shots_hit/n.shots_fired*100).toFixed(1):"0.0",l=(n.kills/Math.max(1,n.deaths)).toFixed(2);s.innerHTML=`
      <div class="screen">
        ${Gt("Commander Profile")}
        <div class="scroll-body">
          <div class="card card-neon">
            <div class="row-between">
              <div class="row">
                <div style="width:52px;height:52px;border-radius:14px;border:2px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:26px;">${cl(n.avatar_id)}</div>
                <div>
                  <div style="font-weight:900;font-size:17px;">${j(n.display_name)}</div>
                  <div style="font-size:12px;color:#00f0ff;">${j(n.title)} • ${j(n.rank_tier)} (${n.rank_points} RP)</div>
                  <div style="font-size:11px;color:#94a3b8;">ID: <b>${j(n.player_code)}</b> • Squad: <b>${j(n.squad_name||"None")}</b></div>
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
                  <div style="font-size:12px;color:#cbd5e1;">Primary: <b>${j(bi(a.primary).name)}</b> • Secondary: <b>${j(bi(a.secondary).name)}</b></div>
                </div>
              `:t==="history"?r.matches.length>0?r.matches.map(c=>`<div class="card">
                    <div class="row-between"><b style="color:${c.outcome==="win"?"#10b981":"#ff2e63"};">${c.outcome.toUpperCase()} • ${j(c.game_mode.toUpperCase())}</b><span class="pill">${c.server_validated?"Verified":"Local"}</span></div>
                    <div style="font-size:12px;color:#cbd5e1;margin:5px 0;">K/D: ${c.kills}/${c.deaths} • Acc: ${c.accuracy}% • +${c.xp_earned} XP • +${c.coins_earned}🪙</div>
                    <div class="row-between" style="font-size:10px;color:#94a3b8;"><span>${new Date(c.created_at).toLocaleString()}</span><button class="btn btn-sm btn-ghost" data-rep="${j(c.game_mode)}">🔁 Rematch</button></div>
                  </div>`).join(""):'<div class="card empty-state">No matches played yet.</div>':`<div class="card">
                  <form id="form-ep">
                    <div class="field"><label>Display Name</label><input class="input" id="ep-name" value="${j(n.display_name)}" maxlength="30" required /></div>
                    <div class="grid-2">
                      <div class="field"><label>Country Code</label><input class="input" id="ep-cc" value="${j(n.country_code)}" maxlength="3" /></div>
                      <div class="field"><label>Title</label><select class="select" id="ep-title">${bf.map(c=>`<option value="${j(c)}" ${n.title===c?"selected":""}>${j(c)}</option>`).join("")}</select></div>
                    </div>
                    <div class="field"><label>Badge</label><select class="select" id="ep-badge">${xf.map(c=>`<option value="${c.id}" ${n.badge===c.id?"selected":""}>${c.icon} ${j(c.label)}</option>`).join("")}</select></div>
                    <div class="field"><label>Avatar</label><div class="grid-3">${xd.map(c=>`<button type="button" class="btn btn-sm ${n.avatar_id===c.id?"btn-primary":"btn-ghost"}" data-av="${c.id}">${c.emoji} ${j(c.label.split(" ")[0])}</button>`).join("")}</div></div>
                    <button type="submit" class="btn btn-primary btn-block">Save Profile</button>
                  </form>
                </div>`}
          ${Kt()}
        </div>
        ${qt("lobby")}
      </div>
    `,Ft(s,e.navigate),s.querySelectorAll("[data-pt]").forEach(c=>c.addEventListener("click",()=>{t=c.getAttribute("data-pt"),i()})),s.querySelector("#btn-link-google")?.addEventListener("click",async()=>{const c=await N.signInWithGoogle();me(c.ok?"Linking Google...":c.error||"")}),s.querySelectorAll("[data-av]").forEach(c=>c.addEventListener("click",async()=>{await N.updateProfile({avatar_id:c.getAttribute("data-av")||"cyber_striker"}),i()})),s.querySelector("#form-ep")?.addEventListener("submit",async c=>{c.preventDefault(),await N.updateProfile({display_name:s.querySelector("#ep-name").value.trim(),country_code:s.querySelector("#ep-cc").value.trim().toUpperCase()||"PK",title:s.querySelector("#ep-title").value,badge:s.querySelector("#ep-badge").value}),me("Profile updated!"),i()}),s.querySelectorAll("[data-rep]").forEach(c=>c.addEventListener("click",()=>e.launchMatch({mode:c.getAttribute("data-rep")||"solo",title:"Rematch"})))};i()}function Q0(s,e){let t="game";const i=()=>{const n=N.getSettings(),r=N.getProfile(),a=N.getState().blockedIds;s.innerHTML=`
      <div class="screen">
        ${Gt("Settings")}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${t==="account"?"active":""}" data-sc="account">Account</button>
            <button class="tab ${t==="safety"?"active":""}" data-sc="safety">Safety</button>
            <button class="tab ${t==="game"?"active":""}" data-sc="game">Game</button>
            <button class="tab ${t==="alerts"?"active":""}" data-sc="alerts">Alerts</button>
            <button class="tab ${t==="privacy"?"active":""}" data-sc="privacy">Privacy</button>
          </div>

          ${t==="account"?`
              <div class="card card-neon">
                <div class="card-title">👤 Account Identity & Linking</div>
                <div style="font-size:12px;color:#cbd5e1;line-height:1.7;margin-bottom:10px;">
                  Username: <b>@${j(r.username)}</b> • Player ID: <b>${j(r.player_code)}</b><br/>
                  Email: <b>${j(r.email||"Not linked (Offline Guest)")}</b><br/>
                  Google Account: <b>${r.google_linked?"Linked ✓":"Not linked"}</b>
                </div>
                ${r.is_guest?`<form id="form-link-email" style="margin-bottom:10px;">
                        <div class="grid-2"><input class="input" type="email" id="le-email" required placeholder="Email to link" /><input class="input" type="password" id="le-pass" required minlength="6" placeholder="Password" /></div>
                        <button type="submit" class="btn btn-gold btn-sm btn-block" style="margin-top:6px;">Link Guest Progress to Email Account</button>
                      </form>
                      <button id="btn-set-google" class="btn btn-google btn-sm btn-block" style="margin-bottom:10px;">🔵 Link Google Account</button>`:`<form id="form-chpass" class="row" style="margin-bottom:10px;">
                        <input class="input" type="password" id="np-pass" minlength="6" placeholder="New password (6+ chars)" style="flex:1;" required />
                        <button type="submit" class="btn btn-primary btn-sm">Update</button>
                      </form>`}
                <div class="grid-2">
                  <button id="btn-s-logout" class="btn btn-gold btn-sm">🚪 Secure Logout</button>
                  <button id="btn-s-delete" class="btn btn-danger btn-sm">🗑️ Delete Account</button>
                </div>
              </div>
            `:t==="safety"?`
              <div class="card">
                <div class="card-title">🛡️ Safety & Parental Controls</div>
                <label class="row" style="font-size:12px;margin-bottom:10px;"><input type="checkbox" id="saf-parent" ${r.privacy_settings.safePlayParentalLock?"checked":""} /> Safe Play Mode (restrict public invites & chat)</label>
                <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;">Blocked Players: <b>${a.length}</b></div>
                <div style="font-size:11px;color:#cbd5e1;line-height:1.5;">No physical home address is collected or exposed. All weapons are 100% fictional energy laser-tag equipment.</div>
              </div>
            `:t==="game"?`
              <div class="card card-neon">
                <div class="card-title">🎮 Performance, AR & Controls</div>
                <div class="grid-2">
                  <div class="field"><label>Graphics</label><select class="select" id="g-gfx"><option value="low" ${n.graphics==="low"?"selected":""}>Low (Infinix Smart 9)</option><option value="medium" ${n.graphics==="medium"?"selected":""}>Medium</option><option value="high" ${n.graphics==="high"?"selected":""}>High (3D Max)</option></select></div>
                  <div class="field"><label>Frame Rate</label><select class="select" id="g-fps"><option value="30" ${n.fpsLimit===30?"selected":""}>30 FPS</option><option value="60" ${n.fpsLimit===60?"selected":""}>60 FPS</option></select></div>
                  <div class="field"><label>Camera Quality</label><select class="select" id="g-cam"><option value="low" ${n.cameraQuality==="low"?"selected":""}>Low (480p)</option><option value="medium" ${n.cameraQuality==="medium"?"selected":""}>Medium (540p)</option><option value="high" ${n.cameraQuality==="high"?"selected":""}>High (720p)</option></select></div>
                  <div class="field"><label>Crosshair</label><select class="select" id="g-xh"><option value="tactical_cross" ${n.crosshairStyle==="tactical_cross"?"selected":""}>Tactical Cross</option><option value="cyber_dot" ${n.crosshairStyle==="cyber_dot"?"selected":""}>Cyber Dot</option><option value="ring_pulse" ${n.crosshairStyle==="ring_pulse"?"selected":""}>Ring Pulse</option><option value="chevron" ${n.crosshairStyle==="chevron"?"selected":""}>Chevron</option></select></div>
                  <div class="field"><label>Colorblind Mode</label><select class="select" id="g-cb"><option value="default" ${n.colorblindMode==="default"?"selected":""}>Default</option><option value="protanopia" ${n.colorblindMode==="protanopia"?"selected":""}>Protanopia</option><option value="deuteranopia" ${n.colorblindMode==="deuteranopia"?"selected":""}>Deuteranopia</option><option value="tritanopia" ${n.colorblindMode==="tritanopia"?"selected":""}>Tritanopia</option></select></div>
                  <div class="field"><label>Language</label><select class="select" id="g-lang"><option value="en" ${n.language==="en"?"selected":""}>English</option><option value="ur" ${n.language==="ur"?"selected":""}>اردو</option><option value="ar" ${n.language==="ar"?"selected":""}>العربية</option><option value="es" ${n.language==="es"?"selected":""}>Español</option></select></div>
                </div>
                <div class="field"><label>Camera Sensitivity (${n.cameraSensitivity.toFixed(1)}x)</label><input type="range" id="g-csens" min="0.4" max="2.5" step="0.1" value="${n.cameraSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>Aim Sensitivity (${n.aimSensitivity.toFixed(1)}x)</label><input type="range" id="g-asens" min="0.4" max="2.5" step="0.1" value="${n.aimSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>HUD Opacity (${Math.round(n.hudOpacity*100)}%)</label><input type="range" id="g-hud" min="0.4" max="1" step="0.05" value="${n.hudOpacity}" style="width:100%;" /></div>
                <div class="field"><label>Master Volume (${Math.round(n.masterVolume*100)}%)</label><input type="range" id="g-vol" min="0" max="1" step="0.05" value="${n.masterVolume}" style="width:100%;" /></div>
                <div class="row wrap" style="font-size:12px;">
                  <label class="row"><input type="checkbox" id="g-vib" ${n.hapticsEnabled?"checked":""} /> Vibration</label>
                  <label class="row"><input type="checkbox" id="g-rot" ${n.autoRotation?"checked":""} /> Auto-Rotation</label>
                  <label class="row"><input type="checkbox" id="g-lh" ${n.leftHanded?"checked":""} /> Left-Handed Layout</label>
                  <label class="row"><input type="checkbox" id="g-batt" ${n.batterySaver?"checked":""} /> Battery Saver</label>
                </div>
                <button class="btn btn-ghost btn-sm btn-block" data-nav="compatibility" style="margin-top:10px;">📱 AR Calibration & Hardware Check</button>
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
                <div class="card-title">🔒 Privacy & Data Controls</div>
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
          ${Kt()}
        </div>
        ${qt("lobby")}
      </div>
    `,Ft(s,e.navigate),s.querySelectorAll("[data-sc]").forEach(o=>o.addEventListener("click",()=>{t=o.getAttribute("data-sc"),i()})),s.querySelector("#form-link-email")?.addEventListener("submit",async o=>{o.preventDefault();const l=await N.linkGuestWithEmail(s.querySelector("#le-email").value,s.querySelector("#le-pass").value);me(l.ok?l.message||"Account linked!":l.error||"Error")}),s.querySelector("#btn-set-google")?.addEventListener("click",async()=>{const o=await N.signInWithGoogle();me(o.ok?"Opening Google...":o.error||"")}),s.querySelector("#form-chpass")?.addEventListener("submit",async o=>{o.preventDefault();const l=await N.updatePassword(s.querySelector("#np-pass").value);me(l.ok?"Password updated!":l.error||"Error")}),s.querySelector("#btn-s-logout")?.addEventListener("click",async()=>{await N.signOut(),me("Logged out."),e.navigate("auth")}),s.querySelector("#btn-s-delete")?.addEventListener("click",async()=>{if(!window.confirm("Delete your Mobeen Strike AR profile & game data permanently?"))return;const o=await N.deleteAccount();me(o.ok?"Profile deleted.":o.error||"Error"),o.ok&&e.navigate("auth")}),s.querySelectorAll("#g-gfx,#g-fps,#g-cam,#g-xh,#g-cb,#g-lang,#g-csens,#g-asens,#g-hud,#g-vol,#g-vib,#g-rot,#g-lh,#g-batt").forEach(o=>o.addEventListener("change",()=>{const l=N.updateSettings({graphics:s.querySelector("#g-gfx").value,fpsLimit:Number(s.querySelector("#g-fps").value),cameraQuality:s.querySelector("#g-cam").value,crosshairStyle:s.querySelector("#g-xh").value,colorblindMode:s.querySelector("#g-cb").value,language:s.querySelector("#g-lang").value,cameraSensitivity:Number(s.querySelector("#g-csens").value),aimSensitivity:Number(s.querySelector("#g-asens").value),hudOpacity:Number(s.querySelector("#g-hud").value),masterVolume:Number(s.querySelector("#g-vol").value),hapticsEnabled:s.querySelector("#g-vib").checked,autoRotation:s.querySelector("#g-rot").checked,leftHanded:s.querySelector("#g-lh").checked,batterySaver:s.querySelector("#g-batt").checked});kt.configure(l.masterVolume,l.sfxVolume,l.musicVolume),Ve.setCameraQuality(l.cameraQuality),me("Game settings saved!"),i()})),s.querySelectorAll("#al-inv,#al-fr,#al-day,#al-mis,#al-sq,#al-ev").forEach(o=>o.addEventListener("change",async()=>{await N.updateProfile({alert_settings:{matchInvites:s.querySelector("#al-inv").checked,friendRequests:s.querySelector("#al-fr").checked,dailyRewards:s.querySelector("#al-day").checked,missionReminders:s.querySelector("#al-mis").checked,squadAlerts:s.querySelector("#al-sq").checked,events:s.querySelector("#al-ev").checked}}),me("Alert preferences saved!")})),s.querySelector("#saf-parent")?.addEventListener("change",async o=>{await N.updateProfile({privacy_settings:{...r.privacy_settings,safePlayParentalLock:o.target.checked}}),me("Safety control updated!")}),s.querySelectorAll("#pr-vis,#pr-onl,#pr-fr,#pr-mh").forEach(o=>o.addEventListener("change",async()=>{await N.updateProfile({privacy_settings:{...r.privacy_settings,profileVisibility:s.querySelector("#pr-vis").value,showOnline:s.querySelector("#pr-onl").checked,allowFriendRequests:s.querySelector("#pr-fr").checked,showMatchHistory:s.querySelector("#pr-mh").checked}}),me("Privacy settings saved!")})),s.querySelector("#btn-clr-cache")?.addEventListener("click",()=>{N.clearAllCache(),me("Cache cleared."),i()})};i()}const At=document.getElementById("app");let yi="auth",Is=null,vn=null,Uo=null,No=null;function Oo(){Is&&(Is.stop(!0),Is=null),vn&&(vn(),vn=null)}const Pt={navigate(s){Oo(),yi=s,ks()},launchMatch(s){Oo(),yi="battle",Is=G0(At,s,async e=>{Is=null,Uo=e,No=await N.submitMatchResult({room_id:e.config.room?.id||null,game_mode:e.config.mode,is_multiplayer:!!e.config.room,is_ranked:!!e.config.isRanked,ar_mode:e.ar_mode,duration_seconds:e.duration_seconds,outcome:e.outcome,kills:e.kills,deaths:e.deaths,shots_fired:e.shots_fired,shots_hit:e.shots_hit,precision_hits:e.precision_hits,damage_dealt:e.damage_dealt,mission_id:e.config.mission?.id||null,mission_stars:e.mission_stars,waves_cleared:e.waves_cleared,boss_defeated:e.boss_defeated,opponents:e.opponents}),yi="results",ks()})},refresh(){ks()}};function ks(){switch(Oo(),yi!=="auth"&&!N.getProfile()&&(yi="auth"),yi){case"auth":W0(At,Pt);break;case"lobby":vn=ed(At,Pt);break;case"play":j0(At,Pt);break;case"army":vn=z0(At,Pt);break;case"factory":vn=H0(At,Pt);break;case"store":$0(At,Pt);break;case"battlepass":V0(At,Pt);break;case"standing":Y0(At,Pt);break;case"squads":K0(At,Pt);break;case"friends":J0(At,Pt);break;case"profile":Z0(At,Pt);break;case"settings":Q0(At,Pt);break;case"compatibility":ru(At,Pt);break;case"notifications":su(At,Pt);break;case"results":Uo&&No?X0(At,Uo,No,Pt):(yi="lobby",vn=ed(At,Pt));break}}async function ey(){const s=N.getSettings();kt.configure(s.masterVolume,s.sfxVolume,s.musicVolume),yi=await N.restoreSession()?"lobby":"auth",ks(),N.subscribe(()=>{yi==="auth"&&N.getProfile()&&(me("Signed in successfully!"),yi="lobby",ks())})}ey();export{Su as g};
