import{$ as Sl$1,$n as vg,$t as he,A as Kl$1,An as qn$1,At as _m,B as Os$1,Bn as so$2,Bt as cI,C as Ii$1,Cn as oe$2,Ct as Zf,D as Jp,Dn as pe,Dt as _,E as Jh,En as pL,Et as Zp,F as M$2,Fn as rh,Ft as ao$1,G as Pt$1,Gn as tp,Gt as dL,H as Pe$3,Hn as tc$1,Ht as ch,I as MI,In as sL,It as ar$2,J as Qo$2,Jn as uL,Jt as ec$1,K as Q,Kn as tr$2,Kt as dn$2,L as NI,Ln as sf,Lt as bI,M as Kr$1,Mn as rI,Mt as aI,N as Lf,Nn as rL,Nt as ah,O as Ka$1,On as qf,Ot as _I,P as Lt$1,Pn as rc$1,Pt as ai$1,Q as S,Qn as ut,Qt as fL,R as Nf,Rn as sh,Rt as be$1,S as Ih,Sn as oL,St as Yu,T as Jg,Tn as os$2,Tt as Zl$1,U as Pf,Un as tl$1,Ut as ci$1,V as Ot$2,Vn as sr$2,Vt as cL,W as Pp,Wn as tm,Wt as dI,X as Rf,Xn as un$1,Xt as er$2,Y as Qp,Yn as ua,Yt as em,Z as Rs$1,Zn as up,Zt as fI,_ as Fg,_n as nh,_t as Xr$1,a as B,an as iv,ar as xa$1,at as Uf,b as Gp,bn as nt$2,bt as Yl$1,c as Bv,cn as jp,cr as yI,ct as Vf,d as De$2,dt as We$2,en as hn$1,er as vm,et as T,f as Di$1,fn as lL,ft as Wf,g as Ff,gn as nc$1,gt as Xp,h as Fc$1,hn as my,ht as Xh,i as Aa$1,in as ih,ir as wn$1,it as U,j as Kp,jn as rE,jt as aE,k as Kh,kt as _e$2,l as Ce$2,ln as kf,lt as Vr,m as EI,mn as lt$1,mt as Xg,n as $f,nn as iL,nr as wf,nt as Tn$1,o as Bf,on as jc,or as xf,ot as Uv,pn as lh,pt as Wg,q as Qf,qt as dp,r as $l$1,rn as ie$1,rr as wi$1,rt as To$2,s as Bt,sn as jo$2,sr as xt$2,st as VI,t as $$1,tn as iE,tr as wI,tt as TI,u as Cf$1,un as lE,ut as W$2,v as Fo$2,vn as nm,vt as YI,w as In,wn as oh,wt as Zh,x as Gv,xn as oE,xt as Yp,y as Fp,yn as np,yt as Ye$1,z as Nl$1,zn as si$1,zt as bp}from"./chunk-zjIvPb4q.js";function Te$2(r,e){e=encodeURIComponent(e);for(let t of r.split(`;`)){let n=t.indexOf(`=`),[o,s]=n==-1?[t,``]:[t.slice(0,n),t.slice(n+1)];if(o.trim()!==e)continue;let i=s;try{i=decodeURIComponent(s)}catch{}return i.length>1&&i[0]===`"`&&i[i.length-1]===`"`&&(i=i.slice(1,-1)),i}return null}var Re$2=null;function re$1(){return Re$2}function ft$1(r){Re$2??=r}var Ee=class{};var ne=(()=>{class r{historyGo(t){throw new Error(``)}static ɵfac=function(n){return new(n||r)};static ɵprov=ie$1({token:r,factory:()=>T(Xe),providedIn:`platform`})}return r})();var Xe=(()=>{class r extends ne{_location;_history;_doc=T(qn$1);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return re$1().getBaseHref(this._doc)}onPopState(t){let n=re$1().getGlobalEventTarget(this._doc,`window`);return n.addEventListener(`popstate`,t,!1),()=>n.removeEventListener(`popstate`,t)}onHashChange(t){let n=re$1().getGlobalEventTarget(this._doc,`window`);return n.addEventListener(`hashchange`,t,!1),()=>n.removeEventListener(`hashchange`,t)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(t){this._location.pathname=t}pushState(t,n,o){this._history.pushState(t,n,o)}replaceState(t,n,o){this._history.replaceState(t,n,o)}forward(){this._history.forward()}back(){this._history.back()}historyGo(t=0){this._history.go(t)}getState(){return this._history.state}static ɵfac=function(n){return new(n||r)};static ɵprov=ie$1({token:r,factory:()=>new r,providedIn:`platform`})}return r})();var m=class r{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(e){e?typeof e==`string`?this.lazyInit=()=>{this.headers=new Map,e.split(`
`).forEach(t=>{let n=t.indexOf(`:`);if(n>0){let o=t.slice(0,n),s=t.slice(n+1).trim();this.addHeaderEntry(o,s)}})}:typeof Headers<`u`&&e instanceof Headers?(this.headers=new Map,e.forEach((t,n)=>{this.addHeaderEntry(n,t)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(e).forEach(([t,n])=>{this.setHeaderEntries(t,n)})}:this.headers=new Map}has(e){return this.init(),this.headers.has(e.toLowerCase())}get(e){this.init();let t=this.headers.get(e.toLowerCase());return t&&t.length>0?t[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(e){return this.init(),this.headers.get(e.toLowerCase())||null}append(e,t){return this.clone({name:e,value:t,op:`a`})}set(e,t){return this.clone({name:e,value:t,op:`s`})}delete(e,t){return this.clone({name:e,value:t,op:`d`})}maybeSetNormalizedName(e,t){this.normalizedNames.has(t)||this.normalizedNames.set(t,e)}init(){this.lazyInit&&(this.lazyInit instanceof r?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(e=>this.applyUpdate(e)),this.lazyUpdate=null))}copyFrom(e){e.init();for(let[t,n]of e.headers.entries())this.headers.set(t,n),this.normalizedNames.set(t,e.normalizedNames.get(t))}clone(e){let t=new r;return t.lazyInit=this.lazyInit&&this.lazyInit instanceof r?this.lazyInit:this,t.lazyUpdate=(this.lazyUpdate||[]).concat([e]),t}applyUpdate(e){let t=e.name.toLowerCase();switch(e.op){case`a`:case`s`:let n=e.value;if(typeof n==`string`&&(n=[n]),n.length===0)return;this.maybeSetNormalizedName(e.name,t);let o=e.op===`a`?(this.headers.get(t)||[]).slice():[];o.push(...n),this.headers.set(t,o);break;case`d`:let s=e.value;if(s===void 0)this.headers.delete(t),this.normalizedNames.delete(t);else{let i=Array.isArray(s)?s:[s],c=this.headers.get(t);if(!c)return;c=c.filter(a=>i.indexOf(a)===-1),c.length===0?(this.headers.delete(t),this.normalizedNames.delete(t)):this.headers.set(t,c)}break}}addHeaderEntry(e,t){let n=e.toLowerCase();this.maybeSetNormalizedName(e,n),this.headers.has(n)?this.headers.get(n).push(t):this.headers.set(n,[t])}setHeaderEntries(e,t){let n=(Array.isArray(t)?t:[t]).map(s=>s.toString()),o=e.toLowerCase();this.headers.set(o,n),this.maybeSetNormalizedName(e,o)}forEach(e){this.init(),Array.from(this.normalizedNames.keys()).forEach(t=>e(this.normalizedNames.get(t),this.headers.get(t)))}};var J=class{map=new Map;set(e,t){return this.map.set(e,t),this}get(e){return this.map.has(e)||this.map.set(e,e.defaultValue()),this.map.get(e)}delete(e){return this.map.delete(e),this}has(e){return this.map.has(e)}keys(){return this.map.keys()}};var V=class{encodeKey(e){return Pe$2(e)}encodeValue(e){return Pe$2(e)}decodeKey(e){return decodeURIComponent(e)}decodeValue(e){return decodeURIComponent(e)}};function ze$1(r,e){let t=new Map;return r.length>0&&r.replace(/^\?/,``).split(`&`).forEach(o=>{let s=o.indexOf(`=`),[i,c]=s==-1?[e.decodeKey(o),``]:[e.decodeKey(o.slice(0,s)),e.decodeValue(o.slice(s+1))],a=t.get(i)||[];a.push(c),t.set(i,a)}),t}var Je$1=/%(\d[a-f0-9])/gi;var Ve$1={40:`@`,"3A":`:`,24:`$`,"2C":`,`,"3B":`;`,"3D":`=`,"3F":`?`,"2F":`/`};function Pe$2(r){return encodeURIComponent(r).replace(Je$1,(e,t)=>Ve$1[t]??e)}function z(r){return`${r}`}var y=class r{map;encoder;updates=null;cloneFrom=null;constructor(e={}){if(this.encoder=e.encoder||new V,e.fromString){if(e.fromObject)throw new M$2(2805,!1);this.map=ze$1(e.fromString,this.encoder)}else e.fromObject?(this.map=new Map,Object.keys(e.fromObject).forEach(t=>{let n=e.fromObject[t],o=Array.isArray(n)?n.map(z):[z(n)];this.map.set(t,o)})):this.map=null}has(e){return this.init(),this.map.has(e)}get(e){this.init();let t=this.map.get(e);return t?t[0]:null}getAll(e){return this.init(),this.map.get(e)||null}keys(){return this.init(),Array.from(this.map.keys())}append(e,t){return this.clone({param:e,value:t,op:`a`})}appendAll(e){let t=[];return Object.keys(e).forEach(n=>{let o=e[n];Array.isArray(o)?o.forEach(s=>{t.push({param:n,value:s,op:`a`})}):t.push({param:n,value:o,op:`a`})}),this.clone(t)}set(e,t){return this.clone({param:e,value:t,op:`s`})}delete(e,t){return this.clone({param:e,value:t,op:`d`})}toString(){return this.init(),this.keys().map(e=>{let t=this.encoder.encodeKey(e);return this.map.get(e).map(n=>t+`=`+this.encoder.encodeValue(n)).join(`&`)}).filter(e=>e!==``).join(`&`)}clone(e){let t=new r({encoder:this.encoder});return t.cloneFrom=this.cloneFrom||this,t.updates=(this.updates||[]).concat(e),t}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[e,t]of this.cloneFrom.map.entries())this.map.set(e,t);this.updates.forEach(e=>{switch(e.op){case`a`:case`s`:let t=e.op===`a`?(this.map.get(e.param)||[]).slice():[];t.push(z(e.value)),this.map.set(e.param,t);break;case`d`:if(e.value!==void 0){let n=(this.map.get(e.param)||[]).slice(),o=n.indexOf(z(e.value));o!==-1&&n.splice(o,1),n.length>0?this.map.set(e.param,n):this.map.delete(e.param)}else{this.map.delete(e.param);break}}}),this.cloneFrom=this.updates=null}}};function $e$1(r){switch(r){case`DELETE`:case`GET`:case`HEAD`:case`OPTIONS`:case`JSONP`:return!1;default:return!0}}function xe$1(r){return typeof ArrayBuffer<`u`&&r instanceof ArrayBuffer}function Me$1(r){return typeof Blob<`u`&&r instanceof Blob}function De$1(r){return typeof FormData<`u`&&r instanceof FormData}function Ge$2(r){return typeof URLSearchParams<`u`&&r instanceof URLSearchParams}var oe$1=`Content-Type`;var Ne=`Accept`;var _e$1=`text/plain`;var ke$1=`application/json`;var qe=`${ke$1}, ${_e$1}, */*`;var M$1=class r{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType=`json`;method;params;urlWithParams;transferCache;timeout;constructor(e,t,n,o){this.url=t,this.method=e.toUpperCase();let s;if($e$1(this.method)||o?(this.body=n!==void 0?n:null,s=o):s=n,s){if(this.reportProgress=!!s.reportProgress,this.reportUploadProgress=!!s.reportUploadProgress,this.reportDownloadProgress=!!s.reportDownloadProgress,this.withCredentials=!!s.withCredentials,this.keepalive=!!s.keepalive,s.responseType&&(this.responseType=s.responseType),s.headers&&(this.headers=s.headers),s.context&&(this.context=s.context),s.params&&(this.params=s.params),s.priority&&(this.priority=s.priority),s.cache&&(this.cache=s.cache),s.credentials&&(this.credentials=s.credentials),typeof s.timeout==`number`){if(s.timeout<1||!Number.isInteger(s.timeout))throw new M$2(2822,``);this.timeout=s.timeout}s.mode&&(this.mode=s.mode),s.redirect&&(this.redirect=s.redirect),s.integrity&&(this.integrity=s.integrity),s.referrer!==void 0&&(this.referrer=s.referrer),s.referrerPolicy&&(this.referrerPolicy=s.referrerPolicy),this.transferCache=s.transferCache}if(this.headers??=new m,this.context??=new J,!this.params)this.params=new y,this.urlWithParams=t;else{let i=this.params.toString();if(i.length===0)this.urlWithParams=t;else{let c=t,a=``,l=t.indexOf(`#`);l!==-1&&(a=t.substring(l),c=t.substring(0,l));let u=c.indexOf(`?`),v=u===-1?`?`:u<c.length-1?`&`:``;this.urlWithParams=c+v+i+a}}}serializeBody(){return this.body===null?null:typeof this.body==`string`||xe$1(this.body)||Me$1(this.body)||De$1(this.body)||Ge$2(this.body)?this.body:this.body instanceof y?this.body.toString():typeof this.body==`object`||typeof this.body==`boolean`||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||De$1(this.body)?null:Me$1(this.body)?this.body.type||null:xe$1(this.body)?null:typeof this.body==`string`?_e$1:this.body instanceof y?`application/x-www-form-urlencoded;charset=UTF-8`:typeof this.body==`object`||typeof this.body==`number`||typeof this.body==`boolean`?ke$1:null}clone(e={}){let t=e.method||this.method,n=e.url||this.url,o=e.responseType||this.responseType,s=e.keepalive??this.keepalive,i=e.priority||this.priority,c=e.cache||this.cache,a=e.mode||this.mode,l=e.redirect||this.redirect,u=e.credentials||this.credentials,v=e.referrer??this.referrer,F=e.integrity||this.integrity,K=e.referrerPolicy||this.referrerPolicy,C=e.transferCache??this.transferCache,U=e.timeout??this.timeout,h=e.body!==void 0?e.body:this.body,j=e.withCredentials??this.withCredentials,P=e.reportProgress??this.reportProgress,L=e.reportUploadProgress??this.reportUploadProgress,N=e.reportDownloadProgress??this.reportDownloadProgress,b=e.headers||this.headers,O=e.params||this.params,I=e.context??this.context;return e.setHeaders!==void 0&&(b=Object.keys(e.setHeaders).reduce((x,w)=>x.set(w,e.setHeaders[w]),b)),e.setParams&&(O=Object.keys(e.setParams).reduce((x,w)=>x.set(w,e.setParams[w]),O)),new r(t,n,h,{params:O,headers:b,context:I,reportProgress:P,reportUploadProgress:L,reportDownloadProgress:N,responseType:o,withCredentials:j,transferCache:C,keepalive:s,cache:c,priority:i,timeout:U,mode:a,redirect:l,credentials:u,referrer:v,integrity:F,referrerPolicy:K})}};var R=(function(r){return r[r.Sent=0]=`Sent`,r[r.UploadProgress=1]=`UploadProgress`,r[r.ResponseHeader=2]=`ResponseHeader`,r[r.DownloadProgress=3]=`DownloadProgress`,r[r.Response=4]=`Response`,r[r.User=5]=`User`,r})(R||{});var D=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(e,t=200,n=`OK`){this.headers=e.headers||new m,this.status=e.status!==void 0?e.status:t,this.statusText=e.statusText||n,this.url=e.url||null,this.redirected=e.redirected,this.responseType=e.responseType,this.ok=this.status>=200&&this.status<300}};var $=class r extends D{constructor(e={}){super(e)}type=R.ResponseHeader;clone(e={}){return new r({headers:e.headers||this.headers,status:e.status!==void 0?e.status:this.status,statusText:e.statusText||this.statusText,url:e.url||this.url||void 0})}};var A=class r extends D{body;constructor(e={}){super(e),this.body=e.body!==void 0?e.body:null}type=R.Response;clone(e={}){return new r({body:e.body!==void 0?e.body:this.body,headers:e.headers||this.headers,status:e.status!==void 0?e.status:this.status,statusText:e.statusText||this.statusText,url:e.url||this.url||void 0,redirected:e.redirected??this.redirected,responseType:e.responseType??this.responseType})}};var E=class extends D{name=`HttpErrorResponse`;message;error;ok=!1;constructor(e){super(e,0,`Unknown Error`),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${e.url||`(unknown url)`}`:this.message=`Http failure response for ${e.url||`(unknown url)`}: ${e.status} ${e.statusText}`,this.error=e.error||null}};var We$1=200;var Ke=/^\)\]\}',?\n/;var Se$1=new S(``,{factory:()=>null});var G=(()=>{class r{fetchImpl=T(ie,{optional:!0})?.fetch??((...t)=>globalThis.fetch(...t));ngZone=T(be$1);destroyRef=T(he);maxResponseSize=T(Se$1);handle(t){return new _(n=>{let o=new AbortController,s=!1,i={next:a=>{a.type===R.Response&&(s=!0),n.next(a)},error:a=>{s=!0,n.error(a)},complete:()=>{s=!0,n.complete()}};this.doRequest(t,o.signal,i).then(ae,a=>i.error(new E({error:a})));let c;return t.timeout&&(c=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{o.signal.aborted||o.abort(new DOMException(`signal timed out`,`TimeoutError`))},t.timeout))),()=>{c!==void 0&&clearTimeout(c),!s&&!o.signal.aborted&&o.abort()}})}async doRequest(t,n,o){let s=this.createRequestInit(t),i;try{let h=this.ngZone.runOutsideAngular(()=>this.fetchImpl(t.urlWithParams,B({signal:n},s)));Ye(h),o.next({type:R.Sent}),i=await h}catch(h){o.error(new E({error:h,status:h.status??0,statusText:h.statusText,url:t.urlWithParams,headers:h.headers}));return}let c=new m(i.headers),a=i.statusText,l=i.url||t.urlWithParams,u=i.status,v=null,F=t.reportProgress||t.reportDownloadProgress;if(F&&o.next(new $({headers:c,status:u,statusText:a,url:l})),i.body){let h=i.headers.get(oe$1)??``,j=i.headers.get(`content-length`),P=j!==null?Number(j):NaN;this.maxResponseSize!==null&&Number.isFinite(P)&&P>this.maxResponseSize&&(await i.body.cancel(),Oe$1(this.maxResponseSize));let L=[],N=i.body.getReader(),b=0,O,I,x=typeof Zone<`u`&&Zone.current,w=!1;if(await this.ngZone.runOutsideAngular(async()=>{for(;;){if(this.destroyRef.destroyed){await N.cancel(),w=!0;break}let{done:Y,value:Z}=await N.read();if(Y)break;if(L.push(Z),b+=Z.length,this.maxResponseSize!==null&&b>this.maxResponseSize&&(await N.cancel(),Oe$1(this.maxResponseSize)),F){I=t.responseType===`text`?(I??``)+(O??=Ie$1(h)).decode(Z,{stream:!0}):void 0;let ue=()=>o.next({type:R.DownloadProgress,total:Number.isFinite(P)?P:void 0,loaded:b,partialText:I});x?x.run(ue):ue()}}}),w){o.complete();return}let Le=this.concatChunks(L,b);try{v=this.parseBody(t,Le,h,u)}catch(Y){o.error(new E({error:Y,headers:new m(i.headers),status:i.status,statusText:i.statusText,url:i.url||t.urlWithParams}));return}}u===0&&(u=v?We$1:0);let K=u>=200&&u<300,C=i.redirected,U=i.type;K?(o.next(new A({body:v,headers:c,status:u,statusText:a,url:l,redirected:C,responseType:U})),o.complete()):o.error(new E({error:v,headers:c,status:u,statusText:a,url:l,redirected:C,responseType:U}))}parseBody(t,n,o,s){switch(t.responseType){case`json`:let i=new TextDecoder().decode(n).replace(Ke,``);if(i===``)return null;try{return JSON.parse(i)}catch(c){if(s<200||s>=300)return i;throw c}case`text`:return Ie$1(o).decode(n);case`blob`:return new Blob([n],{type:o});case`arraybuffer`:return n.buffer}}createRequestInit(t){if(t.reportUploadProgress)throw new M$2(2824,!1);let n={},o;if(o=t.credentials,t.withCredentials&&(o=`include`),t.headers.forEach((s,i)=>n[s]=i.join(`,`)),t.headers.has(Ne)||(n[Ne]=qe),!t.headers.has(oe$1)){let s=t.detectContentTypeHeader();s!==null&&(n[oe$1]=s)}return{body:t.serializeBody(),method:t.method,headers:n,credentials:o,keepalive:t.keepalive,cache:t.cache,priority:t.priority,mode:t.mode,redirect:t.redirect,referrer:t.referrer,integrity:t.integrity,referrerPolicy:t.referrerPolicy}}concatChunks(t,n){let o=new Uint8Array(n),s=0;for(let i of t)o.set(i,s),s+=i.length;return o}static ɵfac=function(n){return new(n||r)};static ɵprov=sr$2({token:r,factory:r.ɵfac})}return r})();var ie=class{};function ae(){}function Ye(r){r.then(ae,ae)}function Oe$1(r){throw new M$2(-2825,!1)}var Ze=/charset=\s*["']?([^;"'\s]+)["']?/i;function Ie$1(r){let e=r.match(Ze);if(e!==null)try{return new TextDecoder(e[1])}catch{}return new TextDecoder}var He$1=new S(``,{factory:()=>!0});var Qe$1=`XSRF-TOKEN`;var et$1=new S(``,{factory:()=>Qe$1});var tt$1=`X-XSRF-TOKEN`;var rt$1=new S(``,{factory:()=>tt$1});var nt$1=(()=>{class r{cookieName=T(et$1);doc=T(qn$1);lastCookieString=``;lastToken=null;parseCount=0;getToken(){let t=this.doc.cookie||``;return t!==this.lastCookieString&&(this.parseCount++,this.lastToken=Te$2(t,this.cookieName),this.lastCookieString=t),this.lastToken}static ɵfac=function(n){return new(n||r)};static ɵprov=sr$2({token:r,factory:r.ɵfac})}return r})();var Ae$1=(()=>{class r{static ɵfac=function(n){return new(n||r)};static ɵprov=ie$1({token:r,factory:function(n){let o=null;return n?o=new(n||r):o=Ce$2(nt$1),o},providedIn:`root`})}return r})();function Fe$1(r,e){if(!T(He$1)||r.method===`GET`||r.method===`HEAD`)return e(r);try{let o=T(ne).href,{origin:s}=new URL(o),{origin:i}=new URL(r.url,s);if(s!==i)return e(r)}catch{return e(r)}let t=T(Ae$1).getToken(),n=T(rt$1);return t!=null&&!r.headers.has(n)&&(r=r.clone({headers:r.headers.set(n,t)})),e(r)}function ot(r,e){return e(r)}function st(r,e,t){return(n,o)=>ao$1(t,()=>e(n,s=>r(s,o)))}var ce$1=new S(``,{factory:()=>[Fe$1]});var Ce$1=new S(``);var Ue$1=new S(``,{factory:()=>!0});var de=(()=>{class r{static ɵfac=function(n){return new(n||r)};static ɵprov=ie$1({token:r,factory:function(n){let o=null;return n?o=new(n||r):o=Ce$2(G),o},providedIn:`root`})}return r})();var q$2=(()=>{class r{backend;injector;chain=null;pendingTasks=T(Os$1);contributeToStability=T(Ue$1);constructor(t,n){this.backend=t,this.injector=n}handle(t){if(this.chain===null){let o=this.injector.get(W$1,null,{skipSelf:!0}),s=o!==null&&this.backend===o,i=this.injector.get(Ce$1,[],s?{self:!0}:void 0),c=Array.from(new Set([...this.injector.get(ce$1),...i]));this.chain=c.reduceRight((a,l)=>st(a,l,this.injector),ot)}let n=this.chain;if(this.contributeToStability){let o=this.pendingTasks.add();return up(()=>n(t,s=>this.backend.handle(s))).pipe(nh(o))}else return up(()=>n(t,o=>this.backend.handle(o)))}static ɵfac=function(n){return new(n||r)(Ce$2(de),Ce$2(oe$2))};static ɵprov=ie$1({token:r,factory:r.ɵfac,providedIn:`root`})}return r})();var W$1=(()=>{class r{static ɵfac=function(n){return new(n||r)};static ɵprov=ie$1({token:r,factory:function(n){let o=null;return n?o=new(n||r):o=Ce$2(q$2),o},providedIn:`root`})}return r})();function se(r,e){return B({body:e},r)}var je$1=(()=>{class r{handler;constructor(t){this.handler=t}request(t,n,o={}){let s;if(t instanceof M$1)s=t;else{let a;o.headers instanceof m?a=o.headers:a=new m(o.headers);let l;o.params&&(o.params instanceof y?l=o.params:l=new y({fromObject:o.params})),s=new M$1(t,n,o.body!==void 0?o.body:null,{headers:a,context:o.context,params:l,reportProgress:o.reportProgress,reportUploadProgress:o.reportUploadProgress,reportDownloadProgress:o.reportDownloadProgress,responseType:o.responseType||`json`,withCredentials:o.withCredentials,transferCache:o.transferCache,keepalive:o.keepalive,priority:o.priority,cache:o.cache,mode:o.mode,redirect:o.redirect,credentials:o.credentials,referrer:o.referrer,referrerPolicy:o.referrerPolicy,integrity:o.integrity,timeout:o.timeout})}let i=Pp(s).pipe(Kp(a=>this.handler.handle(a)));if(t instanceof M$1||o.observe===`events`)return i;let c=i.pipe(Bt(a=>a instanceof A));switch(o.observe||`body`){case`body`:switch(s.responseType){case`arraybuffer`:return c.pipe(We$2(a=>{if(a.body!==null&&!(a.body instanceof ArrayBuffer))throw new M$2(2806,!1);return a.body}));case`blob`:return c.pipe(We$2(a=>{if(a.body!==null&&!(a.body instanceof Blob))throw new M$2(2807,!1);return a.body}));case`text`:return c.pipe(We$2(a=>{if(a.body!==null&&typeof a.body!=`string`)throw new M$2(2808,!1);return a.body}));default:return c.pipe(We$2(a=>a.body))}case`response`:return c;default:throw new M$2(2809,!1)}}delete(t,n={}){return this.request(`DELETE`,t,n)}get(t,n={}){return this.request(`GET`,t,n)}head(t,n={}){return this.request(`HEAD`,t,n)}jsonp(t,n){return this.request(`JSONP`,t,{params:new y().append(n,`JSONP_CALLBACK`),observe:`body`,responseType:`json`})}options(t,n={}){return this.request(`OPTIONS`,t,n)}patch(t,n,o={}){return this.request(`PATCH`,t,se(o,n))}post(t,n,o={}){return this.request(`POST`,t,se(o,n))}put(t,n,o={}){return this.request(`PUT`,t,se(o,n))}static ɵfac=function(n){return new(n||r)(Ce$2(W$1))};static ɵprov=ie$1({token:r,factory:r.ɵfac,providedIn:`root`})}return r})();var le=(function(r){return r[r.Interceptors=0]=`Interceptors`,r[r.LegacyInterceptors=1]=`LegacyInterceptors`,r[r.CustomXsrfConfiguration=2]=`CustomXsrfConfiguration`,r[r.NoXsrfProtection=3]=`NoXsrfProtection`,r[r.JsonpSupport=4]=`JsonpSupport`,r[r.RequestsMadeViaParent=5]=`RequestsMadeViaParent`,r[r.Fetch=6]=`Fetch`,r[r.Xhr=7]=`Xhr`,r})(le||{});function it$1(r,e){return{ɵkind:r,ɵproviders:e}}function at$1(...r){let e=[je$1,G,q$2,{provide:W$1,useExisting:q$2},{provide:de,useFactory:()=>T(G)},{provide:ce$1,useValue:Fe$1,multi:!0}];for(let t of r)e.push(...t.ɵproviders);return so$2(e)}function ct(r){return it$1(le.Interceptors,r.map(e=>({provide:ce$1,useValue:e,multi:!0})))}function fr$1(r,e){let n=!e?.manualCleanup?e?.injector?.get(he)??T(he):null,o=dt$1(e?.equal),s;e?.requireSync?s=To$2({kind:0},{equal:o}):s=To$2({kind:1,value:e?.initialValue},{equal:o});let i,c=r.subscribe({next:a=>s.set({kind:1,value:a}),error:a=>{s.set({kind:2,error:a}),i?.()},complete:()=>{i?.()}});if(e?.requireSync&&s().kind===0)throw new M$2(601,!1);return i=n?.onDestroy(c.unsubscribe.bind(c)),aE(()=>{let a=s();switch(a.kind){case 1:return a.value;case 2:throw a.error;case 0:throw new M$2(601,!1)}},{equal:e?.equal})}function dt$1(r=Object.is){return(e,t)=>e.kind===1&&t.kind===1&&r(e.value,t.value)}function di(i,n){return i?n?i.endsWith(`/`)?n.startsWith(`/`)?i+n.slice(1):i+n:n.startsWith(`/`)?i+n:`${i}/${n}`:i:n}function ui$1(i){let n=i.search(/#|\?|$/);return i[n-1]===`/`?i.slice(0,n-1)+i.slice(n):i}function Z(i){return i&&i[0]!==`?`?`?${i}`:i}var lt=(()=>{class i{historyGo(e){throw new Error(``)}static ɵfac=function(t){return new(t||i)};static ɵprov=ie$1({token:i,factory:()=>T(Tr),providedIn:`root`})}return i})();var xr=new S(``);var Tr=(()=>{class i extends lt{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,t){super(),this._platformLocation=e,this._baseHref=t??this._platformLocation.getBaseHrefFromDOM()??T(qn$1).location?.origin??``}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return di(this._baseHref,e)}path(e=!1){let t=this._platformLocation.pathname+Z(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${t}${r}`:t}pushState(e,t,r,o){let s=this.prepareExternalUrl(r+Z(o));this._platformLocation.pushState(e,t,s)}replaceState(e,t,r,o){let s=this.prepareExternalUrl(r+Z(o));this._platformLocation.replaceState(e,t,s)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static ɵfac=function(t){return new(t||i)(Ce$2(ne),Ce$2(xr,8))};static ɵprov=ie$1({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var mi$1=(()=>{class i{_subject=new Q;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let t=this._locationStrategy.getBaseHref();this._basePath=Lr(ui$1(li$1(t))),this._locationStrategy.onPopState(r=>{this._subject.next({url:this.path(!0),pop:!0,state:r.state,type:r.type})})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,t=``){return this.path()==this.normalize(e+Z(t))}normalize(e){return i.stripTrailingSlash(Or(this._basePath,li$1(e)))}prepareExternalUrl(e){return e&&e[0]!==`/`&&(e=`/`+e),this._locationStrategy.prepareExternalUrl(e)}go(e,t=``,r=null){this._locationStrategy.pushState(r,``,e,t),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Z(t)),r)}replaceState(e,t=``,r=null){this._locationStrategy.replaceState(r,``,e,t),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Z(t)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(t=>{this._notifyUrlChangeListeners(t.url,t.state)}),()=>{let t=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(t,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e=``,t){this._urlChangeListeners.forEach(r=>r(e,t))}subscribe(e,t,r){return this._subject.subscribe({next:e,error:t??void 0,complete:r??void 0})}static normalizeQueryParams=Z;static joinWithSlash=di;static stripTrailingSlash=ui$1;static ɵfac=function(t){return new(t||i)(Ce$2(lt))};static ɵprov=ie$1({token:i,factory:()=>Rr(),providedIn:`root`})}return i})();function Rr(){return new mi$1(Ce$2(lt))}function Or(i,n){if(!i||!n.startsWith(i))return n;let e=n.substring(i.length);return e===``||[`/`,`;`,`?`,`#`].includes(e[0])?e:n}function li$1(i){return i.replace(/\/index\.html$/,``)}function Lr(i){if(new RegExp(`^(https?:)?//`).test(i)){let[,e]=i.split(/\/\/[^\/]+/);return e}return i}var kr=(()=>{class i{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=T(pe);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let t=this._viewContainerRef;if(this._viewRef&&t.remove(t.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let r=this._createContextForwardProxy();this._viewRef=t.createEmbeddedView(this.ngTemplateOutlet,r,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector===`outlet`?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,t,r)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,t,r):!1,get:(e,t,r)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,t,r)}})}static ɵfac=function(t){return new(t||i)(si$1(ai$1))};static ɵdir=Gv({type:i,selectors:[[``,`ngTemplateOutlet`,``]],inputs:{ngTemplateOutletContext:`ngTemplateOutletContext`,ngTemplateOutlet:`ngTemplateOutlet`,ngTemplateOutletInjector:`ngTemplateOutletInjector`},features:[vg]})}return i})();var Zt$1=`browser`;function hi(i){return i===Zt$1}var Me=class{_doc;constructor(n){this._doc=n}manager};var dt=(()=>{class i extends Me{constructor(e){super(e)}supports(e){return!0}addEventListener(e,t,r,o){return e.addEventListener(t,r,o),()=>this.removeEventListener(e,t,r,o)}removeEventListener(e,t,r,o){return e.removeEventListener(t,r,o)}static ɵfac=function(t){return new(t||i)(Ce$2(qn$1))};static ɵprov=ie$1({token:i,factory:i.ɵfac})}return i})();var ht=new S(``);var Qt$1=(()=>{class i{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,t){this._zone=t,e.forEach(s=>{s.manager=this});let r=e.filter(s=>!(s instanceof dt));this._plugins=r.slice().reverse();let o=e.find(s=>s instanceof dt);o&&this._plugins.push(o)}addEventListener(e,t,r,o){return this._findPluginFor(t).addEventListener(e,t,r,o)}getZone(){return this._zone}_findPluginFor(e){let t=this._eventNameToPlugin.get(e);if(t)return t;if(t=this._plugins.find(o=>o.supports(e)),!t)throw new M$2(-5101,!1);return this._eventNameToPlugin.set(e,t),t}static ɵfac=function(t){return new(t||i)(Ce$2(ht),Ce$2(be$1))};static ɵprov=ie$1({token:i,factory:i.ɵfac})}return i})();var Yt$1=`ng-app-id`;function pi$1(i){for(let n of i)n.remove()}function gi(i,n){let e=n.createElement(`style`);return e.textContent=i,e}function Ur(i,n,e,t){let r=i.head?.querySelectorAll(`style[${Yt$1}="${n}"],link[${Yt$1}="${n}"]`);if(!r||r.length===0)return!1;for(let o of r)o.removeAttribute(Yt$1),o instanceof HTMLLinkElement?t.set(o.href.slice(o.href.lastIndexOf(`/`)+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function Xt$1(i,n){let e=n.createElement(`link`);return e.setAttribute(`rel`,`stylesheet`),e.setAttribute(`href`,i),e}var Jt$1=(()=>{class i{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,t,r,o={}){this.doc=e,this.appId=t,this.nonce=r,Ur(e,t,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,t){for(let r of e)this.addUsage(r,this.inline,gi);t?.forEach(r=>this.addUsage(r,this.external,Xt$1))}removeStyles(e,t){for(let r of e)this.removeUsage(r,this.inline);t?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,t,r){let o=t.get(e);o?o.usage++:t.set(e,{usage:1,elements:[...this.hosts].map(s=>this.addElement(s,r(e,this.doc)))})}removeUsage(e,t){let r=t.get(e);r&&(r.usage--,r.usage<=0&&(pi$1(r.elements),t.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])pi$1(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[t,{elements:r}]of this.inline)r.push(this.addElement(e,gi(t,this.doc)));for(let[t,{elements:r}]of this.external)r.push(this.addElement(e,Xt$1(t,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let t of[...this.inline.values(),...this.external.values()]){let r=[];for(let o of t.elements)o.parentNode===e?o.remove():r.push(o);t.elements=r}}addElement(e,t){return this.nonce&&t.setAttribute(`nonce`,this.nonce),e.appendChild(t)}static ɵfac=function(t){return new(t||i)(Ce$2(qn$1),Ce$2(Zl$1),Ce$2(Xh,8),Ce$2(Kh))};static ɵprov=ie$1({token:i,factory:i.ɵfac})}return i})();var qt$1={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`,math:`http://www.w3.org/1998/Math/MathML`};var en$1=/%COMP%/g;var vi=`%COMP%`;var Hr=`_nghost-${vi}`;var $r=`_ngcontent-${vi}`;var zr=!0;var Gr=new S(``,{factory:()=>zr});var Wr=new S(``);function Kr(i){return $r.replace(en$1,i)}function Zr(i){return Hr.replace(en$1,i)}function _i(i,n){return n.map(e=>e.replace(en$1,i))}var tn$1=(()=>{class i{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,t,r,o,s,c,u=null,m=null,l=null){this.eventManager=e,this.sharedStylesHost=t,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=s,this.ngZone=c,this.nonce=u,this.tracingService=m,this.cssVarNamespace=l??``,this.defaultRenderer=new Ie(e,s,c,this.tracingService,this.cssVarNamespace)}createRenderer(e,t){if(!e||!t)return this.defaultRenderer;let r=this.getOrCreateRenderer(e,t);return r instanceof ft?r.applyToHost(e):r instanceof Fe&&r.applyStyles(),r}getOrCreateRenderer(e,t){let r=this.rendererByCompId,o=r.get(t.id);if(!o){let s=this.doc,c=this.ngZone,u=this.eventManager,m=this.sharedStylesHost,l=this.removeStylesOnCompDestroy,F=this.tracingService;switch(t.encapsulation){case Ot$2.Emulated:o=new ft(u,m,t,this.appId,l,s,c,F,this.cssVarNamespace);break;case Ot$2.ShadowDom:return new mt(u,e,t,s,c,this.nonce,F,this.cssVarNamespace,m);case Ot$2.ExperimentalIsolatedShadowDom:return new mt(u,e,t,s,c,this.nonce,F,this.cssVarNamespace);default:o=new Fe(u,m,t,l,s,c,F,this.cssVarNamespace);break}r.set(t.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static ɵfac=function(t){return new(t||i)(Ce$2(Qt$1),Ce$2(sf),Ce$2(Zl$1),Ce$2(Gr),Ce$2(qn$1),Ce$2(be$1),Ce$2(Xh),Ce$2(Lt$1,8),Ce$2(Wr,8))};static ɵprov=ie$1({token:i,factory:i.ɵfac})}return i})();var Ie=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,t,r,o=``){this.eventManager=n,this.doc=e,this.ngZone=t,this.tracingService=r,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(qt$1[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(bi(n)?n.content:n).appendChild(e)}insertBefore(n,e,t){if(n){let r=bi(n)?n.content:n;if(t!=null&&t.parentNode!==r)throw new M$2(-5106,!1);r.insertBefore(e,t)}}removeChild(n,e){e.remove()}selectRootElement(n,e){let t=typeof n==`string`?this.doc.querySelector(n):n;if(!t)throw new M$2(-5104,!1);return e||(t.textContent=``),t}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,t,r){if(r){e=r+`:`+e;let o=qt$1[r];o?n.setAttributeNS(o,e,t):n.setAttribute(e,t)}else n.setAttribute(e,t)}removeAttribute(n,e,t){if(t){let r=qt$1[t];r?n.removeAttributeNS(r,e):n.removeAttribute(`${t}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,t,r){let o=e.startsWith(`--`);o&&(e=e.replace(`%NS%`,this.cssVarNamespace)),o||r&(jo$2.DashCase|jo$2.Important)?n.style.setProperty(e,t,r&jo$2.Important?`important`:``):n.style[e]=t}removeStyle(n,e,t){let r=e.startsWith(`--`);r&&(e=e.replace(`%NS%`,this.cssVarNamespace)),r||t&jo$2.DashCase?n.style.removeProperty(e):n.style[e]=``}setProperty(n,e,t){n!=null&&(n[e]=t)}setValue(n,e){n.nodeValue=e}listen(n,e,t,r){if(typeof n==`string`&&(n=re$1().getGlobalEventTarget(this.doc,n),!n))throw new M$2(-5102,!1);let o=this.decoratePreventDefault(t);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,r)}decoratePreventDefault(n){return e=>{if(e===`__ngUnwrap__`)return n;n(e)===!1&&e.preventDefault()}}};function bi(i){return i.tagName===`TEMPLATE`&&i.content!==void 0}var mt=class extends Ie{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,t,r,o,s,c,u,m){super(n,r,o,c,u),this.hostEl=e,this.sharedStylesHost=m,this.shadowRoot=e.attachShadow({mode:`open`}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let l=t.styles;l=_i(t.id,l).map(k=>k.replace(/%NS%/g,u));for(let k of l){let z=document.createElement(`style`);s&&z.setAttribute(`nonce`,s),z.textContent=k,this.shadowRoot.appendChild(z)}let F=t.getExternalStyles?.();if(F)for(let k of F){let z=Xt$1(k,r);s&&z.setAttribute(`nonce`,s),this.shadowRoot.appendChild(z)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,t){return super.insertBefore(this.nodeOrShadowRoot(n),e,t)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}};var Fe=class extends Ie{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,t,r,o,s,c,u,m){super(n,o,s,c,u),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=r;let l=t.styles,F=m?_i(m,l):l;this.styles=F.map(k=>k.replace(/%NS%/g,u)),this.styleUrls=t.getExternalStyles?.(m)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&dn$2.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}};var ft=class extends Fe{contentAttr;hostAttr;constructor(n,e,t,r,o,s,c,u,m){let l=r+`-`+t.id;super(n,e,t,o,s,c,u,m,l),this.contentAttr=Kr(l),this.hostAttr=Zr(l)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,``)}createElement(n,e){let t=super.createElement(n,e);return super.setAttribute(t,this.contentAttr,``),t}};var pt=class i extends Ee{supportsDOMEvents=!0;static makeCurrent(){ft$1(new i)}onAndCancel(n,e,t,r){return n.addEventListener(e,t,r),()=>{n.removeEventListener(e,t,r)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument(`fakeTitle`)}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e===`window`?window:e===`document`?n:e===`body`?n.body:null}getBaseHref(n){let e=qr();return e==null?null:Xr(e)}resetBaseElement(){xe=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return Te$2(document.cookie,n)}};var xe=null;function qr(){return xe=xe||document.head.querySelector(`base`),xe?xe.getAttribute(`href`):null}function Xr(i){return new URL(i,document.baseURI).pathname}var yi=[`alt`,`control`,`meta`,`shift`];var Qr={"\b":`Backspace`,"	":`Tab`,"":`Delete`,"\x1B":`Escape`,Del:`Delete`,Esc:`Escape`,Left:`ArrowLeft`,Right:`ArrowRight`,Up:`ArrowUp`,Down:`ArrowDown`,Menu:`ContextMenu`,Scroll:`ScrollLock`,Win:`OS`};var Jr={alt:i=>i.altKey,control:i=>i.ctrlKey,meta:i=>i.metaKey,shift:i=>i.shiftKey};var Di=(()=>{class i extends Me{constructor(e){super(e)}supports(e){return i.parseEventName(e)!=null}addEventListener(e,t,r,o){let s=i.parseEventName(t),c=i.eventCallback(s.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>re$1().onAndCancel(e,s.domEventName,c,o))}static parseEventName(e){let t=e.toLowerCase().split(`.`),r=t.shift();if(t.length===0||!(r===`keydown`||r===`keyup`))return null;let o=i._normalizeKey(t.pop()),s=``,c=t.indexOf(`code`);if(c>-1&&(t.splice(c,1),s=`code.`),yi.forEach(m=>{let l=t.indexOf(m);l>-1&&(t.splice(l,1),s+=m+`.`)}),s+=o,t.length!=0||o.length===0)return null;let u={};return u.domEventName=r,u.fullKey=s,u}static matchEventFullKeyCode(e,t){let r=Qr[e.key]||e.key,o=``;return t.indexOf(`code.`)>-1&&(r=e.code,o=`code.`),r==null||!r?!1:(r=r.toLowerCase(),r===` `?r=`space`:r===`.`&&(r=`dot`),yi.forEach(s=>{if(s!==r){let c=Jr[s];c(e)&&(o+=s+`.`)}}),o+=r,o===t)}static eventCallback(e,t,r){return o=>{i.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>t(o))}}static _normalizeKey(e){return e===`esc`?`escape`:e}static ɵfac=function(t){return new(t||i)(Ce$2(qn$1))};static ɵprov=ie$1({token:i,factory:i.ɵfac})}return i})();async function eo$1(i,n,e){return lL(B({rootComponent:i},to$1(n,e)))}function to$1(i,n){return{platformRef:n?.platformRef,appProviders:[...so$1,...i?.providers??[]],platformProviders:oo$1}}function no$1(){pt.makeCurrent()}function io$1(){return new Ye$1}function ro$1(){return Wg(document),document}var oo$1=[{provide:Kh,useValue:Zt$1},{provide:Yl$1,useValue:no$1,multi:!0},{provide:qn$1,useFactory:ro$1}];var so$1=[{provide:os$2,useValue:`root`},{provide:Ye$1,useFactory:io$1},{provide:ht,useClass:dt,multi:!0},{provide:ht,useClass:Di,multi:!0},tn$1,{provide:sf,useClass:Jt$1},{provide:Jt$1,useExisting:sf},Qt$1,{provide:tr$2,useExisting:tn$1},[]];var gu=(()=>{class i{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||``}static ɵfac=function(t){return new(t||i)(Ce$2(qn$1))};static ɵprov=ie$1({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();var Te$1=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵprov=ie$1({token:i,factory:function(t){let r=null;return t?r=new(t||i):r=Ce$2(co$1),r},providedIn:`root`})}return i})();var co$1=(()=>{class i extends Te$1{_doc=T(qn$1);sanitize(e,t){if(t==null)return null;switch(e){case W$2.NONE:return t;case W$2.HTML:return xa$1(t,`HTML`)?un$1(t):vm(this._doc,String(t)).toString();case W$2.STYLE:return xa$1(t,`Style`)?un$1(t):t;case W$2.SCRIPT:if(xa$1(t,`Script`))return un$1(t);throw new M$2(5200,!1);case W$2.URL:return xa$1(t,`URL`)?un$1(t):Aa$1(String(t));case W$2.RESOURCE_URL:if(xa$1(t,`ResourceURL`))return un$1(t);throw new M$2(-5201,!1);default:throw new M$2(5202,!1)}}bypassSecurityTrustHtml(e){return Jg(e)}bypassSecurityTrustStyle(e){return Xg(e)}bypassSecurityTrustScript(e){return em(e)}bypassSecurityTrustUrl(e){return tm(e)}bypassSecurityTrustResourceUrl(e){return nm(e)}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();var nn$1;try{nn$1=typeof Intl<`u`&&Intl.v8BreakIterator}catch{nn$1=!1}var L=(()=>{class i{_platformId=T(Kh);isBrowser=this._platformId?hi(this._platformId):typeof document==`object`&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||nn$1)&&typeof CSS<`u`&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!(`MSStream`in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();var rn$1;function Ci(){if(rn$1==null){let i=typeof document<`u`?document.head:null;rn$1=!!(i&&(i.createShadowRoot||i.attachShadow))}return rn$1}function on$1(i){if(Ci()){let n=i.getRootNode?i.getRootNode():null;if(typeof ShadowRoot<`u`&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function H(i){if(i.composedPath)try{return i.composedPath()[0]}catch{}return i.target}function Su(){return typeof __karma__<`u`&&!!__karma__||typeof jasmine<`u`&&!!jasmine||typeof jest<`u`&&!!jest||typeof Mocha<`u`&&!!Mocha}var Re$1;function Si(){if(Re$1==null&&typeof window<`u`)try{window.addEventListener(`test`,null,Object.defineProperty({},"passive",{get:()=>Re$1=!0}))}finally{Re$1=Re$1||!1}return Re$1}function be(i){return Si()?i:!!i.capture}var ve$1;var Ei=[`color`,`button`,`checkbox`,`date`,`datetime-local`,`email`,`file`,`hidden`,`image`,`month`,`number`,`password`,`radio`,`range`,`reset`,`search`,`submit`,`tel`,`text`,`time`,`url`,`week`];function Nu(){if(ve$1)return ve$1;if(typeof document!=`object`||!document)return ve$1=new Set(Ei),ve$1;let i=document.createElement(`input`);return ve$1=new Set(Ei.filter(n=>(i.setAttribute(`type`,n),i.type===n))),ve$1}var lo$1=new S(`cdk-dir-doc`,{providedIn:`root`,factory:()=>T(qn$1)});var mo$1=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function wi(i){let n=i?.toLowerCase()||``;return n===`auto`&&typeof navigator<`u`&&navigator?.language?mo$1.test(navigator.language)?`rtl`:`ltr`:n===`rtl`?`rtl`:`ltr`}var fo$1=(()=>{class i{get value(){return this.valueSignal()}valueSignal=To$2(`ltr`);change=new Pe$3;constructor(){let e=T(lo$1,{optional:!0});if(e){let t=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(wi(t||r||`ltr`))}}ngOnDestroy(){this.change.complete()}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();var Y$1=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Uv({type:i});static ɵinj=tl$1({})}return i})();var ho$1=[`*`,[[`mat-toolbar-row`]]];var po$1=[`*`,`mat-toolbar-row`];var go$1=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵdir=Gv({type:i,selectors:[[`mat-toolbar-row`]],hostAttrs:[1,`mat-toolbar-row`],exportAs:[`matToolbarRow`]})}return i})();var Wu=(()=>{class i{_elementRef=T(ar$2);_platform=T(L);_document=T(qn$1);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static ɵfac=function(t){return new(t||i)};static ɵcmp=Bv({type:i,selectors:[[`mat-toolbar`]],contentQueries:function(t,r,o){if(t&1&&$f(o,go$1,5),t&2){let s;bI(s=_I())&&(r._toolbarRows=s)}},hostAttrs:[1,`mat-toolbar`],hostVars:6,hostBindings:function(t,r){t&2&&(VI(r.color?`mat-`+r.color:``),Zf(`mat-toolbar-multiple-rows`,r._toolbarRows.length>0)(`mat-toolbar-single-row`,r._toolbarRows.length===0))},inputs:{color:`color`},exportAs:[`matToolbar`],ngContentSelectors:po$1,decls:2,vars:0,template:function(t,r){t&1&&(TI(ho$1),wI(0),wI(1,1))},styles:[`.mat-toolbar {
  background: var(--%NS%mat-toolbar-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--%NS%mat-toolbar-title-text-font, var(--%NS%mat-sys-title-large-font));
  font-size: var(--%NS%mat-toolbar-title-text-size, var(--%NS%mat-sys-title-large-size));
  line-height: var(--%NS%mat-toolbar-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-weight: var(--%NS%mat-toolbar-title-text-weight, var(--%NS%mat-sys-title-large-weight));
  letter-spacing: var(--%NS%mat-toolbar-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
  --%NS%mat-button-outlined-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2})}return i})();var Ku=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Uv({type:i});static ɵinj=tl$1({imports:[Y$1]})}return i})();function Oe(i){return i.buttons===0||i.detail===0}function Le(i){let n=i.touches&&i.touches[0]||i.changedTouches&&i.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}function q$1(i){return i instanceof ar$2?i.nativeElement:i}var Ai$1=new S(`cdk-input-modality-detector-options`);var Ni={ignoreKeys:[18,17,224,91,16]};var Mi=650;var sn$1={passive:!0,capture:!0};var Ii=(()=>{class i{_platform=T(L);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new In(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(t=>t===e.keyCode)||(this._modality.next(`keyboard`),this._mostRecentTarget=H(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<Mi||(this._modality.next(Oe(e)?`keyboard`:`mouse`),this._mostRecentTarget=H(e))};_onTouchstart=e=>{if(Le(e)){this._modality.next(`keyboard`);return}this._lastTouchMs=Date.now(),this._modality.next(`touch`),this._mostRecentTarget=H(e)};constructor(){let e=T(be$1),t=T(qn$1),r=T(Ai$1,{optional:!0});if(this._options=B(B({},Ni),r),this.modalityDetected=this._modality.pipe(sh(1)),this.modalityChanged=this.modalityDetected.pipe(Xp()),this._platform.isBrowser){let o=T(tr$2).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(t,`keydown`,this._onKeydown,sn$1),o.listen(t,`mousedown`,this._onMousedown,sn$1),o.listen(t,`touchstart`,this._onTouchstart,sn$1)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();var Pe$1=(function(i){return i[i.IMMEDIATE=0]=`IMMEDIATE`,i[i.EVENTUAL=1]=`EVENTUAL`,i})(Pe$1||{});var Fi$1=new S(`cdk-focus-monitor-default-options`);var gt$1=be({passive:!0,capture:!0});var an$1=(()=>{class i{_ngZone=T(be$1);_platform=T(L);_inputModalityDetector=T(Ii);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=T(qn$1);_stopInputModalityDetector=new Q;constructor(){let e=T(Fi$1,{optional:!0});this._detectionMode=e?.detectionMode||Pe$1.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let t=H(e);for(let r=t;r;r=r.parentElement)e.type===`focus`?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,t=!1){let r=q$1(e);if(!this._platform.isBrowser||r.nodeType!==1)return Pp();let o=on$1(r)||this._document,s=this._elementInfo.get(r);if(s)return t&&(s.checkChildren=!0),s.subject;let c={checkChildren:t,subject:new Q,rootNode:o};return this._elementInfo.set(r,c),this._registerGlobalListeners(c),c.subject}stopMonitoring(e){let t=q$1(e),r=this._elementInfo.get(t);r&&(r.subject.complete(),this._setClasses(t),this._elementInfo.delete(t),this._removeGlobalListeners(r))}focusVia(e,t,r){let o=q$1(e);o===this._document.activeElement?this._getClosestElementsInfo(o).forEach(([c,u])=>this._originChanged(c,t,u)):(this._setOrigin(t),typeof o.focus==`function`&&o.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,t)=>this.stopMonitoring(t))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?`touch`:`program`:this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?`mouse`:`program`}_shouldBeAttributedToTouch(e){return this._detectionMode===Pe$1.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,t){e.classList.toggle(`cdk-focused`,!!t),e.classList.toggle(`cdk-touch-focused`,t===`touch`),e.classList.toggle(`cdk-keyboard-focused`,t===`keyboard`),e.classList.toggle(`cdk-mouse-focused`,t===`mouse`),e.classList.toggle(`cdk-program-focused`,t===`program`)}_setOrigin(e,t=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e===`touch`&&t,this._detectionMode===Pe$1.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?Mi:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,t){let r=this._elementInfo.get(t),o=H(e);!r||!r.checkChildren&&t!==o||this._originChanged(t,this._getFocusOrigin(o),r)}_onBlur(e,t){let r=this._elementInfo.get(t);!r||r.checkChildren&&e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||(this._setClasses(t),this._emitOrigin(r,null))}_emitOrigin(e,t){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(t))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let t=e.rootNode,r=this._rootNodeFocusListenerCount.get(t)||0;r||this._ngZone.runOutsideAngular(()=>{t.addEventListener(`focus`,this._rootNodeFocusAndBlurListener,gt$1),t.addEventListener(`blur`,this._rootNodeFocusAndBlurListener,gt$1)}),this._rootNodeFocusListenerCount.set(t,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener(`focus`,this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(ch(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let t=e.rootNode;if(this._rootNodeFocusListenerCount.has(t)){let r=this._rootNodeFocusListenerCount.get(t);r>1?this._rootNodeFocusListenerCount.set(t,r-1):(t.removeEventListener(`focus`,this._rootNodeFocusAndBlurListener,gt$1),t.removeEventListener(`blur`,this._rootNodeFocusAndBlurListener,gt$1),this._rootNodeFocusListenerCount.delete(t))}--this._monitoredElementCount||(this._getWindow().removeEventListener(`focus`,this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,t,r){this._setClasses(e,t),this._emitOrigin(r,t),this._lastFocusOrigin=t}_getClosestElementsInfo(e){let t=[];return this._elementInfo.forEach((r,o)=>{(o===e||r.checkChildren&&o.contains(e))&&t.push([o,r])}),t}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:t,mostRecentModality:r}=this._inputModalityDetector;if(r!==`mouse`||!t||t===e||e.nodeName!==`INPUT`&&e.nodeName!==`TEXTAREA`||e.disabled)return!1;let o=e.labels;if(o){for(let s=0;s<o.length;s++)if(o[s].contains(t))return!0}return!1}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();var bt$1=new WeakMap;var ke=(()=>{class i{_appRef;_injector=T(pe);_environmentInjector=T(oe$2);load(e){let t=this._appRef=this._appRef||this._injector.get(ci$1),r=bt$1.get(t);r||(r={loaders:new Set,refs:[]},bt$1.set(t,r),t.onDestroy(()=>{bt$1.get(t)?.refs.forEach(o=>o.destroy()),bt$1.delete(t)})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(pL(e,{environmentInjector:this._environmentInjector})))}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();var vt$1;function bo$1(){if(vt$1===void 0&&(vt$1=null,typeof window<`u`)){let i=window;if(i.trustedTypes!==void 0)try{vt$1=i.trustedTypes.createPolicy(`angular#components`,{createHTML:n=>n})}catch(n){console.error(n)}}return vt$1}function re(i){return bo$1()?.createHTML(i)||i}function xi(i,n,e){i.innerHTML=re(e.sanitize(W$2.HTML,n)||``)}function cn(i){return Array.isArray(i)?i:[i]}var Ti$1=new Set;var oe;var _t$1=(()=>{class i{_platform=T(L);_nonce=T(Xh,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):_o$1}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&vo$1(e,this._nonce),this._matchMedia(e)}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();function vo$1(i,n){if(!Ti$1.has(i))try{oe||(oe=document.createElement(`style`),n&&oe.setAttribute(`nonce`,n),oe.setAttribute(`type`,`text/css`),document.head.appendChild(oe)),oe.sheet&&(oe.sheet.insertRule(`@media ${i.replace(/[{}]/g,``)} {body{ }}`,0),Ti$1.add(i))}catch(e){console.error(e)}}function _o$1(i){return{matches:i===`all`||i===``,media:i,addListener:()=>{},removeListener:()=>{}}}var yo$1=(()=>{class i{_mediaMatcher=T(_t$1);_zone=T(be$1);_queries=new Map;_destroySubject=new Q;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return Ri(cn(e)).some(r=>this._registerQuery(r).mql.matches)}observe(e){let o=Gp(Ri(cn(e)).map(s=>this._registerQuery(s).observable));return o=Vr(o.pipe(Di$1(1)),o.pipe(sh(1),Jp(0))),o.pipe(We$2(s=>{let c={matches:!1,breakpoints:{}};return s.forEach(({matches:u,query:m})=>{c.matches=c.matches||u,c.breakpoints[m]=u}),c}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let t=this._mediaMatcher.matchMedia(e),o={observable:new _(s=>{let c=u=>this._zone.run(()=>s.next(u));return t.addListener(c),()=>{t.removeListener(c)}}).pipe(ah(t),We$2(({matches:s})=>({query:e,matches:s})),ch(this._destroySubject)),mql:t};return this._queries.set(e,o),o}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();function Ri(i){return i.map(n=>n.split(`,`)).reduce((n,e)=>n.concat(e)).map(n=>n.trim())}var Do$1=(()=>{class i{create(e){return typeof MutationObserver>`u`?null:new MutationObserver(e)}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();var Tl$1=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Uv({type:i});static ɵinj=tl$1({providers:[Do$1]})}return i})();var Oi$1=new S(`liveAnnouncerElement`,{providedIn:`root`,factory:()=>null});var Li$1=new S(`LIVE_ANNOUNCER_DEFAULT_OPTIONS`);var So$1=0;var Eo$1=(()=>{class i{_ngZone=T(be$1);_defaultOptions=T(Li$1,{optional:!0});_liveElement;_document=T(qn$1);_sanitizer=T(Te$1);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=T(Oi$1,{optional:!0});this._liveElement=e||this._createLiveElement()}announce(e,...t){let r=this._defaultOptions,o,s;return t.length===1&&typeof t[0]==`number`?s=t[0]:[o,s]=t,this.clear(),clearTimeout(this._previousTimeout),o||(o=r&&r.politeness?r.politeness:`polite`),s==null&&r&&(s=r.duration),this._liveElement.setAttribute(`aria-live`,o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(c=>this._currentResolve=c)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e==`string`?this._liveElement.textContent=e:xi(this._liveElement,e,this._sanitizer),typeof s==`number`&&(this._previousTimeout=setTimeout(()=>this.clear(),s)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent=``)}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let e=`cdk-live-announcer-element`,t=this._document.getElementsByClassName(e),r=this._document.createElement(`div`);for(let o=0;o<t.length;o++)t[o].remove();return r.classList.add(e),r.classList.add(`cdk-visually-hidden`),r.setAttribute(`aria-atomic`,`true`),r.setAttribute(`aria-live`,`polite`),r.id=`cdk-live-announcer-${So$1++}`,this._document.body.appendChild(r),r}_exposeAnnouncerToModals(e){let t=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let r=0;r<t.length;r++){let o=t[r],s=o.getAttribute(`aria-owns`);s?s.indexOf(e)===-1&&o.setAttribute(`aria-owns`,s+` `+e):o.setAttribute(`aria-owns`,e)}}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();var wo=200;var yt$1=class{_letterKeyStream=new Q;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new Q;selectedItem=this._selectedItem;constructor(n,e){let t=typeof e?.debounceInterval==`number`?e.debounceInterval:wo;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(n),this._setupKeyHandler(t)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(n){this._selectedItemIndex=n}setItems(n){this._items=n}handleKey(n){let e=n.keyCode;n.key&&n.key.length===1?this._letterKeyStream.next(n.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(n){this._letterKeyStream.pipe(lh(e=>this._pressedLetters.push(e)),Jp(n),Bt(()=>this._pressedLetters.length>0),We$2(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let r=(this._selectedItemIndex+t)%this._items.length,o=this._items[r];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function Pi$1(i,...n){return n.length?n.some(e=>i[e]):i.altKey||i.shiftKey||i.ctrlKey||i.metaKey}var Dt$1=class{_items;_activeItemIndex=To$2(-1);_activeItem=To$2(null);_wrap=!1;_typeaheadSubscription=U.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=n=>n.disabled;constructor(n,e){this._items=n,n instanceof Fo$2?this._itemChangesSubscription=n.changes.subscribe(t=>this._itemsChanged(t.toArray())):Rs$1(n)&&(this._effectRef=Kl$1(()=>this._itemsChanged(n()),{injector:e}))}tabOut=new Q;change=new Q;skipPredicate(n){return this._skipPredicateFn=n,this}withWrap(n=!0){return this._wrap=n,this}withVerticalOrientation(n=!0){return this._vertical=n,this}withHorizontalOrientation(n){return this._horizontal=n,this}withAllowedModifierKeys(n){return this._allowedModifierKeys=n,this}withTypeAhead(n=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new yt$1(e,{debounceInterval:typeof n==`number`?n:void 0,skipPredicate:t=>this._skipPredicateFn(t)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(t=>{this.setActiveItem(t)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(n=!0){return this._homeAndEnd=n,this}withPageUpDown(n=!0,e=10){return this._pageUpAndDown={enabled:n,delta:e},this}setActiveItem(n){let e=this._activeItem();this.updateActiveItem(n),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(n){let e=n.keyCode,r=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(o=>!n[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&r){this.setNextItemActive();break}else return;case 38:if(this._vertical&&r){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&r){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&r){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&r){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&r){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()+this._pageUpAndDown.delta,s=this._getItemsArray().length;this._setActiveItemByIndex(o<s?o:s-1,-1);break}else return;default:(r||Pi$1(n,`shiftKey`))&&this._typeahead?.handleKey(n);return}this._typeahead?.reset(),n.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(n){let e=this._getItemsArray(),t=typeof n==`number`?n:e.indexOf(n),r=e[t];this._activeItem.set(r??null),this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(n){this._wrap?this._setActiveInWrapMode(n):this._setActiveInDefaultMode(n)}_setActiveInWrapMode(n){let e=this._getItemsArray();for(let t=1;t<=e.length;t++){let r=(this._activeItemIndex()+n*t+e.length)%e.length,o=e[r];if(!this._skipPredicateFn(o)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(n){this._setActiveItemByIndex(this._activeItemIndex()+n,n)}_setActiveItemByIndex(n,e){let t=this._getItemsArray();if(t[n]){for(;this._skipPredicateFn(t[n]);)if(n+=e,!t[n])return;this.setActiveItem(n)}}_getItemsArray(){return Rs$1(this._items)?this._items():this._items instanceof Fo$2?this._items.toArray():this._items}_itemsChanged(n){this._typeahead?.setItems(n);let e=this._activeItem();if(e){let t=n.indexOf(e);t>-1&&t!==this._activeItemIndex()&&(this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t))}}};var un=class extends Dt$1{_origin=`program`;setFocusOrigin(n){return this._origin=n,this}setActiveItem(n){super.setActiveItem(n),this.activeItem&&this.activeItem.focus(this._origin)}};var ki$1=new Map;var ln$1=class i{_appId=T(Zl$1);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=!1){this._appId!==`ng`&&(n+=this._appId);let t=ki$1.get(n);return t===void 0?t=0:t++,ki$1.set(n,t),`${n}${e?i._infix+`-`:``}${t}`}static ɵfac=function(e){return new(e||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})};var Fd$1={XSmall:`(max-width: 599.98px)`,Small:`(min-width: 600px) and (max-width: 959.98px)`,Medium:`(min-width: 960px) and (max-width: 1279.98px)`,Large:`(min-width: 1280px) and (max-width: 1919.98px)`,XLarge:`(min-width: 1920px)`,Handset:`(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)`,Tablet:`(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)`,Web:`(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)`,HandsetPortrait:`(max-width: 599.98px) and (orientation: portrait)`,TabletPortrait:`(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)`,WebPortrait:`(min-width: 840px) and (orientation: portrait)`,HandsetLandscape:`(max-width: 959.98px) and (orientation: landscape)`,TabletLandscape:`(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)`,WebLandscape:`(min-width: 1280px) and (orientation: landscape)`};var Ao$1=new S(`MATERIAL_ANIMATIONS`);var Vi$1=null;function No$1(){return T(Ao$1,{optional:!0})?.animationsDisabled||T(Jh,{optional:!0})===`NoopAnimations`?`di-disabled`:(Vi$1??=T(_t$1).matchMedia(`(prefers-reduced-motion)`).matches,Vi$1?`reduced-motion`:`enabled`)}function _e(){return No$1()!==`enabled`}function Pd(i){return i==null?``:typeof i==`string`?i:`${i}px`}function jd$1(i){return i!=null&&`${i}`!=`false`}var P=(function(i){return i[i.FADING_IN=0]=`FADING_IN`,i[i.VISIBLE=1]=`VISIBLE`,i[i.FADING_OUT=2]=`FADING_OUT`,i[i.HIDDEN=3]=`HIDDEN`,i})(P||{});var dn$1=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=P.HIDDEN;constructor(n,e,t,r=!1){this._renderer=n,this.element=e,this.config=t,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}};var Bi$1=be({passive:!0,capture:!0});var mn=class{_events=new Map;addHandler(n,e,t,r){let o=this._events.get(e);if(o){let s=o.get(t);s?s.add(r):o.set(t,new Set([r]))}else this._events.set(e,new Map([[t,new Set([r])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,Bi$1)})}removeHandler(n,e,t){let r=this._events.get(n);if(!r)return;let o=r.get(e);o&&(o.delete(t),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,Bi$1)))}_delegateEventHandler=n=>{let e=H(n);e&&this._events.get(n.type)?.forEach((t,r)=>{(r===e||r.contains(e))&&t.forEach(o=>o.handleEvent(n))})}};var Ve={enterDuration:225,exitDuration:150};var Mo$1=800;var ji$1=be({passive:!0,capture:!0});var Ui$1=[`mousedown`,`touchstart`];var Hi$1=[`mouseup`,`mouseleave`,`touchend`,`touchcancel`];var Io=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵcmp=Bv({type:i,selectors:[[`ng-component`]],hostAttrs:[`mat-ripple-style-loader`,``],decls:0,vars:0,template:function(t,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return i})();var Be=class i{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new mn;constructor(n,e,t,r,o){this._target=n,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=q$1(t)),o&&o.get(ke).load(Io)}fadeInRipple(n,e,t={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=B(B({},Ve),t.animation);t.centered&&(n=r.left+r.width/2,e=r.top+r.height/2);let s=t.radius||Fo$1(n,e,r),c=n-r.left,u=e-r.top,m=o.enterDuration,l=document.createElement(`div`);l.classList.add(`mat-ripple-element`),l.style.left=`${c-s}px`,l.style.top=`${u-s}px`,l.style.height=`${s*2}px`,l.style.width=`${s*2}px`,t.color!=null&&(l.style.backgroundColor=t.color),l.style.transitionDuration=`${m}ms`,this._containerElement.appendChild(l);let F=window.getComputedStyle(l),k=F.transitionProperty,z=F.transitionDuration,Pt=k===`none`||z===`0s`||z===`0s, 0s`||r.width===0&&r.height===0,Q=new dn$1(this,l,t,Pt);l.style.transform=`scale3d(1, 1, 1)`,Q.state=P.FADING_IN,t.persistent||(this._mostRecentTransientRipple=Q);let We=null;return!Pt&&(m||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let Nn=()=>{We&&(We.fallbackTimer=null),clearTimeout(Mn),this._finishRippleTransition(Q)},kt=()=>this._destroyRipple(Q),Mn=setTimeout(kt,m+100);l.addEventListener(`transitionend`,Nn),l.addEventListener(`transitioncancel`,kt),We={onTransitionEnd:Nn,onTransitionCancel:kt,fallbackTimer:Mn}}),this._activeRipples.set(Q,We),(Pt||!m)&&this._finishRippleTransition(Q),Q}fadeOutRipple(n){if(n.state===P.FADING_OUT||n.state===P.HIDDEN)return;let e=n.element,t=B(B({},Ve),n.config.animation);e.style.transitionDuration=`${t.exitDuration}ms`,e.style.opacity=`0`,n.state=P.FADING_OUT,(n._animationForciblyDisabledThroughCss||!t.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let e=q$1(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,Ui$1.forEach(t=>{i._eventManager.addHandler(this._ngZone,t,e,this)}))}handleEvent(n){n.type===`mousedown`?this._onMousedown(n):n.type===`touchstart`?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Hi$1.forEach(e=>{this._triggerElement.addEventListener(e,this,ji$1)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===P.FADING_IN?this._startFadeOutTransition(n):n.state===P.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:t}=n.config;n.state=P.VISIBLE,!t&&(!e||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=P.HIDDEN,e!==null&&(n.element.removeEventListener(`transitionend`,e.onTransitionEnd),n.element.removeEventListener(`transitioncancel`,e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove()}_onMousedown(n){let e=Oe(n),t=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Mo$1;!this._target.rippleDisabled&&!e&&!t&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!Le(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=n.changedTouches;if(e)for(let t=0;t<e.length;t++)this.fadeInRipple(e[t].clientX,e[t].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let e=n.state===P.VISIBLE||n.config.terminateOnPointerUp&&n.state===P.FADING_IN;!n.config.persistent&&e&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(Ui$1.forEach(e=>i._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(Hi$1.forEach(e=>n.removeEventListener(e,this,ji$1)),this._pointerUpEventsRegistered=!1))}};function Fo$1(i,n,e){let t=Math.max(Math.abs(i-e.left),Math.abs(i-e.right)),r=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(t*t+r*r)}var fn=new S(`mat-ripple-global-options`);var Jd$1=(()=>{class i{_elementRef=T(ar$2);_animationsDisabled=_e();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=T(be$1),t=T(L),r=T(fn,{optional:!0}),o=T(pe);this._globalOptions=r||{},this._rippleRenderer=new Be(this,e,this._elementRef,t,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:B(B(B({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,t=0,r){return typeof e==`number`?this._rippleRenderer.fadeInRipple(e,t,B(B({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,B(B({},this.rippleConfig),e))}static ɵfac=function(t){return new(t||i)};static ɵdir=Gv({type:i,selectors:[[``,`mat-ripple`,``],[``,`matRipple`,``]],hostAttrs:[1,`mat-ripple`],hostVars:2,hostBindings:function(t,r){t&2&&Zf(`mat-ripple-unbounded`,r.unbounded)},inputs:{color:[0,`matRippleColor`,`color`],unbounded:[0,`matRippleUnbounded`,`unbounded`],centered:[0,`matRippleCentered`,`centered`],radius:[0,`matRippleRadius`,`radius`],animation:[0,`matRippleAnimation`,`animation`],disabled:[0,`matRippleDisabled`,`disabled`],trigger:[0,`matRippleTrigger`,`trigger`]},exportAs:[`matRipple`]})}return i})();var xo$1={capture:!0};var To$1=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var hn=`mat-ripple-loader-uninitialized`;var pn=`mat-ripple-loader-class-name`;var $i$1=`mat-ripple-loader-centered`;var Ct$1=`mat-ripple-loader-disabled`;var zi$1=(()=>{class i{_document=T(qn$1);_animationsDisabled=_e();_globalRippleOptions=T(fn,{optional:!0});_platform=T(L);_ngZone=T(be$1);_injector=T(pe);_eventCleanups;_hosts=new Map;constructor(){let e=T(tr$2).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>To$1.map(t=>e.listen(this._document,t,this._onInteraction,xo$1)))}ngOnDestroy(){let e=this._hosts.keys();for(let t of e)this.destroyRipple(t);this._eventCleanups.forEach(t=>t())}configureRipple(e,t){e.setAttribute(hn,this._globalRippleOptions?.namespace??``),(t.className||!e.hasAttribute(pn))&&e.setAttribute(pn,t.className||``),t.centered&&e.setAttribute($i$1,``),t.disabled&&e.setAttribute(Ct$1,``)}setDisabled(e,t){let r=this._hosts.get(e);r?(r.target.rippleDisabled=t,!t&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))):t?e.setAttribute(Ct$1,``):e.removeAttribute(Ct$1)}_onInteraction=e=>{let t=H(e);if(t instanceof HTMLElement){let r=t.closest(`[${hn}="${this._globalRippleOptions?.namespace??``}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(`.mat-ripple`)?.remove();let t=this._document.createElement(`span`);t.classList.add(`mat-ripple`,e.getAttribute(pn)),e.append(t);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??Ve.enterDuration,s=this._animationsDisabled?0:r?.animation?.exitDuration??Ve.exitDuration,c={rippleDisabled:this._animationsDisabled||r?.disabled||e.hasAttribute(Ct$1),rippleConfig:{centered:e.hasAttribute($i$1),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:s}}},u=new Be(c,this._ngZone,t,this._platform,this._injector),m=!c.rippleDisabled;m&&u.setupTriggerEvents(e),this._hosts.set(e,{target:c,renderer:u,hasSetUpEvents:m}),e.removeAttribute(hn)}destroyRipple(e){let t=this._hosts.get(e);t&&(t.renderer._removeTriggerEvents(),this._hosts.delete(e))}static ɵfac=function(t){return new(t||i)};static ɵprov=sr$2({token:i,factory:i.ɵfac})}return i})();var Gi$1=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵcmp=Bv({type:i,selectors:[[`structural-styles`]],decls:0,vars:0,template:function(t,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return i})();var Ro$1=new S(`MAT_BUTTON_CONFIG`);function Wi$1(i){return i==null?void 0:dL(i)}var Ki$1=(()=>{class i{_elementRef=T(ar$2);_ngZone=T(be$1);_animationsDisabled=_e();_config=T(Ro$1,{optional:!0});_focusMonitor=T(an$1);_cleanupClick;_renderer=T(ua);_rippleLoader=T(zi$1);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=oL(!1,{transform:uL});constructor(){T(ke).load(Gi$1);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e=`program`,t){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,t):this._elementRef.nativeElement.focus(t)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static ɵfac=function(t){return new(t||i)};static ɵdir=Gv({type:i,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(t,r){t&2&&(kf(`disabled`,r._getDisabledAttribute())(`aria-disabled`,r._getAriaDisabled())(`tabindex`,r._getTabIndex()),VI(r.color?`mat-`+r.color:``),Zf(`mat-mdc-button-progress-indicator-shown`,r.showProgress())(`mat-mdc-button-disabled`,r.disabled)(`mat-mdc-button-disabled-interactive`,r.disabledInteractive)(`mat-unthemed`,!r.color)(`_mat-animation-noopable`,r._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,uL],disabled:[2,`disabled`,`disabled`,uL],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,uL],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,uL],tabIndex:[2,`tabIndex`,`tabIndex`,Wi$1],_tabindex:[2,`tabindex`,`_tabindex`,Wi$1],showProgress:[1,`showProgress`]}})}return i})();var Zi$1=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Uv({type:i});static ɵinj=tl$1({imports:[Y$1]})}return i})();var Oo$1=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``]],[[``,`progressIndicator`,``]]];var Lo$1=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]`,`[progressIndicator]`];function Po$1(i,n){i&1&&(tc$1(0,`div`,2),wI(1,3),nc$1())}var Yi$1=new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var Am=(()=>{class i extends Ki$1{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let e=ko$1(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let t=this._elementRef.nativeElement.classList,r=this._appearance?Yi$1.get(this._appearance):null,o=Yi$1.get(e);r&&t.remove(...r),t.add(...o),this._appearance=e}static ɵfac=function(t){return new(t||i)};static ɵcmp=Bv({type:i,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[Nf],ngContentSelectors:Lo$1,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(t,r){t&1&&(TI(Oo$1),Ff(0,`span`,0),wI(1),tc$1(2,`span`,1),wI(3,1),nc$1(),wI(4,2),aI(5,Po$1,2,0,`div`,2),Ff(6,`span`,3)(7,`span`,4)),t&2&&(Zf(`mdc-button__ripple`,!r._isFab)(`mdc-fab__ripple`,r._isFab),my(5),cI(r.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})}return i})();function ko$1(i){return i.hasAttribute(`mat-raised-button`)?`elevated`:i.hasAttribute(`mat-stroked-button`)?`outlined`:i.hasAttribute(`mat-flat-button`)?`filled`:i.hasAttribute(`mat-button`)?`text`:null}var Nm=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Uv({type:i});static ɵinj=tl$1({imports:[Zi$1,Y$1]})}return i})();function qi$1(i){return Error(`Unable to find icon with the name "${i}"`)}function Vo$1(){return Error(`Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.`)}function Xi$1(i){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${i}".`)}function Qi$1(i){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${i}".`)}var W=class{url;svgText;options;svgElement=null;constructor(n,e,t){this.url=n,this.svgText=e,this.options=t}};var er$1=(()=>{class i{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=[`material-icons`,`mat-ligature-font`];constructor(e,t,r,o){this._httpClient=e,this._sanitizer=t,this._errorHandler=o,this._document=r}addSvgIcon(e,t,r){return this.addSvgIconInNamespace(``,e,t,r)}addSvgIconLiteral(e,t,r){return this.addSvgIconLiteralInNamespace(``,e,t,r)}addSvgIconInNamespace(e,t,r,o){return this._addSvgIconConfig(e,t,new W(r,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,r,o){let s=this._sanitizer.sanitize(W$2.HTML,r);if(!s)throw Qi$1(r);let c=re(s);return this._addSvgIconConfig(e,t,new W(``,c,o))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace(``,e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace(``,e,t)}addSvgIconSetInNamespace(e,t,r){return this._addSvgIconSetConfig(e,new W(t,null,r))}addSvgIconSetLiteralInNamespace(e,t,r){let o=this._sanitizer.sanitize(W$2.HTML,t);if(!o)throw Qi$1(t);let s=re(o);return this._addSvgIconSetConfig(e,new W(``,s,r))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(W$2.RESOURCE_URL,e);if(!t)throw Xi$1(e);let r=this._cachedIconsByUrl.get(t);return r?Pp(St$1(r)):this._loadSvgIconFromConfig(new W(e,null)).pipe(lh(o=>this._cachedIconsByUrl.set(t,o)),We$2(o=>St$1(o)))}getNamedSvgIcon(e,t=``){let r=Ji$1(t,e),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(t,e),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let s=this._iconSetConfigs.get(t);return s?this._getSvgFromIconSetConfigs(e,s):Fp(qi$1(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Pp(St$1(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(We$2(t=>St$1(t)))}_getSvgFromIconSetConfigs(e,t){let r=this._extractIconWithNameFromAnySet(e,t);if(r)return Pp(r);return Zp(t.filter(s=>!s.svgText).map(s=>this._loadSvgIconSetFromConfig(s).pipe(Ii$1(c=>{let m=`Loading icon set URL: ${this._sanitizer.sanitize(W$2.RESOURCE_URL,s.url)} failed: ${c.message}`;return this._errorHandler.handleError(new Error(m)),Pp(null)})))).pipe(We$2(()=>{let s=this._extractIconWithNameFromAnySet(e,t);if(!s)throw qi$1(e);return s}))}_extractIconWithNameFromAnySet(e,t){for(let r=t.length-1;r>=0;r--){let o=t[r];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let s=this._svgElementFromConfig(o),c=this._extractSvgIconFromSet(s,e,o.options);if(c)return c}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(lh(t=>e.svgText=t),We$2(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Pp(null):this._fetchIcon(e).pipe(lh(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,r){let o=e.querySelector(`[id="${t}"]`);if(!o)return null;let s=o.cloneNode(!0);if(s.removeAttribute(`id`),s.nodeName.toLowerCase()===`svg`)return this._setSvgAttributes(s,r);if(s.nodeName.toLowerCase()===`symbol`)return this._setSvgAttributes(this._toSvgElement(s),r);let c=this._svgElementFromString(re(`<svg></svg>`));return c.appendChild(s),this._setSvgAttributes(c,r)}_svgElementFromString(e){let t=this._document.createElement(`DIV`);t.innerHTML=e;let r=t.querySelector(`svg`);if(!r)throw Error(`<svg> tag not found`);return r}_toSvgElement(e){let t=this._svgElementFromString(re(`<svg></svg>`)),r=e.attributes;for(let o=0;o<r.length;o++){let{name:s,value:c}=r[o];s!==`id`&&t.setAttribute(s,c)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[o].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute(`fit`,``),e.setAttribute(`height`,`100%`),e.setAttribute(`width`,`100%`),e.setAttribute(`preserveAspectRatio`,`xMidYMid meet`),e.setAttribute(`focusable`,`false`),t&&t.viewBox&&e.setAttribute(`viewBox`,t.viewBox),e}_fetchIcon(e){let{url:t,options:r}=e,o=r?.withCredentials??!1;if(!this._httpClient)throw Vo$1();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let s=this._sanitizer.sanitize(W$2.RESOURCE_URL,t);if(!s)throw Xi$1(t);let c=this._inProgressUrlFetches.get(s);if(c)return c;let u=this._httpClient.get(s,{responseType:`text`,withCredentials:o}).pipe(We$2(m=>re(m)),nh(()=>this._inProgressUrlFetches.delete(s)),wi$1());return this._inProgressUrlFetches.set(s,u),u}_addSvgIconConfig(e,t,r){return this._svgIconConfigs.set(Ji$1(e,t),r),this}_addSvgIconSetConfig(e,t){let r=this._iconSetConfigs.get(e);return r?r.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](t,e);if(o)return Bo$1(o)?new W(o.url,null,o.options):new W(o,null)}}static ɵfac=function(t){return new(t||i)(Ce$2(je$1,8),Ce$2(Te$1),Ce$2(qn$1,8),Ce$2(Ye$1))};static ɵprov=ie$1({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();function St$1(i){return i.cloneNode(!0)}function Ji$1(i,n){return i+`:`+n}function Bo$1(i){return!!(i.url&&i.options)}var jo$1=[`*`];var Uo$1=new S(`MAT_ICON_DEFAULT_OPTIONS`);var Ho$1=new S(`mat-icon-location`,{providedIn:`root`,factory:()=>{let i=T(qn$1),n=i?i.location:null;return{getPathname:()=>n?n.pathname+n.search:``}}});var tr$1=[`clip-path`,`color-profile`,`src`,`cursor`,`fill`,`filter`,`marker`,`marker-start`,`marker-mid`,`marker-end`,`mask`,`stroke`];var $o$1=tr$1.map(i=>`[${i}]`).join(`, `);var zo$1=/^url\(['"]?#(.*?)['"]?\)$/;var Km=(()=>{class i{_elementRef=T(ar$2);_iconRegistry=T(er$1);_location=T(Ho$1);_errorHandler=T(Ye$1);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=U.EMPTY;constructor(){let e=T(new dp(`aria-hidden`),{optional:!0}),t=T(Uo$1,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute(`aria-hidden`,`true`)}_splitIconName(e){if(!e)return[``,``];let t=e.split(`:`);switch(t.length){case 1:return[``,t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let r=e.childNodes[t];(r.nodeType!==1||r.nodeName.toLowerCase()===`svg`)&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),t.forEach(r=>e.classList.add(r)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes(`mat-ligature-font`)&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e==`string`?e.trim().split(` `)[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences;t&&t.forEach((r,o)=>{r.forEach(s=>{o.setAttribute(s.name,`url('${e}#${s.value}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll($o$1),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<t.length;o++)tr$1.forEach(s=>{let c=t[o],u=c.getAttribute(s),m=u?u.match(zo$1):null;if(m){let l=r.get(c);l||(l=[],r.set(c,l)),l.push({name:s,value:m[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,r]=this._splitIconName(e);t&&(this._svgNamespace=t),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,t).pipe(Di$1(1)).subscribe(o=>this._setSvgElement(o),o=>{let s=`Error retrieving icon ${t}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(s))})}}static ɵfac=function(t){return new(t||i)};static ɵcmp=Bv({type:i,selectors:[[`mat-icon`]],hostAttrs:[`role`,`img`,1,`mat-icon`,`notranslate`],hostVars:10,hostBindings:function(t,r){t&2&&(kf(`data-mat-icon-type`,r._usingFontIcon()?`font`:`svg`)(`data-mat-icon-name`,r._svgName||r.fontIcon)(`data-mat-icon-namespace`,r._svgNamespace||r.fontSet)(`fontIcon`,r._usingFontIcon()?r.fontIcon:null),VI(r.color?`mat-`+r.color:``),Zf(`mat-icon-inline`,r.inline)(`mat-icon-no-color`,r.color!==`primary`&&r.color!==`accent`&&r.color!==`warn`))},inputs:{color:`color`,inline:[2,`inline`,`inline`,uL],svgIcon:`svgIcon`,fontSet:`fontSet`,fontIcon:`fontIcon`},exportAs:[`matIcon`],ngContentSelectors:jo$1,decls:1,vars:0,template:function(t,r){t&1&&(TI(),wI(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})}return i})();var Zm=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Uv({type:i});static ɵinj=tl$1({imports:[Y$1]})}return i})();var ur$1=(()=>{class i{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,t){this._renderer=e,this._elementRef=t}setProperty(e,t){this._renderer.setProperty(this._elementRef.nativeElement,e,t)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty(`disabled`,e)}static ɵfac=function(t){return new(t||i)(si$1(ua),si$1(ar$2))};static ɵdir=Gv({type:i})}return i})();var Go=(()=>{class i extends ur$1{static ɵfac=(()=>{let e;return function(r){return(e||(e=Fg(i)))(r||i)}})();static ɵdir=Gv({type:i,features:[Nf]})}return i})();var Wo=new S(``);var Ko$1={provide:Wo,useExisting:Xr$1(()=>lr$1),multi:!0};function Zo$1(){let i=re$1()?re$1().getUserAgent():``;return/android (\d+)/.test(i.toLowerCase())}var Yo$1=new S(``);var lr$1=(()=>{class i extends ur$1{_compositionMode;_composing=!1;constructor(e,t,r){super(e,t),this._compositionMode=r,this._compositionMode??=!Zo$1()}writeValue(e){let t=e??``;this.setProperty(`value`,t)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static ɵfac=function(t){return new(t||i)(si$1(ua),si$1(ar$2),si$1(Yo$1,8))};static ɵdir=Gv({type:i,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(t,r){t&1&&Bf(`input`,function(s){return r._handleInput(s.target.value)})(`blur`,function(){return r.onTouched()})(`compositionstart`,function(){return r._compositionStart()})(`compositionend`,function(s){return r._compositionEnd(s.target.value)})},standalone:!1,features:[rE([Ko$1]),Nf]})}return i})();function _n(i){return i==null||yn(i)===0}function yn(i){return i==null?null:Array.isArray(i)||typeof i==`string`?i.length:i instanceof Set?i.size:null}var Dn=new S(``);var dr$1=new S(``);var qo$1=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var gn=class{static min(n){return Xo$1(n)}static max(n){return Qo$1(n)}static required(n){return mr$1(n)}static requiredTrue(n){return Jo$1(n)}static email(n){return es$1(n)}static minLength(n){return ts$1(n)}static maxLength(n){return ns$1(n)}static pattern(n){return is$1(n)}static nullValidator(n){return wt$1()}static compose(n){return vr$1(n)}static composeAsync(n){return _r$1(n)}};function Xo$1(i){return n=>{if(n.value==null||i==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e<i?{min:{min:i,actual:n.value}}:null}}function Qo$1(i){return n=>{if(n.value==null||i==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e>i?{max:{max:i,actual:n.value}}:null}}function mr$1(i){return _n(i.value)?{required:!0}:null}function Jo$1(i){return i.value===!0?null:{required:!0}}function es$1(i){return _n(i.value)||qo$1.test(i.value)?null:{email:!0}}function ts$1(i){return n=>{let e=n.value?.length??yn(n.value);return e===null||e===0?null:e<i?{minlength:{requiredLength:i,actualLength:e}}:null}}function ns$1(i){return n=>{let e=n.value?.length??yn(n.value);return e!==null&&e>i?{maxlength:{requiredLength:i,actualLength:e}}:null}}function is$1(i){if(!i)return wt$1;let n,e;return typeof i==`string`?(e=``,i.charAt(0)!==`^`&&(e+=`^`),e+=i,i.charAt(i.length-1)!==`$`&&(e+=`$`),n=new RegExp(e)):(e=i.toString(),n=i),t=>{if(_n(t.value))return null;let r=t.value;return n.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function wt$1(i){return null}function fr(i){return i!=null}function hr$1(i){return Ka$1(i)?De$2(i):i}function pr(i){let n={};return i.forEach(e=>{n=e!=null?B(B({},n),e):n}),Object.keys(n).length===0?null:n}function gr$1(i,n){return n.map(e=>e(i))}function rs$1(i){return!i.validate}function br$1(i){return i.map(n=>rs$1(n)?n:e=>n.validate(e))}function vr$1(i){if(!i)return null;let n=i.filter(fr);return n.length==0?null:function(e){return pr(gr$1(e,n))}}function Cn(i){return i!=null?vr$1(br$1(i)):null}function _r$1(i){if(!i)return null;let n=i.filter(fr);return n.length==0?null:function(e){return Zp(gr$1(e,n).map(hr$1)).pipe(We$2(pr))}}function Sn(i){return i!=null?_r$1(br$1(i)):null}function nr$1(i,n){return i===null?[n]:Array.isArray(i)?[...i,n]:[i,n]}function yr(i){return i._rawValidators}function Dr(i){return i._rawAsyncValidators}function bn(i){return i?Array.isArray(i)?i:[i]:[]}function At$1(i,n){return Array.isArray(i)?i.includes(n):i===n}function ir$1(i,n){let e=bn(n);return bn(i).forEach(r=>{At$1(e,r)||e.push(r)}),e}function rr$1(i,n){return bn(n).filter(e=>!At$1(i,e))}var Nt$1=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=Cn(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=Sn(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,e){return this.control?this.control.hasError(n,e):!1}getError(n,e){return this.control?this.control.getError(n,e):null}};var Ce=class extends Nt$1{name;get formDirective(){return null}get path(){return null}};var je=`VALID`;var Et$1=`INVALID`;var ye=`PENDING`;var Ue=`DISABLED`;var X=class{};var Mt$1=class extends X{value;source;constructor(n,e){super(),this.value=n,this.source=e}};var $e=class extends X{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e}};var ze=class extends X{touched;source;constructor(n,e){super(),this.touched=n,this.source=e}};var De=class extends X{status;source;constructor(n,e){super(),this.status=n,this.source=e}};var It$1=class extends X{source;constructor(n){super(),this.source=n}};var Se=class extends X{source;constructor(n){super(),this.source=n}};function Cr(i){return(Ot$1(i)?i.validators:i)||null}function os$1(i){return Array.isArray(i)?Cn(i):i||null}function Sr(i,n){return(Ot$1(n)?n.asyncValidators:i)||null}function ss$1(i){return Array.isArray(i)?Sn(i):i||null}function Ot$1(i){return i!=null&&!Array.isArray(i)&&typeof i==`object`}function as$1(i,n,e){let t=i.controls;if(!(n?Object.keys(t):t).length)throw new M$2(1e3,``);if(!Er(t,e))throw new M$2(1001,``)}function cs$1(i,n,e){i._forEachChild((t,r)=>{if(e[r]===void 0)throw new M$2(-1002,``)})}var Ft$1=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=To$2(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this._assignValidators(n),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return up(this.statusReactive)}set status(n){up(()=>this.statusReactive.set(n))}_status=aE(()=>this.statusReactive());statusReactive=To$2(void 0);get valid(){return this.status===je}get invalid(){return this.status===Et$1}get pending(){return this.status===ye}get disabled(){return this.status===Ue}get enabled(){return this.status!==Ue}errors;get pristine(){return up(this.pristineReactive)}set pristine(n){up(()=>this.pristineReactive.set(n))}_pristine=aE(()=>this.pristineReactive());pristineReactive=To$2(!0);get dirty(){return!this.pristine}get touched(){return up(this.touchedReactive)}set touched(n){up(()=>this.touchedReactive.set(n))}_touched=aE(()=>this.touchedReactive());touchedReactive=To$2(!1);get untouched(){return!this.touched}_events=new Q;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(ir$1(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(ir$1(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(rr$1(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(rr$1(n,this._rawAsyncValidators))}hasValidator(n){return At$1(this._rawValidators,n)}hasAsyncValidator(n){return At$1(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let e=this.touched===!1;this.touched=!0;let t=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched($$1(B({},n),{sourceControl:t})),e&&n.emitEvent!==!1&&this._events.next(new ze(!0,t))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n))}markAsUntouched(n={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let t=n.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:t})}),n.onlySelf||this._parent?._updateTouched(n,t),e&&n.emitEvent!==!1&&this._events.next(new ze(!1,t))}markAsDirty(n={}){let e=this.pristine===!0;this.pristine=!1;let t=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty($$1(B({},n),{sourceControl:t})),e&&n.emitEvent!==!1&&this._events.next(new $e(!1,t))}markAsPristine(n={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let t=n.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,t),e&&n.emitEvent!==!1&&this._events.next(new $e(!0,t))}markAsPending(n={}){this.status=ye;let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new De(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending($$1(B({},n),{sourceControl:e}))}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=Ue,this.errors=null,this._forEachChild(r=>{r.disable($$1(B({},n),{onlySelf:!0}))}),this._updateValue();let t=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Mt$1(this.value,t)),this._events.next(new De(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors($$1(B({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=je,this._forEachChild(t=>{t.enable($$1(B({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors($$1(B({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(t=>t(!1))}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let t=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===je||this.status===ye)&&this._runAsyncValidator(t,n.emitEvent)}let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Mt$1(this.value,e)),this._events.next(new De(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity($$1(B({},n),{sourceControl:e}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Ue:je}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=ye,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:n!==!1};let t=hr$1(this.asyncValidator(this));this._asyncValidationSubscription=t.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(`.`)),e.length===0)?null:e.reduce((t,r)=>t&&t._find(r),this)}getError(n,e){let t=e?this.get(e):this;return t?.errors?t.errors[n]:null}hasError(n,e){return!!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,t){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||t)&&this._events.next(new De(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,t)}_initObservables(){this.valueChanges=new Pe$3,this.statusChanges=new Pe$3}_calculateStatus(){return this._allControlsDisabled()?Ue:this.errors?Et$1:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(ye)?ye:this._anyControlsHaveStatus(Et$1)?Et$1:je}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let t=!this._anyControlsDirty(),r=this.pristine!==t;this.pristine=t,n.onlySelf||this._parent?._updatePristine(n,e),r&&this._events.next(new $e(this.pristine,e))}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new ze(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){Ot$1(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=os$1(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=ss$1(this._rawAsyncValidators)}_updateHasRequiredValidator(){up(()=>this._hasRequired.set(this.hasValidator(gn.required)))}};function Er(i,n){return Object.hasOwn(i,n)}function us$1(i){return i.tagName===`INPUT`||i.tagName===`SELECT`||i.tagName===`TEXTAREA`}function ls$1(i,n,e,t){switch(e){case`name`:i.setAttribute(n,e,t);break;case`disabled`:case`readonly`:case`required`:t?i.setAttribute(n,e,``):i.removeAttribute(n,e);break;case`max`:case`min`:case`minLength`:case`maxLength`:t!==void 0?i.setAttribute(n,e,t.toString()):i.removeAttribute(n,e);break}}var vn=class{kind;context;control;message;constructor({kind:n,context:e,control:t}){this.kind=n,this.context=e,this.control=t}};var ds$1=(()=>{class i{_validator=wt$1;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let t=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(t),this._validator=this._enabled?this.createValidator(t):wt$1,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static ɵfac=function(t){return new(t||i)};static ɵdir=Gv({type:i,features:[vg]})}return i})();var ms$1={provide:Dn,useExisting:Xr$1(()=>wr),multi:!0};var wr=(()=>{class i extends ds$1{required;inputName=`required`;normalizeInput=uL;createValidator=e=>mr$1;enabled(e){return e}static ɵfac=(()=>{let e;return function(r){return(e||(e=Fg(i)))(r||i)}})();static ɵdir=Gv({type:i,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(t,r){t&2&&kf(`required`,r._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[rE([ms$1]),Nf]})}return i})();var Ar=new S(``,{factory:()=>fs$1});var fs$1=`always`;function or$1(i,n,e=!0){let t=()=>{};n?.valueAccessor?.registerOnChange(t),n?.valueAccessor?.registerOnTouched(t),Tt$1(i,n),i&&(n._invokeOnDestroyCallbacks(),i._registerOnCollectionChange(()=>{}))}function xt$1(i,n){i.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n)})}function Nr(i,n){let e=yr(i);n.validator!==null?i.setValidators(nr$1(e,n.validator)):typeof e==`function`&&i.setValidators([e]);let t=Dr(i);n.asyncValidator!==null?i.setAsyncValidators(nr$1(t,n.asyncValidator)):typeof t==`function`&&i.setAsyncValidators([t]);let r=()=>i.updateValueAndValidity();xt$1(n._rawValidators,r),xt$1(n._rawAsyncValidators,r)}function Tt$1(i,n){let e=!1;if(i!==null){if(n.validator!==null){let r=yr(i);if(Array.isArray(r)&&r.length>0){let o=r.filter(s=>s!==n.validator);o.length!==r.length&&(e=!0,i.setValidators(o))}}if(n.asyncValidator!==null){let r=Dr(i);if(Array.isArray(r)&&r.length>0){let o=r.filter(s=>s!==n.asyncValidator);o.length!==r.length&&(e=!0,i.setAsyncValidators(o))}}}let t=()=>{};return xt$1(n._rawValidators,t),xt$1(n._rawAsyncValidators,t),e}function Mr(i,n){Nr(i,n)}function hs$1(i,n){return Tt$1(i,n)}function ps$1(i){return Object.getPrototypeOf(i.constructor)===Go}function Ir(i,n){i._syncPendingControls(),n.forEach(e=>{let t=e.control;t.updateOn===`submit`&&t._pendingChange&&(e.viewToModelUpdate(t._pendingValue),t._pendingChange=!1)})}function gs$1(i,n){if(!n)return null;let e,t,r;return n.forEach(o=>{o.constructor===lr$1?e=o:ps$1(o)?t=o:r=o}),r||t||e||null}function bs$1(i,n){let e=i.indexOf(n);e>-1&&i.splice(e,1)}var sr$1=class extends Nt$1{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof Se&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=gs$1(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;constructor(n,e,t){super(),this.injector=n,this.renderer=e,this.rawValueAccessors=t,this.injector?.get(he)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let n=this.injector?.get(cL);if(!this.control||!n)return;let e=n.markForCheck.bind(n);this.subscription=new U,this.subscription.add(this.control.valueChanges.subscribe(e)),this.subscription.add(this.control.statusChanges.subscribe(e)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=this.control.events.subscribe(t=>{t instanceof Se&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&this.control.addValidators(this.parseErrorsValidator)}ngControlCreate(n){!n.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=!0,n.listenToCustomControlModel(r=>{this.control?.setValue(r,{emitModelToViewChange:!1}),this.control?.markAsDirty(),this.viewToModelUpdate(r)}),n.listenToCustomControlOutput(`touch`,()=>{this.control?.markAsTouched()}),this.customControlBindings={},this.isNativeFormElement=us$1(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof wr))}ngControlUpdate(n,e){if(!this.isCustomControlBased)return;let t=this.control,r=this.customControlBindings;Object.is(r.value,t.value)||(r.value=t.value,n.setCustomControlModelInput(t.value)),this.bindControlProperty(n,r,`touched`,t.touched),this.bindControlProperty(n,r,`dirty`,t.dirty),this.bindControlProperty(n,r,`valid`,t.valid),this.bindControlProperty(n,r,`invalid`,t.invalid),this.bindControlProperty(n,r,`pending`,t.pending),this.bindControlProperty(n,r,`disabled`,t.disabled),this.shouldBindRequired&&this.bindControlProperty(n,r,`required`,this.isRequired);let o=t.errors;if(r.errors!==o){r.errors=o;let s=this._convertErrors(o);n.setInputOnDirectives(`errors`,s)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(n,e,t,r){if(e[t]===r)return;e[t]=r;let o=n.setInputOnDirectives(t,r);this.isNativeFormElement&&!o&&(t===`disabled`||t===`required`)&&this.renderer&&ls$1(this.renderer,n.nativeElement,t,r)}_convertErrors(n){if(n===null)return[];let e=this.control;return Object.entries(n).map(([t,r])=>new vn({context:r,kind:t,control:e}))}setParseErrorSource(n){if(n===void 0)return;let e=null,t=aE(()=>{let r=n();return r.length===0?null:r.reduce((o,s)=>(o[s.kind]=s,o),{})});this.parseErrorsValidator=(()=>e).bind(this),Kl$1(()=>{e=t(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:!1}))}};var Rt$1=class extends Ft$1{constructor(n,e,t){super(Cr(e),Sr(t,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,e){return this._find(n)||(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,t={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}removeControl(n,e={}){let t=this._find(n);t&&t._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(n,e,t={}){let r=this._find(n);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}contains(n){return this._find(n)?.enabled===!0}setValue(n,e={}){up(()=>{cs$1(this,!0,n),Object.keys(n).forEach(t=>{as$1(this,!0,t),this.controls[t].setValue(n[t],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(t=>{let r=this._find(t);r&&r.patchValue(n[t],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(n={},e={}){this._forEachChild((t,r)=>{t.reset(n?n[r]:null,$$1(B({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new Se(this))}getRawValue(){return this._reduceChildren({},(n,e,t)=>(n[t]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(e,t)=>t._syncPendingControls()?!0:e);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let t=this.controls[e];t&&n(t,e)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[e,t]of Object.entries(this.controls))if(this.contains(e)&&n(t))return!0;return!1}_reduceValue(){return this._reduceChildren({},(e,t,r)=>((t.enabled||this.disabled)&&(e[r]=t.value),e))}_reduceChildren(n,e){let t=n;return this._forEachChild((r,o)=>{t=e(t,r,o)}),t}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return Er(this.controls,n)?this.controls[n]:null}};var vs$1={provide:Ce,useExisting:Xr$1(()=>_s$1)};var He=Promise.resolve();var _s$1=(()=>{class i extends Ce{callSetDisabledState;get submitted(){return up(this.submittedReactive)}_submitted=aE(()=>this.submittedReactive());submittedReactive=To$2(!1);_directives=new Set;form;ngSubmit=new Pe$3;options;constructor(e,t,r){super(),this.callSetDisabledState=r,this.form=new Rt$1({},Cn(e),Sn(t))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){He.then(()=>{e.control=this._findContainer(e.path).registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){He.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){He.then(()=>{let t=this._findContainer(e.path),r=new Rt$1({});Mr(r,e),t.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){He.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,t){He.then(()=>{this.form.get(e.path).setValue(t)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),Ir(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new It$1(this.control)),e?.target?.method===`dialog`}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static ɵfac=function(t){return new(t||i)(si$1(Dn,10),si$1(dr$1,10),si$1(Ar,8))};static ɵdir=Gv({type:i,selectors:[[`form`,3,`ngNoForm`,``,3,`formGroup`,``,3,`formArray`,``],[`ng-form`],[``,`ngForm`,``]],hostBindings:function(t,r){t&1&&Bf(`submit`,function(s){return r.onSubmit(s)})(`reset`,function(){return r.onReset()})},inputs:{options:[0,`ngFormOptions`,`options`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[rE([vs$1]),Nf]})}return i})();function ar$1(i,n){let e=i.indexOf(n);e>-1&&i.splice(e,1)}function cr$1(i){return typeof i==`object`&&i!==null&&Object.keys(i).length===2&&`value`in i&&`disabled`in i}var ys$1=class extends Ft$1{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,e,t){super(Cr(e),Sr(t,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Ot$1(e)&&(e.nonNullable||e.initialValueIsDefault)&&(cr$1(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,e={}){up(()=>{this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(t=>t(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(n,e={}){this.setValue(n,e)}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new Se(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){ar$1(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){ar$1(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){cr$1(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var Ds$1=i=>i instanceof ys$1;var Cs$1=(()=>{class i extends Ce{callSetDisabledState;get submitted(){return up(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=aE(()=>this._submittedReactive());_submittedReactive=To$2(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,t,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(t)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){this._checkFormPresent(),Object.hasOwn(e,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Tt$1(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let t=this.form.get(e.path);return e._setupWithForm(t,this.callSetDisabledState),t.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),t}getControl(e){return this.form.get(e.path)}removeControl(e){or$1(e.control||null,e,!1),bs$1(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,t){this.form.get(e.path).setValue(t)}onReset(){this.resetForm()}resetForm(e=void 0,t={}){this.form.reset(e,t),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,Ir(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new It$1(this.control)),e?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(e=>{let t=e.control,r=this.form.get(e.path);t!==r&&(or$1(t||null,e),Ds$1(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let t=this.form.get(e.path);Mr(t,e),t.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let t=this.form?.get(e.path);t&&hs$1(t,e)&&t.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Nr(this.form,this),this._oldForm&&Tt$1(this._oldForm,this)}_checkFormPresent(){this.form}static ɵfac=function(t){return new(t||i)(si$1(Dn,10),si$1(dr$1,10),si$1(Ar,8))};static ɵdir=Gv({type:i,features:[Nf,vg]})}return i})();var Ss$1={provide:Ce,useExisting:Xr$1(()=>Es$1)};var Es$1=(()=>{class i extends Cs$1{form=null;ngSubmit=new Pe$3;get control(){return this.form}static ɵfac=(()=>{let e;return function(r){return(e||(e=Fg(i)))(r||i)}})();static ɵdir=Gv({type:i,selectors:[[``,`formGroup`,``]],hostBindings:function(t,r){t&1&&Bf(`submit`,function(s){return r.onSubmit(s)})(`reset`,function(){return r.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[rE([Ss$1]),Nf]})}return i})();var Ge$1=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}};var En=class extends Ge$1{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(n,e,t,r,o,s){super(),this.component=n,this.viewContainerRef=e,this.injector=t,this.projectableNodes=r,this.bindings=o||null,this.directives=s||null}};var wn=class extends Ge$1{templateRef;viewContainerRef;context;injector;constructor(n,e,t,r){super(),this.templateRef=n,this.viewContainerRef=e,this.context=t,this.injector=r}get origin(){return this.templateRef.elementRef}attach(n,e=this.context){return this.context=e,super.attach(n)}detach(){return this.context=void 0,super.detach()}};var An$1=class extends Ge$1{element;constructor(n){super(),this.element=n instanceof ar$2?n.nativeElement:n}};var Lt=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof En)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof wn)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof An$1)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var Fr=class extends Lt{outletElement;_appRef;_defaultInjector;constructor(n,e,t){super(),this.outletElement=n,this._appRef=e,this._defaultInjector=t}attachComponentPortal(n){let e;if(n.viewContainerRef){let t=n.injector||n.viewContainerRef.injector,r=t.get(hn$1,null,{optional:!0})||void 0;e=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:t,ngModuleRef:r,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),this.setDisposeFn(()=>e.destroy())}else{let t=this._appRef,r=n.injector||this._defaultInjector||pe.NULL,o=r.get(oe$2,t.injector);e=pL(n.component,{elementInjector:r,environmentInjector:o,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),t.attachView(e.hostView),this.setDisposeFn(()=>{t.viewCount>0&&t.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=n,e}attachTemplatePortal(n){let e=n.viewContainerRef,t=e.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return t.rootNodes.forEach(r=>this.outletElement.appendChild(r)),t.detectChanges(),this.setDisposeFn(()=>{let r=e.indexOf(t);r!==-1&&e.remove(r)}),this._attachedPortal=n,t}attachDomPortal=n=>{let e=n.element;e.parentNode;let t=this.outletElement.ownerDocument.createComment(`dom-portal`);e.parentNode.insertBefore(t,e),this.outletElement.appendChild(e),this._attachedPortal=n,super.setDisposeFn(()=>{t.parentNode&&t.parentNode.replaceChild(e,t)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(n){return n.hostView.rootNodes[0]}};var Df=(()=>{class i extends Lt{_moduleRef=T(hn$1,{optional:!0});_document=T(qn$1);_viewContainerRef=T(ai$1);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new Pe$3;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let t=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,r=t.createComponent(e.component,{index:t.length,injector:e.injector||t.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return t!==this._viewContainerRef&&this._getRootNode().appendChild(r.hostView.rootNodes[0]),super.setDisposeFn(()=>r.destroy()),this._attachedPortal=e,this._attachedRef=r,this.attached.emit(r),r}attachTemplatePortal(e){e.setAttachedHost(this);let t=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=t,this.attached.emit(t),t}attachDomPortal=e=>{let t=e.element;t.parentNode;let r=this._document.createComment(`dom-portal`);e.setAttachedHost(this),t.parentNode.insertBefore(r,t),this._getRootNode().appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(t,r)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static ɵfac=(()=>{let e;return function(r){return(e||(e=Fg(i)))(r||i)}})();static ɵdir=Gv({type:i,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[Nf]})}return i})();var Cf=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Uv({type:i});static ɵinj=tl$1({})}return i})();var b=`primary`;var rn=Symbol(`RouteTitle`);var Fi=class{params;constructor(i){this.params=i||{}}has(i){return Object.hasOwn(this.params,i)}get(i){if(this.has(i)){let e=this.params[i];return Array.isArray(e)?e[0]:e}return null}getAll(i){if(this.has(i)){let e=this.params[i];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function et(t){return new Fi(t)}function Ti(t,i,e){for(let n=0;n<t.length;n++){let r=t[n],a=i[n];if(r[0]===`:`)e[r.substring(1)]=a;else if(r!==a.path)return!1}return!0}function xa(t,i,e){let n=e.path.split(`/`),r=n.indexOf(`**`);if(r===-1){if(n.length>t.length||e.pathMatch===`full`&&(i.hasChildren()||n.length<t.length))return null;let s={},p=t.slice(0,n.length);return Ti(n,p,s)?{consumed:p,posParams:s}:null}if(r!==n.lastIndexOf(`**`))return null;let a=n.slice(0,r),o=n.slice(r+1);if(a.length+o.length>t.length||e.pathMatch===`full`&&i.hasChildren()&&e.path!==`**`)return null;let l={};return!Ti(a,t.slice(0,a.length),l)||!Ti(o,t.slice(t.length-o.length),l)?null:{consumed:t,posParams:l}}function kn(t){return new Promise((i,e)=>{t.pipe(rh()).subscribe({next:n=>i(n),error:n=>e(n)})})}function Qo(t,i){if(t.length!==i.length)return!1;for(let e=0;e<t.length;++e)if(!Re(t[e],i[e]))return!1;return!0}function Re(t,i){let e=t?ki(t):void 0,n=i?ki(i):void 0;if(!e||!n||e.length!=n.length)return!1;let r;for(let a=0;a<e.length;a++)if(r=e[a],!ya(t[r],i[r]))return!1;return!0}function ki(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function ya(t,i){if(Array.isArray(t)&&Array.isArray(i)){if(t.length!==i.length)return!1;let e=[...t].sort(),n=[...i].sort();return e.every((r,a)=>n[a]===r)}else return t===i}function Zo(t){return t.length>0?t[t.length-1]:null}function it(t){return jp(t)?t:Ka$1(t)?De$2(Promise.resolve(t)):Pp(t)}function Sa(t){return jp(t)?kn(t):Promise.resolve(t)}var Ko={exact:wa,subset:Na};var Ca={exact:Yo,subset:Xo,ignored:()=>!0};var Yi={paths:`exact`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`exact`};var bt={paths:`subset`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`subset`};function Xi(t,i,e){let n=t instanceof te?t:i.parseUrl(t);return aE(()=>Li(i.lastSuccessfulNavigation()?.finalUrl??new te,n,B(B({},bt),e)))}function Li(t,i,e){return Ko[e.paths](t.root,i.root,e.matrixParams)&&Ca[e.queryParams](t.queryParams,i.queryParams)&&!(e.fragment===`exact`&&t.fragment!==i.fragment)}function Yo(t,i){return Re(t,i)}function wa(t,i,e){if(!Je(t.segments,i.segments)||!Pn(t.segments,i.segments,e)||t.numberOfChildren!==i.numberOfChildren)return!1;for(let n in i.children)if(!t.children[n]||!wa(t.children[n],i.children[n],e))return!1;return!0}function Xo(t,i){return Object.keys(i).length<=Object.keys(t).length&&Object.keys(i).every(e=>ya(t[e],i[e]))}function Na(t,i,e){return Ma(t,i,i.segments,e)}function Ma(t,i,e,n){if(t.segments.length>e.length){let r=t.segments.slice(0,e.length);return!(!Je(r,e)||i.hasChildren()||!Pn(r,e,n))}else if(t.segments.length===e.length){if(!Je(t.segments,e)||!Pn(t.segments,e,n))return!1;for(let r in i.children)if(!t.children[r]||!Na(t.children[r],i.children[r],n))return!1;return!0}else{let r=e.slice(0,t.segments.length),a=e.slice(t.segments.length);return!Je(t.segments,r)||!Pn(t.segments,r,n)||!t.children[b]?!1:Ma(t.children[b],i,a,n)}}function Pn(t,i,e){return i.every((n,r)=>Ca[e](t[r].parameters,n.parameters))}var te=class{root;queryParams;fragment;_queryParamMap;constructor(i=new M([],{}),e={},n=null){this.root=i,this.queryParams=e,this.fragment=n}get queryParamMap(){return this._queryParamMap??=et(this.queryParams),this._queryParamMap}toString(){return ts.serialize(this)}};var M=class{segments;children;parent=null;constructor(i,e){this.segments=i,this.children=e,Object.values(e).forEach(n=>n.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return On(this)}};var Ge=class{path;parameters;_parameterMap;constructor(i,e){this.path=i,this.parameters=e}get parameterMap(){return this._parameterMap??=et(this.parameters),this._parameterMap}toString(){return Ra(this)}};function Jo(t,i){return Je(t,i)&&t.every((e,n)=>Re(e.parameters,i[n].parameters))}function Je(t,i){return t.length!==i.length?!1:t.every((e,n)=>e.path===i[n].path)}function es(t,i){let e=[];return Object.entries(t.children).forEach(([n,r])=>{n===b&&(e=e.concat(i(r,n)))}),Object.entries(t.children).forEach(([n,r])=>{n!==b&&(e=e.concat(i(r,n)))}),e}var Nt=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:()=>new We})}return t})();var We=class{parse(i){let e=new ji(i);return new te(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(i){return`${`/${Vt(i.root,!0)}`}${rs(i.queryParams)}${typeof i.fragment==`string`?`#${ns(i.fragment)}`:``}`}};var ts=new We;function On(t){return t.segments.map(i=>Ra(i)).join(`/`)}function Vt(t,i){if(!t.hasChildren())return On(t);if(i){let e=t.children[b]?Vt(t.children[b],!1):``,n=[];return Object.entries(t.children).forEach(([r,a])=>{r!==b&&n.push(`${r}:${Vt(a,!1)}`)}),n.length>0?`${e}(${n.join(`//`)})`:e}else{let e=es(t,(n,r)=>r===b?[Vt(t.children[b],!1)]:[`${r}:${Vt(n,!1)}`]);return Object.keys(t.children).length===1&&t.children[b]!=null?`${On(t)}/${e[0]}`:`${On(t)}/(${e.join(`//`)})`}}function Ea(t){return encodeURIComponent(t).replace(/%40/g,`@`).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`)}function Tn(t){return Ea(t).replace(/%3B/gi,`;`)}function ns(t){return encodeURI(t)}function Ui(t){return Ea(t).replace(/\(/g,`%28`).replace(/\)/g,`%29`).replace(/%26/gi,`&`)}function Fn(t){return decodeURIComponent(t)}function pa(t){return Fn(t.replace(/\+/g,`%20`))}function Ra(t){return`${Ui(t.path)}${is(t.parameters)}`}function is(t){return Object.entries(t).map(([i,e])=>`;${Ui(i)}=${Ui(e)}`).join(``)}function rs(t){let i=Object.entries(t).map(([e,n])=>Array.isArray(n)?n.map(r=>`${Tn(e)}=${Tn(r)}`).join(`&`):`${Tn(e)}=${Tn(n)}`).filter(e=>e);return i.length?`?${i.join(`&`)}`:``}var as=/^[^\/()?;#]+/;function Ai(t){let i=t.match(as);return i?i[0]:``}var os=/^[^\/()?;=#]+/;function ss(t){let i=t.match(os);return i?i[0]:``}var ls=/^[^=?&#]+/;function ds(t){let i=t.match(ls);return i?i[0]:``}var cs=/^[^&#]+/;function us(t){let i=t.match(cs);return i?i[0]:``}var ji=class{url;remaining;constructor(i){this.url=i,this.remaining=i}parseRootSegment(){for(;this.consumeOptional(`/`););return this.remaining===``||this.peekStartsWith(`?`)||this.peekStartsWith(`#`)?new M([],{}):new M([],this.parseChildren())}parseQueryParams(){let i={};if(this.consumeOptional(`?`))do this.parseQueryParam(i);while(this.consumeOptional(`&`));return i}parseFragment(){return this.consumeOptional(`#`)?decodeURIComponent(this.remaining):null}parseChildren(i=0){if(i>50)throw new M$2(4010,!1);if(this.remaining===``)return{};this.consumeOptional(`/`);let e=[];for(this.peekStartsWith(`(`)||e.push(this.parseSegment());this.peekStartsWith(`/`)&&!this.peekStartsWith(`//`)&&!this.peekStartsWith(`/(`);)this.capture(`/`),e.push(this.parseSegment());let n={};this.peekStartsWith(`/(`)&&(this.capture(`/`),n=this.parseParens(!0,i));let r={};return this.peekStartsWith(`(`)&&(r=this.parseParens(!1,i)),(e.length>0||Object.keys(n).length>0)&&(r[b]=new M(e,n)),r}parseSegment(){let i=Ai(this.remaining);if(i===``&&this.peekStartsWith(`;`))throw new M$2(4009,!1);return this.capture(i),new Ge(Fn(i),this.parseMatrixParams())}parseMatrixParams(){let i={};for(;this.consumeOptional(`;`);)this.parseParam(i);return i}parseParam(i){let e=ss(this.remaining);if(!e)return;this.capture(e);let n=``;if(this.consumeOptional(`=`)){let r=Ai(this.remaining);r&&(n=r,this.capture(n))}i[Fn(e)]=Fn(n)}parseQueryParam(i){let e=ds(this.remaining);if(!e)return;this.capture(e);let n=``;if(this.consumeOptional(`=`)){let o=us(this.remaining);o&&(n=o,this.capture(n))}let r=pa(e),a=pa(n);if(Object.hasOwn(i,r)){let o=i[r];Array.isArray(o)||(o=[o],i[r]=o),o.push(a)}else i[r]=a}parseParens(i,e){let n=Object.create(null);for(this.capture(`(`);!this.consumeOptional(`)`)&&this.remaining.length>0;){let r=Ai(this.remaining),a=this.remaining[r.length];if(a!==`/`&&a!==`)`&&a!==`;`)throw new M$2(4010,!1);let o;r.indexOf(`:`)>-1?(o=r.slice(0,r.indexOf(`:`)),this.capture(o),this.capture(`:`)):i&&(o=b);let l=this.parseChildren(e+1);n[o??b]=Object.keys(l).length===1&&l[b]?l[b]:new M([],l),this.consumeOptional(`//`)}return n}peekStartsWith(i){return this.remaining.startsWith(i)}consumeOptional(i){return this.peekStartsWith(i)?(this.remaining=this.remaining.substring(i.length),!0):!1}capture(i){if(!this.consumeOptional(i))throw new M$2(4011,!1)}};function Da(t){return t.segments.length>0?new M([],{[b]:t}):t}function Ia(t){let i=Object.create(null);for(let[n,r]of Object.entries(t.children)){let a=Ia(r);if(n===b&&a.segments.length===0&&a.hasChildren())for(let[o,l]of Object.entries(a.children))i[o]=l;else(a.segments.length>0||a.hasChildren())&&(i[n]=a)}return ms(new M(t.segments,i))}function ms(t){if(t.numberOfChildren===1&&t.children[b]){let i=t.children[b];return new M(t.segments.concat(i.segments),i.children)}return t}function Qe(t){return t instanceof te}function Ta(t,i,e=null,n=null,r=new We){return Pa(Aa(t),i,e,n,r)}function Aa(t){let i;function e(a){let o={};for(let s of a.children){let p=e(s);o[s.outlet]=p}let l=new M(a.url,o);return a===t&&(i=l),l}let r=Da(e(t.root));return i??r}function Pa(t,i,e,n,r){let a=t;for(;a.parent;)a=a.parent;if(i.length===0)return Pi(a,a,a,e,n,r);let o=fs(i);if(o.toRoot())return Pi(a,a,new M([],{}),e,n,r);let l=ps(o,a,t),s=l.processChildren?Gt(l.segmentGroup,l.index,o.commands):Fa(l.segmentGroup,l.index,o.commands);return Pi(a,l.segmentGroup,s,e,n,r)}function Ln(t){return typeof t==`object`&&t!=null&&!t.outlets&&!t.segmentPath}function Zt(t){return typeof t==`object`&&t!=null&&t.outlets}function ha(t,i,e){t||=`ɵ`;let n=new te;return n.queryParams={[t]:i},e.parse(e.serialize(n)).queryParams[t]}function Pi(t,i,e,n,r,a){let o={};for(let[p,g]of Object.entries(n??{}))o[p]=Array.isArray(g)?g.map(N=>ha(p,N,a)):ha(p,g,a);let l;t===i?l=e:l=Oa(t,i,e);return new te(Da(Ia(l)),o,r)}function Oa(t,i,e){let n=Object.create(null);return Object.entries(t.children).forEach(([r,a])=>{a===i?n[r]=e:n[r]=Oa(a,i,e)}),new M(t.segments,n)}var Un=class{isAbsolute;numberOfDoubleDots;commands;constructor(i,e,n){if(this.isAbsolute=i,this.numberOfDoubleDots=e,this.commands=n,i&&n.length>0&&Ln(n[0]))throw new M$2(4003,!1);let r=n.find(Zt);if(r&&r!==Zo(n))throw new M$2(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]==`/`}};function fs(t){if(typeof t[0]==`string`&&t.length===1&&t[0]===`/`)return new Un(!0,0,t);let i=0,e=!1,n=t.reduce((r,a,o)=>{if(typeof a==`object`&&a!=null){if(a.outlets){let l={};return Object.entries(a.outlets).forEach(([s,p])=>{l[s]=typeof p==`string`?p.split(`/`):p}),[...r,{outlets:l}]}if(a.segmentPath)return[...r,a.segmentPath]}return typeof a!=`string`?[...r,a]:o===0?(a.split(`/`).forEach((l,s)=>{s==0&&l===`.`||(s==0&&l===``?e=!0:l===`..`?i++:l!=``&&r.push(l))}),r):[...r,a]},[]);return new Un(e,i,n)}var vt=class{segmentGroup;processChildren;index;constructor(i,e,n){this.segmentGroup=i,this.processChildren=e,this.index=n}};function ps(t,i,e){if(t.isAbsolute)return new vt(i,!0,0);if(!e)return new vt(i,!1,NaN);if(e.parent===null)return new vt(e,!0,0);let n=Ln(t.commands[0])?0:1;return hs(e,e.segments.length-1+n,t.numberOfDoubleDots)}function hs(t,i,e){let n=t,r=i,a=e;for(;a>r;){if(a-=r,n=n.parent,!n)throw new M$2(4005,!1);r=n.segments.length}return new vt(n,!1,r-a)}function gs(t){return Zt(t[0])?t[0].outlets:{[b]:t}}function Fa(t,i,e){if(t??=new M([],{}),t.segments.length===0&&t.hasChildren())return Gt(t,i,e);let n=vs(t,i,e),r=e.slice(n.commandIndex);if(n.match&&n.pathIndex<t.segments.length){let a=new M(t.segments.slice(0,n.pathIndex),{});return a.children[b]=new M(t.segments.slice(n.pathIndex),t.children),Gt(a,0,r)}else return n.match&&r.length===0?new M(t.segments,{}):n.match&&!t.hasChildren()?zi(t,i,e):n.match?Gt(t,0,r):zi(t,i,e)}function Gt(t,i,e){if(e.length===0)return new M(t.segments,{});{let n=gs(e),r=Object.create(null);if(Object.keys(n).some(a=>a!==b)&&t.children[b]&&t.numberOfChildren===1&&t.children[b].segments.length===0){let a=Gt(t.children[b],i,e);return new M(t.segments,a.children)}return Object.entries(n).forEach(([a,o])=>{typeof o==`string`&&(o=[o]),o!==null&&(r[a]=Fa(t.children[a],i,o))}),Object.entries(t.children).forEach(([a,o])=>{n[a]===void 0&&(r[a]=o)}),new M(t.segments,r)}}function vs(t,i,e){let n=0,r=i,a={match:!1,pathIndex:0,commandIndex:0};for(;r<t.segments.length;){if(n>=e.length)return a;let o=t.segments[r],l=e[n];if(Zt(l))break;let s=`${l}`,p=n<e.length-1?e[n+1]:null;if(r>0&&s===void 0)break;if(s&&p&&typeof p==`object`&&p.outlets===void 0){if(!va(s,p,o))return a;n+=2}else{if(!va(s,{},o))return a;n++}r++}return{match:!0,pathIndex:r,commandIndex:n}}function zi(t,i,e){let n=t.segments.slice(0,i),r=0;for(;r<e.length;){let a=e[r];if(Zt(a))return new M(n,_s(a.outlets));if(r===0&&Ln(e[0])){let s=t.segments[i];n.push(new Ge(s.path,ga(e[0]))),r++;continue}let o=Zt(a)?a.outlets[b]:`${a}`,l=r<e.length-1?e[r+1]:null;o&&l&&Ln(l)?(n.push(new Ge(o,ga(l))),r+=2):(n.push(new Ge(o,{})),r++)}return new M(n,{})}function _s(t){let i={};return Object.entries(t).forEach(([e,n])=>{typeof n==`string`&&(n=[n]),n!==null&&(i[e]=zi(new M([],{}),0,n))}),i}function ga(t){let i={};return Object.entries(t).forEach(([e,n])=>i[e]=`${n}`),i}function va(t,i,e){return t==e.path&&Re(i,e.parameters)}var Wt=`imperative`;var q=(function(t){return t[t.NavigationStart=0]=`NavigationStart`,t[t.NavigationEnd=1]=`NavigationEnd`,t[t.NavigationCancel=2]=`NavigationCancel`,t[t.NavigationError=3]=`NavigationError`,t[t.RoutesRecognized=4]=`RoutesRecognized`,t[t.ResolveStart=5]=`ResolveStart`,t[t.ResolveEnd=6]=`ResolveEnd`,t[t.GuardsCheckStart=7]=`GuardsCheckStart`,t[t.GuardsCheckEnd=8]=`GuardsCheckEnd`,t[t.RouteConfigLoadStart=9]=`RouteConfigLoadStart`,t[t.RouteConfigLoadEnd=10]=`RouteConfigLoadEnd`,t[t.ChildActivationStart=11]=`ChildActivationStart`,t[t.ChildActivationEnd=12]=`ChildActivationEnd`,t[t.ActivationStart=13]=`ActivationStart`,t[t.ActivationEnd=14]=`ActivationEnd`,t[t.Scroll=15]=`Scroll`,t[t.NavigationSkipped=16]=`NavigationSkipped`,t})(q||{});var ue=class{id;url;constructor(i,e){this.id=i,this.url=e}};var tt=class extends ue{type=q.NavigationStart;navigationTrigger;restoredState;constructor(i,e,n=`imperative`,r=null){super(i,e),this.navigationTrigger=n,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}};var me=class extends ue{urlAfterRedirects;type=q.NavigationEnd;constructor(i,e,n){super(i,e),this.urlAfterRedirects=n}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}};var Y=(function(t){return t[t.Redirect=0]=`Redirect`,t[t.SupersededByNewNavigation=1]=`SupersededByNewNavigation`,t[t.NoDataFromResolver=2]=`NoDataFromResolver`,t[t.GuardRejected=3]=`GuardRejected`,t[t.Aborted=4]=`Aborted`,t})(Y||{});var Kt=(function(t){return t[t.IgnoredSameUrlNavigation=0]=`IgnoredSameUrlNavigation`,t[t.IgnoredByUrlHandlingStrategy=1]=`IgnoredByUrlHandlingStrategy`,t})(Kt||{});var ve=class extends ue{reason;code;type=q.NavigationCancel;constructor(i,e,n,r){super(i,e),this.reason=n,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function ka(t){return t instanceof ve&&(t.code===Y.Redirect||t.code===Y.SupersededByNewNavigation)}var Ae=class extends ue{reason;code;type=q.NavigationSkipped;constructor(i,e,n,r){super(i,e),this.reason=n,this.code=r}};var nt=class extends ue{error;target;type=q.NavigationError;constructor(i,e,n,r){super(i,e),this.error=n,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}};var Yt=class extends ue{urlAfterRedirects;state;type=q.RoutesRecognized;constructor(i,e,n,r){super(i,e),this.urlAfterRedirects=n,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var jn=class extends ue{urlAfterRedirects;state;type=q.GuardsCheckStart;constructor(i,e,n,r){super(i,e),this.urlAfterRedirects=n,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var zn=class extends ue{urlAfterRedirects;state;shouldActivate;type=q.GuardsCheckEnd;constructor(i,e,n,r,a){super(i,e),this.urlAfterRedirects=n,this.state=r,this.shouldActivate=a}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}};var Bn=class extends ue{urlAfterRedirects;state;type=q.ResolveStart;constructor(i,e,n,r){super(i,e),this.urlAfterRedirects=n,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Hn=class extends ue{urlAfterRedirects;state;type=q.ResolveEnd;constructor(i,e,n,r){super(i,e),this.urlAfterRedirects=n,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var $n=class{route;type=q.RouteConfigLoadStart;constructor(i){this.route=i}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}};var Vn=class{route;type=q.RouteConfigLoadEnd;constructor(i){this.route=i}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}};var qn=class{snapshot;type=q.ChildActivationStart;constructor(i){this.snapshot=i}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var Gn=class{snapshot;type=q.ChildActivationEnd;constructor(i){this.snapshot=i}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var Wn=class{snapshot;type=q.ActivationStart;constructor(i){this.snapshot=i}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var Qn=class{snapshot;type=q.ActivationEnd;constructor(i){this.snapshot=i}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var xt=class{};var Xt=class{};var yt=class{url;navigationBehaviorOptions;constructor(i,e){this.url=i,this.navigationBehaviorOptions=e}};function bs(t){return!(t instanceof xt)&&!(t instanceof yt)&&!(t instanceof Xt)}var Zn=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(i){this.rootInjector=i,this.children=new Mt(this.rootInjector)}};var Mt=(()=>{class t{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,n){let r=this.getOrCreateContext(e);r.outlet=n,this.contexts.set(e,r)}onChildOutletDestroyed(e){let n=this.getContext(e);n&&(n.outlet=null,n.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let n=this.getContext(e);return n||(n=new Zn(this.rootInjector),this.contexts.set(e,n)),n}getContext(e){return this.contexts.get(e)||null}static ɵfac=function(n){return new(n||t)(Ce$2(oe$2))};static ɵprov=ie$1({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var Kn=class{_root;constructor(i){this._root=i}get root(){return this._root.value}parent(i){let e=this.pathFromRoot(i);return e.length>1?e[e.length-2]:null}children(i){let e=Bi(i,this._root);return e?e.children.map(n=>n.value):[]}firstChild(i){let e=Bi(i,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(i){let e=Hi(i,this._root);return e.length<2?[]:e[e.length-2].children.map(r=>r.value).filter(r=>r!==i)}pathFromRoot(i){return Hi(i,this._root).map(e=>e.value)}};function Bi(t,i){if(t===i.value)return i;for(let e of i.children){let n=Bi(t,e);if(n)return n}return null}function Hi(t,i){if(t===i.value)return[i];for(let e of i.children){let n=Hi(t,e);if(n.length)return n.unshift(i),n}return[]}var ce=class{value;children;constructor(i,e){this.value=i,this.children=e}toString(){return`TreeNode(${this.value})`}};function gt(t){let i={};return t&&t.children.forEach(e=>i[e.value.outlet]=e),i}var Jt=class extends Kn{snapshot;constructor(i,e){super(i),this.snapshot=e,er(this,i)}toString(){return this.snapshot.toString()}};function La(t,i){let e=xs(t,i),n=new In([new Ge(``,{})]),r=new In({}),a=new In({}),s=new Pe(n,r,new In({}),new In(``),a,b,t,e.root);return s.snapshot=e.root,new Jt(new ce(s,[]),e)}function xs(t,i){return new en(``,new ce(new St([],{},{},``,{},b,t,null,{},i),[]))}var Pe=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(i,e,n,r,a,o,l,s){this.urlSubject=i,this.paramsSubject=e,this.queryParamsSubject=n,this.fragmentSubject=r,this.dataSubject=a,this.outlet=o,this.component=l,this._futureSnapshot=s,this.title=this.dataSubject?.pipe(We$2(p=>p[rn]))??Pp(void 0),this.url=i,this.params=e,this.queryParams=n,this.fragment=r,this.data=a}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(We$2(i=>et(i))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(We$2(i=>et(i))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(i){this._futureSnapshot=i,this.pending?.set(!0)}};var ys=`always`;function Ji(t,i,e){let n,{routeConfig:r}=t;return i!==null&&(e===`always`||r?.path===``||!i.component&&!i.routeConfig?.loadComponent)?n={params:B(B({},i.params),t.params),data:B(B({},i.data),t.data),resolve:B(B(B(B({},t.data),i.data),r?.data),t._resolvedData)}:n={params:B({},t.params),data:B({},t.data),resolve:B(B({},t.data),t._resolvedData??{})},r&&ja(r)&&(n.resolve[rn]=r.title),n}var St=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[rn]}constructor(i,e,n,r,a,o,l,s,p,g){this.url=i,this.params=e,this.queryParams=n,this.fragment=r,this.data=a,this.outlet=o,this.component=l,this.routeConfig=s,this._resolve=p,this._environmentInjector=g}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=et(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=et(this.queryParams),this._queryParamMap}toString(){return`Route(url:'${this.url.map(n=>n.toString()).join(`/`)}', path:'${this.routeConfig?this.routeConfig.path:``}')`}};var en=class extends Kn{url;constructor(i,e){super(e),this.url=i,er(this,e)}toString(){return Ua(this._root)}};function er(t,i){i.value._routerState=t,i.children.forEach(e=>er(t,e))}function Ua(t){let i=t.children.length>0?` { ${t.children.map(Ua).join(`, `)} } `:``;return`${t.value}${i}`}function Oi(t){if(t.snapshot){let i=t.snapshot,e=t._futureSnapshot;t.snapshot=e,Re(i.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),i.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),Re(i.params,e.params)||t.paramsSubject.next(e.params),Qo(i.url,e.url)||t.urlSubject.next(e.url),Re(i.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function $i(t,i){let e=Re(t.params,i.params)&&Jo(t.url,i.url),n=!t.parent!=!i.parent;return e&&!n&&(!t.parent||$i(t.parent,i.parent))}function ja(t){return typeof t.title==`string`||t.title===null}var za=new S(``);var an=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=b;activateEvents=new Pe$3;deactivateEvents=new Pe$3;attachEvents=new Pe$3;detachEvents=new Pe$3;routerOutletData=oL();parentContexts=T(Mt);location=T(ai$1);changeDetector=T(cL);inputBinder=T(ei,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:n,previousValue:r}=e.name;if(n)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new M$2(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new M$2(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new M$2(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,n){this.activated=e,this._activatedRoute=n,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,n){if(this.isActivated)throw new M$2(4013,!1);this._activatedRoute=e;let r=this.location,o=e.snapshot.component,l=this.parentContexts.getOrCreateContext(this.name).children,s=new Vi(e,l,r.injector,this.routerOutletData);this.activated=r.createComponent(o,{index:r.length,injector:s,environmentInjector:n}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`router-outlet`]],inputs:{name:`name`,routerOutletData:[1,`routerOutletData`]},outputs:{activateEvents:`activate`,deactivateEvents:`deactivate`,attachEvents:`attach`,detachEvents:`detach`},exportAs:[`outlet`],features:[vg]})}return t})();var Vi=class{route;childContexts;parent;outletData;constructor(i,e,n,r){this.route=i,this.childContexts=e,this.parent=n,this.outletData=r}get(i,e){return i===Pe?this.route:i===Mt?this.childContexts:i===za?this.outletData:this.parent.get(i,e)}};var ei=new S(``);var tr=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵcmp=Bv({type:t,selectors:[[`ng-component`]],exportAs:[`emptyRouterOutlet`],decls:1,vars:0,template:function(n,r){n&1&&Pf(0,`router-outlet`)},dependencies:[an],encapsulation:2,changeDetection:1})}return t})();function nr(t){let i=t.children&&t.children.map(nr),e=i?$$1(B({},t),{children:i}):B({},t);return!e.component&&!e.loadComponent&&(i||e.loadChildren)&&e.outlet&&e.outlet!==b&&(e.component=tr),e}function Ss(t,i,e){let n=new Set;return{newlyCreatedRoutes:n,state:new Jt(tn(t,i._root,e?e._root:void 0,n),i)}}function tn(t,i,e,n){if(e&&t.shouldReuseRoute(i.value,e.value.snapshot)){let r=e.value;r._setPending(i.value);return new ce(r,Cs(t,i,e,n))}else{if(t.shouldAttach(i.value)){let o=t.retrieve(i.value);if(o!==null){let l=o.route;return l.value._setPending(i.value),l.children=i.children.map(s=>tn(t,s,void 0,n)),l}}let r=ws(i.value);r._setPending(i.value),n.add(r);return new ce(r,i.children.map(o=>tn(t,o,void 0,n)))}}function Cs(t,i,e,n){return i.children.map(r=>{for(let a of e.children)if(t.shouldReuseRoute(r.value,a.value.snapshot))return tn(t,r,a,n);return tn(t,r,void 0,n)})}function ws(t){return new Pe(new In(t.url),new In(t.params),new In(t.queryParams),new In(t.fragment),new In(t.data),t.outlet,t.component,t)}var Ct=class{redirectTo;navigationBehaviorOptions;constructor(i,e){this.redirectTo=i,this.navigationBehaviorOptions=e}};var Ba=`ngNavigationCancelingError`;function Yn(t,i){let{redirectTo:e,navigationBehaviorOptions:n}=Qe(i)?{redirectTo:i,navigationBehaviorOptions:void 0}:i,r=Ha(!1,Y.Redirect);return r.url=e,r.navigationBehaviorOptions=n,r}function Ha(t,i){let e=new Error(`NavigationCancelingError: ${t||``}`);return e[Ba]=!0,e.cancellationCode=i,e}function Ns(t){return $a(t)&&Qe(t.url)}function $a(t){return!!t&&t[Ba]}var qi=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(i,e,n,r,a){this.routeReuseStrategy=i,this.futureState=e,this.currState=n,this.forwardEvent=r,this.inputBindingEnabled=a}activate(i){let e=this.futureState._root,n=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,n,i),Oi(this.futureState.root),this.activateChildRoutes(e,n,i)}deactivateChildRoutes(i,e,n){let r=gt(e);i.children.forEach(a=>{let o=a.value.outlet;this.deactivateRoutes(a,r[o],n),delete r[o]}),Object.values(r).forEach(a=>{this.deactivateRouteAndItsChildren(a,n)})}deactivateRoutes(i,e,n){let r=i.value,a=e?e.value:null;if(r===a)if(r.component){let o=n.getContext(r.outlet);o&&this.deactivateChildRoutes(i,e,o.children)}else this.deactivateChildRoutes(i,e,n);else a&&this.deactivateRouteAndItsChildren(e,n)}deactivateRouteAndItsChildren(i,e){i.value.component&&this.routeReuseStrategy.shouldDetach(i.value.snapshot)?this.detachAndStoreRouteSubtree(i,e):this.deactivateRouteAndOutlet(i,e)}detachAndStoreRouteSubtree(i,e){let n=e.getContext(i.value.outlet),r=n&&i.value.component?n.children:e,a=gt(i);for(let o of Object.values(a))this.deactivateRouteAndItsChildren(o,r);if(n&&n.outlet){let o=n.outlet.detach(),l=n.children.onOutletDeactivated();this.routeReuseStrategy.store(i.value.snapshot,{componentRef:o,route:i,contexts:l})}}deactivateRouteAndOutlet(i,e){let n=e.getContext(i.value.outlet),r=n&&i.value.component?n.children:e,a=gt(i);for(let o of Object.values(a))this.deactivateRouteAndItsChildren(o,r);n&&(n.outlet&&(n.outlet.deactivate(),n.children.onOutletDeactivated()),n.attachRef=null,n.route=null),i.value._localInjector?.destroy()}activateChildRoutes(i,e,n){let r=gt(e);i.children.forEach(a=>{this.activateRoutes(a,r[a.value.outlet],n),this.forwardEvent(new Qn(a.value.snapshot))}),i.children.length&&this.forwardEvent(new Gn(i.value.snapshot))}activateRoutes(i,e,n){let r=i.value,a=e?e.value:null;if(Oi(r),r===a)if(r.component){let o=n.getOrCreateContext(r.outlet);this.activateChildRoutes(i,e,o.children)}else this.activateChildRoutes(i,e,n);else if(r.component){let o=n.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let l=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),o.children.onOutletReAttached(l.contexts),o.attachRef=l.componentRef,o.route=l.route.value,o.outlet&&o.outlet.attach(l.componentRef,l.route.value),Oi(l.route.value),this.activateChildRoutes(i,null,o.children)}else o.attachRef=null,o.route=r,o.outlet&&o.outlet.activateWith(r,o.injector),this.activateChildRoutes(i,null,o.children)}else this.activateChildRoutes(i,null,n)}};var Xn=class{path;route;constructor(i){this.path=i,this.route=this.path[this.path.length-1]}};var _t=class{component;route;constructor(i,e){this.component=i,this.route=e}};function Ms(t,i,e){let n=t._root;return qt(n,i?i._root:null,e,[n.value])}function Es(t){let i=t.routeConfig?t.routeConfig.canActivateChild:null;return!i||i.length===0?null:{node:t,guards:i}}function Et(t,i){let e=Symbol(),n=i.get(t,e);return n===e?typeof t==`function`&&!Ih(t)?t:i.get(t):n}function qt(t,i,e,n,r={canDeactivateChecks:[],canActivateChecks:[]}){let a=gt(i);return t.children.forEach(o=>{Rs(o,a[o.value.outlet],e,n.concat([o.value]),r),delete a[o.value.outlet]}),Object.entries(a).forEach(([o,l])=>Qt(l,e.getContext(o),e,r)),r}function Rs(t,i,e,n,r={canDeactivateChecks:[],canActivateChecks:[]}){let a=t.value,o=i?i.value:null,l=e?e.getContext(t.value.outlet):null;if(o&&a.routeConfig===o.routeConfig){let s=Ds(o,a,a.routeConfig.runGuardsAndResolvers);s?r.canActivateChecks.push(new Xn(n)):(a.data=o.data,a._resolvedData=o._resolvedData),a.component?qt(t,i,l?l.children:null,n,r):qt(t,i,e,n,r),s&&l&&l.outlet&&l.outlet.isActivated&&r.canDeactivateChecks.push(new _t(l.outlet.component,o))}else o&&Qt(i,l,e,r),r.canActivateChecks.push(new Xn(n)),a.component?qt(t,null,l?l.children:null,n,r):qt(t,null,e,n,r);return r}function Ds(t,i,e){if(typeof e==`function`)return ao$1(i._environmentInjector,()=>e(t,i));switch(e){case`pathParamsChange`:return!Je(t.url,i.url);case`pathParamsOrQueryParamsChange`:return!Je(t.url,i.url)||!Re(t.queryParams,i.queryParams);case`always`:return!0;case`paramsOrQueryParamsChange`:return!$i(t,i)||!Re(t.queryParams,i.queryParams);default:return!$i(t,i)}}function Qt(t,i,e,n){let r=gt(t),a=t.value;Object.entries(r).forEach(([o,l])=>{a.component?i?Qt(l,i.children.getContext(o),i.children,n):Qt(l,null,null,n):Qt(l,e?e.getContext(o):null,e,n)}),a.component?i&&i.outlet&&i.outlet.isActivated?n.canDeactivateChecks.push(new _t(i.outlet.component,a)):n.canDeactivateChecks.push(new _t(null,a)):n.canDeactivateChecks.push(new _t(null,a))}function on(t){return typeof t==`function`}function Is(t){return typeof t==`boolean`}function Ts(t){return t&&on(t.canLoad)}function As(t){return t&&on(t.canActivate)}function Ps(t){return t&&on(t.canActivateChild)}function Os(t){return t&&on(t.canDeactivate)}function Fs(t){return t&&on(t.canMatch)}function Va(t){return t instanceof Tn$1||t?.name===`EmptyError`}var An=Symbol(`INITIAL_VALUE`);function wt(){return jc(t=>Gp(t.map(i=>i.pipe(Di$1(1),ah(An)))).pipe(We$2(i=>{for(let e of i)if(e!==!0){if(e===An)return An;if(e===!1||ks(e))return e}return!0}),Bt(i=>i!==An),Di$1(1)))}function ks(t){return Qe(t)||t instanceof Ct}function qa(t){return t.aborted?Pp(void 0).pipe(Di$1(1)):new _(i=>{let e=()=>{i.next(),i.complete()};return t.addEventListener(`abort`,e),()=>t.removeEventListener(`abort`,e)})}function Ga(t){return ch(qa(t))}function Ls(t){return ut(i=>{let{targetSnapshot:e,currentSnapshot:n,guards:{canActivateChecks:r,canDeactivateChecks:a}}=i;return a.length===0&&r.length===0?Pp($$1(B({},i),{guardsResult:!0})):Us(a,e,n).pipe(ut(o=>o&&Is(o)?js(e,r,t):Pp(o)),We$2(o=>$$1(B({},i),{guardsResult:o})))})}function Us(t,i,e){return De$2(t).pipe(ut(n=>Vs(n.component,n.route,e,i)),rh(n=>n!==!0,!0))}function js(t,i,e){return De$2(i).pipe(Kp(n=>Vr(Bs(n.route.parent,e),zs(n.route,e),$s(t,n.path),Hs(t,n.route))),rh(n=>n!==!0,!0))}function zs(t,i){return t!==null&&i&&i(new Wn(t)),Pp(!0)}function Bs(t,i){return t!==null&&i&&i(new qn(t)),Pp(!0)}function Hs(t,i){let e=i.routeConfig?i.routeConfig.canActivate:null;if(!e||e.length===0)return Pp(!0);return Pp(e.map(r=>Qp(()=>{let a=i._environmentInjector,o=Et(r,a);return it(As(o)?o.canActivate(i,t):ao$1(a,()=>o(i,t))).pipe(rh())}))).pipe(wt())}function $s(t,i){let e=i[i.length-1];return Pp(i.slice(0,i.length-1).reverse().map(a=>Es(a)).filter(a=>a!==null).map(a=>Qp(()=>{return Pp(a.guards.map(l=>{let s=a.node._environmentInjector,p=Et(l,s);return it(Ps(p)?p.canActivateChild(e,t):ao$1(s,()=>p(e,t))).pipe(rh())})).pipe(wt())}))).pipe(wt())}function Vs(t,i,e,n){let r=i&&i.routeConfig?i.routeConfig.canDeactivate:null;if(!r||r.length===0)return Pp(!0);return Pp(r.map(o=>{let l=i._environmentInjector,s=Et(o,l);return it(Os(s)?s.canDeactivate(t,i,e,n):ao$1(l,()=>s(t,i,e,n))).pipe(rh())})).pipe(wt())}function qs(t,i,e,n,r){let a=i.canLoad;if(a===void 0||a.length===0)return Pp(!0);return Pp(a.map(l=>{let s=Et(l,t),g=it(Ts(s)?s.canLoad(i,e):ao$1(t,()=>s(i,e)));return r?g.pipe(Ga(r)):g})).pipe(wt(),Wa(n))}function Wa(t){return bp(lh(i=>{if(typeof i!=`boolean`)throw Yn(t,i)}),We$2(i=>i===!0))}function Gs(t,i,e,n,r,a){let o=i.canMatch;if(!o||o.length===0)return Pp(!0);return Pp(o.map(s=>{let p=Et(s,t);return it(Fs(p)?p.canMatch(i,e,r):ao$1(t,()=>p(i,e,r))).pipe(Ga(a))})).pipe(wt(),Wa(n))}var Te=class t extends Error{segmentGroup;constructor(i){super(),this.segmentGroup=i||null,Object.setPrototypeOf(this,t.prototype)}};var nn=class t extends Error{urlTree;constructor(i){super(),this.urlTree=i,Object.setPrototypeOf(this,t.prototype)}};function Ws(t){throw new M$2(4e3,!1)}function Qs(t){throw Ha(!1,Y.GuardRejected)}var Gi=class{urlSerializer;urlTree;constructor(i,e){this.urlSerializer=i,this.urlTree=e}async lineralizeSegments(i,e){let n=[],r=e.root;for(;;){if(n=n.concat(r.segments),r.numberOfChildren===0)return n;if(r.numberOfChildren>1||!r.children[b])throw Ws(`${i.redirectTo}`);r=r.children[b]}}async applyRedirectCommands(i,e,n,r,a){let o=await Zs(e,r,a);if(o instanceof te)throw new nn(o);let l=this.applyRedirectCreateUrlTree(o,this.urlSerializer.parse(o),i,n);if(o[0]===`/`)throw new nn(l);return l}applyRedirectCreateUrlTree(i,e,n,r){return new te(this.createSegmentGroup(i,e.root,n,r),this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(i,e){let n={};return Object.entries(i).forEach(([r,a])=>{if(typeof a==`string`&&a[0]===`:`){let l=a.substring(1);n[r]=e[l]}else n[r]=a}),n}createSegmentGroup(i,e,n,r){let a=this.createSegments(i,e.segments,n,r),o=Object.create(null);return Object.entries(e.children).forEach(([l,s])=>{o[l]=this.createSegmentGroup(i,s,n,r)}),new M(a,o)}createSegments(i,e,n,r){return e.map(a=>a.path[0]===`:`?this.findPosParam(i,a,r):this.findOrReturn(a,n))}findPosParam(i,e,n){let r=n[e.path.substring(1)];if(!r)throw new M$2(4001,!1);return r}findOrReturn(i,e){let n=0;for(let r of e){if(r.path===i.path)return e.splice(n),r;n++}return i}};function Zs(t,i,e){if(typeof t==`string`)return Promise.resolve(t);let n=t;return kn(it(ao$1(e,()=>n(i))))}function Ks(t,i){return t.providers&&!t._injector&&(t._injector=Cf$1(t.providers,i,`Route: ${t.path}`)),t._injector??i}function we(t){return t.outlet||b}function Ys(t,i){let e=t.filter(n=>we(n)===i);return e.push(...t.filter(n=>we(n)!==i)),e}var Wi={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function Qa(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function Xs(t,i,e,n,r,a,o){let l=Za(t,i,e);if(!l.matched)return Pp(l);let s=Qa(a(l));return n=Ks(i,n),Gs(n,i,e,r,s,o).pipe(We$2(p=>p===!0?l:B({},Wi)))}function Za(t,i,e){if(i.path===``)return i.pathMatch===`full`&&(t.hasChildren()||e.length>0)?B({},Wi):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let r=(i.matcher||xa)(e,t,i);if(!r)return B({},Wi);let a={};Object.entries(r.posParams??{}).forEach(([l,s])=>{a[l]=s.path});let o=r.consumed.length>0?B(B({},a),r.consumed[r.consumed.length-1].parameters):a;return{matched:!0,consumedSegments:r.consumed,remainingSegments:e.slice(r.consumed.length),parameters:o,positionalParamSegments:r.posParams??{}}}function _a(t,i,e,n,r){return e.length>0&&tl(t,e,n,r)?{segmentGroup:new M(i,el(n,new M(e,t.children))),slicedSegments:[]}:e.length===0&&nl(t,e,n)?{segmentGroup:new M(t.segments,Js(t,e,n,t.children)),slicedSegments:e}:{segmentGroup:new M(t.segments,t.children),slicedSegments:e}}function Js(t,i,e,n){let r={};for(let a of e)if(ti(t,i,a)&&!n[we(a)]){let o=new M([],{});r[we(a)]=o}return B(B({},n),r)}function el(t,i){let e={};e[b]=i;for(let n of t)if(n.path===``&&we(n)!==b){let r=new M([],{});e[we(n)]=r}return e}function tl(t,i,e,n){return e.some(r=>!ti(t,i,r)||!(we(r)!==b)?!1:!(n!==void 0&&we(r)===n))}function nl(t,i,e){return e.some(n=>ti(t,i,n))}function ti(t,i,e){return(t.hasChildren()||i.length>0)&&e.pathMatch===`full`?!1:e.path===``}function il(t,i,e){return i.length===0&&!t.children[e]}var Qi=class{};async function rl(t,i,e,n,r,a,o,l){return new Zi(t,i,e,n,r,o,a,l).recognize()}var al=31;var Zi=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;constructor(i,e,n,r,a,o,l,s){this.injector=i,this.configLoader=e,this.rootComponentType=n,this.config=r,this.urlTree=a,this.paramsInheritanceStrategy=o,this.urlSerializer=l,this.abortSignal=s,this.applyRedirects=new Gi(this.urlSerializer,this.urlTree)}noMatchError(i){return new M$2(4002,`'${i.segmentGroup}'`)}async recognize(){let i=_a(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:n}=await this.match(i),a=new en(``,new ce(n,e)),o=Ta(n,[],this.urlTree.queryParams,this.urlTree.fragment);return o.queryParams=this.urlTree.queryParams,a.url=this.urlSerializer.serialize(o),{state:a,tree:o}}async match(i){let e=new St([],Object.freeze({}),Object.freeze(B({},this.urlTree.queryParams)),this.urlTree.fragment,Object.freeze({}),b,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,i,b,e),rootSnapshot:e}}catch(n){if(n instanceof nn)return this.urlTree=n.urlTree,this.match(n.urlTree.root);throw n instanceof Te?this.noMatchError(n):n}}async processSegmentGroup(i,e,n,r,a){if(n.segments.length===0&&n.hasChildren())return this.processChildren(i,e,n,a);let o=await this.processSegment(i,e,n,n.segments,r,!0,a);return o instanceof ce?[o]:[]}async processChildren(i,e,n,r){let a=[];for(let s of Object.keys(n.children))s===`primary`?a.unshift(s):a.push(s);let o=[];for(let s of a){let p=n.children[s],g=Ys(e,s),N=await this.processSegmentGroup(i,g,p,s,r);o.push(...N)}let l=Ka(o);return ol(l),l}async processSegment(i,e,n,r,a,o,l){for(let s of e)try{return await this.processSegmentAgainstRoute(s._injector??i,e,s,n,r,a,o,l)}catch(p){if(p instanceof Te||Va(p))continue;throw p}if(il(n,r,a))return new Qi;throw new Te(n)}async processSegmentAgainstRoute(i,e,n,r,a,o,l,s){if(we(n)!==o&&(o===b||!ti(r,a,n)))throw new Te(r);if(n.redirectTo===void 0)return this.matchSegmentAgainstRoute(i,r,n,a,o,s);if(this.allowRedirects&&l)return this.expandSegmentAgainstRouteUsingRedirect(i,r,e,n,a,o,s);throw new Te(r)}async expandSegmentAgainstRouteUsingRedirect(i,e,n,r,a,o,l){let{matched:s,parameters:p,consumedSegments:g,positionalParamSegments:N,remainingSegments:C}=Za(e,r,a);if(!s)throw new Te(e);typeof r.redirectTo==`string`&&r.redirectTo[0]===`/`&&(this.absoluteRedirectCount++,this.absoluteRedirectCount>al&&(this.allowRedirects=!1));let W=this.createSnapshot(i,r,a,p,l);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let re=await this.applyRedirects.applyRedirectCommands(g,r.redirectTo,N,Qa(W),i),De=await this.applyRedirects.lineralizeSegments(r,re);return this.processSegment(i,n,e,De.concat(C),o,!1,l)}createSnapshot(i,e,n,r,a){let o=new St(n,r,Object.freeze(B({},this.urlTree.queryParams)),this.urlTree.fragment,ll(e),we(e),e.component??e._loadedComponent??null,e,dl(e),i),l=Ji(o,a,this.paramsInheritanceStrategy);return o.params=Object.freeze(l.params),o.data=Object.freeze(l.data),o}async matchSegmentAgainstRoute(i,e,n,r,a,o){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let l=Ze=>this.createSnapshot(i,n,Ze.consumedSegments,Ze.parameters,o),s=await kn(Xs(e,n,r,i,this.urlSerializer,l,this.abortSignal));if(n.path===`**`&&(e.children={}),!s?.matched)throw new Te(e);i=n._injector??i;let{routes:p}=await this.getChildConfig(i,n,r),g=n._loadedInjector??i,{parameters:N,consumedSegments:C,remainingSegments:W}=s,re=this.createSnapshot(i,n,C,N,o),{segmentGroup:De,slicedSegments:kt}=_a(e,C,W,p,a);if(kt.length===0&&De.hasChildren())return new ce(re,await this.processChildren(g,p,De,re));if(p.length===0&&kt.length===0)return new ce(re,[]);let gi=we(n)===a,cn=await this.processSegment(g,p,De,kt,gi?b:a,!0,re);return new ce(re,cn instanceof ce?[cn]:[])}async getChildConfig(i,e,n){if(e.children)return{routes:e.children,injector:i};if(e.loadChildren){if(e._loadedRoutes!==void 0){let a=e._loadedNgModuleFactory;return a&&!e._loadedInjector&&(e._loadedInjector=a.create(i).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await kn(qs(i,e,n,this.urlSerializer,this.abortSignal))){let a=await this.configLoader.loadChildren(i,e);return e._loadedRoutes=a.routes,e._loadedInjector=a.injector,e._loadedNgModuleFactory=a.factory,a}throw Qs(e)}return{routes:[],injector:i}}};function ol(t){t.sort((i,e)=>i.value.outlet===b?-1:e.value.outlet===b?1:i.value.outlet.localeCompare(e.value.outlet))}function sl(t){let i=t.value.routeConfig;return i&&i.path===``}function Ka(t){let i=[],e=new Set;for(let n of t){if(!sl(n)){i.push(n);continue}let r=i.find(a=>n.value.routeConfig===a.value.routeConfig);r!==void 0?(r.children.push(...n.children),e.add(r)):i.push(n)}for(let n of e){let r=Ka(n.children);i.push(new ce(n.value,r))}return i.filter(n=>!e.has(n))}function ll(t){return t.data||{}}function dl(t){return t.resolve||{}}function cl(t,i,e,n,r,a,o){return ut(async l=>{let{state:s,tree:p}=await rl(t,i,e,n,l.extractedUrl,r,a,o);return $$1(B({},l),{targetSnapshot:s,urlAfterRedirects:p})})}function ul(t){return ut(i=>{let{targetSnapshot:e,guards:{canActivateChecks:n}}=i;if(!n.length)return Pp(i);let r=new Set(n.map(l=>l.route)),a=new Set;for(let l of r)if(!a.has(l))for(let s of Ya(l))a.add(s);let o=0;return De$2(a).pipe(Kp(l=>r.has(l)?ml(l,e,t):(l.data=Ji(l,l.parent,t).resolve,Pp(void 0))),lh(()=>o++),oh(1),ut(l=>o===a.size?Pp(i):lt$1))})}function Ya(t){return[t,...t.children.map(e=>Ya(e)).flat()]}function ml(t,i,e){let n=t.routeConfig,r=t._resolve;return n?.title!==void 0&&!ja(n)&&(r[rn]=n.title),Qp(()=>(t.data=Ji(t,t.parent,e).resolve,fl(r,t,i).pipe(We$2(a=>(t._resolvedData=a,t.data=B(B({},t.data),a),null)))))}function fl(t,i,e){let n=ki(t);if(n.length===0)return Pp({});let r={};return De$2(n).pipe(ut(a=>pl(t[a],i,e).pipe(rh(),lh(o=>{if(o instanceof Ct)throw Yn(new We,o);r[a]=o}))),oh(1),We$2(()=>r),Ii$1(a=>Va(a)?lt$1:Fp(a)))}function pl(t,i,e){let n=i._environmentInjector,r=Et(t,n);return it(r.resolve?r.resolve(i,e):ao$1(n,()=>r(i,e)))}var Xa=new S(``);function Ki(t){return jc(i=>{let e=t(i);return e?De$2(e).pipe(We$2(()=>i)):Pp(i)})}var ir=(()=>{class t{buildTitle(e){let n,r=e.root;for(;r!==void 0;)n=this.getResolvedTitleForRoute(r)??n,r=r.children.find(a=>a.outlet===b);return n}getResolvedTitleForRoute(e){return e.data[rn]}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:()=>T(Ja)})}return t})();var Ja=(()=>{class t extends ir{title;constructor(e){super(),this.title=e}updateTitle(e){let n=this.buildTitle(e);n!==void 0&&this.title.setTitle(n)}static ɵfac=function(n){return new(n||t)(Ce$2(gu))};static ɵprov=ie$1({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var Rt=new S(``,{factory:()=>({})});var sn=new S(``);var eo=(()=>{class t{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=T(iE);async loadComponent(e,n){if(this.componentLoaders.get(n))return this.componentLoaders.get(n);if(n._loadedComponent)return Promise.resolve(n._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(n);let r=(async()=>{try{let o=await no(rL(await Sa(ao$1(e,()=>n.loadComponent()))));return this.onLoadEndListener&&this.onLoadEndListener(n),n._loadedComponent=o,o}finally{this.componentLoaders.delete(n)}})();return this.componentLoaders.set(n,r),r}loadChildren(e,n){if(this.childrenLoaders.get(n))return this.childrenLoaders.get(n);if(n._loadedRoutes)return Promise.resolve({routes:n._loadedRoutes,injector:n._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(n);let r=(async()=>{try{let a=await to(n,this.compiler,e,this.onLoadEndListener);return n._loadedRoutes=a.routes,n._loadedInjector=a.injector,n._loadedNgModuleFactory=a.factory,a}finally{this.childrenLoaders.delete(n)}})();return this.childrenLoaders.set(n,r),r}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();async function to(t,i,e,n){let a=await no(rL(await Sa(ao$1(e,()=>t.loadChildren())))),o;a instanceof wf||Array.isArray(a)?o=a:o=await i.compileModuleAsync(a),n&&n(t);let l,s,g;return Array.isArray(o)?s=o:(l=o.create(e).injector,g=o,s=l.get(sn,[],{optional:!0,self:!0}).flat()),{routes:s.map(nr),injector:l,factory:g}}async function no(t){return t}var ni=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:()=>T(hl)})}return t})();var hl=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,n){return e}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();var io=new S(``);var gl=()=>{};var ro=new S(``);var ao=(()=>{class t{currentNavigation=To$2(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=To$2(null);events=new Q;transitionAbortWithErrorSubject=new Q;configLoader=T(eo);environmentInjector=T(oe$2);destroyRef=T(he);urlSerializer=T(Nt);rootContexts=T(Mt);location=T(mi$1);inputBindingEnabled=T(ei,{optional:!0})!==null;titleStrategy=T(ir);options=T(Rt,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||ys;urlHandlingStrategy=T(ni);createViewTransition=T(io,{optional:!0});navigationErrorHandler=T(ro,{optional:!0});routerResourcesFeature=T(Xa,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>Pp(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=r=>this.events.next(new $n(r)),n=r=>this.events.next(new Vn(r));this.configLoader.onLoadEndListener=n,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let n=++this.navigationId;up(()=>{this.transitions?.next($$1(B({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:n,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new In(null),this.transitions.pipe(Bt(n=>n!==null),jc(n=>{let r=!0,a=!1,o=new AbortController,l=()=>!a&&this.currentTransition?.id===n.id;return Pp(n).pipe(jc(s=>{if(this.navigationId>n.id)return this.cancelNavigationTransition(n,``,Y.SupersededByNewNavigation),lt$1;this.currentTransition=n;let p=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl==`string`?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:p?$$1(B({},p),{previousNavigation:null}):null,abort:()=>o.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let g=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),N=s.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!g&&N!==`reload`)return this.events.next(new Ae(s.id,this.urlSerializer.serialize(s.rawUrl),``,Kt.IgnoredSameUrlNavigation)),s.resolve(!1),lt$1;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return Pp(s).pipe(jc(C=>(this.events.next(new tt(C.id,this.urlSerializer.serialize(C.extractedUrl),C.source,C.restoredState)),C.id!==this.navigationId?lt$1:Promise.resolve(C))),cl(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,o.signal),lh(C=>{n.targetSnapshot=C.targetSnapshot,n.urlAfterRedirects=C.urlAfterRedirects,this.currentNavigation.update(W=>(W.finalUrl=C.urlAfterRedirects,W)),this.events.next(new Xt)}),jc(C=>De$2(n.routesRecognizeHandler.deferredHandle??Pp(void 0)).pipe(We$2(()=>C))),lh(()=>{let C=new Yt(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(C)}));if(g&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:C,extractedUrl:W,source:re,restoredState:De,extras:kt}=s,gi=new tt(C,this.urlSerializer.serialize(W),re,De);this.events.next(gi);let cn=La(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=n=$$1(B({},s),{targetSnapshot:cn,urlAfterRedirects:W,extras:$$1(B({},kt),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(Ze=>(Ze.finalUrl=W,Ze)),Pp(n)}else return this.events.next(new Ae(s.id,this.urlSerializer.serialize(s.extractedUrl),``,Kt.IgnoredByUrlHandlingStrategy)),s.resolve(!1),lt$1}),We$2(s=>{let p=new jn(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(p),this.currentTransition=n=$$1(B({},s),{guards:Ms(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),n}),Ls(s=>this.events.next(s)),jc(s=>{if(n.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!=`boolean`)throw Yn(this.urlSerializer,s.guardsResult);let p=new zn(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(p),!l())return lt$1;if(!s.guardsResult)return this.cancelNavigationTransition(s,``,Y.GuardRejected),lt$1;if(s.guards.canActivateChecks.length===0)return Pp(s);let g=new Bn(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(g),!l())return lt$1;let N=!1;return Pp(s).pipe(ul(this.paramsInheritanceStrategy),lh({next:()=>{N=!0;let C=new Hn(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(C)},complete:()=>{N||this.cancelNavigationTransition(s,``,Y.NoDataFromResolver)}}))}),Ki(s=>{let p=N=>{let C=[];if(N.routeConfig?._loadedComponent)N.component=N.routeConfig?._loadedComponent;else if(N.routeConfig?.loadComponent){let W=N._environmentInjector;C.push(this.configLoader.loadComponent(W,N.routeConfig).then(re=>{N.component=re}))}for(let W of N.children)C.push(...p(W));return C},g=p(s.targetSnapshot.root);return g.length===0?Pp(s):De$2(Promise.all(g).then(()=>s))}),jc(s=>{let{newlyCreatedRoutes:p,state:g}=Ss(e.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);return this.currentTransition=n=s=$$1(B({},s),{targetRouterState:g,newlyCreatedRoutes:p}),this.currentNavigation.update(N=>(N.targetRouterState=g,N)),Pp(s)}),this.routerResourcesFeature?.setupAndRunResources(o.signal)??(s=>s),Ki(()=>this.afterPreactivation()),jc(()=>{let{currentSnapshot:s,targetSnapshot:p}=n,g=this.createViewTransition?.(this.environmentInjector,s.root,p.root);return g?De$2(g).pipe(We$2(()=>n)):Pp(n)}),Di$1(1),jc(s=>{r=!1,this.events.next(new xt);let p=n.beforeActivateHandler.deferredHandle;return p?De$2(p.then(()=>s)):Pp(s)}),lh(s=>{new qi(e.routeReuseStrategy,n.targetRouterState,n.currentRouterState,p=>this.events.next(p),this.inputBindingEnabled).activate(this.rootContexts),s.newlyCreatedRoutes?.clear(),l()&&(oo(s.targetRouterState),a=!0,this.currentNavigation.update(p=>(p.abort=gl,p)),this.lastSuccessfulNavigation.set(up(this.currentNavigation)),this.events.next(new me(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),ch(qa(o.signal).pipe(Bt(()=>!a&&r),lh(()=>{this.cancelNavigationTransition(n,o.signal.reason+``,Y.Aborted)}))),lh({complete:()=>{a=!0}}),ch(this.transitionAbortWithErrorSubject.pipe(lh(s=>{throw s}))),nh(()=>{o.abort(),a||this.cancelNavigationTransition(n,``,Y.SupersededByNewNavigation),this.currentTransition?.id===n.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),Ii$1(s=>{if(a=!0,ba(n),this.destroyed)return n.resolve(!1),lt$1;if($a(s))this.events.next(new ve(n.id,this.urlSerializer.serialize(n.extractedUrl),s.message,s.cancellationCode)),Ns(s)?this.events.next(new yt(s.url,s.navigationBehaviorOptions)):n.resolve(!1);else{let p=new nt(n.id,this.urlSerializer.serialize(n.extractedUrl),s,n.targetSnapshot??void 0);try{let g=ao$1(this.environmentInjector,()=>this.navigationErrorHandler?.(p));if(g instanceof Ct){let{message:N,cancellationCode:C}=Yn(this.urlSerializer,g);this.events.next(new ve(n.id,this.urlSerializer.serialize(n.extractedUrl),N,C)),this.events.next(new yt(g.redirectTo,g.navigationBehaviorOptions))}else throw this.events.next(p),s}catch(g){this.options.resolveNavigationPromiseOnError?n.resolve(!1):n.reject(g)}}return lt$1}))}))}cancelNavigationTransition(e,n,r){ba(e);let a=new ve(e.id,this.urlSerializer.serialize(e.extractedUrl),n,r);this.events.next(a),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),n=up(this.currentNavigation),r=n?.targetBrowserUrl??n?.extractedUrl;return e.toString()!==r?.toString()&&!n?.extras.skipLocationChange}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();function vl(t){return t!==Wt}function ba(t){for(let i of t.newlyCreatedRoutes??[])i._localInjector?.destroy(),i._localInjector=void 0;oo(t.targetRouterState)}function oo(t){if(!t)return;let i=e=>{e.value.pending?.set(!1),e.children.forEach(i)};i(t._root)}var so=new S(``);var lo=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:()=>T(_l)})}return t})();var Jn=class{shouldDetach(i){return!1}store(i,e){}shouldAttach(i){return!1}retrieve(i){return null}shouldReuseRoute(i,e){return i.routeConfig===e.routeConfig}shouldDestroyInjector(i){return!0}};var _l=(()=>{class t extends Jn{static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();var ii=(()=>{class t{urlSerializer=T(Nt);options=T(Rt,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||`replace`;location=T(mi$1);urlHandlingStrategy=T(ni);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;currentUrlTree=new te;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:n,targetBrowserUrl:r}){let a=e!==void 0?this.urlHandlingStrategy.merge(e,n):n,o=r??a;return o instanceof te?this.urlSerializer.serialize(o):o}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{ɵrouterUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:n,initialUrl:r}){n&&e?(this.currentUrlTree=n,this.rawUrlTree=this.urlHandlingStrategy.merge(n,r),this.routerState=e):this.rawUrlTree=r}routerState=La(null,T(oe$2));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:()=>T(bl)})}return t})();var bl=(()=>{class t extends ii{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!==`computed`?this.currentPageId:this.restoredState()?.ɵrouterPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(n=>{n.type===`popstate`&&setTimeout(()=>{e(n.url,n.state,`popstate`,{replaceUrl:!0})})})}handleRouterEvent(e,n){e instanceof tt?this.updateStateMemento():e instanceof Ae?this.commitTransition(n):e instanceof Yt?this.urlUpdateStrategy===`eager`&&(n.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(n),n)):e instanceof xt?(this.commitTransition(n),this.urlUpdateStrategy===`deferred`&&!n.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(n),n)):e instanceof ve&&!ka(e)?this.restoreHistory(n):e instanceof nt?this.restoreHistory(n,!0):e instanceof me&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,n){let{extras:r,id:a}=n,{replaceUrl:o,state:l}=r;if(this.location.isCurrentPathEqualTo(e)||o){let s=this.browserPageId,p=B(B({},l),this.generateNgRouterState(a,s,n));this.location.replaceState(e,``,p)}else{let s=B(B({},l),this.generateNgRouterState(a,this.browserPageId+1,n));this.location.go(e,``,s)}}restoreHistory(e,n=!1){if(this.canceledNavigationResolution===`computed`){let r=this.browserPageId,a=this.currentPageId-r;a!==0?this.location.historyGo(a):this.getCurrentUrlTree()===e.finalUrl&&a===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution===`replace`&&(n&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),``,this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,n,r){return this.canceledNavigationResolution===`computed`?B({navigationId:e,ɵrouterPageId:n},this.routerUrlState(r)):B({navigationId:e},this.routerUrlState(r))}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();function rr(t,i){t.events.pipe(Bt(e=>e instanceof me||e instanceof ve||e instanceof nt||e instanceof Ae),We$2(e=>e instanceof me||e instanceof Ae?0:(e instanceof ve?e.code===Y.Redirect||e.code===Y.SupersededByNewNavigation:!1)?2:1),Bt(e=>e!==2),Di$1(1)).subscribe(()=>{i()})}var fe=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=T(rI);stateManager=T(ii);options=T(Rt,{optional:!0})||{};pendingTasks=T(xt$2);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;navigationTransitions=T(ao);urlSerializer=T(Nt);location=T(mi$1);urlHandlingStrategy=T(ni);injector=T(oe$2);_events=new Q;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=T(lo);injectorCleanup=T(so,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||`ignore`;config=T(sn,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!T(ei,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new U;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(n=>{try{let r=this.navigationTransitions.currentTransition,a=up(this.navigationTransitions.currentNavigation);if(r!==null&&a!==null){if(this.stateManager.handleRouterEvent(n,a),n instanceof ve&&n.code!==Y.Redirect&&n.code!==Y.SupersededByNewNavigation)this.navigated=!0;else if(n instanceof me)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(n instanceof yt){let o=n.navigationBehaviorOptions,l=this.urlHandlingStrategy.merge(n.url,r.currentRawUrl),s=B({scroll:r.extras.scroll,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy===`eager`||vl(r.source)},o);this.scheduleNavigation(l,Wt,null,s,{resolve:r.resolve,reject:r.reject,promise:r.promise})}}bs(n)&&this._events.next(n)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),Wt,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,n,r,a)=>{this.navigateToSyncWithBrowser(e,r,n,a)})}navigateToSyncWithBrowser(e,n,r,a){let o=r?.navigationId?r:null,l=r?.ɵrouterUrl??e;if(r?.ɵrouterUrl&&(a=$$1(B({},a),{browserUrl:e})),r){let p=B({},r);delete p.navigationId,delete p.ɵrouterPageId,delete p.ɵrouterUrl,Object.keys(p).length!==0&&(a.state=p)}let s=this.parseUrl(l);this.scheduleNavigation(s,n,o,a).catch(p=>{this.disposed||this.injector.get(nt$2)(p)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return up(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(nr),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,n={}){let{relativeTo:r,queryParams:a,fragment:o,queryParamsHandling:l,preserveFragment:s}=n,p=s?this.currentUrlTree.fragment:o,g=null;switch(l??this.options.defaultQueryParamsHandling){case`merge`:g=B(B({},this.currentUrlTree.queryParams),a);break;case`preserve`:g=this.currentUrlTree.queryParams;break;default:g=a||null}g!==null&&(g=this.removeEmptyProps(g));let N;try{N=Aa(r?r.snapshot:this.routerState.snapshot.root)}catch{(typeof e[0]!=`string`||e[0][0]!==`/`)&&(e=[]),N=this.currentUrlTree.root}return Pa(N,e,g,p??null,this.urlSerializer)}navigateByUrl(e,n={skipLocationChange:!1}){let r=Qe(e)?e:this.parseUrl(e),a=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(a,Wt,null,n)}navigate(e,n={skipLocationChange:!1}){return xl(e),this.navigateByUrl(this.createUrlTree(e,n),n)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch{return this.console.warn(Kr$1(4018,!1)),this.urlSerializer.parse(`/`)}}isActive(e,n){let r;if(n===!0?r=B({},Yi):n===!1?r=B({},bt):r=B(B({},bt),n),Qe(e))return Li(this.currentUrlTree,e,r);let a=this.parseUrl(e);return Li(this.currentUrlTree,a,r)}removeEmptyProps(e){return Object.entries(e).reduce((n,[r,a])=>(a!=null&&(n[r]=a),n),{})}scheduleNavigation(e,n,r,a,o){if(this.disposed)return Promise.resolve(!1);let l,s,p;o?(l=o.resolve,s=o.reject,p=o.promise):p=new Promise((N,C)=>{l=N,s=C});let g=this.pendingTasks.add();return rr(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(g))}),this.navigationTransitions.handleNavigationRequest({source:n,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:a,resolve:l,reject:s,promise:p,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),p.catch(Promise.reject.bind(Promise))}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();function xl(t){for(let i=0;i<t.length;i++)if(t[i]==null)throw new M$2(4008,!1)}var Sl=(()=>{class t{router=T(fe);stateManager=T(ii);fragment=To$2(``);queryParams=To$2({});path=To$2(``);serializer=T(Nt);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof me&&this.updateState()})}updateState(){let{fragment:e,root:n,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(r),this.path.set(this.serializer.serialize(new te(n)))}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();var Dt=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=T(new dp(`href`),{optional:!0});reactiveHref=lE(()=>this.isAnchorElement?this.computeHref(this._urlTree()):this.hrefAttributeValue);get href(){return up(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return up(this._target)}_target=To$2(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return up(this._queryParams)}_queryParams=To$2(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return up(this._fragment)}_fragment=To$2(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return up(this._queryParamsHandling)}_queryParamsHandling=To$2(void 0);set state(e){this._state.set(e)}get state(){return up(this._state)}_state=To$2(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return up(this._info)}_info=To$2(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return up(this._relativeTo)}_relativeTo=To$2(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return up(this._preserveFragment)}_preserveFragment=To$2(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return up(this._skipLocationChange)}_skipLocationChange=To$2(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return up(this._replaceUrl)}_replaceUrl=To$2(!1);browserUrl=oL(void 0);isAnchorElement;onChanges=new Q;applicationErrorHandler=T(nt$2);options=T(Rt,{optional:!0});reactiveRouterState=T(Sl);constructor(e,n,r,a,o,l){this.router=e,this.route=n,this.tabIndexAttribute=r,this.renderer=a,this.el=o,this.locationStrategy=l;let s=o.nativeElement.tagName?.toLowerCase();this.isAnchorElement=s===`a`||s===`area`||!!(typeof customElements==`object`&&customElements.get(s)?.observedAttributes?.includes?.(`href`))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue(`tabindex`,e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=To$2(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(Qe(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl(`0`))}onClick(e,n,r,a,o){let l=this._urlTree();if(l===null||this.isAnchorElement&&(e!==0||n||r||a||o||typeof this.target==`string`&&this.target!=`_self`))return!0;let s=this.browserUrl(),p=B({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},s!==void 0&&{browserUrl:s});return this.router.navigateByUrl(l,p)?.catch(g=>{this.applicationErrorHandler(g)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,n){let r=this.renderer,a=this.el.nativeElement;n!==null?r.setAttribute(a,e,n):r.removeAttribute(a,e)}_urlTree=aE(()=>{this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=r=>r===`preserve`||r===`merge`;(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams();let n=this.routerLinkInput();return n===null||!this.router.createUrlTree?null:Qe(n)?n:this.router.createUrlTree(n,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})},{equal:(e,n)=>this.computeHref(e)===this.computeHref(n)});get urlTree(){return up(this._urlTree)}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??``:null}static ɵfac=function(n){return new(n||t)(si$1(fe),si$1(Pe),Yu(`tabindex`),si$1(ua),si$1(ar$2),si$1(lt))};static ɵdir=Gv({type:t,selectors:[[``,`routerLink`,``]],hostVars:2,hostBindings:function(n,r){n&1&&Bf(`click`,function(o){return r.onClick(o.button,o.ctrlKey,o.shiftKey,o.altKey,o.metaKey)}),n&2&&kf(`href`,r.reactiveHref(),_m)(`target`,r._target())},inputs:{target:`target`,queryParams:`queryParams`,fragment:`fragment`,queryParamsHandling:`queryParamsHandling`,state:`state`,info:`info`,relativeTo:`relativeTo`,preserveFragment:[2,`preserveFragment`,`preserveFragment`,uL],skipLocationChange:[2,`skipLocationChange`,`skipLocationChange`,uL],replaceUrl:[2,`replaceUrl`,`replaceUrl`,uL],browserUrl:[1,`browserUrl`],routerLink:`routerLink`},features:[vg]})}return t})();var ar=(()=>{class t{router;element;renderer;cdr;links;classes=[];routerEventsSubscription;linkInputChangesSubscription;_isActive=!1;get isActive(){return this._isActive}routerLinkActiveOptions={exact:!1};ariaCurrentWhenActive;isActiveChange=new Pe$3;link=T(Dt,{optional:!0});constructor(e,n,r,a){this.router=e,this.element=n,this.renderer=r,this.cdr=a,this.routerEventsSubscription=e.events.subscribe(o=>{o instanceof me&&this.update()})}ngAfterContentInit(){Pp(this.links.changes,Pp(null)).pipe(wn$1()).subscribe(e=>{this.update(),this.subscribeToEachLinkOnChanges()})}subscribeToEachLinkOnChanges(){this.linkInputChangesSubscription?.unsubscribe();let e=[...this.links.toArray(),this.link].filter(n=>!!n).map(n=>n.onChanges);this.linkInputChangesSubscription=De$2(e).pipe(wn$1()).subscribe(n=>{this._isActive!==this.isLinkActive(this.router)(n)&&this.update()})}set routerLinkActive(e){if(e==null){this.classes=[];return}let n=Array.isArray(e)?e:e.split(` `);this.classes=n.filter(r=>!!r)}ngOnChanges(e){this.update()}ngOnDestroy(){this.routerEventsSubscription.unsubscribe(),this.linkInputChangesSubscription?.unsubscribe()}update(){!this.links||!this.router.navigated||this.routerLinkActiveOptions===null&&!this._isActive||queueMicrotask(()=>{let e=this.hasActiveLinks();this.classes.forEach(n=>{e?this.renderer.addClass(this.element.nativeElement,n):this.renderer.removeClass(this.element.nativeElement,n)}),e&&this.ariaCurrentWhenActive!==void 0?this.renderer.setAttribute(this.element.nativeElement,`aria-current`,this.ariaCurrentWhenActive.toString()):this.renderer.removeAttribute(this.element.nativeElement,`aria-current`),this._isActive!==e&&(this._isActive=e,this.cdr.markForCheck(),this.isActiveChange.emit(e))})}isLinkActive(e){let n=this.routerLinkActiveOptions;if(n===null)return()=>!1;let r;return n===void 0?r=B({},bt):Cl(n)?r=n:n.exact??!1?r=B({},Yi):r=B({},bt),a=>{let o=a.urlTree;return o?up(Xi(o,e,r)):!1}}hasActiveLinks(){let e=this.isLinkActive(this.router);return this.link&&e(this.link)||this.links.some(e)}static ɵfac=function(n){return new(n||t)(si$1(fe),si$1(ar$2),si$1(ua),si$1(cL))};static ɵdir=Gv({type:t,selectors:[[``,`routerLinkActive`,``]],contentQueries:function(n,r,a){if(n&1&&$f(a,Dt,5),n&2){let o;bI(o=_I())&&(r.links=o)}},inputs:{routerLinkActiveOptions:`routerLinkActiveOptions`,ariaCurrentWhenActive:`ariaCurrentWhenActive`,routerLinkActive:`routerLinkActive`},outputs:{isActiveChange:`isActiveChange`},exportAs:[`routerLinkActive`],features:[vg]})}return t})();function Cl(t){let i=t;return!!(i.paths||i.matrixParams||i.queryParams||i.fragment)}var wl=new S(``);function or(t,...i){return so$2([{provide:sn,multi:!0,useValue:t},{provide:Pe,useFactory:Nl},{provide:Rf,multi:!0,useFactory:Ml},i.map(e=>e.ɵproviders)])}function Nl(){return T(fe).routerState.root}function Ml(){let t=T(pe);return i=>{let e=t.get(ci$1);if(i!==e.components[0])return;let n=t.get(fe),r=t.get(El);t.get(Rl)===1&&n.initialNavigation(),t.get(Dl,null,{optional:!0})?.setUpPreloading(),t.get(wl,null,{optional:!0})?.init(),n.resetRootComponentType(e.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var El=new S(``,{factory:()=>new Q});var Rl=new S(``,{factory:()=>1});var Dl=new S(``);var Il=`@`;var Tl=(()=>{class t{doc;delegate;zone;animationType;moduleImpl;_rendererFactoryPromise=null;scheduler=null;injector=T(pe);loadingSchedulerFn=T(Al,{optional:!0});_engine;constructor(e,n,r,a,o){this.doc=e,this.delegate=n,this.zone=r,this.animationType=a,this.moduleImpl=o}ngOnDestroy(){this._engine?.flush()}loadImpl(){let e=()=>this.moduleImpl??import(`./chunk-B3CsbvYN.js`).then(r=>r),n;return this.loadingSchedulerFn?n=this.loadingSchedulerFn(e):n=e(),n.catch(r=>{throw new M$2(5300,!1)}).then(({ɵcreateEngine:r,ɵAnimationRendererFactory:a})=>{this._engine=r(this.animationType,this.doc);let o=new a(this.delegate,this._engine,this.zone);return this.delegate=o,o})}createRenderer(e,n){let r=this.delegate.createRenderer(e,n);if(r.ɵtype===0)return r;typeof r.throwOnSyntheticProps==`boolean`&&(r.throwOnSyntheticProps=!1);let a=new sr(r);return n?.data?.animation&&!this._rendererFactoryPromise&&(this._rendererFactoryPromise=this.loadImpl()),this._rendererFactoryPromise?.then(o=>{let l=o.createRenderer(e,n);a.use(l),this.scheduler??=this.injector.get(_e$2,null,{optional:!0}),this.scheduler?.notify(10)}).catch(o=>{a.use(r)}),a}begin(){this.delegate.begin?.()}end(){this.delegate.end?.()}whenRenderingDone(){return this.delegate.whenRenderingDone?.()??Promise.resolve()}componentReplaced(e){this._engine?.flush(),this.delegate.componentReplaced?.(e)}static ɵfac=function(n){iv()};static ɵprov=ie$1({token:t,factory:t.ɵfac})}return t})();var sr=class{delegate;replay=[];ɵtype=1;constructor(i){this.delegate=i}use(i){if(this.delegate=i,this.replay!==null){for(let e of this.replay)e(i);this.replay=null}}get data(){return this.delegate.data}destroy(){this.replay=null,this.delegate.destroy()}createElement(i,e){return this.delegate.createElement(i,e)}createComment(i){return this.delegate.createComment(i)}createText(i){return this.delegate.createText(i)}get destroyNode(){return this.delegate.destroyNode}appendChild(i,e){this.delegate.appendChild(i,e)}insertBefore(i,e,n,r){this.delegate.insertBefore(i,e,n,r)}removeChild(i,e,n,r){this.delegate.removeChild(i,e,n,r)}selectRootElement(i,e){return this.delegate.selectRootElement(i,e)}parentNode(i){return this.delegate.parentNode(i)}nextSibling(i){return this.delegate.nextSibling(i)}setAttribute(i,e,n,r){this.delegate.setAttribute(i,e,n,r)}removeAttribute(i,e,n){this.delegate.removeAttribute(i,e,n)}addClass(i,e){this.delegate.addClass(i,e)}removeClass(i,e){this.delegate.removeClass(i,e)}setStyle(i,e,n,r){this.delegate.setStyle(i,e,n,r)}removeStyle(i,e,n){this.delegate.removeStyle(i,e,n)}setProperty(i,e,n){this.shouldReplay(e)&&this.replay.push(r=>r.setProperty(i,e,n)),this.delegate.setProperty(i,e,n)}setValue(i,e){this.delegate.setValue(i,e)}listen(i,e,n,r){return this.shouldReplay(e)&&this.replay.push(a=>a.listen(i,e,n,r)),this.delegate.listen(i,e,n,r)}shouldReplay(i){return this.replay!==null&&i.startsWith(Il)}};var Al=new S(``);function co(t=`animations`){return Pt$1(`NgAsyncAnimations`),so$2([{provide:tr$2,useFactory:()=>new Tl(T(qn$1),T(tn$1),T(be$1),t)},{provide:Jh,useValue:t===`noop`?`NoopAnimations`:`BrowserAnimations`}])}var lr=class{_box;_destroyed=new Q;_resizeSubject=new Q;_resizeObserver;_elementObservables=new Map;constructor(i){this._box=i,typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(i){return this._elementObservables.has(i)||this._elementObservables.set(i,new _(e=>{let n=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(i,{box:this._box}),()=>{this._resizeObserver?.unobserve(i),n.unsubscribe(),this._elementObservables.delete(i)}}).pipe(Bt(e=>e.some(n=>n.target===i)),Fc$1({bufferSize:1,refCount:!0}),ch(this._destroyed))),this._elementObservables.get(i)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}};var uo=(()=>{class t{_cleanupErrorListener;_observers=new Map;_ngZone=T(be$1);constructor(){}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,n){let r=n?.box||`content-box`;return this._observers.has(r)||this._observers.set(r,new lr(r)),this._observers.get(r).observe(e)}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();var Pl=[`notch`];var Ol=[`*`];var mo=[`iconPrefixContainer`];var fo=[`textPrefixContainer`];var po=[`iconSuffixContainer`];var ho=[`textSuffixContainer`];var Fl=[`textField`];var kl=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]];var Ll=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function Ul(t,i){t&1&&Pf(0,`span`,21)}function jl(t,i){if(t&1&&(Qo$2(0,`label`,20),wI(1,1),aI(2,Ul,1,0,`span`,21),ec$1()),t&2){let e=EI(2);Lf(`floating`,e._shouldLabelFloat())(`monitorResize`,e._hasOutline())(`id`,e._labelId),kf(`for`,e._control.disableAutomaticLabeling?null:e._control.id),my(2),cI(!e.hideRequiredMarker&&e._control.required?2:-1)}}function zl(t,i){if(t&1&&aI(0,jl,3,5,`label`,20),t&2)cI(EI()._hasFloatingLabel()?0:-1)}function Bl(t,i){t&1&&Pf(0,`div`,7)}function Hl(t,i){}function $l(t,i){if(t&1&&xf(0,Hl,0,0,`ng-template`,13),t&2){EI(2);Lf(`ngTemplateOutlet`,NI(1))}}function Vl(t,i){if(t&1&&(Qo$2(0,`div`,9),aI(1,$l,1,1,null,13),ec$1()),t&2){let e=EI();Lf(`matFormFieldNotchedOutlineOpen`,e._shouldLabelFloat()),my(),cI(e._forceDisplayInfixLabel()?-1:1)}}function ql(t,i){t&1&&(Qo$2(0,`div`,10,2),wI(2,2),ec$1())}function Gl(t,i){t&1&&(Qo$2(0,`div`,11,3),wI(2,3),ec$1())}function Wl(t,i){}function Ql(t,i){if(t&1&&xf(0,Wl,0,0,`ng-template`,13),t&2){EI();Lf(`ngTemplateOutlet`,NI(1))}}function Zl(t,i){t&1&&(Qo$2(0,`div`,14,4),wI(2,4),ec$1())}function Kl(t,i){t&1&&(Qo$2(0,`div`,15,5),wI(2,5),ec$1())}function Yl(t,i){t&1&&Pf(0,`div`,16)}function Xl(t,i){t&1&&(Qo$2(0,`div`,18),wI(1,6),ec$1())}function Jl(t,i){if(t&1&&(Qo$2(0,`mat-hint`,22),YI(1),ec$1()),t&2){let e=EI(2);Lf(`id`,e._hintLabelId),my(),tp(e.hintLabel)}}function ed(t,i){if(t&1&&(Qo$2(0,`div`,19),aI(1,Jl,2,2,`mat-hint`,22),wI(2,7),Pf(3,`div`,23),wI(4,8),ec$1()),t&2){let e=EI();my(),cI(e.hintLabel?1:-1)}}var rt=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`mat-label`]]})}return t})();var td=new S(`MatError`);var dr=(()=>{class t{align=`start`;id=T(ln$1).getId(`mat-mdc-hint-`);static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(n,r){n&2&&(Vf(`id`,r.id),kf(`align`,null),Zf(`mat-mdc-form-field-hint-end`,r.align===`end`))},inputs:{align:`align`,id:`id`}})}return t})();var So=new S(`MatPrefix`);var cr=(()=>{class t{set _isTextSelector(e){this._isText=!0}_isText=!1;static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[``,`matPrefix`,``],[``,`matIconPrefix`,``],[``,`matTextPrefix`,``]],inputs:{_isTextSelector:[0,`matTextPrefix`,`_isTextSelector`]},features:[rE([{provide:So,useExisting:t}])]})}return t})();var nd=new S(`MatSuffix`);var Co=new S(`FloatingLabelParent`);var go=(()=>{class t{_elementRef=T(ar$2);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=T(uo);_ngZone=T(be$1);_parent=T(Co);_resizeSubscription=new U;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return id(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(n,r){n&2&&Zf(`mdc-floating-label--float-above`,r.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return t})();function id(t){let i=t;if(i.offsetParent!==null)return i.scrollWidth;let e=i.cloneNode(!0);e.style.setProperty(`position`,`absolute`),e.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(e);let n=e.scrollWidth;return e.remove(),n}var vo=`mdc-line-ripple--active`;var ri=`mdc-line-ripple--deactivating`;var _o=(()=>{class t{_elementRef=T(ar$2);_cleanupTransitionEnd;constructor(){let e=T(be$1),n=T(ua);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=n.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(ri),e.add(vo)}deactivate(){this._elementRef.nativeElement.classList.add(ri)}_handleTransitionEnd=e=>{let n=this._elementRef.nativeElement.classList,r=n.contains(ri);e.propertyName===`opacity`&&r&&n.remove(vo,ri)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return t})();var bo=(()=>{class t{_elementRef=T(ar$2);_ngZone=T(be$1);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,n=e.querySelector(`.mdc-floating-label`);n?(e.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(n.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>n.style.transitionDuration=``)}))):e.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(e){let n=this._notch.nativeElement;!this.open||!e?n.style.width=``:n.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${e}px)`)}static ɵfac=function(n){return new(n||t)};static ɵcmp=Bv({type:t,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(n,r){if(n&1&&Uf(Pl,5),n&2){let a;bI(a=_I())&&(r._notch=a.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(n,r){n&2&&Zf(`mdc-notched-outline--notched`,r.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:Ol,decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(n,r){n&1&&(TI(),Ff(0,`div`,1),tc$1(1,`div`,2,0),wI(3),nc$1(),Ff(4,`div`,3))},encapsulation:2})}return t})();var ur=(()=>{class t{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t})}return t})();var mr=new S(`MatFormField`);var rd=new S(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var xo=`fill`;var ad=`auto`;var yo=`fixed`;var od=`translateY(-50%)`;var It=(()=>{class t{_elementRef=T(ar$2);_changeDetectorRef=T(cL);_platform=T(L);_idGenerator=T(ln$1);_ngZone=T(be$1);_defaults=T(rd,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=iL(`iconPrefixContainer`);_textPrefixContainerSignal=iL(`textPrefixContainer`);_iconSuffixContainerSignal=iL(`iconSuffixContainer`);_textSuffixContainerSignal=iL(`textSuffixContainer`);_prefixSuffixContainers=aE(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=sL(rt);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=jd$1(e)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||ad}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let n=e||this._defaults?.appearance||xo;this._appearanceSignal.set(n)}_appearanceSignal=To$2(xo);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||yo}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||yo}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new Q;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=_e();constructor(){let e=this._defaults,n=T(fo$1);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),Kl$1(()=>this._currentDirection=n.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=aE(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(e){let n=this._control,r=`mat-mdc-form-field-type-`;e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),n.controlType&&this._elementRef.nativeElement.classList.add(r+n.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=n.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=n.stateChanges.pipe(ah([void 0,void 0]),We$2(()=>[n.errorState,n.userAriaDescribedBy]),ih(),Bt(([[a,o],[l,s]])=>a!==l||o!==s)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),n.ngControl&&n.ngControl.valueChanges&&(this._valueChanges=n.ngControl.valueChanges.pipe(ch(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Yp(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,e),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,e)}_syncOutlineLabelOffset(){fL({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=aE(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(e){let n=this._control?this._control.ngControl:null;return n&&n[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&e.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let a=this._hintChildren?this._hintChildren.find(l=>l.align===`start`):null,o=this._hintChildren?this._hintChildren.find(l=>l.align===`end`):null;a?e.push(a.id):this._hintLabel&&e.push(this._hintLabelId),o&&e.push(o.id)}else this._errorChildren&&e.push(...this._errorChildren.map(a=>a.id));let n=this._control.describedByIds,r;if(n){let a=this._describedByIds||e;r=e.concat(n.filter(o=>o&&!a.includes(o)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,n=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,a=this._textSuffixContainer?.nativeElement,o=e?.getBoundingClientRect().width??0,l=n?.getBoundingClientRect().width??0,s=r?.getBoundingClientRect().width??0,p=a?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${od} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${o+l}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,o+l+s+p]}_writeOutlinedLabelStyles(e){if(e!==null){let[n,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=n),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let n=e.getRootNode();return n&&n!==e}return document.documentElement.contains(e)}static ɵfac=function(n){return new(n||t)};static ɵcmp=Bv({type:t,selectors:[[`mat-form-field`]],contentQueries:function(n,r,a){if(n&1&&(Wf(a,r._labelChild,rt,5),$f(a,ur,5)(a,So,5)(a,nd,5)(a,td,5)(a,dr,5)),n&2){MI();let o;bI(o=_I())&&(r._formFieldControl=o.first),bI(o=_I())&&(r._prefixChildren=o),bI(o=_I())&&(r._suffixChildren=o),bI(o=_I())&&(r._errorChildren=o),bI(o=_I())&&(r._hintChildren=o)}},viewQuery:function(n,r){if(n&1&&(qf(r._iconPrefixContainerSignal,mo,5)(r._textPrefixContainerSignal,fo,5)(r._iconSuffixContainerSignal,po,5)(r._textSuffixContainerSignal,ho,5),Uf(Fl,5)(mo,5)(fo,5)(po,5)(ho,5)(go,5)(bo,5)(_o,5)),n&2){MI(4);let a;bI(a=_I())&&(r._textField=a.first),bI(a=_I())&&(r._iconPrefixContainer=a.first),bI(a=_I())&&(r._textPrefixContainer=a.first),bI(a=_I())&&(r._iconSuffixContainer=a.first),bI(a=_I())&&(r._textSuffixContainer=a.first),bI(a=_I())&&(r._floatingLabel=a.first),bI(a=_I())&&(r._notchedOutline=a.first),bI(a=_I())&&(r._lineRipple=a.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(n,r){n&2&&Zf(`mat-mdc-form-field-label-always-float`,r._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,r._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,r._hasIconSuffix)(`mat-form-field-invalid`,r._control.errorState)(`mat-form-field-disabled`,r._control.disabled)(`mat-form-field-autofilled`,r._control.autofilled)(`mat-form-field-appearance-fill`,r.appearance==`fill`)(`mat-form-field-appearance-outline`,r.appearance==`outline`)(`mat-form-field-hide-placeholder`,r._hasFloatingLabel()&&!r._shouldLabelFloat())(`mat-primary`,r.color!==`accent`&&r.color!==`warn`)(`mat-accent`,r.color===`accent`)(`mat-warn`,r.color===`warn`)(`ng-untouched`,r._shouldForward(`untouched`))(`ng-touched`,r._shouldForward(`touched`))(`ng-pristine`,r._shouldForward(`pristine`))(`ng-dirty`,r._shouldForward(`dirty`))(`ng-valid`,r._shouldForward(`valid`))(`ng-invalid`,r._shouldForward(`invalid`))(`ng-pending`,r._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[rE([{provide:mr,useExisting:t},{provide:Co,useExisting:t}])],ngContentSelectors:Ll,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(n,r){if(n&1&&(TI(kl),xf(0,zl,1,1,`ng-template`,null,0,oE),Qo$2(2,`div`,6,1),Bf(`click`,function(o){return r._control.onContainerClick(o)}),aI(4,Bl,1,0,`div`,7),Qo$2(5,`div`,8),aI(6,Vl,2,2,`div`,9),aI(7,ql,3,0,`div`,10),aI(8,Gl,3,0,`div`,11),Qo$2(9,`div`,12),aI(10,Ql,1,1,null,13),wI(11),ec$1(),aI(12,Zl,3,0,`div`,14),aI(13,Kl,3,0,`div`,15),ec$1(),aI(14,Yl,1,0,`div`,16),ec$1(),Qo$2(15,`div`,17),aI(16,Xl,2,0,`div`,18)(17,ed,5,1,`div`,19),ec$1()),n&2){let a;my(2),Zf(`mdc-text-field--filled`,!r._hasOutline())(`mdc-text-field--outlined`,r._hasOutline())(`mdc-text-field--no-label`,!r._hasFloatingLabel())(`mdc-text-field--disabled`,r._control.disabled)(`mdc-text-field--invalid`,r._control.errorState),my(2),cI(!r._hasOutline()&&!r._control.disabled?4:-1),my(2),cI(r._hasOutline()?6:-1),my(),cI(r._hasIconPrefix?7:-1),my(),cI(r._hasTextPrefix?8:-1),my(2),cI(!r._hasOutline()||r._forceDisplayInfixLabel()?10:-1),my(2),cI(r._hasTextSuffix?12:-1),my(),cI(r._hasIconSuffix?13:-1),my(),cI(r._hasOutline()?-1:14),my(),Zf(`mat-mdc-form-field-subscript-dynamic-size`,r.subscriptSizing===`dynamic`);let o=r._getSubscriptMessageType();my(),cI((a=o)===`error`?16:a===`hint`?17:-1)}},dependencies:[go,bo,kr,_o,dr],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})}return t})();var at=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Uv({type:t});static ɵinj=tl$1({imports:[Tl$1,It,Y$1]})}return t})();var sd=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵcmp=Bv({type:t,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(n,r){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return t})();var ld={passive:!0};var No=(()=>{class t{_platform=T(L);_ngZone=T(be$1);_renderer=T(tr$2).createRenderer(null,null);_styleLoader=T(ke);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return lt$1;this._styleLoader.load(sd);let n=q$1(e),r=this._monitoredElements.get(n);if(r)return r.subject;let a=new Q,o=`cdk-text-field-autofilled`,l=p=>{p.animationName===`cdk-text-field-autofill-start`&&!n.classList.contains(o)?(n.classList.add(o),this._ngZone.run(()=>a.next({target:p.target,isAutofilled:!0}))):p.animationName===`cdk-text-field-autofill-end`&&n.classList.contains(o)&&(n.classList.remove(o),this._ngZone.run(()=>a.next({target:p.target,isAutofilled:!1})))},s=this._ngZone.runOutsideAngular(()=>(n.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(n,`animationstart`,l,ld)));return this._monitoredElements.set(n,{subject:a,unlisten:s}),a}stopMonitoring(e){let n=q$1(e),r=this._monitoredElements.get(n);r&&(r.unlisten(),r.subject.complete(),n.classList.remove(`cdk-text-field-autofill-monitored`),n.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(n))}ngOnDestroy(){this._monitoredElements.forEach((e,n)=>this.stopMonitoring(n))}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();var Mo=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Uv({type:t});static ɵinj=tl$1({})}return t})();var Eo=new S(``);var Ro=new S(`MAT_INPUT_VALUE_ACCESSOR`);var Do=(()=>{class t{isErrorState(e,n){return!!(e&&e.invalid&&(e.touched||n&&n.submitted))}isSignalErrorState(e){if(!e)return!1;let n=e().invalid(),r=e().touched();return n&&r}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();var ai=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(i,e,n,r,a){this._defaultMatcher=i,this._parentFormGroup=n,this._parentForm=r,this._stateChanges=a,e?Rs$1(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let i=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==i&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(i){if(this.formField&&i?.isSignalErrorState)return i.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,n=this.ngControl?this.ngControl.control:null;return i?.isErrorState(n,e)??!1}};var dd=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var cd=new S(`MAT_INPUT_CONFIG`);var oi=(()=>{class t{_elementRef=T(ar$2);_platform=T(L);ngControl=T(sr$1,{optional:!0,self:!0});_autofillMonitor=T(No);_ngZone=T(be$1);_formField=T(mr,{optional:!0});_renderer=T(ua);_uid=T(ln$1).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=T(cd,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new Q;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=jd$1(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(gn.required)??!1}set required(e){this._required=jd$1(e)}_required;get type(){return this._type}set type(e){this._type=e||`text`,this._validateType(),!this._isTextarea&&Nu().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=jd$1(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(e=>Nu().has(e));constructor(){let e=T(_s$1,{optional:!0}),n=T(Es$1,{optional:!0}),r=T(Do),a=T(Ro,{optional:!0,self:!0}),o=T(Eo,{optional:!0,self:!0}),l=this._elementRef.nativeElement,s=l.nodeName.toLowerCase();a?Rs$1(a.value)?this._signalBasedValueAccessor=a:this._inputValueAccessor=a:this._inputValueAccessor=l,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(l,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new ai(r,o||this.ngControl,n,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=s===`select`,this._isTextarea=s===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=l.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&Kl$1(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let n=this._elementRef.nativeElement;n.type===`number`?(n.type=`text`,n.setSelectionRange(0,0),n.type=`number`):n.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let n=this._elementRef.nativeElement;this._previousPlaceholder=e,e?n.setAttribute(`placeholder`,e):n.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){dd.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,n=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&n&&n.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let n=this._elementRef.nativeElement;e.length?n.setAttribute(`aria-describedby`,e.join(` `)):n.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let n=e.target;!n.value&&n.selectionStart===0&&n.selectionEnd===0&&(n.setSelectionRange(1,1),n.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(n,r){n&1&&Bf(`focus`,function(){return r._focusChanged(!0)})(`blur`,function(){return r._focusChanged(!1)})(`input`,function(){return r._onInput()}),n&2&&(Vf(`id`,r.id)(`disabled`,r.disabled&&!r.disabledInteractive)(`required`,r.required),kf(`name`,r.name||null)(`readonly`,r._getReadonlyAttribute())(`aria-disabled`,r.disabled&&r.disabledInteractive?`true`:null)(`aria-invalid`,r.empty&&r.required?null:r.errorState)(`aria-required`,r.required)(`id`,r.id),Zf(`mat-input-server`,r._isServer)(`mat-mdc-form-field-textarea-control`,r._isInFormField&&r._isTextarea)(`mat-mdc-form-field-input-control`,r._isInFormField)(`mat-mdc-input-disabled-interactive`,r.disabledInteractive)(`mdc-text-field__input`,r._isInFormField)(`mat-mdc-native-select-inline`,r._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,uL]},exportAs:[`matInput`],features:[rE([{provide:ur,useExisting:t}]),vg]})}return t})();var si=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Uv({type:t});static ɵinj=tl$1({imports:[at,at,Mo,Y$1]})}return t})();var ud=[`*`];var md=new S(`MAT_CARD_CONFIG`);var Tt=(()=>{class t{appearance;constructor(){let e=T(md,{optional:!0});this.appearance=e?.appearance||`raised`}static ɵfac=function(n){return new(n||t)};static ɵcmp=Bv({type:t,selectors:[[`mat-card`]],hostAttrs:[1,`mat-mdc-card`,`mdc-card`],hostVars:8,hostBindings:function(n,r){n&2&&Zf(`mat-mdc-card-outlined`,r.appearance===`outlined`)(`mdc-card--outlined`,r.appearance===`outlined`)(`mat-mdc-card-filled`,r.appearance===`filled`)(`mdc-card--filled`,r.appearance===`filled`)},inputs:{appearance:`appearance`},exportAs:[`matCard`],ngContentSelectors:ud,decls:1,vars:0,template:function(n,r){n&1&&(TI(),wI(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-elevated-container-elevation, var(--%NS%mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--%NS%mat-card-outlined-container-color, var(--%NS%mat-sys-surface));
  border-radius: var(--%NS%mat-card-outlined-container-shape, var(--%NS%mat-sys-corner-medium));
  border-width: var(--%NS%mat-card-outlined-outline-width, 1px);
  border-color: var(--%NS%mat-card-outlined-outline-color, var(--%NS%mat-sys-outline-variant));
  box-shadow: var(--%NS%mat-card-outlined-container-elevation, var(--%NS%mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--%NS%mat-card-filled-container-color, var(--%NS%mat-sys-surface-container-highest));
  border-radius: var(--%NS%mat-card-filled-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-filled-container-elevation, var(--%NS%mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--%NS%mat-card-title-text-font, var(--%NS%mat-sys-title-large-font));
  line-height: var(--%NS%mat-card-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-size: var(--%NS%mat-card-title-text-size, var(--%NS%mat-sys-title-large-size));
  letter-spacing: var(--%NS%mat-card-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  font-weight: var(--%NS%mat-card-title-text-weight, var(--%NS%mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--%NS%mat-card-subtitle-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-card-subtitle-text-font, var(--%NS%mat-sys-title-medium-font));
  line-height: var(--%NS%mat-card-subtitle-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  font-size: var(--%NS%mat-card-subtitle-text-size, var(--%NS%mat-sys-title-medium-size));
  letter-spacing: var(--%NS%mat-card-subtitle-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
  font-weight: var(--%NS%mat-card-subtitle-text-weight, var(--%NS%mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2})}return t})();var To=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`mat-card-content`]],hostAttrs:[1,`mat-mdc-card-content`]})}return t})();var At=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Uv({type:t});static ɵinj=tl$1({imports:[Y$1]})}return t})();function Ao(t){let[i,e]=t.split(` `);return[i,parseInt(e,10)]}function fd(t){return[...t].sort((i,e)=>{let[n,r]=Ao(i.unidade),[a,o]=Ao(e.unidade);return n.localeCompare(a)||r-o})}var Pt=class t{http=T(je$1);boletosMes$=this.http.get(`data/boletos.json`).pipe(We$2(i=>$$1(B({},i),{boletos:fd(i.boletos)})),Fc$1(1));carregar(){return this.boletosMes$}static ɵfac=function(e){return new(e||t)};static ɵprov=ie$1({token:t,factory:t.ɵfac,providedIn:`root`})};var gd=(t,i)=>i.documento;function vd(t,i){if(t&1&&(Qo$2(0,`span`,3),YI(1),ec$1(),Qo$2(2,`span`,13),YI(3),ec$1(),Qo$2(4,`span`,13),YI(5),ec$1()),t&2){let e=i,n=EI();my(),np(``,e.mes,` — `,e.condominio),my(2),rc$1(`Pagador: `,e.pagador),my(2),np(`Vencimento: `,n.formatarData(e.vencimento),` • Banco `,e.banco)}}function _d(t,i){t&1&&(Qo$2(0,`span`,3),YI(1,`Carregando boletos…`),ec$1())}function bd(t,i){if(t&1&&(Qo$2(0,`div`,17),YI(1),ec$1()),t&2){let e=EI().$implicit,n=EI();my(),np(`Doc. `,e.documento,` • Venc. `,n.formatarData(i.vencimento))}}function xd(t,i){if(t&1){let e=yI();Qo$2(0,`mat-card`,10)(1,`mat-card-content`)(2,`div`,14)(3,`span`,15),YI(4),ec$1(),Qo$2(5,`span`,16),YI(6),ec$1()(),aI(7,bd,2,2,`div`,17),Qo$2(8,`div`,18)(9,`div`,19),YI(10),ec$1(),Qo$2(11,`button`,20),Bf(`click`,function(){let r=Nl$1(e).$implicit;return Sl$1(EI().copiar(r))}),YI(12),ec$1()()()()}if(t&2){let e,n=i.$implicit,r=EI();my(4),rc$1(`Unidade `,n.unidade),my(2),tp(r.formatarMoeda(n.valor)),my(),cI((e=r.dados())?7:-1,e),my(3),tp(n.linhaDigitavel),my(),Zf(`boleto__copiar--copiado`,r.copiadoId()===n.documento),my(),rc$1(` `,r.copiadoId()===n.documento?`Copiado!`:`Copiar`,` `)}}function yd(t,i){t&1&&(Qo$2(0,`p`,11),YI(1,`Nenhum boleto encontrado para essa busca.`),ec$1())}var li=class t{boletosService=T(Pt);dados=fr$1(this.boletosService.carregar());busca=To$2(``);copiadoId=To$2(null);boletosFiltrados=aE(()=>{let i=this.dados();if(!i)return[];let e=this.busca().trim().toLowerCase();return e?i.boletos.filter(n=>n.unidade.toLowerCase().includes(e)):i.boletos});totalBoletos=aE(()=>this.dados()?.boletos.length??0);totalValor=aE(()=>(this.dados()?.boletos??[]).reduce((i,e)=>i+e.valor,0));formatarMoeda(i){return i.toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`})}formatarData(i){let[e,n,r]=i.split(`-`);return`${r}/${n}/${e}`}async copiar(i){let e=i.linhaDigitavel;try{await navigator.clipboard.writeText(e)}catch{let n=document.createElement(`textarea`);n.value=e,n.style.position=`fixed`,n.style.opacity=`0`,document.body.appendChild(n),n.focus(),n.select(),document.execCommand(`copy`),document.body.removeChild(n)}this.copiadoId.set(i.documento),setTimeout(()=>{this.copiadoId()===i.documento&&this.copiadoId.set(null)},1500)}static ɵfac=function(e){return new(e||t)};static ɵcmp=Bv({type:t,selectors:[[`app-boletos-page`]],decls:22,vars:4,consts:[[`campoBusca`,``],[1,`cabecalho`],[1,`cabecalho__conteudo`],[1,`cabecalho__titulo`],[1,`resumo`],[1,`resumo__total`],[1,`conteudo`],[`appearance`,`outline`,1,`busca`],[`matPrefix`,``],[`matInput`,``,`placeholder`,`Ex.: FL 0604`,3,`input`],[`appearance`,`outlined`,1,`boleto`],[1,`vazio`],[1,`rodape`],[1,`cabecalho__info`],[1,`boleto__topo`],[1,`boleto__unidade`],[1,`boleto__valor`],[1,`boleto__meta`],[1,`boleto__linha-row`],[1,`boleto__linha`],[`mat-flat-button`,``,`color`,`primary`,1,`boleto__copiar`,3,`click`]],template:function(e,n){if(e&1){let r=yI();Qo$2(0,`mat-toolbar`,1)(1,`div`,2),aI(2,vd,6,5)(3,_d,2,0,`span`,3),ec$1()(),Qo$2(4,`div`,4)(5,`span`),YI(6),ec$1(),Qo$2(7,`span`,5),YI(8),ec$1()(),Qo$2(9,`main`,6)(10,`mat-form-field`,7)(11,`mat-label`),YI(12,`Buscar unidade`),ec$1(),Qo$2(13,`mat-icon`,8),YI(14,`search`),ec$1(),Qo$2(15,`input`,9,0),Bf(`input`,function(){Nl$1(r);let o=NI(16);return Sl$1(n.busca.set(o.value))}),ec$1()(),dI(17,xd,13,7,`mat-card`,10,gd,!1,yd,2,0,`p`,11),ec$1(),Qo$2(20,`footer`,12),YI(21,`Toque em "Copiar" para copiar a linha digitável do boleto.`),ec$1()}if(e&2){let r;my(2),cI((r=n.dados())?2:3,r),my(4),rc$1(``,n.totalBoletos(),` boletos`),my(2),tp(n.formatarMoeda(n.totalValor())),my(9),fI(n.boletosFiltrados())}},dependencies:[Ku,Wu,at,It,rt,cr,si,oi,At,Tt,To,Nm,Am,Zm,Km],styles:[`[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;width:100%}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85}.resumo[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin:-10px 12px 8px;padding:12px 16px;border-radius:12px;background:var(--%NS%mat-sys-surface-container);font:var(--%NS%mat-sys-body-medium);box-shadow:0 1px 3px #0000001f}.resumo__total[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium);color:var(--%NS%mat-sys-primary)}.conteudo[_ngcontent-%COMP%]{display:block;padding:4px 12px 24px}.busca[_ngcontent-%COMP%]{width:100%;margin-bottom:8px}.boleto[_ngcontent-%COMP%]{margin-bottom:10px}.boleto__topo[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:4px}.boleto__unidade[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);color:var(--%NS%mat-sys-primary)}.boleto__valor[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);white-space:nowrap}.boleto__meta[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);margin-bottom:8px}.boleto__linha-row[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px}.boleto__linha[_ngcontent-%COMP%]{flex:1;min-width:0;background:var(--%NS%mat-sys-surface-container-highest);border-radius:8px;padding:8px 10px;font-family:Courier New,monospace;font-size:.8rem;word-break:break-all}.boleto__copiar[_ngcontent-%COMP%]{align-self:stretch;min-height:40px}.boleto__copiar--copiado[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-tertiary)!important}.vazio[_ngcontent-%COMP%]{text-align:center;color:var(--%NS%mat-sys-on-surface-variant);padding:24px 0}.rodape[_ngcontent-%COMP%]{text-align:center;font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);padding:8px 16px 28px}@media(min-width:600px){.cabecalho__conteudo[_ngcontent-%COMP%], .resumo[_ngcontent-%COMP%], .conteudo[_ngcontent-%COMP%], .rodape[_ngcontent-%COMP%]{max-width:640px;margin-left:auto;margin-right:auto}.resumo[_ngcontent-%COMP%]{margin-top:-14px}.boleto__linha-row[_ngcontent-%COMP%]{flex-direction:row;align-items:stretch}.boleto__copiar[_ngcontent-%COMP%]{flex-shrink:0;align-self:auto}}`]})};var ln=(()=>{class t{_listeners=[];notify(e,n){for(let r of this._listeners)r(e,n)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(n=>e!==n)}}ngOnDestroy(){this._listeners=[]}static ɵfac=function(n){return new(n||t)};static ɵprov=sr$2({token:t,factory:t.ɵfac})}return t})();var hr=new S(`CdkAccordion`);var Po=(()=>{class t{_stateChanges=new Q;_openCloseAllActions=new Q;id=T(ln$1).getId(`cdk-accordion-`);multi=!1;openAll(){this.multi&&this._openCloseAllActions.next(!0)}closeAll(){this._openCloseAllActions.next(!1)}ngOnChanges(e){this._stateChanges.next(e)}ngOnDestroy(){this._stateChanges.complete(),this._openCloseAllActions.complete()}static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`cdk-accordion`],[``,`cdkAccordion`,``]],inputs:{multi:[2,`multi`,`multi`,uL]},exportAs:[`cdkAccordion`],features:[rE([{provide:hr,useExisting:t}]),vg]})}return t})();var Oo=(()=>{class t{accordion=T(hr,{optional:!0,skipSelf:!0});_changeDetectorRef=T(cL);_expansionDispatcher=T(ln);_openCloseAllSubscription=U.EMPTY;closed=new Pe$3;opened=new Pe$3;destroyed=new Pe$3;expandedChange=new Pe$3;id=T(ln$1).getId(`cdk-accordion-child-`);get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let n=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,n)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=To$2(!1);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,n)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===n&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`cdk-accordion-item`],[``,`cdkAccordionItem`,``]],inputs:{expanded:[2,`expanded`,`expanded`,uL],disabled:[2,`disabled`,`disabled`,uL]},outputs:{closed:`closed`,opened:`opened`,destroyed:`destroyed`,expandedChange:`expandedChange`},exportAs:[`cdkAccordionItem`],features:[rE([{provide:hr,useValue:void 0}])]})}return t})();var Fo=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Uv({type:t});static ɵinj=tl$1({})}return t})();var wd=[`body`];var Nd=[`bodyWrapper`];var Md=[[[`mat-expansion-panel-header`]],`*`,[[`mat-action-row`]]];var Ed=[`mat-expansion-panel-header`,`*`,`mat-action-row`];function Rd(t,i){}var Dd=[[[`mat-panel-title`]],[[`mat-panel-description`]],`*`];var Id=[`mat-panel-title`,`mat-panel-description`,`*`];function Td(t,i){t&1&&(tc$1(0,`span`,1),$l$1(),tc$1(1,`svg`,2),Ff(2,`path`,3),nc$1()())}var gr=new S(`MAT_ACCORDION`);var ko=new S(`MAT_EXPANSION_PANEL`);var Ad=(()=>{class t{_template=T(er$2);_expansionPanel=T(ko,{optional:!0});static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`ng-template`,`matExpansionPanelContent`,``]]})}return t})();var Lo=new S(`MAT_EXPANSION_PANEL_DEFAULT_OPTIONS`);var vr=(()=>{class t extends Oo{_viewContainerRef=T(ai$1);_animationsDisabled=_e();_document=T(qn$1);_ngZone=T(be$1);_elementRef=T(ar$2);_renderer=T(ua);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new Pe$3;afterCollapse=new Pe$3;_inputChanges=new Q;accordion=T(gr,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=T(ln$1).getId(`mat-expansion-panel-header-`);constructor(){super();let e=T(Lo,{optional:!0});this._expansionDispatcher=T(ln),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?`expanded`:`collapsed`}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(ah(null),Bt(()=>this.expanded&&!this._portal),Di$1(1)).subscribe(()=>{this._portal=new wn(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,n=this._body.nativeElement;return e===n||n.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:n})=>{e===this._bodyWrapper?.nativeElement&&n===`grid-template-rows`&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,`transitionend`,this._transitionEndListener),e.classList.add(`mat-expansion-panel-animations-enabled`)},200)})}static ɵfac=function(n){return new(n||t)};static ɵcmp=Bv({type:t,selectors:[[`mat-expansion-panel`]],contentQueries:function(n,r,a){if(n&1&&$f(a,Ad,5),n&2){let o;bI(o=_I())&&(r._lazyContent=o.first)}},viewQuery:function(n,r){if(n&1&&Uf(wd,5)(Nd,5),n&2){let a;bI(a=_I())&&(r._body=a.first),bI(a=_I())&&(r._bodyWrapper=a.first)}},hostAttrs:[1,`mat-expansion-panel`],hostVars:4,hostBindings:function(n,r){n&2&&Zf(`mat-expanded`,r.expanded)(`mat-expansion-panel-spacing`,r._hasSpacing())},inputs:{hideToggle:[2,`hideToggle`,`hideToggle`,uL],togglePosition:`togglePosition`},outputs:{afterExpand:`afterExpand`,afterCollapse:`afterCollapse`},exportAs:[`matExpansionPanel`],features:[rE([{provide:gr,useValue:void 0},{provide:ko,useExisting:t}]),Nf,vg],ngContentSelectors:Ed,decls:9,vars:4,consts:[[`bodyWrapper`,``],[`body`,``],[1,`mat-expansion-panel-content-wrapper`],[`role`,`region`,1,`mat-expansion-panel-content`,3,`id`],[1,`mat-expansion-panel-body`],[3,`cdkPortalOutlet`]],template:function(n,r){n&1&&(TI(Md),wI(0),Qo$2(1,`div`,2,0)(3,`div`,3,1)(5,`div`,4),wI(6,1),xf(7,Rd,0,0,`ng-template`,5),ec$1(),wI(8,2),ec$1()()),n&2&&(my(),kf(`inert`,r.expanded?null:``),my(2),Lf(`id`,r.id),kf(`aria-labelledby`,r._headerId),my(4),Lf(`cdkPortalOutlet`,r._portal))},dependencies:[Df],styles:[`.mat-expansion-panel {
  box-sizing: content-box;
  display: block;
  margin: 0;
  overflow: hidden;
}
.mat-expansion-panel.mat-expansion-panel-animations-enabled {
  transition: margin 225ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel {
  position: relative;
  background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-expansion-container-text-color, var(--%NS%mat-sys-on-surface));
  border-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-expansion-panel:not([class*=mat-elevation-z]) {
  box-shadow: var(--%NS%mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}
.mat-accordion .mat-expansion-panel:not(.mat-expanded), .mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing) {
  border-radius: 0;
}
.mat-accordion .mat-expansion-panel:first-of-type {
  border-top-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-top-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-accordion .mat-expansion-panel:last-of-type {
  border-bottom-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-bottom-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
@media (forced-colors: active) {
  .mat-expansion-panel {
    outline: solid 1px;
  }
}

.mat-expansion-panel-content-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper {
  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
  grid-template-rows: 1fr;
}
@supports not (grid-template-rows: 0fr) {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}
@media print {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}

.mat-expansion-panel-content {
  display: flex;
  flex-direction: column;
  overflow: visible;
  min-height: 0;
  visibility: hidden;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content {
  transition: visibility 190ms linear;
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper > .mat-expansion-panel-content {
  visibility: visible;
}
.mat-expansion-panel-content {
  font-family: var(--%NS%mat-expansion-container-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-expansion-container-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-expansion-container-text-weight, var(--%NS%mat-sys-body-large-weight));
  line-height: var(--%NS%mat-expansion-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  letter-spacing: var(--%NS%mat-expansion-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mat-expansion-panel-body {
  padding: 0 24px 16px;
}

.mat-expansion-panel-spacing {
  margin: 16px 0;
}
.mat-accordion > .mat-expansion-panel-spacing:first-child, .mat-accordion > *:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-top: 0;
}
.mat-accordion > .mat-expansion-panel-spacing:last-child, .mat-accordion > *:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-bottom: 0;
}

.mat-action-row {
  border-top-style: solid;
  border-top-width: 1px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding: 16px 8px 16px 24px;
  border-top-color: var(--%NS%mat-expansion-actions-divider-color, var(--%NS%mat-sys-outline));
}
.mat-action-row .mat-button-base,
.mat-action-row .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-action-row .mat-button-base,
[dir=rtl] .mat-action-row .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}
`],encapsulation:2})}return t})();var _r=(()=>{class t{panel=T(vr,{host:!0});_element=T(ar$2);_focusMonitor=T(an$1);_changeDetectorRef=T(cL);_parentChangeSubscription=U.EMPTY;constructor(){T(ke).load(Gi$1);let e=this.panel,n=T(Lo,{optional:!0}),r=T(new dp(`tabindex`),{optional:!0}),a=e.accordion?e.accordion._stateChanges.pipe(Bt(o=>!!(o.hideToggle||o.togglePosition))):lt$1;this.tabIndex=parseInt(r||``)||0,this._parentChangeSubscription=Yp(e.opened,e.closed,a,e._inputChanges.pipe(Bt(o=>!!(o.hideToggle||o.disabled||o.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(Bt(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,`program`)),n&&(this.expandedHeight=n.expandedHeight,this.collapsedHeight=n.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:Pi$1(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,n){e?this._focusMonitor.focusVia(this._element,e,n):this._element.nativeElement.focus(n)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static ɵfac=function(n){return new(n||t)};static ɵcmp=Bv({type:t,selectors:[[`mat-expansion-panel-header`]],hostAttrs:[`role`,`button`,1,`mat-expansion-panel-header`,`mat-focus-indicator`],hostVars:13,hostBindings:function(n,r){n&1&&Bf(`click`,function(){return r._toggle()})(`keydown`,function(o){return r._keydown(o)}),n&2&&(kf(`id`,r.panel._headerId)(`tabindex`,r.disabled?-1:r.tabIndex)(`aria-controls`,r._getPanelId())(`aria-expanded`,r._isExpanded())(`aria-disabled`,r.panel.disabled),Qf(`height`,r._getHeaderHeight()),Zf(`mat-expanded`,r._isExpanded())(`mat-expansion-toggle-indicator-after`,r._getTogglePosition()===`after`)(`mat-expansion-toggle-indicator-before`,r._getTogglePosition()===`before`))},inputs:{expandedHeight:`expandedHeight`,collapsedHeight:`collapsedHeight`,tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:dL(e)]},ngContentSelectors:Id,decls:5,vars:3,consts:[[1,`mat-content`],[1,`mat-expansion-indicator`],[`xmlns`,`http://www.w3.org/2000/svg`,`viewBox`,`0 -960 960 960`,`aria-hidden`,`true`,`focusable`,`false`],[`d`,`M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z`]],template:function(n,r){n&1&&(TI(Dd),tc$1(0,`span`,0),wI(1),wI(2,1),wI(3,2),nc$1(),aI(4,Td,3,0,`span`,1)),n&2&&(Zf(`mat-content-hide-toggle`,!r._showToggle()),my(4),cI(r._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 24px;
  border-radius: inherit;
  outline: 0;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-header {
  transition: height 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header::before {
  border-radius: inherit;
}
.mat-expansion-panel-header {
  height: var(--%NS%mat-expansion-header-collapsed-state-height, 48px);
  font-family: var(--%NS%mat-expansion-header-text-font, var(--%NS%mat-sys-title-medium-font));
  font-size: var(--%NS%mat-expansion-header-text-size, var(--%NS%mat-sys-title-medium-size));
  font-weight: var(--%NS%mat-expansion-header-text-weight, var(--%NS%mat-sys-title-medium-weight));
  line-height: var(--%NS%mat-expansion-header-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  letter-spacing: var(--%NS%mat-expansion-header-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
}
.mat-expansion-panel-header.mat-expanded {
  height: var(--%NS%mat-expansion-header-expanded-state-height, 64px);
}
.mat-expansion-panel-header[aria-disabled=true] {
  color: var(--%NS%mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-expansion-panel-header:not([aria-disabled=true]) {
  cursor: pointer;
}
.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
  background: var(--%NS%mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
@media (hover: none) {
  .mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
    background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  }
}
.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused, .mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused {
  background: var(--%NS%mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
.mat-expansion-panel-header._mat-animation-noopable {
  transition: none;
}
.mat-expansion-panel-header.mat-expanded:focus, .mat-expansion-panel-header.mat-expanded:hover {
  background: inherit;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before {
  flex-direction: row-reverse;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 16px 0 0;
}
[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 0 0 16px;
}

.mat-content {
  display: flex;
  flex: 1;
  flex-direction: row;
  overflow: hidden;
}
.mat-content.mat-content-hide-toggle {
  margin-right: 8px;
}
[dir=rtl] .mat-content.mat-content-hide-toggle {
  margin-right: 0;
  margin-left: 8px;
}
.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-left: 24px;
  margin-right: 0;
}
[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-right: 24px;
  margin-left: 0;
}

.mat-expansion-panel-header-title {
  color: var(--%NS%mat-expansion-header-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-expansion-panel-header-title,
.mat-expansion-panel-header-description {
  display: flex;
  flex-grow: 1;
  flex-basis: 0;
  margin-right: 16px;
  align-items: center;
}
[dir=rtl] .mat-expansion-panel-header-title,
[dir=rtl] .mat-expansion-panel-header-description {
  margin-right: 0;
  margin-left: 16px;
}
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description {
  color: inherit;
}

.mat-expansion-panel-header-description {
  flex-grow: 2;
  color: var(--%NS%mat-expansion-header-description-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-expansion-panel-animations-enabled .mat-expansion-indicator {
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator {
  transform: rotate(180deg);
}
.mat-expansion-indicator::after {
  border-style: solid;
  border-width: 0 2px 2px 0;
  content: "";
  padding: 3px;
  transform: rotate(45deg);
  vertical-align: middle;
  color: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-legacy-header-indicator-display, none);
}
.mat-expansion-indicator svg {
  width: 24px;
  height: 24px;
  margin: 0 -8px;
  vertical-align: middle;
  fill: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-header-indicator-display, inline-block);
}

@media (forced-colors: active) {
  .mat-expansion-panel-content {
    border-top: 1px solid;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
}
`],encapsulation:2})}return t})();var Uo=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`mat-panel-description`]],hostAttrs:[1,`mat-expansion-panel-header-description`]})}return t})();var jo=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵdir=Gv({type:t,selectors:[[`mat-panel-title`]],hostAttrs:[1,`mat-expansion-panel-header-title`]})}return t})();var zo=(()=>{class t extends Po{_keyManager;_ownHeaders=new Fo$2;_headers;hideToggle=!1;displayMode=`default`;togglePosition=`after`;ngAfterContentInit(){this._headers.changes.pipe(ah(this._headers)).subscribe(e=>{this._ownHeaders.reset(e.filter(n=>n.panel.accordion===this)),this._ownHeaders.notifyOnChanges()}),this._keyManager=new un(this._ownHeaders).withWrap().withHomeAndEnd()}_handleHeaderKeydown(e){this._keyManager.onKeydown(e)}_handleHeaderFocus(e){this._keyManager.updateActiveItem(e)}ngOnDestroy(){super.ngOnDestroy(),this._keyManager?.destroy(),this._ownHeaders.destroy()}static ɵfac=(()=>{let e;return function(r){return(e||(e=Fg(t)))(r||t)}})();static ɵdir=Gv({type:t,selectors:[[`mat-accordion`]],contentQueries:function(n,r,a){if(n&1&&$f(a,_r,5),n&2){let o;bI(o=_I())&&(r._headers=o)}},hostAttrs:[1,`mat-accordion`],hostVars:2,hostBindings:function(n,r){n&2&&Zf(`mat-accordion-multi`,r.multi)},inputs:{hideToggle:[2,`hideToggle`,`hideToggle`,uL],displayMode:`displayMode`,togglePosition:`togglePosition`},exportAs:[`matAccordion`],features:[rE([{provide:gr,useExisting:t}]),Nf]})}return t})();var Bo=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Uv({type:t});static ɵinj=tl$1({imports:[Fo,Cf,Y$1]})}return t})();var Ot=class t{http=T(je$1);extrato$=this.http.get(`data/extrato-financeiro.json`).pipe(Fc$1(1));carregar(){return this.extrato$}static ɵfac=function(e){return new(e||t)};static ɵprov=ie$1({token:t,factory:t.ɵfac,providedIn:`root`})};var Od=(t,i)=>i.pagador;var Fd=(t,i)=>i.unidade;var kd=(t,i)=>i.destinatario;var ci=(t,i)=>i.data+i.valor+i.tipoLancamento;var Ld=(t,i)=>i.documento+i.data;var Ud=(t,i)=>i.descricao+i.data;var jd=(t,i)=>i.tipo;var zd=(t,i)=>i.data+i.descricao;function Bd(t,i){if(t&1&&(Qo$2(0,`span`,3),YI(1),ec$1()),t&2){let e=i;my(),np(`Período: `,e.d.periodoInicio,` a `,e.d.periodoFim)}}function Hd(t,i){t&1&&(Qo$2(0,`span`,3),YI(1,`Carregando extrato…`),ec$1())}function $d(t,i){if(t&1&&(Qo$2(0,`span`,20),YI(1),ec$1()),t&2){let e=EI().$implicit;my(),tp(e.tipoLancamento)}}function Vd(t,i){if(t&1&&(Qo$2(0,`div`,19)(1,`span`,15),YI(2),ec$1(),Qo$2(3,`span`,17),YI(4),ec$1(),aI(5,$d,2,1,`span`,20),ec$1()),t&2){let e=i.$implicit,n=EI(3);my(2),tp(e.data),my(2),tp(n.brl(e.valor)),my(),cI(e.tipoLancamento?5:-1)}}function qd(t,i){if(t&1&&(Qo$2(0,`div`,12)(1,`div`,14)(2,`span`,15),YI(3),ec$1(),Qo$2(4,`span`,16),YI(5),ec$1(),Qo$2(6,`span`,17),YI(7),ec$1()(),Qo$2(8,`div`,18),dI(9,Vd,6,3,`div`,19,ci),ec$1()()),t&2){let e=i.$implicit,n=EI(2);my(3),tp(e.pagador),my(2),rc$1(``,e.qtd,`x`),my(2),tp(n.brl(e.total)),my(2),fI(e.transacoes)}}function Gd(t,i){if(t&1&&(Qo$2(0,`span`,20),YI(1),ec$1()),t&2){let e=EI().$implicit;my(),tp(e.tipoLancamento)}}function Wd(t,i){if(t&1&&(Qo$2(0,`div`,13)(1,`span`,15),YI(2),ec$1(),Qo$2(3,`span`,16),YI(4),ec$1(),Qo$2(5,`span`,17),YI(6),ec$1(),aI(7,Gd,2,1,`span`,20),ec$1()),t&2){let e=i.$implicit,n=EI(2);my(2),tp(e.unidade),my(2),tp(e.data),my(2),tp(n.brl(e.valor)),my(),cI(e.tipoLancamento?7:-1)}}function Qd(t,i){if(t&1&&(Qo$2(0,`span`,20),YI(1),ec$1()),t&2){let e=EI().$implicit;my(),tp(e.tipoLancamento)}}function Zd(t,i){if(t&1&&(Qo$2(0,`div`,13)(1,`span`,15),YI(2),ec$1(),Qo$2(3,`span`,16),YI(4),ec$1(),Qo$2(5,`span`,17),YI(6),ec$1(),aI(7,Qd,2,1,`span`,20),ec$1()),t&2){let e=i.$implicit,n=EI(3);my(2),tp(e.descricao),my(2),tp(e.data),my(2),tp(n.brl(e.valor)),my(),cI(e.tipoLancamento?7:-1)}}function Kd(t,i){if(t&1&&(Qo$2(0,`mat-expansion-panel`)(1,`mat-expansion-panel-header`)(2,`mat-panel-title`),YI(3,`Outros pagamentos`),ec$1(),Qo$2(4,`mat-panel-description`),YI(5),ec$1()(),dI(6,Zd,8,4,`div`,13,Ud),ec$1()),t&2){let e=EI(),n=EI();my(5),np(``,e.d.outrosPagamentos.length,` · `,n.brl(e.totais.outros)),my(),fI(e.d.outrosPagamentos)}}function Yd(t,i){if(t&1&&(Qo$2(0,`span`,20),YI(1),ec$1()),t&2){let e=EI().$implicit;my(),tp(e.tipoLancamento)}}function Xd(t,i){if(t&1&&(Qo$2(0,`div`,19)(1,`span`,15),YI(2),ec$1(),Qo$2(3,`span`,17),YI(4),ec$1(),aI(5,Yd,2,1,`span`,20),ec$1()),t&2){let e=i.$implicit,n=EI(3);my(2),tp(e.data),my(2),tp(n.brl(e.valor)),my(),cI(e.tipoLancamento?5:-1)}}function Jd(t,i){if(t&1&&(Qo$2(0,`div`,12)(1,`div`,14)(2,`span`,15),YI(3),ec$1(),Qo$2(4,`span`,16),YI(5),ec$1(),Qo$2(6,`span`,17),YI(7),ec$1()(),Qo$2(8,`div`,18),dI(9,Xd,6,3,`div`,19,ci),ec$1()()),t&2){let e=i.$implicit,n=EI(2);my(3),tp(e.destinatario),my(2),rc$1(``,e.qtd,`x`),my(2),tp(n.brl(e.total)),my(2),fI(e.transacoes)}}function ec(t,i){if(t&1&&(Qo$2(0,`span`,20),YI(1),ec$1()),t&2){let e=EI().$implicit;my(),tp(e.tipoLancamento)}}function tc(t,i){if(t&1&&(Qo$2(0,`div`,19)(1,`span`,15),YI(2),ec$1(),Qo$2(3,`span`,17),YI(4),ec$1(),aI(5,ec,2,1,`span`,20),ec$1()),t&2){let e=i.$implicit,n=EI(2);my(2),tp(e.data),my(2),tp(n.brl(e.valor)),my(),cI(e.tipoLancamento?5:-1)}}function nc(t,i){if(t&1&&(Qo$2(0,`span`,20),YI(1),ec$1()),t&2){let e=EI().$implicit;my(),tp(e.tipoLancamento)}}function ic(t,i){if(t&1&&(Qo$2(0,`div`,19)(1,`span`,15),YI(2),ec$1(),Qo$2(3,`span`,17),YI(4),ec$1(),aI(5,nc,2,1,`span`,20),ec$1()),t&2){let e=i.$implicit,n=EI(2);my(2),tp(e.data),my(2),tp(n.brl(e.valor)),my(),cI(e.tipoLancamento?5:-1)}}function rc(t,i){if(t&1&&(Qo$2(0,`div`,13)(1,`span`,15),YI(2),ec$1(),Qo$2(3,`span`,16),YI(4),ec$1(),Qo$2(5,`span`,17),YI(6),ec$1()()),t&2){let e=i.$implicit,n=EI(2);my(2),np(`Consulta Serasa (`,e.tipo,` `,e.documento,`)`),my(2),tp(e.data),my(2),tp(n.brl(e.valor))}}function ac(t,i){if(t&1&&(Qo$2(0,`div`,13)(1,`span`,15),YI(2),ec$1(),Qo$2(3,`span`,16),YI(4),ec$1(),Qo$2(5,`span`,17),YI(6),ec$1()()),t&2){let e=i.$implicit,n=EI(3);my(2),tp(e.tipo),my(2),rc$1(``,e.qtd,`x`),my(2),tp(n.brl(e.total))}}function oc(t,i){if(t&1&&(Qo$2(0,`mat-expansion-panel`)(1,`mat-expansion-panel-header`)(2,`mat-panel-title`),YI(3,`Outros tipos de transação`),ec$1(),Qo$2(4,`mat-panel-description`),YI(5),ec$1()(),dI(6,ac,7,3,`div`,13,jd),ec$1()),t&2){let e=EI();my(5),tp(e.d.outrosTipos.length),my(),fI(e.d.outrosTipos)}}function sc(t,i){if(t&1&&(Qo$2(0,`div`,13)(1,`span`,15),YI(2),ec$1(),Qo$2(3,`span`,16),YI(4),ec$1(),Qo$2(5,`span`,17),YI(6),ec$1()()),t&2){let e=i.$implicit,n=EI(3);my(2),tp(e.descricao),my(2),tp(e.data),my(2),tp(n.brl(e.valor))}}function lc(t,i){if(t&1&&(Qo$2(0,`mat-expansion-panel`)(1,`mat-expansion-panel-header`)(2,`mat-panel-title`),YI(3,`⚠️ Transações estornadas`),ec$1(),Qo$2(4,`mat-panel-description`),YI(5),ec$1()(),dI(6,sc,7,3,`div`,13,zd),ec$1()),t&2){let e=EI();my(5),tp(e.d.estornadas.length),my(),fI(e.d.estornadas)}}function dc(t,i){if(t&1&&(Qo$2(0,`main`,4)(1,`section`,5)(2,`mat-card`,6)(3,`span`,7),YI(4,`Saldo inicial`),ec$1(),Qo$2(5,`span`,8),YI(6),ec$1()(),Qo$2(7,`mat-card`,6)(8,`span`,7),YI(9,`Saldo final`),ec$1(),Qo$2(10,`span`,8),YI(11),ec$1()(),Qo$2(12,`mat-card`,6)(13,`span`,7),YI(14,`Variação`),ec$1(),Qo$2(15,`span`,8),YI(16),ec$1()(),Qo$2(17,`mat-card`,9)(18,`span`,7),YI(19,`Entradas`),ec$1(),Qo$2(20,`span`,8),YI(21),ec$1()(),Qo$2(22,`mat-card`,10)(23,`span`,7),YI(24,`Saídas`),ec$1(),Qo$2(25,`span`,8),YI(26),ec$1()(),Qo$2(27,`mat-card`,6)(28,`span`,7),YI(29,`Transações`),ec$1(),Qo$2(30,`span`,8),YI(31),ec$1()()(),Qo$2(32,`mat-accordion`,11)(33,`mat-expansion-panel`)(34,`mat-expansion-panel-header`)(35,`mat-panel-title`),YI(36,`Cobranças recebidas`),ec$1(),Qo$2(37,`mat-panel-description`),YI(38),ec$1()(),dI(39,qd,11,3,`div`,12,Od),ec$1(),Qo$2(41,`mat-expansion-panel`)(42,`mat-expansion-panel-header`)(43,`mat-panel-title`),YI(44,`Condomínio por unidade`),ec$1(),Qo$2(45,`mat-panel-description`),YI(46),ec$1()(),dI(47,Wd,8,4,`div`,13,Fd),ec$1(),aI(49,Kd,8,2,`mat-expansion-panel`),Qo$2(50,`mat-expansion-panel`)(51,`mat-expansion-panel-header`)(52,`mat-panel-title`),YI(53,`Pix enviados`),ec$1(),Qo$2(54,`mat-panel-description`),YI(55),ec$1()(),dI(56,Jd,11,3,`div`,12,kd),ec$1(),Qo$2(58,`mat-expansion-panel`)(59,`mat-expansion-panel-header`)(60,`mat-panel-title`),YI(61,`Taxas da plataforma`),ec$1(),Qo$2(62,`mat-panel-description`),YI(63),ec$1()(),Qo$2(64,`div`,12)(65,`div`,14)(66,`span`,15),YI(67,`Taxas de boleto/cartão/Pix`),ec$1(),Qo$2(68,`span`,16),YI(69),ec$1(),Qo$2(70,`span`,17),YI(71),ec$1()(),Qo$2(72,`div`,18),dI(73,tc,6,3,`div`,19,ci),ec$1()(),Qo$2(75,`div`,12)(76,`div`,14)(77,`span`,15),YI(78,`Mensalidade do plano Asaas`),ec$1(),Qo$2(79,`span`,16),YI(80),ec$1(),Qo$2(81,`span`,17),YI(82),ec$1()(),Qo$2(83,`div`,18),dI(84,ic,6,3,`div`,19,ci),ec$1()(),dI(86,rc,7,4,`div`,13,Ld),ec$1(),aI(88,oc,8,1,`mat-expansion-panel`),aI(89,lc,8,1,`mat-expansion-panel`),ec$1()()),t&2){let e=i,n=EI();my(6),tp(n.brl(e.d.saldoInicial)),my(5),tp(n.brl(e.d.saldoFinal)),my(),Zf(`stat--negativo`,e.d.variacao<0)(`stat--positivo`,e.d.variacao>=0),my(4),tp(n.brl(e.d.variacao)),my(5),tp(n.brl(e.d.totalCredito)),my(5),tp(n.brl(e.d.totalDebito)),my(5),tp(e.d.qtdTransacoes),my(),Lf(`multi`,!1),my(6),np(``,e.d.cobrancas.length,` pagadores · `,n.brl(e.totais.cobrancas)),my(),fI(e.d.cobrancas),my(7),np(``,e.d.condominioUnidades.length,` unidades · `,n.brl(e.totais.condominio)),my(),fI(e.d.condominioUnidades),my(2),cI(e.d.outrosPagamentos.length?49:-1),my(6),np(``,e.d.pixSaidas.length,` destinatários · `,n.brl(e.totais.pix)),my(),fI(e.d.pixSaidas),my(7),tp(n.brl(e.totais.taxas)),my(6),rc$1(``,e.d.taxas.boleto.qtd,`x`),my(2),tp(n.brl(e.d.taxas.boleto.total)),my(2),fI(e.d.taxas.boleto.transacoes),my(7),rc$1(``,e.d.taxas.asaas.qtd,`x`),my(2),tp(n.brl(e.d.taxas.asaas.total)),my(2),fI(e.d.taxas.asaas.transacoes),my(2),fI(e.d.taxas.serasa),my(2),cI(e.d.outrosTipos.length?88:-1),my(),cI(e.d.estornadas.length?89:-1)}}var ui=class t{extratoService=T(Ot);dados=fr$1(this.extratoService.carregar());vista=aE(()=>{let i=this.dados();return i?{d:i,totais:{cobrancas:i.cobrancas.reduce((e,n)=>e+n.total,0),condominio:i.condominioUnidades.reduce((e,n)=>e+n.valor,0),outros:i.outrosPagamentos.reduce((e,n)=>e+n.valor,0),pix:i.pixSaidas.reduce((e,n)=>e+n.total,0),taxas:i.taxas.boleto.total+i.taxas.asaas.total+i.taxas.serasa.reduce((e,n)=>e+n.valor,0)}}:null});brl(i){return i.toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`})}static ɵfac=function(e){return new(e||t)};static ɵcmp=Bv({type:t,selectors:[[`app-dashboard-page`]],decls:7,vars:2,consts:[[1,`cabecalho`],[1,`cabecalho__conteudo`],[1,`cabecalho__titulo`],[1,`cabecalho__info`],[1,`conteudo`],[1,`resumo-grid`],[`appearance`,`outlined`,1,`stat`],[1,`stat__label`],[1,`stat__valor`],[`appearance`,`outlined`,1,`stat`,`stat--positivo`],[`appearance`,`outlined`,1,`stat`,`stat--negativo`],[1,`secoes`,3,`multi`],[1,`grupo`],[1,`linha`],[1,`linha`,`linha--grupo`],[1,`linha__nome`],[1,`linha__meta`],[1,`linha__valor`],[1,`sub-lista`],[1,`linha`,`linha--sub`],[1,`linha__tipo`]],template:function(e,n){if(e&1&&(Qo$2(0,`mat-toolbar`,0)(1,`div`,1)(2,`span`,2),YI(3,`Financeiro`),ec$1(),aI(4,Bd,2,2,`span`,3)(5,Hd,2,0,`span`,3),ec$1()(),aI(6,dc,90,25,`main`,4)),e&2){let r,a;my(4),cI((r=n.vista())?4:5,r),my(2),cI((a=n.vista())?6:-1,a)}},dependencies:[Ku,Wu,At,Tt,Bo,zo,vr,_r,jo,Uo],styles:[`[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;width:100%}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85}.conteudo[_ngcontent-%COMP%]{padding:12px 12px 24px}.resumo-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px}.stat[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;padding:10px 12px!important}.stat__label[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.stat__valor[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.stat--positivo[_ngcontent-%COMP%]   .stat__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-tertiary)}.stat--negativo[_ngcontent-%COMP%]   .stat__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.secoes[_ngcontent-%COMP%]{display:block}.linha[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 10px;padding:8px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant);font:var(--%NS%mat-sys-body-medium)}.linha[_ngcontent-%COMP%]:last-child{border-bottom:none}.linha__nome[_ngcontent-%COMP%]{flex:1;min-width:0;overflow-wrap:anywhere}.linha__meta[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);white-space:nowrap}.linha__valor[_ngcontent-%COMP%]{font-weight:600;white-space:nowrap}.linha__tipo[_ngcontent-%COMP%]{flex:1 1 100%;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);overflow-wrap:anywhere}.grupo[_ngcontent-%COMP%]{border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.grupo[_ngcontent-%COMP%]:last-child{border-bottom:none}.grupo[_ngcontent-%COMP%]   .linha--grupo[_ngcontent-%COMP%]{border-bottom:none}.sub-lista[_ngcontent-%COMP%]{padding:0 0 8px 12px;margin-left:2px;border-left:2px solid var(--%NS%mat-sys-outline-variant)}.linha--sub[_ngcontent-%COMP%]{border-bottom:none;padding:4px 0;font:var(--%NS%mat-sys-body-small)}.linha--sub[_ngcontent-%COMP%]   .linha__valor[_ngcontent-%COMP%]{font-weight:500}@media(min-width:600px){.conteudo[_ngcontent-%COMP%]{max-width:640px;margin-left:auto;margin-right:auto}.resumo-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}}`]})};var cc=(t,i)=>i.titulo;var uc=(t,i)=>i.categoria;var mc=(t,i)=>i.rotulo;function fc(t,i){if(t&1&&(Qo$2(0,`span`,3),YI(1),ec$1()),t&2){let e=i;my(),np(``,e.boletosMes.mes,` · `,e.boletosMes.condominio)}}function pc(t,i){t&1&&(Qo$2(0,`span`,3),YI(1,`Carregando dados…`),ec$1())}function hc(t,i){if(t&1&&(Qo$2(0,`li`,18),Pf(1,`span`,19),Qo$2(2,`span`,20),YI(3),ec$1(),Qo$2(4,`span`,21),YI(5),ec$1()()),t&2){let e=i.$implicit,n=EI(3);my(),Qf(`background`,e.cor),my(2),tp(e.categoria),my(2),np(``,n.brl(e.valor),` · `,n.arredondar(e.percentual),`%`)}}function gc(t,i){if(t&1&&(Qo$2(0,`div`,14),Pf(1,`div`,16),Qo$2(2,`ul`,17),dI(3,hc,6,5,`li`,18,uc),ec$1()()),t&2){let e=EI(),n=EI();my(),Qf(`background`,n.roscaGradiente(e.resumoSaidas)),my(2),fI(e.resumoSaidas)}}function vc(t,i){t&1&&(Qo$2(0,`p`,15),YI(1,`Nenhuma saída registrada neste período.`),ec$1())}function _c(t,i){if(t&1&&(Qo$2(0,`div`,23)(1,`div`,24)(2,`span`,25),YI(3),ec$1(),Qo$2(4,`span`,26),YI(5),ec$1()(),Qo$2(6,`div`,27),Pf(7,`div`,28),ec$1()()),t&2){let e=i.$implicit,n=EI(2).$implicit,r=EI(2);my(3),tp(e.rotulo),my(2),tp(r.brl(e.valor)),my(2),Qf(`width`,r.percentual(e.valor,n.maiorValor),`%`)}}function bc(t,i){if(t&1&&(Qo$2(0,`div`,22),dI(1,_c,8,4,`div`,23,mc),ec$1()),t&2){let e=EI().$implicit;my(),fI(e.itens)}}function xc(t,i){if(t&1&&(Qo$2(0,`p`,15),YI(1),ec$1()),t&2){let e=EI().$implicit;my(),tp(e.mensagemVazia)}}function yc(t,i){if(t&1&&(Qo$2(0,`mat-card`,11)(1,`h2`,12),YI(2),ec$1(),Qo$2(3,`p`,13),YI(4),ec$1(),aI(5,bc,3,0,`div`,22)(6,xc,2,1,`p`,15),ec$1()),t&2){let e=i.$implicit;my(2),tp(e.titulo),my(2),tp(e.descricao),my(),cI(e.itens.length?5:6)}}function Sc(t,i){if(t&1&&(Qo$2(0,`main`,4)(1,`section`,6)(2,`mat-card`,7)(3,`span`,8),YI(4,`Boletos do mês`),ec$1(),Qo$2(5,`span`,9),YI(6),ec$1()(),Qo$2(7,`mat-card`,7)(8,`span`,8),YI(9,`Valor total de boletos`),ec$1(),Qo$2(10,`span`,9),YI(11),ec$1()(),Qo$2(12,`mat-card`,10)(13,`span`,8),YI(14,`Total recebido no período`),ec$1(),Qo$2(15,`span`,9),YI(16),ec$1()(),Qo$2(17,`mat-card`,7)(18,`span`,8),YI(19,`Taxas da plataforma`),ec$1(),Qo$2(20,`span`,9),YI(21),ec$1()()(),Qo$2(22,`mat-card`,11)(23,`h2`,12),YI(24,`Para onde foi o dinheiro`),ec$1(),Qo$2(25,`p`,13),YI(26,`Como as saídas do condomínio se dividem neste período.`),ec$1(),aI(27,gc,5,2,`div`,14)(28,vc,2,0,`p`,15),ec$1(),dI(29,yc,7,3,`mat-card`,11,cc),ec$1()),t&2){let e=i,n=EI();my(6),tp(e.kpis.qtdBoletos),my(5),tp(n.brl(e.kpis.valorBoletos)),my(5),tp(n.brl(e.kpis.totalRecebido)),my(5),tp(n.brl(e.kpis.totalTaxas)),my(6),cI(e.resumoSaidas.length?27:28),my(2),fI(e.blocosBarras)}}function Cc(t,i){t&1&&(Qo$2(0,`main`,5)(1,`p`),YI(2,`Carregando dados…`),ec$1()())}var mi={pix:`light-dark(#005cbb, #abc7ff)`,repasses:`light-dark(#006d3c, #6dddaa)`,outros:`light-dark(#8a5300, #f0bd6c)`,taxas:`var(--mat-sys-error)`};var fi=class t{extratoService=T(Ot);boletosService=T(Pt);extrato=fr$1(this.extratoService.carregar());boletosMes=fr$1(this.boletosService.carregar());vista=aE(()=>{let i=this.extrato(),e=this.boletosMes();if(!i||!e)return null;let n={qtdBoletos:e.boletos.length,valorBoletos:e.boletos.reduce((p,g)=>p+g.valor,0),totalRecebido:i.totalCredito,totalTaxas:i.taxas.boleto.total+i.taxas.asaas.total+i.taxas.serasa.reduce((p,g)=>p+g.valor,0)},r=Nc(i),a=wc(i.condominioUnidades),o=Mc(i);return{boletosMes:e,extrato:i,kpis:n,blocosBarras:[{titulo:`Pix enviados por destinatário`,descricao:`Para quem foram os Pix enviados pelo condomínio neste período.`,itens:r,maiorValor:r[0]?.valor??0,mensagemVazia:`Nenhum Pix enviado neste período.`},{titulo:`Repasses por unidade`,descricao:`Quanto foi repassado para cada unidade neste período.`,itens:a,maiorValor:a[0]?.valor??0,mensagemVazia:`Nenhum repasse por unidade registrado neste período.`},{titulo:`Cobranças recebidas por pagador`,descricao:`Quanto cada pagador pagou ao condomínio neste período.`,itens:o,maiorValor:o[0]?.valor??0,mensagemVazia:`Nenhuma cobrança recebida neste período.`}],resumoSaidas:Ec(i,n.totalTaxas)}});brl(i){return i.toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`})}percentual(i,e){return e>0?i/e*100:0}arredondar(i){return Math.round(i)}roscaGradiente(i){return i.length?`conic-gradient(${i.map(n=>`${n.cor} ${n.inicio}% ${n.fim}%`).join(`, `)})`:`none`}static ɵfac=function(e){return new(e||t)};static ɵcmp=Bv({type:t,selectors:[[`app-dashboard-overview-page`]],decls:8,vars:2,consts:[[1,`cabecalho`],[1,`cabecalho__conteudo`],[1,`cabecalho__titulo`],[1,`cabecalho__info`],[1,`conteudo`],[1,`conteudo`,`conteudo--carregando`],[1,`kpis-grid`],[`appearance`,`outlined`,1,`kpi`],[1,`kpi__label`],[1,`kpi__valor`],[`appearance`,`outlined`,1,`kpi`,`kpi--positivo`],[`appearance`,`outlined`,1,`bloco-grafico`],[1,`bloco-grafico__titulo`],[1,`bloco-grafico__descricao`],[1,`rosca-container`],[1,`bloco-grafico__vazio`],[1,`rosca`],[1,`rosca-legenda`],[1,`rosca-legenda__item`],[1,`rosca-legenda__cor`],[1,`rosca-legenda__nome`],[1,`rosca-legenda__valor`],[1,`grafico__barras`],[1,`barra`],[1,`barra__cabecalho`],[1,`barra__rotulo`],[1,`barra__valor`],[1,`barra__trilha`],[1,`barra__preenchimento`]],template:function(e,n){if(e&1&&(Qo$2(0,`mat-toolbar`,0)(1,`div`,1)(2,`span`,2),YI(3,`Dashboard`),ec$1(),aI(4,fc,2,2,`span`,3)(5,pc,2,0,`span`,3),ec$1()(),aI(6,Sc,31,5,`main`,4)(7,Cc,3,0,`main`,5)),e&2){let r,a;my(4),cI((r=n.vista())?4:5,r),my(2),cI((a=n.vista())?6:7,a)}},dependencies:[Ku,Wu,At,Tt],styles:[`[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;width:100%}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85}.conteudo[_ngcontent-%COMP%]{padding:12px 12px 24px}.conteudo--carregando[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;min-height:40vh;color:var(--%NS%mat-sys-on-surface-variant)}.kpis-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:20px}.kpi[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px;padding:14px 12px!important}.kpi__label[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.kpi__valor[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-headline-small);line-height:1.1;overflow-wrap:anywhere}.kpi--positivo[_ngcontent-%COMP%]   .kpi__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-tertiary)}.bloco-grafico[_ngcontent-%COMP%]{display:block;padding:16px!important;margin-bottom:16px}.bloco-grafico__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium);margin:0 0 4px}.bloco-grafico__descricao[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);margin:0 0 16px}.bloco-grafico__vazio[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium);margin:0}.grafico__barras[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:14px}.rosca-container[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:20px}.rosca[_ngcontent-%COMP%]{width:160px;height:160px;border-radius:50%;flex-shrink:0}.rosca-legenda[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;width:100%;display:flex;flex-direction:column;gap:10px}.rosca-legenda__item[_ngcontent-%COMP%]{display:flex;align-items:baseline;gap:8px;font:var(--%NS%mat-sys-body-medium)}.rosca-legenda__cor[_ngcontent-%COMP%]{width:12px;height:12px;border-radius:3px;flex-shrink:0;align-self:center}.rosca-legenda__nome[_ngcontent-%COMP%]{flex:1;min-width:0;overflow-wrap:anywhere}.rosca-legenda__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);white-space:nowrap}.barra[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px}.barra__cabecalho[_ngcontent-%COMP%]{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font:var(--%NS%mat-sys-body-medium)}.barra__rotulo[_ngcontent-%COMP%]{overflow-wrap:anywhere}.barra__valor[_ngcontent-%COMP%]{font-weight:600;white-space:nowrap}.barra__trilha[_ngcontent-%COMP%]{height:10px;border-radius:6px;background:var(--%NS%mat-sys-surface-container-high);overflow:hidden}.barra__preenchimento[_ngcontent-%COMP%]{height:100%;border-radius:6px;background:var(--%NS%mat-sys-primary)}@media(min-width:600px){.conteudo[_ngcontent-%COMP%]{max-width:640px;margin-left:auto;margin-right:auto}.kpis-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(4,1fr)}.rosca-container[_ngcontent-%COMP%]{flex-direction:row;align-items:center}.rosca[_ngcontent-%COMP%]{width:180px;height:180px}}`]})};function wc(t){let i=new Map;for(let e of t)i.set(e.unidade,(i.get(e.unidade)??0)+Math.abs(e.valor));return[...i.entries()].map(([e,n])=>({rotulo:e,valor:n})).sort((e,n)=>n.valor-e.valor)}function Nc(t){return t.pixSaidas.map(i=>({rotulo:i.destinatario,valor:Math.abs(i.total)})).sort((i,e)=>e.valor-i.valor)}function Mc(t){return t.cobrancas.map(i=>({rotulo:i.pagador,valor:i.total})).sort((i,e)=>e.valor-i.valor)}function Ec(t,i){let e=t.pixSaidas.reduce((s,p)=>s+Math.abs(p.total),0),n=t.condominioUnidades.reduce((s,p)=>s+Math.abs(p.valor),0),r=t.outrosPagamentos.reduce((s,p)=>s+Math.abs(p.valor),0),a=[{categoria:`Pix enviados`,valor:e,cor:mi.pix},{categoria:`Repasses de condomínio`,valor:n,cor:mi.repasses},{categoria:`Outros pagamentos`,valor:r,cor:mi.outros},{categoria:`Taxas da plataforma`,valor:Math.abs(i),cor:mi.taxas}].filter(s=>s.valor>0),o=a.reduce((s,p)=>s+p.valor,0),l=0;return a.map(s=>{let p=o>0?s.valor/o*100:0,g=l;return l+=p,$$1(B({},s),{percentual:p,inicio:g,fim:l})})}var Ho=`pqt-acesso-token`;function br(){try{return localStorage.getItem(Ho)}catch{return null}}async function Rc(t){let i=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(t));return Array.from(new Uint8Array(i),e=>e.toString(16).padStart(2,`0`)).join(``)}var Ft=class t{http=T(je$1);acesso$=this.http.get(`data/acesso.json?t=${Date.now()}`).pipe(Fc$1(1));carregar(){return this.acesso$}async tokenCorreto(i,e){return await Rc(i)===e.tokenHash.toLowerCase()}async sessaoValida(i){let e=this.tokenGuardado();return!e||new Date>=new Date(i.expiraEm)?!1:this.tokenCorreto(e,i)}registrarLogin(i){try{localStorage.setItem(Ho,i)}catch{}}tokenGuardado(){return br()}static ɵfac=function(e){return new(e||t)};static ɵprov=ie$1({token:t,factory:t.ɵfac,providedIn:`root`})};function Dc(t,i){t&1&&(Qo$2(0,`span`,5),YI(1),ec$1()),t&2&&(my(),tp(i))}function Ic(t,i){t&1&&(Qo$2(0,`span`),YI(1,`Digite o token de acesso que você recebeu para continuar.`),ec$1())}function Tc(t,i){t&1&&(Qo$2(0,`p`,8),YI(1),ec$1()),t&2&&(my(),tp(i))}var pi=class t{acessoService=T(Ft);router=T(fe);dados=fr$1(this.acessoService.carregar());erro=To$2(null);mensagemInicial=fr$1(this.acessoService.carregar().pipe(jc(i=>De$2(this.mensagemParaSessaoGuardada(i))),Ii$1(()=>Pp(null))),{initialValue:null});async mensagemParaSessaoGuardada(i){return this.acessoService.tokenGuardado()?await this.acessoService.sessaoValida(i)?null:`Seu token de acesso expirou. Solicite um novo token.`:null}async entrar(i){let e=this.dados();if(!e){this.erro.set(`Não foi possível carregar as informações de acesso. Tente novamente em instantes.`);return}let n=i.trim(),r;try{r=await this.acessoService.tokenCorreto(n,e)}catch{this.erro.set(`Não foi possível verificar o token neste navegador. Abra o site por um endereço https.`);return}if(!r){this.erro.set(`Token incorreto.`);return}if(new Date>=new Date(e.expiraEm)){this.erro.set(`Este token expirou. Solicite um novo token.`);return}this.acessoService.registrarLogin(n),this.erro.set(null),await this.router.navigateByUrl(`/`)}static ɵfac=function(e){return new(e||t)};static ɵcmp=Bv({type:t,selectors:[[`app-login-page`]],decls:15,vars:2,consts:[[`campoToken`,``],[1,`cabecalho`],[1,`cabecalho__titulo`],[1,`conteudo`],[1,`instrucao`],[1,`instrucao--aviso`],[`appearance`,`outline`,1,`campo-token`],[`matInput`,``,`autocomplete`,`off`,`autocapitalize`,`off`,`autocorrect`,`off`,`spellcheck`,`false`,3,`keyup.enter`],[1,`erro`],[`mat-flat-button`,``,`color`,`primary`,1,`botao-entrar`,3,`click`]],template:function(e,n){if(e&1){let r=yI();Qo$2(0,`mat-toolbar`,1)(1,`span`,2),YI(2,`Acesso`),ec$1()(),Qo$2(3,`main`,3)(4,`p`,4),aI(5,Dc,2,1,`span`,5)(6,Ic,2,0,`span`),ec$1(),Qo$2(7,`mat-form-field`,6)(8,`mat-label`),YI(9,`Token de acesso`),ec$1(),Qo$2(10,`input`,7,0),Bf(`keyup.enter`,function(){Nl$1(r);let o=NI(11);return Sl$1(n.entrar(o.value))}),ec$1()(),aI(12,Tc,2,1,`p`,8),Qo$2(13,`button`,9),Bf(`click`,function(){Nl$1(r);let o=NI(11);return Sl$1(n.entrar(o.value))}),YI(14,` Entrar `),ec$1()()}if(e&2){let r,a;my(5),cI((r=n.mensagemInicial())?5:6,r),my(7),cI((a=n.erro())?12:-1,a)}},dependencies:[Ku,Wu,at,It,rt,si,oi,Nm,Am],styles:[`[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;padding:24px 16px;max-width:400px;margin:0 auto}.instrucao[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-medium);margin:0}.instrucao--aviso[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.campo-token[_ngcontent-%COMP%]{width:100%}.erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error);font:var(--%NS%mat-sys-body-small);margin:-4px 0 0}.botao-entrar[_ngcontent-%COMP%]{align-self:stretch;min-height:44px}`]})};var dn=()=>{let t=T(Ft),i=T(fe);return t.carregar().pipe(jc(e=>De$2(t.sessaoValida(e))),We$2(e=>e?!0:i.createUrlTree([`/login`])),Ii$1(()=>Pp(i.createUrlTree([`/login`]))))};var $o=[{path:`login`,component:pi},{path:``,redirectTo:`boletos`,pathMatch:`full`},{path:`boletos`,component:li,canActivate:[dn]},{path:`contratos`,loadComponent:()=>import(`./chunk-sP0rxXa_.js`).then(t=>t.ContratosPage),canActivate:[dn]},{path:`publico/contratos`,loadComponent:()=>import(`./chunk-CbhjX3WQ.js`).then(t=>t.PublicoContratosPage)},{path:`checagem`,redirectTo:`contratos`,pathMatch:`full`},{path:`checagem/**`,redirectTo:`contratos`},{path:`dashboard`,component:fi,canActivate:[dn]},{path:`financeiro`,component:ui,canActivate:[dn]},{path:`**`,redirectTo:`boletos`}];function Ac(t,i){return i===`data/acesso.json`||i===`api/publico/contratos`||i===`api/publicacao/contratos`&&t===`GET`}var Vo=(t,i)=>{let e=t.url.replace(/^\/+/,``).split(`?`)[0],n=br();return!n||!(e.startsWith(`data/`)||e.startsWith(`api/`))||Ac(t.method,e)?i(t):i(t.clone({setHeaders:{Authorization:`Bearer ${n}`}}))};var qo={providers:[Zh(),or($o),at$1(ct([Vo])),co()]};var Pc=(t,i)=>i.rota;function Oc(t,i){if(t&1&&(Qo$2(0,`a`,3)(1,`mat-icon`),YI(2),ec$1(),Qo$2(3,`span`),YI(4),ec$1()()),t&2){let e=i.$implicit;Lf(`routerLink`,e.rota),my(2),tp(e.icone),my(2),tp(e.rotulo)}}function Fc(t,i){if(t&1&&(Qo$2(0,`nav`,2),dI(1,Oc,5,3,`a`,3,Pc),ec$1()),t&2){let e=EI();my(),fI(e.itensMenu)}}var kc=[{rota:`/boletos`,icone:`receipt_long`,rotulo:`Boletos`,visivel:!0},{rota:`/contratos`,icone:`description`,rotulo:`Contratos`,visivel:!0},{rota:`/dashboard`,icone:`dashboard`,rotulo:`Dashboard`,visivel:!1},{rota:`/financeiro`,icone:`bar_chart`,rotulo:`Financeiro`,visivel:!1}];eo$1(class t{router=T(fe);url=fr$1(this.router.events.pipe(Bt(i=>i instanceof me),We$2(i=>i.urlAfterRedirects)),{initialValue:this.router.url});semMenu=aE(()=>{let i=this.url();return i.startsWith(`/login`)||i.startsWith(`/publico`)});itensMenu=kc.filter(i=>i.visivel);static ɵfac=function(e){return new(e||t)};static ɵcmp=Bv({type:t,selectors:[[`app-root`]],decls:4,vars:1,consts:[[1,`app-shell`],[1,`app-shell__conteudo`],[1,`app-shell__nav`],[`routerLinkActive`,`app-shell__nav-item--ativo`,1,`app-shell__nav-item`,3,`routerLink`]],template:function(e,n){e&1&&(Qo$2(0,`div`,0)(1,`div`,1),Pf(2,`router-outlet`),ec$1(),aI(3,Fc,3,0,`nav`,2),ec$1()),e&2&&(my(3),cI(n.semMenu()?-1:3))},dependencies:[an,Dt,ar,Zm,Km],styles:[`.app-shell[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-height:100%}.app-shell__conteudo[_ngcontent-%COMP%]{flex:1;padding-bottom:64px}.app-shell__nav[_ngcontent-%COMP%]{position:fixed;left:0;right:0;bottom:0;display:flex;background:var(--%NS%mat-sys-surface-container);border-top:1px solid var(--%NS%mat-sys-outline-variant);box-shadow:0 -1px 4px #00000014;z-index:10}.app-shell__nav-item[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 0 10px;text-decoration:none;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-label-small)}.app-shell__nav-item--ativo[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}`]})},qo).catch(t=>console.error(t));export{yo$1 as A,an$1 as C,ln$1 as D,ke as E,fr$1 as M,je$1 as N,mi$1 as O,_e as S,fo$1 as T,Su as _,Eo$1 as a,Y$1 as b,Gi$1 as c,Km as d,Ku as f,Pd as g,Nm as h,En as i,E as j,wn as k,H as l,Lt as m,Df as n,Fd$1 as o,L as p,Dn as r,Fr as s,Am as t,Jd$1 as u,Wo as v,cn as w,Zm as x,Wu as y};