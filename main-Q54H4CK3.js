import{A as jo,B as Re,D as bt,F as Bn,G as Uo,H as zn,I as Hn,J as $n,K as qn,M as Bo,P as zo,Q as Ho,a as nr,b as Ro,c as jn,d as Ao,e as Io,f as Fo,g as _t,h as To,i as Po,j as Me,k as yt,n as ir,o as Oo,p as $e,q as qe,r as Ge,s as rr,t as Vo,u as Un,x as ko,z as Lo}from"./chunk-NULWH73E.js";import{$ as dt,$b as Xt,A as Ve,Aa as vo,Ab as G,Bb as _,C as so,Cb as ze,D as ke,Db as q,E as Wi,Eb as et,F as lo,Fb as Yt,Gb as L,H as Le,Hb as j,Ib as So,J as Xe,Jb as wo,K as Ce,Kb as Xi,L as je,Lb as He,M as Se,Ma as _o,Mb as vt,N as T,Nb as B,O as Qi,P as Gt,Pb as m,Q as ye,Qa as Zi,Qb as g,R as re,Rb as we,S as co,Sa as f,Sb as le,T as b,Ta as yo,Tb as J,U as In,Ua as Pn,Ub as Mo,V as u,Va as ae,Vb as No,W as Wt,Wb as I,Xa as V,Xb as D,Y as Ue,Ya as On,Yb as Ji,Z as ce,Za as Vn,Zb as Ln,_a as Qt,_b as er,a as p,aa as ct,ab as bo,ac as Jt,b as A,ba as uo,bb as Ki,bc as Eo,ca as ut,cb as k,cc as be,d as Ee,da as ft,db as se,e as $i,ea as mt,eb as E,ec as ee,f as En,fa as fo,fb as De,fc as Do,g as P,ga as U,gb as pt,gc as tr,h as _e,ha as X,hb as xo,i as Y,ib as Co,j as ne,ja as Fn,jb as Yi,k as S,ka as mo,kb as ue,l as no,la as N,lb as x,m as qi,mb as C,n as io,o as F,p as ro,pa as ho,pb as H,q as Fe,qb as $,r as Gi,ra as po,rb as fe,s as oo,sa as Be,sb as c,t as Dn,ta as Tn,tb as d,u as ao,ub as me,v as Rn,va as oe,vb as Je,w as W,wa as ht,wb as gt,x as lt,xa as go,xb as Zt,y as An,ya as O,yb as Kt,za as Q,zb as kn}from"./chunk-4SIEQZMG.js";var y="primary",hn=Symbol("RouteTitle"),dr=class{params;constructor(n){this.params=n||{}}has(n){return Object.hasOwn(this.params,n)}get(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e[0]:e}return null}getAll(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function nt(t){return new dr(t)}function or(t,n,e){for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(r[0]===":")e[r.substring(1)]=o;else if(r!==o.path)return!1}return!0}function Yo(t,n,e){let i=e.path.split("/"),r=i.indexOf("**");if(r===-1){if(i.length>t.length||e.pathMatch==="full"&&(n.hasChildren()||i.length<t.length))return null;let s={},h=t.slice(0,i.length);return or(i,h,s)?{consumed:h,posParams:s}:null}if(r!==i.lastIndexOf("**"))return null;let o=i.slice(0,r),a=i.slice(r+1);if(o.length+a.length>t.length||e.pathMatch==="full"&&n.hasChildren()&&e.path!=="**")return null;let l={};return!or(o,t.slice(0,o.length),l)||!or(a,t.slice(t.length-a.length),l)?null:{consumed:t,posParams:l}}function Yn(t){return new Promise((n,e)=>{t.pipe(ke()).subscribe({next:i=>n(i),error:i=>e(i)})})}function Zs(t,n){if(t.length!==n.length)return!1;for(let e=0;e<t.length;++e)if(!Ae(t[e],n[e]))return!1;return!0}function Ae(t,n){let e=t?cr(t):void 0,i=n?cr(n):void 0;if(!e||!i||e.length!=i.length)return!1;let r;for(let o=0;o<e.length;o++)if(r=e[o],!Xo(t[r],n[r]))return!1;return!0}function cr(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function Xo(t,n){if(Array.isArray(t)&&Array.isArray(n)){if(t.length!==n.length)return!1;let e=[...t].sort(),i=[...n].sort();return e.every((r,o)=>i[o]===r)}else return t===n}function Ks(t){return t.length>0?t[t.length-1]:null}function ot(t){return qi(t)?t:Qt(t)?ne(Promise.resolve(t)):S(t)}function Jo(t){return qi(t)?Yn(t):Promise.resolve(t)}var Ys={exact:ta,subset:na},ea={exact:Xs,subset:Js,ignored:()=>!0},Mr={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},wt={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function Nr(t,n,e){let i=t instanceof ie?t:n.parseUrl(t);return I(()=>ur(n.lastSuccessfulNavigation()?.finalUrl??new ie,i,p(p({},wt),e)))}function ur(t,n,e){return Ys[e.paths](t.root,n.root,e.matrixParams)&&ea[e.queryParams](t.queryParams,n.queryParams)&&!(e.fragment==="exact"&&t.fragment!==n.fragment)}function Xs(t,n){return Ae(t,n)}function ta(t,n,e){if(!tt(t.segments,n.segments)||!Qn(t.segments,n.segments,e)||t.numberOfChildren!==n.numberOfChildren)return!1;for(let i in n.children)if(!t.children[i]||!ta(t.children[i],n.children[i],e))return!1;return!0}function Js(t,n){return Object.keys(n).length<=Object.keys(t).length&&Object.keys(n).every(e=>Xo(t[e],n[e]))}function na(t,n,e){return ia(t,n,n.segments,e)}function ia(t,n,e,i){if(t.segments.length>e.length){let r=t.segments.slice(0,e.length);return!(!tt(r,e)||n.hasChildren()||!Qn(r,e,i))}else if(t.segments.length===e.length){if(!tt(t.segments,e)||!Qn(t.segments,e,i))return!1;for(let r in n.children)if(!t.children[r]||!na(t.children[r],n.children[r],i))return!1;return!0}else{let r=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!tt(t.segments,r)||!Qn(t.segments,r,i)||!t.children[y]?!1:ia(t.children[y],n,o,i)}}function Qn(t,n,e){return n.every((i,r)=>ea[e](t[r].parameters,i.parameters))}var ie=class{root;queryParams;fragment;_queryParamMap;constructor(n=new R([],{}),e={},i=null){this.root=n,this.queryParams=e,this.fragment=i}get queryParamMap(){return this._queryParamMap??=nt(this.queryParams),this._queryParamMap}toString(){return nl.serialize(this)}},R=class{segments;children;parent=null;constructor(n,e){this.segments=n,this.children=e,Object.values(e).forEach(i=>i.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return Zn(this)}},We=class{path;parameters;_parameterMap;constructor(n,e){this.path=n,this.parameters=e}get parameterMap(){return this._parameterMap??=nt(this.parameters),this._parameterMap}toString(){return oa(this)}};function el(t,n){return tt(t,n)&&t.every((e,i)=>Ae(e.parameters,n[i].parameters))}function tt(t,n){return t.length!==n.length?!1:t.every((e,i)=>e.path===n[i].path)}function tl(t,n){let e=[];return Object.entries(t.children).forEach(([i,r])=>{i===y&&(e=e.concat(n(r,i)))}),Object.entries(t.children).forEach(([i,r])=>{i!==y&&(e=e.concat(n(r,i)))}),e}var At=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>new Qe})}return t})(),Qe=class{parse(n){let e=new mr(n);return new ie(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(n){let e=`/${en(n.root,!0)}`,i=ol(n.queryParams),r=typeof n.fragment=="string"?`#${il(n.fragment)}`:"";return`${e}${i}${r}`}},nl=new Qe;function Zn(t){return t.segments.map(n=>oa(n)).join("/")}function en(t,n){if(!t.hasChildren())return Zn(t);if(n){let e=t.children[y]?en(t.children[y],!1):"",i=[];return Object.entries(t.children).forEach(([r,o])=>{r!==y&&i.push(`${r}:${en(o,!1)}`)}),i.length>0?`${e}(${i.join("//")})`:e}else{let e=tl(t,(i,r)=>r===y?[en(t.children[y],!1)]:[`${r}:${en(i,!1)}`]);return Object.keys(t.children).length===1&&t.children[y]!=null?`${Zn(t)}/${e[0]}`:`${Zn(t)}/(${e.join("//")})`}}function ra(t){return encodeURIComponent(t).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function Gn(t){return ra(t).replace(/%3B/gi,";")}function il(t){return encodeURI(t)}function fr(t){return ra(t).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function Kn(t){return decodeURIComponent(t)}function $o(t){return Kn(t.replace(/\+/g,"%20"))}function oa(t){return`${fr(t.path)}${rl(t.parameters)}`}function rl(t){return Object.entries(t).map(([n,e])=>`;${fr(n)}=${fr(e)}`).join("")}function ol(t){let n=Object.entries(t).map(([e,i])=>Array.isArray(i)?i.map(r=>`${Gn(e)}=${Gn(r)}`).join("&"):`${Gn(e)}=${Gn(i)}`).filter(e=>e);return n.length?`?${n.join("&")}`:""}var al=/^[^\/()?;#]+/;function ar(t){let n=t.match(al);return n?n[0]:""}var sl=/^[^\/()?;=#]+/;function ll(t){let n=t.match(sl);return n?n[0]:""}var dl=/^[^=?&#]+/;function cl(t){let n=t.match(dl);return n?n[0]:""}var ul=/^[^&#]+/;function fl(t){let n=t.match(ul);return n?n[0]:""}var mr=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new R([],{}):new R([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional("?"))do this.parseQueryParam(n);while(this.consumeOptional("&"));return n}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new T(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let e=[];for(this.peekStartsWith("(")||e.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),e.push(this.parseSegment());let i={};this.peekStartsWith("/(")&&(this.capture("/"),i=this.parseParens(!0,n));let r={};return this.peekStartsWith("(")&&(r=this.parseParens(!1,n)),(e.length>0||Object.keys(i).length>0)&&(r[y]=new R(e,i)),r}parseSegment(){let n=ar(this.remaining);if(n===""&&this.peekStartsWith(";"))throw new T(4009,!1);return this.capture(n),new We(Kn(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(";");)this.parseParam(n);return n}parseParam(n){let e=ll(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let r=ar(this.remaining);r&&(i=r,this.capture(i))}n[Kn(e)]=Kn(i)}parseQueryParam(n){let e=cl(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let a=fl(this.remaining);a&&(i=a,this.capture(i))}let r=$o(e),o=$o(i);if(Object.hasOwn(n,r)){let a=n[r];Array.isArray(a)||(a=[a],n[r]=a),a.push(o)}else n[r]=o}parseParens(n,e){let i=Object.create(null);for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let r=ar(this.remaining),o=this.remaining[r.length];if(o!=="/"&&o!==")"&&o!==";")throw new T(4010,!1);let a;r.indexOf(":")>-1?(a=r.slice(0,r.indexOf(":")),this.capture(a),this.capture(":")):n&&(a=y);let l=this.parseChildren(e+1);i[a??y]=Object.keys(l).length===1&&l[y]?l[y]:new R([],l),this.consumeOptional("//")}return i}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new T(4011,!1)}};function aa(t){return t.segments.length>0?new R([],{[y]:t}):t}function sa(t){let n=Object.create(null);for(let[i,r]of Object.entries(t.children)){let o=sa(r);if(i===y&&o.segments.length===0&&o.hasChildren())for(let[a,l]of Object.entries(o.children))n[a]=l;else(o.segments.length>0||o.hasChildren())&&(n[i]=o)}let e=new R(t.segments,n);return ml(e)}function ml(t){if(t.numberOfChildren===1&&t.children[y]){let n=t.children[y];return new R(t.segments.concat(n.segments),n.children)}return t}function Ze(t){return t instanceof ie}function la(t,n,e=null,i=null,r=new Qe){let o=da(t);return ca(o,n,e,i,r)}function da(t){let n;function e(o){let a={};for(let s of o.children){let h=e(s);a[s.outlet]=h}let l=new R(o.url,a);return o===t&&(n=l),l}let i=e(t.root),r=aa(i);return n??r}function ca(t,n,e,i,r){let o=t;for(;o.parent;)o=o.parent;if(n.length===0)return sr(o,o,o,e,i,r);let a=hl(n);if(a.toRoot())return sr(o,o,new R([],{}),e,i,r);let l=pl(a,o,t),s=l.processChildren?nn(l.segmentGroup,l.index,a.commands):fa(l.segmentGroup,l.index,a.commands);return sr(o,l.segmentGroup,s,e,i,r)}function Xn(t){return typeof t=="object"&&t!=null&&!t.outlets&&!t.segmentPath}function an(t){return typeof t=="object"&&t!=null&&t.outlets}function qo(t,n,e){t||="\u0275";let i=new ie;return i.queryParams={[t]:n},e.parse(e.serialize(i)).queryParams[t]}function sr(t,n,e,i,r,o){let a={};for(let[h,v]of Object.entries(i??{}))a[h]=Array.isArray(v)?v.map(M=>qo(h,M,o)):qo(h,v,o);let l;t===n?l=e:l=ua(t,n,e);let s=aa(sa(l));return new ie(s,a,r)}function ua(t,n,e){let i=Object.create(null);return Object.entries(t.children).forEach(([r,o])=>{o===n?i[r]=e:i[r]=ua(o,n,e)}),new R(t.segments,i)}var Jn=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,e,i){if(this.isAbsolute=n,this.numberOfDoubleDots=e,this.commands=i,n&&i.length>0&&Xn(i[0]))throw new T(4003,!1);let r=i.find(an);if(r&&r!==Ks(i))throw new T(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function hl(t){if(typeof t[0]=="string"&&t.length===1&&t[0]==="/")return new Jn(!0,0,t);let n=0,e=!1,i=t.reduce((r,o,a)=>{if(typeof o=="object"&&o!=null){if(o.outlets){let l={};return Object.entries(o.outlets).forEach(([s,h])=>{l[s]=typeof h=="string"?h.split("/"):h}),[...r,{outlets:l}]}if(o.segmentPath)return[...r,o.segmentPath]}return typeof o!="string"?[...r,o]:a===0?(o.split("/").forEach((l,s)=>{s==0&&l==="."||(s==0&&l===""?e=!0:l===".."?n++:l!=""&&r.push(l))}),r):[...r,o]},[]);return new Jn(e,n,i)}var Ct=class{segmentGroup;processChildren;index;constructor(n,e,i){this.segmentGroup=n,this.processChildren=e,this.index=i}};function pl(t,n,e){if(t.isAbsolute)return new Ct(n,!0,0);if(!e)return new Ct(n,!1,NaN);if(e.parent===null)return new Ct(e,!0,0);let i=Xn(t.commands[0])?0:1,r=e.segments.length-1+i;return gl(e,r,t.numberOfDoubleDots)}function gl(t,n,e){let i=t,r=n,o=e;for(;o>r;){if(o-=r,i=i.parent,!i)throw new T(4005,!1);r=i.segments.length}return new Ct(i,!1,r-o)}function vl(t){return an(t[0])?t[0].outlets:{[y]:t}}function fa(t,n,e){if(t??=new R([],{}),t.segments.length===0&&t.hasChildren())return nn(t,n,e);let i=_l(t,n,e),r=e.slice(i.commandIndex);if(i.match&&i.pathIndex<t.segments.length){let o=new R(t.segments.slice(0,i.pathIndex),{});return o.children[y]=new R(t.segments.slice(i.pathIndex),t.children),nn(o,0,r)}else return i.match&&r.length===0?new R(t.segments,{}):i.match&&!t.hasChildren()?hr(t,n,e):i.match?nn(t,0,r):hr(t,n,e)}function nn(t,n,e){if(e.length===0)return new R(t.segments,{});{let i=vl(e),r=Object.create(null);if(Object.keys(i).some(o=>o!==y)&&t.children[y]&&t.numberOfChildren===1&&t.children[y].segments.length===0){let o=nn(t.children[y],n,e);return new R(t.segments,o.children)}return Object.entries(i).forEach(([o,a])=>{typeof a=="string"&&(a=[a]),a!==null&&(r[o]=fa(t.children[o],n,a))}),Object.entries(t.children).forEach(([o,a])=>{i[o]===void 0&&(r[o]=a)}),new R(t.segments,r)}}function _l(t,n,e){let i=0,r=n,o={match:!1,pathIndex:0,commandIndex:0};for(;r<t.segments.length;){if(i>=e.length)return o;let a=t.segments[r],l=e[i];if(an(l))break;let s=`${l}`,h=i<e.length-1?e[i+1]:null;if(r>0&&s===void 0)break;if(s&&h&&typeof h=="object"&&h.outlets===void 0){if(!Wo(s,h,a))return o;i+=2}else{if(!Wo(s,{},a))return o;i++}r++}return{match:!0,pathIndex:r,commandIndex:i}}function hr(t,n,e){let i=t.segments.slice(0,n),r=0;for(;r<e.length;){let o=e[r];if(an(o)){let s=yl(o.outlets);return new R(i,s)}if(r===0&&Xn(e[0])){let s=t.segments[n];i.push(new We(s.path,Go(e[0]))),r++;continue}let a=an(o)?o.outlets[y]:`${o}`,l=r<e.length-1?e[r+1]:null;a&&l&&Xn(l)?(i.push(new We(a,Go(l))),r+=2):(i.push(new We(a,{})),r++)}return new R(i,{})}function yl(t){let n={};return Object.entries(t).forEach(([e,i])=>{typeof i=="string"&&(i=[i]),i!==null&&(n[e]=hr(new R([],{}),0,i))}),n}function Go(t){let n={};return Object.entries(t).forEach(([e,i])=>n[e]=`${i}`),n}function Wo(t,n,e){return t==e.path&&Ae(n,e.parameters)}var rn="imperative",Z=(function(t){return t[t.NavigationStart=0]="NavigationStart",t[t.NavigationEnd=1]="NavigationEnd",t[t.NavigationCancel=2]="NavigationCancel",t[t.NavigationError=3]="NavigationError",t[t.RoutesRecognized=4]="RoutesRecognized",t[t.ResolveStart=5]="ResolveStart",t[t.ResolveEnd=6]="ResolveEnd",t[t.GuardsCheckStart=7]="GuardsCheckStart",t[t.GuardsCheckEnd=8]="GuardsCheckEnd",t[t.RouteConfigLoadStart=9]="RouteConfigLoadStart",t[t.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",t[t.ChildActivationStart=11]="ChildActivationStart",t[t.ChildActivationEnd=12]="ChildActivationEnd",t[t.ActivationStart=13]="ActivationStart",t[t.ActivationEnd=14]="ActivationEnd",t[t.Scroll=15]="Scroll",t[t.NavigationSkipped=16]="NavigationSkipped",t})(Z||{}),pe=class{id;url;constructor(n,e){this.id=n,this.url=e}},it=class extends pe{type=Z.NavigationStart;navigationTrigger;restoredState;constructor(n,e,i="imperative",r=null){super(n,e),this.navigationTrigger=i,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},ge=class extends pe{urlAfterRedirects;type=Z.NavigationEnd;constructor(n,e,i){super(n,e),this.urlAfterRedirects=i}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},te=(function(t){return t[t.Redirect=0]="Redirect",t[t.SupersededByNewNavigation=1]="SupersededByNewNavigation",t[t.NoDataFromResolver=2]="NoDataFromResolver",t[t.GuardRejected=3]="GuardRejected",t[t.Aborted=4]="Aborted",t})(te||{}),sn=(function(t){return t[t.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",t[t.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",t})(sn||{}),xe=class extends pe{reason;code;type=Z.NavigationCancel;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function ma(t){return t instanceof xe&&(t.code===te.Redirect||t.code===te.SupersededByNewNavigation)}var Pe=class extends pe{reason;code;type=Z.NavigationSkipped;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}},rt=class extends pe{error;target;type=Z.NavigationError;constructor(n,e,i,r){super(n,e),this.error=i,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},ln=class extends pe{urlAfterRedirects;state;type=Z.RoutesRecognized;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},ei=class extends pe{urlAfterRedirects;state;type=Z.GuardsCheckStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},ti=class extends pe{urlAfterRedirects;state;shouldActivate;type=Z.GuardsCheckEnd;constructor(n,e,i,r,o){super(n,e),this.urlAfterRedirects=i,this.state=r,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},ni=class extends pe{urlAfterRedirects;state;type=Z.ResolveStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},ii=class extends pe{urlAfterRedirects;state;type=Z.ResolveEnd;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},ri=class{route;type=Z.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},oi=class{route;type=Z.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},ai=class{snapshot;type=Z.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},si=class{snapshot;type=Z.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},li=class{snapshot;type=Z.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},di=class{snapshot;type=Z.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}};var Mt=class{},dn=class{},Nt=class{url;navigationBehaviorOptions;constructor(n,e){this.url=n,this.navigationBehaviorOptions=e}};function bl(t){return!(t instanceof Mt)&&!(t instanceof Nt)&&!(t instanceof dn)}var ci=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new It(this.rootInjector)}},It=(()=>{class t{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,i){let r=this.getOrCreateContext(e);r.outlet=i,this.contexts.set(e,r)}onChildOutletDestroyed(e){let i=this.getContext(e);i&&(i.outlet=null,i.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let i=this.getContext(e);return i||(i=new ci(this.rootInjector),this.contexts.set(e,i)),i}getContext(e){return this.contexts.get(e)||null}static \u0275fac=function(i){return new(i||t)(In(Ue))};static \u0275prov=ye({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),ui=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let e=this.pathFromRoot(n);return e.length>1?e[e.length-2]:null}children(n){let e=pr(n,this._root);return e?e.children.map(i=>i.value):[]}firstChild(n){let e=pr(n,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(n){let e=gr(n,this._root);return e.length<2?[]:e[e.length-2].children.map(r=>r.value).filter(r=>r!==n)}pathFromRoot(n){return gr(n,this._root).map(e=>e.value)}};function pr(t,n){if(t===n.value)return n;for(let e of n.children){let i=pr(t,e);if(i)return i}return null}function gr(t,n){if(t===n.value)return[n];for(let e of n.children){let i=gr(t,e);if(i.length)return i.unshift(n),i}return[]}var he=class{value;children;constructor(n,e){this.value=n,this.children=e}toString(){return`TreeNode(${this.value})`}};function xt(t){let n={};return t&&t.children.forEach(e=>n[e.value.outlet]=e),n}var cn=class extends ui{snapshot;constructor(n,e){super(n),this.snapshot=e,Dr(this,n)}toString(){return this.snapshot.toString()}};function ha(t,n){let e=xl(t,n),i=new _e([new We("",{})]),r=new _e({}),o=new _e({}),a=new _e({}),l=new _e(""),s=new Oe(i,r,a,l,o,y,t,e.root);return s.snapshot=e.root,new cn(new he(s,[]),e)}function xl(t,n){let e={},i={},r={},a=new Et([],e,r,"",i,y,t,null,{},n);return new un("",new he(a,[]))}var Oe=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(n,e,i,r,o,a,l,s){this.urlSubject=n,this.paramsSubject=e,this.queryParamsSubject=i,this.fragmentSubject=r,this.dataSubject=o,this.outlet=a,this.component=l,this._futureSnapshot=s,this.title=this.dataSubject?.pipe(F(h=>h[hn]))??S(void 0),this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(F(n=>nt(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(F(n=>nt(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(n){this._futureSnapshot=n,this.pending?.set(!0)}},Cl="always";function Er(t,n,e){let i,{routeConfig:r}=t;return n!==null&&(e==="always"||r?.path===""||!n.component&&!n.routeConfig?.loadComponent)?i={params:p(p({},n.params),t.params),data:p(p({},n.data),t.data),resolve:p(p(p(p({},t.data),n.data),r?.data),t._resolvedData)}:i={params:p({},t.params),data:p({},t.data),resolve:p(p({},t.data),t._resolvedData??{})},r&&ga(r)&&(i.resolve[hn]=r.title),i}var Et=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[hn]}constructor(n,e,i,r,o,a,l,s,h,v){this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o,this.outlet=a,this.component=l,this.routeConfig=s,this._resolve=h,this._environmentInjector=v}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=nt(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=nt(this.queryParams),this._queryParamMap}toString(){let n=this.url.map(i=>i.toString()).join("/"),e=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${n}', path:'${e}')`}},un=class extends ui{url;constructor(n,e){super(e),this.url=n,Dr(this,e)}toString(){return pa(this._root)}};function Dr(t,n){n.value._routerState=t,n.children.forEach(e=>Dr(t,e))}function pa(t){let n=t.children.length>0?` { ${t.children.map(pa).join(", ")} } `:"";return`${t.value}${n}`}function lr(t){if(t.snapshot){let n=t.snapshot,e=t._futureSnapshot;t.snapshot=e,Ae(n.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),n.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),Ae(n.params,e.params)||t.paramsSubject.next(e.params),Zs(n.url,e.url)||t.urlSubject.next(e.url),Ae(n.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function vr(t,n){let e=Ae(t.params,n.params)&&el(t.url,n.url),i=!t.parent!=!n.parent;return e&&!i&&(!t.parent||vr(t.parent,n.parent))}function ga(t){return typeof t.title=="string"||t.title===null}var va=new b(""),pn=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=y;activateEvents=new U;deactivateEvents=new U;attachEvents=new U;detachEvents=new U;routerOutletData=Xt();parentContexts=u(It);location=u(Vn);changeDetector=u(be);inputBinder=u(pi,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:i,previousValue:r}=e.name;if(i)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new T(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new T(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new T(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,i){this.activated=e,this._activatedRoute=i,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,i){if(this.isActivated)throw new T(4013,!1);this._activatedRoute=e;let r=this.location,a=e.snapshot.component,l=this.parentContexts.getOrCreateContext(this.name).children,s=new _r(e,l,r.injector,this.routerOutletData);this.activated=r.createComponent(a,{index:r.length,injector:s,environmentInjector:i}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[oe]})}return t})(),_r=class{route;childContexts;parent;outletData;constructor(n,e,i,r){this.route=n,this.childContexts=e,this.parent=i,this.outletData=r}get(n,e){return n===Oe?this.route:n===It?this.childContexts:n===va?this.outletData:this.parent.get(n,e)}},pi=new b("");var Rr=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=k({type:t,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(i,r){i&1&&me(0,"router-outlet")},dependencies:[pn],encapsulation:2,changeDetection:1})}return t})();function Ar(t){let n=t.children&&t.children.map(Ar),e=n?A(p({},t),{children:n}):p({},t);return!e.component&&!e.loadComponent&&(n||e.loadChildren)&&e.outlet&&e.outlet!==y&&(e.component=Rr),e}function Sl(t,n,e){let i=new Set,r=fn(t,n._root,e?e._root:void 0,i);return{newlyCreatedRoutes:i,state:new cn(r,n)}}function fn(t,n,e,i){if(e&&t.shouldReuseRoute(n.value,e.value.snapshot)){let r=e.value;r._setPending(n.value);let o=wl(t,n,e,i);return new he(r,o)}else{if(t.shouldAttach(n.value)){let a=t.retrieve(n.value);if(a!==null){let l=a.route;return l.value._setPending(n.value),l.children=n.children.map(s=>fn(t,s,void 0,i)),l}}let r=Ml(n.value);r._setPending(n.value),i.add(r);let o=n.children.map(a=>fn(t,a,void 0,i));return new he(r,o)}}function wl(t,n,e,i){return n.children.map(r=>{for(let o of e.children)if(t.shouldReuseRoute(r.value,o.value.snapshot))return fn(t,r,o,i);return fn(t,r,void 0,i)})}function Ml(t){return new Oe(new _e(t.url),new _e(t.params),new _e(t.queryParams),new _e(t.fragment),new _e(t.data),t.outlet,t.component,t)}var Dt=class{redirectTo;navigationBehaviorOptions;constructor(n,e){this.redirectTo=n,this.navigationBehaviorOptions=e}},_a="ngNavigationCancelingError";function fi(t,n){let{redirectTo:e,navigationBehaviorOptions:i}=Ze(n)?{redirectTo:n,navigationBehaviorOptions:void 0}:n,r=ya(!1,te.Redirect);return r.url=e,r.navigationBehaviorOptions=i,r}function ya(t,n){let e=new Error(`NavigationCancelingError: ${t||""}`);return e[_a]=!0,e.cancellationCode=n,e}function Nl(t){return ba(t)&&Ze(t.url)}function ba(t){return!!t&&t[_a]}var yr=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,e,i,r,o){this.routeReuseStrategy=n,this.futureState=e,this.currState=i,this.forwardEvent=r,this.inputBindingEnabled=o}activate(n){let e=this.futureState._root,i=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,i,n),lr(this.futureState.root),this.activateChildRoutes(e,i,n)}deactivateChildRoutes(n,e,i){let r=xt(e);n.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,r[a],i),delete r[a]}),Object.values(r).forEach(o=>{this.deactivateRouteAndItsChildren(o,i)})}deactivateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(r===o)if(r.component){let a=i.getContext(r.outlet);a&&this.deactivateChildRoutes(n,e,a.children)}else this.deactivateChildRoutes(n,e,i);else o&&this.deactivateRouteAndItsChildren(e,i)}deactivateRouteAndItsChildren(n,e){n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,e):this.deactivateRouteAndOutlet(n,e)}detachAndStoreRouteSubtree(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=xt(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);if(i&&i.outlet){let a=i.outlet.detach(),l=i.children.onOutletDeactivated();this.routeReuseStrategy.store(n.value.snapshot,{componentRef:a,route:n,contexts:l})}}deactivateRouteAndOutlet(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=xt(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);i&&(i.outlet&&(i.outlet.deactivate(),i.children.onOutletDeactivated()),i.attachRef=null,i.route=null),n.value._localInjector?.destroy()}activateChildRoutes(n,e,i){let r=xt(e);n.children.forEach(o=>{this.activateRoutes(o,r[o.value.outlet],i),this.forwardEvent(new di(o.value.snapshot))}),n.children.length&&this.forwardEvent(new si(n.value.snapshot))}activateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(lr(r),r===o)if(r.component){let a=i.getOrCreateContext(r.outlet);this.activateChildRoutes(n,e,a.children)}else this.activateChildRoutes(n,e,i);else if(r.component){let a=i.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let l=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),a.children.onOutletReAttached(l.contexts),a.attachRef=l.componentRef,a.route=l.route.value,a.outlet&&a.outlet.attach(l.componentRef,l.route.value),lr(l.route.value),this.activateChildRoutes(n,null,a.children)}else a.attachRef=null,a.route=r,a.outlet&&a.outlet.activateWith(r,a.injector),this.activateChildRoutes(n,null,a.children)}else this.activateChildRoutes(n,null,i)}},mi=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}},St=class{component;route;constructor(n,e){this.component=n,this.route=e}};function El(t,n,e){let i=t._root,r=n?n._root:null;return tn(i,r,e,[i.value])}function Dl(t){let n=t.routeConfig?t.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:t,guards:n}}function Ft(t,n){let e=Symbol(),i=n.get(t,e);return i===e?typeof t=="function"&&!co(t)?t:n.get(t):i}function tn(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=xt(n);return t.children.forEach(a=>{Rl(a,o[a.value.outlet],e,i.concat([a.value]),r),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,l])=>on(l,e.getContext(a),e,r)),r}function Rl(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,a=n?n.value:null,l=e?e.getContext(t.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let s=Al(a,o,o.routeConfig.runGuardsAndResolvers);s?r.canActivateChecks.push(new mi(i)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?tn(t,n,l?l.children:null,i,r):tn(t,n,e,i,r),s&&l&&l.outlet&&l.outlet.isActivated&&r.canDeactivateChecks.push(new St(l.outlet.component,a))}else a&&on(n,l,e,r),r.canActivateChecks.push(new mi(i)),o.component?tn(t,null,l?l.children:null,i,r):tn(t,null,e,i,r);return r}function Al(t,n,e){if(typeof e=="function")return ce(n._environmentInjector,()=>e(t,n));switch(e){case"pathParamsChange":return!tt(t.url,n.url);case"pathParamsOrQueryParamsChange":return!tt(t.url,n.url)||!Ae(t.queryParams,n.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!vr(t,n)||!Ae(t.queryParams,n.queryParams);default:return!vr(t,n)}}function on(t,n,e,i){let r=xt(t),o=t.value;Object.entries(r).forEach(([a,l])=>{o.component?n?on(l,n.children.getContext(a),n.children,i):on(l,null,null,i):on(l,e?e.getContext(a):null,e,i)}),o.component?n&&n.outlet&&n.outlet.isActivated?i.canDeactivateChecks.push(new St(n.outlet.component,o)):i.canDeactivateChecks.push(new St(null,o)):i.canDeactivateChecks.push(new St(null,o))}function gn(t){return typeof t=="function"}function Il(t){return typeof t=="boolean"}function Fl(t){return t&&gn(t.canLoad)}function Tl(t){return t&&gn(t.canActivate)}function Pl(t){return t&&gn(t.canActivateChild)}function Ol(t){return t&&gn(t.canDeactivate)}function Vl(t){return t&&gn(t.canMatch)}function xa(t){return t instanceof io||t?.name==="EmptyError"}var Wn=Symbol("INITIAL_VALUE");function Rt(){return Ce(t=>ro(t.map(n=>n.pipe(Ve(1),Xe(Wn)))).pipe(F(n=>{for(let e of n)if(e!==!0){if(e===Wn)return Wn;if(e===!1||kl(e))return e}return!0}),W(n=>n!==Wn),Ve(1)))}function kl(t){return Ze(t)||t instanceof Dt}function Ca(t){return t.aborted?S(void 0).pipe(Ve(1)):new En(n=>{let e=()=>{n.next(),n.complete()};return t.addEventListener("abort",e),()=>t.removeEventListener("abort",e)})}function Sa(t){return je(Ca(t))}function Ll(t){return Fe(n=>{let{targetSnapshot:e,currentSnapshot:i,guards:{canActivateChecks:r,canDeactivateChecks:o}}=n;return o.length===0&&r.length===0?S(A(p({},n),{guardsResult:!0})):jl(o,e,i).pipe(Fe(a=>a&&Il(a)?Ul(e,r,t):S(a)),F(a=>A(p({},n),{guardsResult:a})))})}function jl(t,n,e){return ne(t).pipe(Fe(i=>ql(i.component,i.route,e,n)),ke(i=>i!==!0,!0))}function Ul(t,n,e){return ne(n).pipe(An(i=>oo(zl(i.route.parent,e),Bl(i.route,e),$l(t,i.path),Hl(t,i.route))),ke(i=>i!==!0,!0))}function Bl(t,n){return t!==null&&n&&n(new li(t)),S(!0)}function zl(t,n){return t!==null&&n&&n(new ai(t)),S(!0)}function Hl(t,n){let e=n.routeConfig?n.routeConfig.canActivate:null;if(!e||e.length===0)return S(!0);let i=e.map(r=>Dn(()=>{let o=n._environmentInjector,a=Ft(r,o),l=Tl(a)?a.canActivate(n,t):ce(o,()=>a(n,t));return ot(l).pipe(ke())}));return S(i).pipe(Rt())}function $l(t,n){let e=n[n.length-1],r=n.slice(0,n.length-1).reverse().map(o=>Dl(o)).filter(o=>o!==null).map(o=>Dn(()=>{let a=o.guards.map(l=>{let s=o.node._environmentInjector,h=Ft(l,s),v=Pl(h)?h.canActivateChild(e,t):ce(s,()=>h(e,t));return ot(v).pipe(ke())});return S(a).pipe(Rt())}));return S(r).pipe(Rt())}function ql(t,n,e,i){let r=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!r||r.length===0)return S(!0);let o=r.map(a=>{let l=n._environmentInjector,s=Ft(a,l),h=Ol(s)?s.canDeactivate(t,n,e,i):ce(l,()=>s(t,n,e,i));return ot(h).pipe(ke())});return S(o).pipe(Rt())}function Gl(t,n,e,i,r){let o=n.canLoad;if(o===void 0||o.length===0)return S(!0);let a=o.map(l=>{let s=Ft(l,t),h=Fl(s)?s.canLoad(n,e):ce(t,()=>s(n,e)),v=ot(h);return r?v.pipe(Sa(r)):v});return S(a).pipe(Rt(),wa(i))}function wa(t){return $i(Se(n=>{if(typeof n!="boolean")throw fi(t,n)}),F(n=>n===!0))}function Wl(t,n,e,i,r,o){let a=n.canMatch;if(!a||a.length===0)return S(!0);let l=a.map(s=>{let h=Ft(s,t),v=Vl(h)?h.canMatch(n,e,r):ce(t,()=>h(n,e,r));return ot(v).pipe(Sa(o))});return S(l).pipe(Rt(),wa(i))}var Te=class t extends Error{segmentGroup;constructor(n){super(),this.segmentGroup=n||null,Object.setPrototypeOf(this,t.prototype)}},mn=class t extends Error{urlTree;constructor(n){super(),this.urlTree=n,Object.setPrototypeOf(this,t.prototype)}};function Ql(t){throw new T(4e3,!1)}function Zl(t){throw ya(!1,te.GuardRejected)}var br=class{urlSerializer;urlTree;constructor(n,e){this.urlSerializer=n,this.urlTree=e}async lineralizeSegments(n,e){let i=[],r=e.root;for(;;){if(i=i.concat(r.segments),r.numberOfChildren===0)return i;if(r.numberOfChildren>1||!r.children[y])throw Ql(`${n.redirectTo}`);r=r.children[y]}}async applyRedirectCommands(n,e,i,r,o){let a=await Kl(e,r,o);if(a instanceof ie)throw new mn(a);let l=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),n,i);if(a[0]==="/")throw new mn(l);return l}applyRedirectCreateUrlTree(n,e,i,r){let o=this.createSegmentGroup(n,e.root,i,r);return new ie(o,this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(n,e){let i={};return Object.entries(n).forEach(([r,o])=>{if(typeof o=="string"&&o[0]===":"){let l=o.substring(1);i[r]=e[l]}else i[r]=o}),i}createSegmentGroup(n,e,i,r){let o=this.createSegments(n,e.segments,i,r),a=Object.create(null);return Object.entries(e.children).forEach(([l,s])=>{a[l]=this.createSegmentGroup(n,s,i,r)}),new R(o,a)}createSegments(n,e,i,r){return e.map(o=>o.path[0]===":"?this.findPosParam(n,o,r):this.findOrReturn(o,i))}findPosParam(n,e,i){let r=i[e.path.substring(1)];if(!r)throw new T(4001,!1);return r}findOrReturn(n,e){let i=0;for(let r of e){if(r.path===n.path)return e.splice(i),r;i++}return n}};function Kl(t,n,e){if(typeof t=="string")return Promise.resolve(t);let i=t;return Yn(ot(ce(e,()=>i(n))))}function Yl(t,n){return t.providers&&!t._injector&&(t._injector=Ki(t.providers,n,`Route: ${t.path}`)),t._injector??n}function Ne(t){return t.outlet||y}function Xl(t,n){let e=t.filter(i=>Ne(i)===n);return e.push(...t.filter(i=>Ne(i)!==n)),e}var xr={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function Ma(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function Jl(t,n,e,i,r,o,a){let l=Na(t,n,e);if(!l.matched)return S(l);let s=Ma(o(l));return i=Yl(n,i),Wl(i,n,e,r,s,a).pipe(F(h=>h===!0?l:p({},xr)))}function Na(t,n,e){if(n.path==="")return n.pathMatch==="full"&&(t.hasChildren()||e.length>0)?p({},xr):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let r=(n.matcher||Yo)(e,t,n);if(!r)return p({},xr);let o={};Object.entries(r.posParams??{}).forEach(([l,s])=>{o[l]=s.path});let a=r.consumed.length>0?p(p({},o),r.consumed[r.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:r.consumed,remainingSegments:e.slice(r.consumed.length),parameters:a,positionalParamSegments:r.posParams??{}}}function Qo(t,n,e,i,r){return e.length>0&&nd(t,e,i,r)?{segmentGroup:new R(n,td(i,new R(e,t.children))),slicedSegments:[]}:e.length===0&&id(t,e,i)?{segmentGroup:new R(t.segments,ed(t,e,i,t.children)),slicedSegments:e}:{segmentGroup:new R(t.segments,t.children),slicedSegments:e}}function ed(t,n,e,i){let r={};for(let o of e)if(gi(t,n,o)&&!i[Ne(o)]){let a=new R([],{});r[Ne(o)]=a}return p(p({},i),r)}function td(t,n){let e={};e[y]=n;for(let i of t)if(i.path===""&&Ne(i)!==y){let r=new R([],{});e[Ne(i)]=r}return e}function nd(t,n,e,i){return e.some(r=>!gi(t,n,r)||!(Ne(r)!==y)?!1:!(i!==void 0&&Ne(r)===i))}function id(t,n,e){return e.some(i=>gi(t,n,i))}function gi(t,n,e){return(t.hasChildren()||n.length>0)&&e.pathMatch==="full"?!1:e.path===""}function rd(t,n,e){return n.length===0&&!t.children[e]}var Cr=class{};async function od(t,n,e,i,r,o,a,l){return new Sr(t,n,e,i,r,a,o,l).recognize()}var ad=31,Sr=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;constructor(n,e,i,r,o,a,l,s){this.injector=n,this.configLoader=e,this.rootComponentType=i,this.config=r,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=l,this.abortSignal=s,this.applyRedirects=new br(this.urlSerializer,this.urlTree)}noMatchError(n){return new T(4002,`'${n.segmentGroup}'`)}async recognize(){let n=Qo(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:i}=await this.match(n),r=new he(i,e),o=new un("",r),a=la(i,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}}async match(n){let e=new Et([],Object.freeze({}),Object.freeze(p({},this.urlTree.queryParams)),this.urlTree.fragment,Object.freeze({}),y,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,n,y,e),rootSnapshot:e}}catch(i){if(i instanceof mn)return this.urlTree=i.urlTree,this.match(i.urlTree.root);throw i instanceof Te?this.noMatchError(i):i}}async processSegmentGroup(n,e,i,r,o){if(i.segments.length===0&&i.hasChildren())return this.processChildren(n,e,i,o);let a=await this.processSegment(n,e,i,i.segments,r,!0,o);return a instanceof he?[a]:[]}async processChildren(n,e,i,r){let o=[];for(let s of Object.keys(i.children))s==="primary"?o.unshift(s):o.push(s);let a=[];for(let s of o){let h=i.children[s],v=Xl(e,s),M=await this.processSegmentGroup(n,v,h,s,r);a.push(...M)}let l=Ea(a);return sd(l),l}async processSegment(n,e,i,r,o,a,l){for(let s of e)try{return await this.processSegmentAgainstRoute(s._injector??n,e,s,i,r,o,a,l)}catch(h){if(h instanceof Te||xa(h))continue;throw h}if(rd(i,r,o))return new Cr;throw new Te(i)}async processSegmentAgainstRoute(n,e,i,r,o,a,l,s){if(Ne(i)!==a&&(a===y||!gi(r,o,i)))throw new Te(r);if(i.redirectTo===void 0)return this.matchSegmentAgainstRoute(n,r,i,o,a,s);if(this.allowRedirects&&l)return this.expandSegmentAgainstRouteUsingRedirect(n,r,e,i,o,a,s);throw new Te(r)}async expandSegmentAgainstRouteUsingRedirect(n,e,i,r,o,a,l){let{matched:s,parameters:h,consumedSegments:v,positionalParamSegments:M,remainingSegments:w}=Na(e,r,o);if(!s)throw new Te(e);typeof r.redirectTo=="string"&&r.redirectTo[0]==="/"&&(this.absoluteRedirectCount++,this.absoluteRedirectCount>ad&&(this.allowRedirects=!1));let K=this.createSnapshot(n,r,o,h,l);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let de=await this.applyRedirects.applyRedirectCommands(v,r.redirectTo,M,Ma(K),n),Ie=await this.applyRedirects.lineralizeSegments(r,de);return this.processSegment(n,i,e,Ie.concat(w),a,!1,l)}createSnapshot(n,e,i,r,o){let a=new Et(i,r,Object.freeze(p({},this.urlTree.queryParams)),this.urlTree.fragment,dd(e),Ne(e),e.component??e._loadedComponent??null,e,cd(e),n),l=Er(a,o,this.paramsInheritanceStrategy);return a.params=Object.freeze(l.params),a.data=Object.freeze(l.data),a}async matchSegmentAgainstRoute(n,e,i,r,o,a){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let l=Ye=>this.createSnapshot(n,i,Ye.consumedSegments,Ye.parameters,a),s=await Yn(Jl(e,i,r,n,this.urlSerializer,l,this.abortSignal));if(i.path==="**"&&(e.children={}),!s?.matched)throw new Te(e);n=i._injector??n;let{routes:h}=await this.getChildConfig(n,i,r),v=i._loadedInjector??n,{parameters:M,consumedSegments:w,remainingSegments:K}=s,de=this.createSnapshot(n,i,w,M,a),{segmentGroup:Ie,slicedSegments:qt}=Qo(e,w,K,h,o);if(qt.length===0&&Ie.hasChildren()){let Ye=await this.processChildren(v,h,Ie,de);return new he(de,Ye)}if(h.length===0&&qt.length===0)return new he(de,[]);let Hi=Ne(i)===o,Nn=await this.processSegment(v,h,Ie,qt,Hi?y:o,!0,de);return new he(de,Nn instanceof he?[Nn]:[])}async getChildConfig(n,e,i){if(e.children)return{routes:e.children,injector:n};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(n).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await Yn(Gl(n,e,i,this.urlSerializer,this.abortSignal))){let o=await this.configLoader.loadChildren(n,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw Zl(e)}return{routes:[],injector:n}}};function sd(t){t.sort((n,e)=>n.value.outlet===y?-1:e.value.outlet===y?1:n.value.outlet.localeCompare(e.value.outlet))}function ld(t){let n=t.value.routeConfig;return n&&n.path===""}function Ea(t){let n=[],e=new Set;for(let i of t){if(!ld(i)){n.push(i);continue}let r=n.find(o=>i.value.routeConfig===o.value.routeConfig);r!==void 0?(r.children.push(...i.children),e.add(r)):n.push(i)}for(let i of e){let r=Ea(i.children);n.push(new he(i.value,r))}return n.filter(i=>!e.has(i))}function dd(t){return t.data||{}}function cd(t){return t.resolve||{}}function ud(t,n,e,i,r,o,a){return Fe(async l=>{let{state:s,tree:h}=await od(t,n,e,i,l.extractedUrl,r,o,a);return A(p({},l),{targetSnapshot:s,urlAfterRedirects:h})})}function fd(t){return Fe(n=>{let{targetSnapshot:e,guards:{canActivateChecks:i}}=n;if(!i.length)return S(n);let r=new Set(i.map(l=>l.route)),o=new Set;for(let l of r)if(!o.has(l))for(let s of Da(l))o.add(s);let a=0;return ne(o).pipe(An(l=>r.has(l)?md(l,e,t):(l.data=Er(l,l.parent,t).resolve,S(void 0))),Se(()=>a++),Wi(1),Fe(l=>a===o.size?S(n):Y))})}function Da(t){let n=t.children.map(e=>Da(e)).flat();return[t,...n]}function md(t,n,e){let i=t.routeConfig,r=t._resolve;return i?.title!==void 0&&!ga(i)&&(r[hn]=i.title),Dn(()=>(t.data=Er(t,t.parent,e).resolve,hd(r,t,n).pipe(F(o=>(t._resolvedData=o,t.data=p(p({},t.data),o),null)))))}function hd(t,n,e){let i=cr(t);if(i.length===0)return S({});let r={};return ne(i).pipe(Fe(o=>pd(t[o],n,e).pipe(ke(),Se(a=>{if(a instanceof Dt)throw fi(new Qe,a);r[o]=a}))),Wi(1),F(()=>r),lt(o=>xa(o)?Y:no(o)))}function pd(t,n,e){let i=n._environmentInjector,r=Ft(t,i),o=r.resolve?r.resolve(n,e):ce(i,()=>r(n,e));return ot(o)}var Ra=new b("");function wr(t){return Ce(n=>{let e=t(n);return e?ne(e).pipe(F(()=>n)):S(n)})}var Ir=(()=>{class t{buildTitle(e){let i,r=e.root;for(;r!==void 0;)i=this.getResolvedTitleForRoute(r)??i,r=r.children.find(o=>o.outlet===y);return i}getResolvedTitleForRoute(e){return e.data[hn]}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>u(Aa)})}return t})(),Aa=(()=>{class t extends Ir{title;constructor(e){super(),this.title=e}updateTitle(e){let i=this.buildTitle(e);i!==void 0&&this.title.setTitle(i)}static \u0275fac=function(i){return new(i||t)(In(Po))};static \u0275prov=ye({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Tt=new b("",{factory:()=>({})}),vn=new b(""),Ia=(()=>{class t{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=u(No);async loadComponent(e,i){if(this.componentLoaders.get(i))return this.componentLoaders.get(i);if(i._loadedComponent)return Promise.resolve(i._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await Jo(ce(e,()=>i.loadComponent())),a=await Ta(er(o));return this.onLoadEndListener&&this.onLoadEndListener(i),i._loadedComponent=a,a}finally{this.componentLoaders.delete(i)}})();return this.componentLoaders.set(i,r),r}loadChildren(e,i){if(this.childrenLoaders.get(i))return this.childrenLoaders.get(i);if(i._loadedRoutes)return Promise.resolve({routes:i._loadedRoutes,injector:i._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(i);let r=(async()=>{try{let o=await Fa(i,this.compiler,e,this.onLoadEndListener);return i._loadedRoutes=o.routes,i._loadedInjector=o.injector,i._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(i)}})();return this.childrenLoaders.set(i,r),r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();async function Fa(t,n,e,i){let r=await Jo(ce(e,()=>t.loadChildren())),o=await Ta(er(r)),a;o instanceof bo||Array.isArray(o)?a=o:a=await n.compileModuleAsync(o),i&&i(t);let l,s,h=!1,v;return Array.isArray(a)?(s=a,h=!0):(l=a.create(e).injector,v=a,s=l.get(vn,[],{optional:!0,self:!0}).flat()),{routes:s.map(Ar),injector:l,factory:v}}async function Ta(t){return t}var vi=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>u(gd)})}return t})(),gd=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,i){return e}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Pa=new b("");var vd=()=>{},Oa=new b(""),Va=(()=>{class t{currentNavigation=N(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=N(null);events=new P;transitionAbortWithErrorSubject=new P;configLoader=u(Ia);environmentInjector=u(Ue);destroyRef=u(mt);urlSerializer=u(At);rootContexts=u(It);location=u(jn);inputBindingEnabled=u(pi,{optional:!0})!==null;titleStrategy=u(Ir);options=u(Tt,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||Cl;urlHandlingStrategy=u(vi);createViewTransition=u(Pa,{optional:!0});navigationErrorHandler=u(Oa,{optional:!0});routerResourcesFeature=u(Ra,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>S(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=r=>this.events.next(new ri(r)),i=r=>this.events.next(new oi(r));this.configLoader.onLoadEndListener=i,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let i=++this.navigationId;D(()=>{this.transitions?.next(A(p({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:i,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new _e(null),this.transitions.pipe(W(i=>i!==null),Ce(i=>{let r=!0,o=!1,a=new AbortController,l=()=>!o&&this.currentTransition?.id===i.id;return S(i).pipe(Ce(s=>{if(this.navigationId>i.id)return this.cancelNavigationTransition(i,"",te.SupersededByNewNavigation),Y;this.currentTransition=i;let h=this.lastSuccessfulNavigation();this.currentNavigation.set({id:s.id,initialUrl:s.rawUrl,extractedUrl:s.extractedUrl,targetBrowserUrl:typeof s.extras.browserUrl=="string"?this.urlSerializer.parse(s.extras.browserUrl):s.extras.browserUrl,trigger:s.source,extras:s.extras,previousNavigation:h?A(p({},h),{previousNavigation:null}):null,abort:()=>a.abort(),routesRecognizeHandler:s.routesRecognizeHandler,beforeActivateHandler:s.beforeActivateHandler});let v=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),M=s.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!v&&M!=="reload")return this.events.next(new Pe(s.id,this.urlSerializer.serialize(s.rawUrl),"",sn.IgnoredSameUrlNavigation)),s.resolve(!1),Y;if(this.urlHandlingStrategy.shouldProcessUrl(s.rawUrl))return S(s).pipe(Ce(w=>(this.events.next(new it(w.id,this.urlSerializer.serialize(w.extractedUrl),w.source,w.restoredState)),w.id!==this.navigationId?Y:Promise.resolve(w))),ud(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,a.signal),Se(w=>{i.targetSnapshot=w.targetSnapshot,i.urlAfterRedirects=w.urlAfterRedirects,this.currentNavigation.update(K=>(K.finalUrl=w.urlAfterRedirects,K)),this.events.next(new dn)}),Ce(w=>ne(i.routesRecognizeHandler.deferredHandle??S(void 0)).pipe(F(()=>w))),Se(()=>{let w=new ln(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(w)}));if(v&&this.urlHandlingStrategy.shouldProcessUrl(s.currentRawUrl)){let{id:w,extractedUrl:K,source:de,restoredState:Ie,extras:qt}=s,Hi=new it(w,this.urlSerializer.serialize(K),de,Ie);this.events.next(Hi);let Nn=ha(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=i=A(p({},s),{targetSnapshot:Nn,urlAfterRedirects:K,extras:A(p({},qt),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(Ye=>(Ye.finalUrl=K,Ye)),S(i)}else return this.events.next(new Pe(s.id,this.urlSerializer.serialize(s.extractedUrl),"",sn.IgnoredByUrlHandlingStrategy)),s.resolve(!1),Y}),F(s=>{let h=new ei(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);return this.events.next(h),this.currentTransition=i=A(p({},s),{guards:El(s.targetSnapshot,s.currentSnapshot,this.rootContexts)}),i}),Ll(s=>this.events.next(s)),Ce(s=>{if(i.guardsResult=s.guardsResult,s.guardsResult&&typeof s.guardsResult!="boolean")throw fi(this.urlSerializer,s.guardsResult);let h=new ti(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot,!!s.guardsResult);if(this.events.next(h),!l())return Y;if(!s.guardsResult)return this.cancelNavigationTransition(s,"",te.GuardRejected),Y;if(s.guards.canActivateChecks.length===0)return S(s);let v=new ni(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);if(this.events.next(v),!l())return Y;let M=!1;return S(s).pipe(fd(this.paramsInheritanceStrategy),Se({next:()=>{M=!0;let w=new ii(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects),s.targetSnapshot);this.events.next(w)},complete:()=>{M||this.cancelNavigationTransition(s,"",te.NoDataFromResolver)}}))}),wr(s=>{let h=M=>{let w=[];if(M.routeConfig?._loadedComponent)M.component=M.routeConfig?._loadedComponent;else if(M.routeConfig?.loadComponent){let K=M._environmentInjector;w.push(this.configLoader.loadComponent(K,M.routeConfig).then(de=>{M.component=de}))}for(let K of M.children)w.push(...h(K));return w},v=h(s.targetSnapshot.root);return v.length===0?S(s):ne(Promise.all(v).then(()=>s))}),Ce(s=>{let{newlyCreatedRoutes:h,state:v}=Sl(e.routeReuseStrategy,s.targetSnapshot,s.currentRouterState);return this.currentTransition=i=s=A(p({},s),{targetRouterState:v,newlyCreatedRoutes:h}),this.currentNavigation.update(M=>(M.targetRouterState=v,M)),S(s)}),this.routerResourcesFeature?.setupAndRunResources(a.signal)??(s=>s),wr(()=>this.afterPreactivation()),Ce(()=>{let{currentSnapshot:s,targetSnapshot:h}=i,v=this.createViewTransition?.(this.environmentInjector,s.root,h.root);return v?ne(v).pipe(F(()=>i)):S(i)}),Ve(1),Ce(s=>{r=!1,this.events.next(new Mt);let h=i.beforeActivateHandler.deferredHandle;return h?ne(h.then(()=>s)):S(s)}),Se(s=>{new yr(e.routeReuseStrategy,i.targetRouterState,i.currentRouterState,h=>this.events.next(h),this.inputBindingEnabled).activate(this.rootContexts),s.newlyCreatedRoutes?.clear(),l()&&(ka(s.targetRouterState),o=!0,this.currentNavigation.update(h=>(h.abort=vd,h)),this.lastSuccessfulNavigation.set(D(this.currentNavigation)),this.events.next(new ge(s.id,this.urlSerializer.serialize(s.extractedUrl),this.urlSerializer.serialize(s.urlAfterRedirects))),this.titleStrategy?.updateTitle(s.targetRouterState.snapshot),s.resolve(!0))}),je(Ca(a.signal).pipe(W(()=>!o&&r),Se(()=>{this.cancelNavigationTransition(i,a.signal.reason+"",te.Aborted)}))),Se({complete:()=>{o=!0}}),je(this.transitionAbortWithErrorSubject.pipe(Se(s=>{throw s}))),so(()=>{a.abort(),o||this.cancelNavigationTransition(i,"",te.SupersededByNewNavigation),this.currentTransition?.id===i.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),lt(s=>{if(o=!0,Zo(i),this.destroyed)return i.resolve(!1),Y;if(ba(s))this.events.next(new xe(i.id,this.urlSerializer.serialize(i.extractedUrl),s.message,s.cancellationCode)),Nl(s)?this.events.next(new Nt(s.url,s.navigationBehaviorOptions)):i.resolve(!1);else{let h=new rt(i.id,this.urlSerializer.serialize(i.extractedUrl),s,i.targetSnapshot??void 0);try{let v=ce(this.environmentInjector,()=>this.navigationErrorHandler?.(h));if(v instanceof Dt){let{message:M,cancellationCode:w}=fi(this.urlSerializer,v);this.events.next(new xe(i.id,this.urlSerializer.serialize(i.extractedUrl),M,w)),this.events.next(new Nt(v.redirectTo,v.navigationBehaviorOptions))}else throw this.events.next(h),s}catch(v){this.options.resolveNavigationPromiseOnError?i.resolve(!1):i.reject(v)}}return Y}))}))}cancelNavigationTransition(e,i,r){Zo(e);let o=new xe(e.id,this.urlSerializer.serialize(e.extractedUrl),i,r);this.events.next(o),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),i=D(this.currentNavigation),r=i?.targetBrowserUrl??i?.extractedUrl;return e.toString()!==r?.toString()&&!i?.extras.skipLocationChange}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function _d(t){return t!==rn}function Zo(t){for(let n of t.newlyCreatedRoutes??[])n._localInjector?.destroy(),n._localInjector=void 0;ka(t.targetRouterState)}function ka(t){if(!t)return;let n=e=>{e.value.pending?.set(!1),e.children.forEach(n)};n(t._root)}var La=new b("");var ja=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>u(yd)})}return t})(),hi=class{shouldDetach(n){return!1}store(n,e){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,e){return n.routeConfig===e.routeConfig}shouldDestroyInjector(n){return!0}},yd=(()=>{class t extends hi{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),_i=(()=>{class t{urlSerializer=u(At);options=u(Tt,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=u(jn);urlHandlingStrategy=u(vi);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new ie;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:i,targetBrowserUrl:r}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,i):i,a=r??o;return a instanceof ie?this.urlSerializer.serialize(a):a}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:i,initialUrl:r}){i&&e?(this.currentUrlTree=i,this.rawUrlTree=this.urlHandlingStrategy.merge(i,r),this.routerState=e):this.rawUrlTree=r}routerState=ha(null,u(Ue));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>u(bd)})}return t})(),bd=(()=>{class t extends _i{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(i=>{i.type==="popstate"&&setTimeout(()=>{e(i.url,i.state,"popstate",{replaceUrl:!0})})})}handleRouterEvent(e,i){e instanceof it?this.updateStateMemento():e instanceof Pe?this.commitTransition(i):e instanceof ln?this.urlUpdateStrategy==="eager"&&(i.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof Mt?(this.commitTransition(i),this.urlUpdateStrategy==="deferred"&&!i.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof xe&&!ma(e)?this.restoreHistory(i):e instanceof rt?this.restoreHistory(i,!0):e instanceof ge&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,i){let{extras:r,id:o}=i,{replaceUrl:a,state:l}=r;if(this.location.isCurrentPathEqualTo(e)||a){let s=this.browserPageId,h=p(p({},l),this.generateNgRouterState(o,s,i));this.location.replaceState(e,"",h)}else{let s=p(p({},l),this.generateNgRouterState(o,this.browserPageId+1,i));this.location.go(e,"",s)}}restoreHistory(e,i=!1){if(this.canceledNavigationResolution==="computed"){let r=this.browserPageId,o=this.currentPageId-r;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(i&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,i,r){return this.canceledNavigationResolution==="computed"?p({navigationId:e,\u0275routerPageId:i},this.routerUrlState(r)):p({navigationId:e},this.routerUrlState(r))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function Fr(t,n){t.events.pipe(W(e=>e instanceof ge||e instanceof xe||e instanceof rt||e instanceof Pe),F(e=>e instanceof ge||e instanceof Pe?0:(e instanceof xe?e.code===te.Redirect||e.code===te.SupersededByNewNavigation:!1)?2:1),W(e=>e!==2),Ve(1)).subscribe(()=>{n()})}var ve=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=u(xo);stateManager=u(_i);options=u(Tt,{optional:!0})||{};pendingTasks=u(fo);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=u(Va);urlSerializer=u(At);location=u(jn);urlHandlingStrategy=u(vi);injector=u(Ue);_events=new P;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=u(ja);injectorCleanup=u(La,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=u(vn,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!u(pi,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new Ee;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(i=>{try{let r=this.navigationTransitions.currentTransition,o=D(this.navigationTransitions.currentNavigation);if(r!==null&&o!==null){if(this.stateManager.handleRouterEvent(i,o),i instanceof xe&&i.code!==te.Redirect&&i.code!==te.SupersededByNewNavigation)this.navigated=!0;else if(i instanceof ge)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(i instanceof Nt){let a=i.navigationBehaviorOptions,l=this.urlHandlingStrategy.merge(i.url,r.currentRawUrl),s=p({scroll:r.extras.scroll,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy==="eager"||_d(r.source)},a);this.scheduleNavigation(l,rn,null,s,{resolve:r.resolve,reject:r.reject,promise:r.promise})}}bl(i)&&this._events.next(i)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),rn,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,i,r,o)=>{this.navigateToSyncWithBrowser(e,r,i,o)})}navigateToSyncWithBrowser(e,i,r,o){let a=r?.navigationId?r:null,l=r?.\u0275routerUrl??e;if(r?.\u0275routerUrl&&(o=A(p({},o),{browserUrl:e})),r){let h=p({},r);delete h.navigationId,delete h.\u0275routerPageId,delete h.\u0275routerUrl,Object.keys(h).length!==0&&(o.state=h)}let s=this.parseUrl(l);this.scheduleNavigation(s,i,a,o).catch(h=>{this.disposed||this.injector.get(Fn)(h)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return D(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(Ar),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,i={}){let{relativeTo:r,queryParams:o,fragment:a,queryParamsHandling:l,preserveFragment:s}=i,h=s?this.currentUrlTree.fragment:a,v=null;switch(l??this.options.defaultQueryParamsHandling){case"merge":v=p(p({},this.currentUrlTree.queryParams),o);break;case"preserve":v=this.currentUrlTree.queryParams;break;default:v=o||null}v!==null&&(v=this.removeEmptyProps(v));let M;try{let w=r?r.snapshot:this.routerState.snapshot.root;M=da(w)}catch{(typeof e[0]!="string"||e[0][0]!=="/")&&(e=[]),M=this.currentUrlTree.root}return ca(M,e,v,h??null,this.urlSerializer)}navigateByUrl(e,i={skipLocationChange:!1}){let r=Ze(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(o,rn,null,i)}navigate(e,i={skipLocationChange:!1}){return xd(e),this.navigateByUrl(this.createUrlTree(e,i),i)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch{return this.console.warn(Qi(4018,!1)),this.urlSerializer.parse("/")}}isActive(e,i){let r;if(i===!0?r=p({},Mr):i===!1?r=p({},wt):r=p(p({},wt),i),Ze(e))return ur(this.currentUrlTree,e,r);let o=this.parseUrl(e);return ur(this.currentUrlTree,o,r)}removeEmptyProps(e){return Object.entries(e).reduce((i,[r,o])=>(o!=null&&(i[r]=o),i),{})}scheduleNavigation(e,i,r,o,a){if(this.disposed)return Promise.resolve(!1);let l,s,h;a?(l=a.resolve,s=a.reject,h=a.promise):h=new Promise((M,w)=>{l=M,s=w});let v=this.pendingTasks.add();return Fr(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(v))}),this.navigationTransitions.handleNavigationRequest({source:i,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,resolve:l,reject:s,promise:h,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),h.catch(Promise.reject.bind(Promise))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function xd(t){for(let n=0;n<t.length;n++)if(t[n]==null)throw new T(4008,!1)}var Sd=(()=>{class t{router=u(ve);stateManager=u(_i);fragment=N("");queryParams=N({});path=N("");serializer=u(At);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof ge&&this.updateState()})}updateState(){let{fragment:e,root:i,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(r),this.path.set(this.serializer.serialize(new ie(i)))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Pt=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=u(new Ln("href"),{optional:!0});reactiveHref=Ji(()=>this.isAnchorElement?this.computeHref(this._urlTree()):this.hrefAttributeValue);get href(){return D(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return D(this._target)}_target=N(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return D(this._queryParams)}_queryParams=N(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return D(this._fragment)}_fragment=N(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return D(this._queryParamsHandling)}_queryParamsHandling=N(void 0);set state(e){this._state.set(e)}get state(){return D(this._state)}_state=N(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return D(this._info)}_info=N(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return D(this._relativeTo)}_relativeTo=N(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return D(this._preserveFragment)}_preserveFragment=N(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return D(this._skipLocationChange)}_skipLocationChange=N(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return D(this._replaceUrl)}_replaceUrl=N(!1);browserUrl=Xt(void 0);isAnchorElement;onChanges=new P;applicationErrorHandler=u(Fn);options=u(Tt,{optional:!0});reactiveRouterState=u(Sd);constructor(e,i,r,o,a,l){this.router=e,this.route=i,this.tabIndexAttribute=r,this.renderer=o,this.el=a,this.locationStrategy=l;let s=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=s==="a"||s==="area"||!!(typeof customElements=="object"&&customElements.get(s)?.observedAttributes?.includes?.("href"))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue("tabindex",e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=N(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(Ze(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl("0"))}onClick(e,i,r,o,a){let l=this._urlTree();if(l===null||this.isAnchorElement&&(e!==0||i||r||o||a||typeof this.target=="string"&&this.target!="_self"))return!0;let s=this.browserUrl(),h=p({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},s!==void 0&&{browserUrl:s});return this.router.navigateByUrl(l,h)?.catch(v=>{this.applicationErrorHandler(v)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,i){let r=this.renderer,o=this.el.nativeElement;i!==null?r.setAttribute(o,e,i):r.removeAttribute(o,e)}_urlTree=I(()=>{this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=r=>r==="preserve"||r==="merge";(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams();let i=this.routerLinkInput();return i===null||!this.router.createUrlTree?null:Ze(i)?i:this.router.createUrlTree(i,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})},{equal:(e,i)=>this.computeHref(e)===this.computeHref(i)});get urlTree(){return D(this._urlTree)}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??"":null}static \u0275fac=function(i){return new(i||t)(V(ve),V(Oe),go("tabindex"),V(ae),V(Q),V(Ro))};static \u0275dir=E({type:t,selectors:[["","routerLink",""]],hostVars:2,hostBindings:function(i,r){i&1&&G("click",function(a){return r.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),i&2&&ue("href",r.reactiveHref(),_o)("target",r._target())},inputs:{target:"target",queryParams:"queryParams",fragment:"fragment",queryParamsHandling:"queryParamsHandling",state:"state",info:"info",relativeTo:"relativeTo",preserveFragment:[2,"preserveFragment","preserveFragment",ee],skipLocationChange:[2,"skipLocationChange","skipLocationChange",ee],replaceUrl:[2,"replaceUrl","replaceUrl",ee],browserUrl:[1,"browserUrl"],routerLink:"routerLink"},features:[oe]})}return t})(),Tr=(()=>{class t{router;element;renderer;cdr;links;classes=[];routerEventsSubscription;linkInputChangesSubscription;_isActive=!1;get isActive(){return this._isActive}routerLinkActiveOptions={exact:!1};ariaCurrentWhenActive;isActiveChange=new U;link=u(Pt,{optional:!0});constructor(e,i,r,o){this.router=e,this.element=i,this.renderer=r,this.cdr=o,this.routerEventsSubscription=e.events.subscribe(a=>{a instanceof ge&&this.update()})}ngAfterContentInit(){S(this.links.changes,S(null)).pipe(Gi()).subscribe(e=>{this.update(),this.subscribeToEachLinkOnChanges()})}subscribeToEachLinkOnChanges(){this.linkInputChangesSubscription?.unsubscribe();let e=[...this.links.toArray(),this.link].filter(i=>!!i).map(i=>i.onChanges);this.linkInputChangesSubscription=ne(e).pipe(Gi()).subscribe(i=>{this._isActive!==this.isLinkActive(this.router)(i)&&this.update()})}set routerLinkActive(e){if(e==null){this.classes=[];return}let i=Array.isArray(e)?e:e.split(" ");this.classes=i.filter(r=>!!r)}ngOnChanges(e){this.update()}ngOnDestroy(){this.routerEventsSubscription.unsubscribe(),this.linkInputChangesSubscription?.unsubscribe()}update(){!this.links||!this.router.navigated||this.routerLinkActiveOptions===null&&!this._isActive||queueMicrotask(()=>{let e=this.hasActiveLinks();this.classes.forEach(i=>{e?this.renderer.addClass(this.element.nativeElement,i):this.renderer.removeClass(this.element.nativeElement,i)}),e&&this.ariaCurrentWhenActive!==void 0?this.renderer.setAttribute(this.element.nativeElement,"aria-current",this.ariaCurrentWhenActive.toString()):this.renderer.removeAttribute(this.element.nativeElement,"aria-current"),this._isActive!==e&&(this._isActive=e,this.cdr.markForCheck(),this.isActiveChange.emit(e))})}isLinkActive(e){let i=this.routerLinkActiveOptions;if(i===null)return()=>!1;let r;return i===void 0?r=p({},wt):wd(i)?r=i:i.exact??!1?r=p({},Mr):r=p({},wt),o=>{let a=o.urlTree;return a?D(Nr(a,e,r)):!1}}hasActiveLinks(){let e=this.isLinkActive(this.router);return this.link&&e(this.link)||this.links.some(e)}static \u0275fac=function(i){return new(i||t)(V(ve),V(Q),V(ae),V(be))};static \u0275dir=E({type:t,selectors:[["","routerLinkActive",""]],contentQueries:function(i,r,o){if(i&1&&et(o,Pt,5),i&2){let a;L(a=j())&&(r.links=a)}},inputs:{routerLinkActiveOptions:"routerLinkActiveOptions",ariaCurrentWhenActive:"ariaCurrentWhenActive",routerLinkActive:"routerLinkActive"},outputs:{isActiveChange:"isActiveChange"},exportAs:["routerLinkActive"],features:[oe]})}return t})();function wd(t){let n=t;return!!(n.paths||n.matrixParams||n.queryParams||n.fragment)}var Md=new b("");function Pr(t,...n){return Wt([{provide:vn,multi:!0,useValue:t},{provide:Oe,useFactory:Nd},{provide:Co,multi:!0,useFactory:Ed},n.map(e=>e.\u0275providers)])}function Nd(){return u(ve).routerState.root}function Ed(){let t=u(ut);return n=>{let e=t.get(Yi);if(n!==e.components[0])return;let i=t.get(ve),r=t.get(Dd);t.get(Rd)===1&&i.initialNavigation(),t.get(Ad,null,{optional:!0})?.setUpPreloading(),t.get(Md,null,{optional:!0})?.init(),i.resetRootComponentType(e.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var Dd=new b("",{factory:()=>new P}),Rd=new b("",{factory:()=>1});var Ad=new b("");var Id="@",Fd=(()=>{class t{doc;delegate;zone;animationType;moduleImpl;_rendererFactoryPromise=null;scheduler=null;injector=u(ut);loadingSchedulerFn=u(Td,{optional:!0});_engine;constructor(e,i,r,o,a){this.doc=e,this.delegate=i,this.zone=r,this.animationType=o,this.moduleImpl=a}ngOnDestroy(){this._engine?.flush()}loadImpl(){let e=()=>this.moduleImpl??import("./chunk-M6QXHASH.js").then(r=>r),i;return this.loadingSchedulerFn?i=this.loadingSchedulerFn(e):i=e(),i.catch(r=>{throw new T(5300,!1)}).then(({\u0275createEngine:r,\u0275AnimationRendererFactory:o})=>{this._engine=r(this.animationType,this.doc);let a=new o(this.delegate,this._engine,this.zone);return this.delegate=a,a})}createRenderer(e,i){let r=this.delegate.createRenderer(e,i);if(r.\u0275type===0)return r;typeof r.throwOnSyntheticProps=="boolean"&&(r.throwOnSyntheticProps=!1);let o=new Or(r);return i?.data?.animation&&!this._rendererFactoryPromise&&(this._rendererFactoryPromise=this.loadImpl()),this._rendererFactoryPromise?.then(a=>{let l=a.createRenderer(e,i);o.use(l),this.scheduler??=this.injector.get(po,null,{optional:!0}),this.scheduler?.notify(10)}).catch(a=>{o.use(r)}),o}begin(){this.delegate.begin?.()}end(){this.delegate.end?.()}whenRenderingDone(){return this.delegate.whenRenderingDone?.()??Promise.resolve()}componentReplaced(e){this._engine?.flush(),this.delegate.componentReplaced?.(e)}static \u0275fac=function(i){On()};static \u0275prov=ye({token:t,factory:t.\u0275fac})}return t})(),Or=class{delegate;replay=[];\u0275type=1;constructor(n){this.delegate=n}use(n){if(this.delegate=n,this.replay!==null){for(let e of this.replay)e(n);this.replay=null}}get data(){return this.delegate.data}destroy(){this.replay=null,this.delegate.destroy()}createElement(n,e){return this.delegate.createElement(n,e)}createComment(n){return this.delegate.createComment(n)}createText(n){return this.delegate.createText(n)}get destroyNode(){return this.delegate.destroyNode}appendChild(n,e){this.delegate.appendChild(n,e)}insertBefore(n,e,i,r){this.delegate.insertBefore(n,e,i,r)}removeChild(n,e,i,r){this.delegate.removeChild(n,e,i,r)}selectRootElement(n,e){return this.delegate.selectRootElement(n,e)}parentNode(n){return this.delegate.parentNode(n)}nextSibling(n){return this.delegate.nextSibling(n)}setAttribute(n,e,i,r){this.delegate.setAttribute(n,e,i,r)}removeAttribute(n,e,i){this.delegate.removeAttribute(n,e,i)}addClass(n,e){this.delegate.addClass(n,e)}removeClass(n,e){this.delegate.removeClass(n,e)}setStyle(n,e,i,r){this.delegate.setStyle(n,e,i,r)}removeStyle(n,e,i){this.delegate.removeStyle(n,e,i)}setProperty(n,e,i){this.shouldReplay(e)&&this.replay.push(r=>r.setProperty(n,e,i)),this.delegate.setProperty(n,e,i)}setValue(n,e){this.delegate.setValue(n,e)}listen(n,e,i,r){return this.shouldReplay(e)&&this.replay.push(o=>o.listen(n,e,i,r)),this.delegate.listen(n,e,i,r)}shouldReplay(n){return this.replay!==null&&n.startsWith(Id)}},Td=new b("");function Ua(t="animations"){return Zi("NgAsyncAnimations"),Wt([{provide:Pn,useFactory:()=>new Fd(u(ft),u(Io),u(X),t)},{provide:ho,useValue:t==="noop"?"NoopAnimations":"BrowserAnimations"}])}var Vr=class{_box;_destroyed=new P;_resizeSubject=new P;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new En(e=>{let i=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),i.unsubscribe(),this._elementObservables.delete(n)}}).pipe(W(e=>e.some(i=>i.target===n)),Le({bufferSize:1,refCount:!0}),je(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},Ba=(()=>{class t{_cleanupErrorListener;_observers=new Map;_ngZone=u(X);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,i){let r=i?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new Vr(r)),this._observers.get(r).observe(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var Pd=["notch"],Od=["*"],za=["iconPrefixContainer"],Ha=["textPrefixContainer"],$a=["iconSuffixContainer"],qa=["textSuffixContainer"],Vd=["textField"],kd=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],Ld=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function jd(t,n){t&1&&me(0,"span",21)}function Ud(t,n){if(t&1&&(c(0,"label",20),q(1,1),x(2,jd,1,0,"span",21),d()),t&2){let e=_(2);fe("floating",e._shouldLabelFloat())("monitorResize",e._hasOutline())("id",e._labelId),ue("for",e._control.disableAutomaticLabeling?null:e._control.id),f(2),C(!e.hideRequiredMarker&&e._control.required?2:-1)}}function Bd(t,n){if(t&1&&x(0,Ud,3,5,"label",20),t&2){let e=_();C(e._hasFloatingLabel()?0:-1)}}function zd(t,n){t&1&&me(0,"div",7)}function Hd(t,n){}function $d(t,n){if(t&1&&pt(0,Hd,0,0,"ng-template",13),t&2){_(2);let e=He(1);fe("ngTemplateOutlet",e)}}function qd(t,n){if(t&1&&(c(0,"div",9),x(1,$d,1,1,null,13),d()),t&2){let e=_();fe("matFormFieldNotchedOutlineOpen",e._shouldLabelFloat()),f(),C(e._forceDisplayInfixLabel()?-1:1)}}function Gd(t,n){t&1&&(c(0,"div",10,2),q(2,2),d())}function Wd(t,n){t&1&&(c(0,"div",11,3),q(2,3),d())}function Qd(t,n){}function Zd(t,n){if(t&1&&pt(0,Qd,0,0,"ng-template",13),t&2){_();let e=He(1);fe("ngTemplateOutlet",e)}}function Kd(t,n){t&1&&(c(0,"div",14,4),q(2,4),d())}function Yd(t,n){t&1&&(c(0,"div",15,5),q(2,5),d())}function Xd(t,n){t&1&&me(0,"div",16)}function Jd(t,n){t&1&&(c(0,"div",18),q(1,6),d())}function ec(t,n){if(t&1&&(c(0,"mat-hint",22),m(1),d()),t&2){let e=_(2);fe("id",e._hintLabelId),f(),g(e.hintLabel)}}function tc(t,n){if(t&1&&(c(0,"div",19),x(1,ec,2,2,"mat-hint",22),q(2,7),me(3,"div",23),q(4,8),d()),t&2){let e=_();f(),C(e.hintLabel?1:-1)}}var at=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["mat-label"]]})}return t})(),nc=new b("MatError");var kr=(()=>{class t{align="start";id=u(Re).getId("mat-mdc-hint-");static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(i,r){i&2&&(kn("id",r.id),ue("align",null),B("mat-mdc-form-field-hint-end",r.align==="end"))},inputs:{align:"align",id:"id"}})}return t})(),Xa=new b("MatPrefix"),Lr=(()=>{class t{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["","matPrefix",""],["","matIconPrefix",""],["","matTextPrefix",""]],inputs:{_isTextSelector:[0,"matTextPrefix","_isTextSelector"]},features:[J([{provide:Xa,useExisting:t}])]})}return t})(),ic=new b("MatSuffix");var Ja=new b("FloatingLabelParent"),Ga=(()=>{class t{_elementRef=u(Q);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=u(Ba);_ngZone=u(X);_parent=u(Ja);_resizeSubscription=new Ee;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return rc(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(i,r){i&2&&B("mdc-floating-label--float-above",r.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return t})();function rc(t){let n=t;if(n.offsetParent!==null)return n.scrollWidth;let e=n.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let i=e.scrollWidth;return e.remove(),i}var Wa="mdc-line-ripple--active",yi="mdc-line-ripple--deactivating",Qa=(()=>{class t{_elementRef=u(Q);_cleanupTransitionEnd;constructor(){let e=u(X),i=u(ae);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(yi),e.add(Wa)}deactivate(){this._elementRef.nativeElement.classList.add(yi)}_handleTransitionEnd=e=>{let i=this._elementRef.nativeElement.classList,r=i.contains(yi);e.propertyName==="opacity"&&r&&i.remove(Wa,yi)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return t})(),Za=(()=>{class t{_elementRef=u(Q);_ngZone=u(X);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,i=e.querySelector(".mdc-floating-label");i?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(i.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let i=this._notch.nativeElement;!this.open||!e?i.style.width="":i.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=k({type:t,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(i,r){if(i&1&&Yt(Pd,5),i&2){let o;L(o=j())&&(r._notch=o.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(i,r){i&2&&B("mdc-notched-outline--notched",r.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:Od,decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(i,r){i&1&&(ze(),Zt(0,"div",1),Je(1,"div",2,0),q(3),gt(),Zt(4,"div",3))},encapsulation:2})}return t})(),jr=(()=>{class t{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t})}return t})();var Ur=new b("MatFormField"),oc=new b("MAT_FORM_FIELD_DEFAULT_OPTIONS"),Ka="fill",ac="auto",Ya="fixed",sc="translateY(-50%)",Ot=(()=>{class t{_elementRef=u(Q);_changeDetectorRef=u(be);_platform=u(yt);_idGenerator=u(Re);_ngZone=u(X);_defaults=u(oc,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Jt("iconPrefixContainer");_textPrefixContainerSignal=Jt("textPrefixContainer");_iconSuffixContainerSignal=Jt("iconSuffixContainer");_textSuffixContainerSignal=Jt("textSuffixContainer");_prefixSuffixContainers=I(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=Eo(at);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=bt(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||ac}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let i=e||this._defaults?.appearance||Ka;this._appearanceSignal.set(i)}_appearanceSignal=N(Ka);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||Ya}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||Ya}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new P;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Bn();constructor(){let e=this._defaults,i=u(Oo);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),Be(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=I(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let i=this._control,r="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges.pipe(Xe([void 0,void 0]),F(()=>[i.errorState,i.userAriaDescribedBy]),lo(),W(([[o,a],[l,s]])=>o!==l||a!==s)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&(this._valueChanges=i.ngControl.valueChanges.pipe(je(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Rn(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){tr({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=I(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(e){let i=this._control?this._control.ngControl:null;return i&&i[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(l=>l.align==="start"):null,a=this._hintChildren?this._hintChildren.find(l=>l.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let i=this._control.describedByIds,r;if(i){let o=this._describedByIds||e;r=e.concat(i.filter(a=>a&&!o.includes(a)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,l=i?.getBoundingClientRect().width??0,s=r?.getBoundingClientRect().width??0,h=o?.getBoundingClientRect().width??0,v=this._currentDirection==="rtl"?"-1":"1",M=`${a+l}px`,K=`calc(${v} * (${M} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,de=`var(--mat-mdc-form-field-label-transform, ${sc} translateX(${K}))`,Ie=a+l+s+h;return[de,Ie]}_writeOutlinedLabelStyles(e){if(e!==null){let[i,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let i=e.getRootNode();return i&&i!==e}return document.documentElement.contains(e)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=k({type:t,selectors:[["mat-form-field"]],contentQueries:function(i,r,o){if(i&1&&(So(o,r._labelChild,at,5),et(o,jr,5)(o,Xa,5)(o,ic,5)(o,nc,5)(o,kr,5)),i&2){Xi();let a;L(a=j())&&(r._formFieldControl=a.first),L(a=j())&&(r._prefixChildren=a),L(a=j())&&(r._suffixChildren=a),L(a=j())&&(r._errorChildren=a),L(a=j())&&(r._hintChildren=a)}},viewQuery:function(i,r){if(i&1&&(wo(r._iconPrefixContainerSignal,za,5)(r._textPrefixContainerSignal,Ha,5)(r._iconSuffixContainerSignal,$a,5)(r._textSuffixContainerSignal,qa,5),Yt(Vd,5)(za,5)(Ha,5)($a,5)(qa,5)(Ga,5)(Za,5)(Qa,5)),i&2){Xi(4);let o;L(o=j())&&(r._textField=o.first),L(o=j())&&(r._iconPrefixContainer=o.first),L(o=j())&&(r._textPrefixContainer=o.first),L(o=j())&&(r._iconSuffixContainer=o.first),L(o=j())&&(r._textSuffixContainer=o.first),L(o=j())&&(r._floatingLabel=o.first),L(o=j())&&(r._notchedOutline=o.first),L(o=j())&&(r._lineRipple=o.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(i,r){i&2&&B("mat-mdc-form-field-label-always-float",r._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",r._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",r._hasIconSuffix)("mat-form-field-invalid",r._control.errorState)("mat-form-field-disabled",r._control.disabled)("mat-form-field-autofilled",r._control.autofilled)("mat-form-field-appearance-fill",r.appearance=="fill")("mat-form-field-appearance-outline",r.appearance=="outline")("mat-form-field-hide-placeholder",r._hasFloatingLabel()&&!r._shouldLabelFloat())("mat-primary",r.color!=="accent"&&r.color!=="warn")("mat-accent",r.color==="accent")("mat-warn",r.color==="warn")("ng-untouched",r._shouldForward("untouched"))("ng-touched",r._shouldForward("touched"))("ng-pristine",r._shouldForward("pristine"))("ng-dirty",r._shouldForward("dirty"))("ng-valid",r._shouldForward("valid"))("ng-invalid",r._shouldForward("invalid"))("ng-pending",r._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[J([{provide:Ur,useExisting:t},{provide:Ja,useExisting:t}])],ngContentSelectors:Ld,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(i,r){if(i&1&&(ze(kd),pt(0,Bd,1,1,"ng-template",null,0,Mo),c(2,"div",6,1),G("click",function(a){return r._control.onContainerClick(a)}),x(4,zd,1,0,"div",7),c(5,"div",8),x(6,qd,2,2,"div",9),x(7,Gd,3,0,"div",10),x(8,Wd,3,0,"div",11),c(9,"div",12),x(10,Zd,1,1,null,13),q(11),d(),x(12,Kd,3,0,"div",14),x(13,Yd,3,0,"div",15),d(),x(14,Xd,1,0,"div",16),d(),c(15,"div",17),x(16,Jd,2,0,"div",18)(17,tc,5,1,"div",19),d()),i&2){let o;f(2),B("mdc-text-field--filled",!r._hasOutline())("mdc-text-field--outlined",r._hasOutline())("mdc-text-field--no-label",!r._hasFloatingLabel())("mdc-text-field--disabled",r._control.disabled)("mdc-text-field--invalid",r._control.errorState),f(2),C(!r._hasOutline()&&!r._control.disabled?4:-1),f(2),C(r._hasOutline()?6:-1),f(),C(r._hasIconPrefix?7:-1),f(),C(r._hasTextPrefix?8:-1),f(2),C(!r._hasOutline()||r._forceDisplayInfixLabel()?10:-1),f(2),C(r._hasTextSuffix?12:-1),f(),C(r._hasIconSuffix?13:-1),f(),C(r._hasOutline()?-1:14),f(),B("mat-mdc-form-field-subscript-dynamic-size",r.subscriptSizing==="dynamic");let a=r._getSubscriptMessageType();f(),C((o=a)==="error"?16:o==="hint"?17:-1)}},dependencies:[Ga,Za,Ao,Qa,kr],styles:[`.mdc-text-field {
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
`],encapsulation:2})}return t})();var st=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=se({type:t});static \u0275inj=re({imports:[ko,Ot,$e]})}return t})();var lc=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=k({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`textarea.cdk-textarea-autosize {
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
`],encapsulation:2})}return t})(),dc={passive:!0},ts=(()=>{class t{_platform=u(yt);_ngZone=u(X);_renderer=u(Pn).createRenderer(null,null);_styleLoader=u(Un);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return Y;this._styleLoader.load(lc);let i=rr(e),r=this._monitoredElements.get(i);if(r)return r.subject;let o=new P,a="cdk-text-field-autofilled",l=h=>{h.animationName==="cdk-text-field-autofill-start"&&!i.classList.contains(a)?(i.classList.add(a),this._ngZone.run(()=>o.next({target:h.target,isAutofilled:!0}))):h.animationName==="cdk-text-field-autofill-end"&&i.classList.contains(a)&&(i.classList.remove(a),this._ngZone.run(()=>o.next({target:h.target,isAutofilled:!1})))},s=this._ngZone.runOutsideAngular(()=>(i.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(i,"animationstart",l,dc)));return this._monitoredElements.set(i,{subject:o,unlisten:s}),o}stopMonitoring(e){let i=rr(e),r=this._monitoredElements.get(i);r&&(r.unlisten(),r.subject.complete(),i.classList.remove("cdk-text-field-autofill-monitored"),i.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(i))}ngOnDestroy(){this._monitoredElements.forEach((e,i)=>this.stopMonitoring(i))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var ns=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=se({type:t});static \u0275inj=re({})}return t})();var ds=(()=>{class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,i){this._renderer=e,this._elementRef=i}setProperty(e,i){this._renderer.setProperty(this._elementRef.nativeElement,e,i)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(i){return new(i||t)(V(ae),V(Q))};static \u0275dir=E({type:t})}return t})(),cc=(()=>{class t extends ds{static \u0275fac=(()=>{let e;return function(r){return(e||(e=ht(t)))(r||t)}})();static \u0275dir=E({type:t,features:[De]})}return t})(),uc=new b("");var fc={provide:uc,useExisting:Gt(()=>cs),multi:!0};function mc(){let t=nr()?nr().getUserAgent():"";return/android (\d+)/.test(t.toLowerCase())}var hc=new b(""),cs=(()=>{class t extends ds{_compositionMode;_composing=!1;constructor(e,i,r){super(e,i),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!mc())}writeValue(e){let i=e??"";this.setProperty("value",i)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(i){return new(i||t)(V(ae),V(Q),V(hc,8))};static \u0275dir=E({type:t,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(i,r){i&1&&G("input",function(a){return r._handleInput(a.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[J([fc]),De]})}return t})();function Hr(t){return t==null||$r(t)===0}function $r(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var qr=new b(""),us=new b(""),pc=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Sn=class{static min(n){return gc(n)}static max(n){return vc(n)}static required(n){return fs(n)}static requiredTrue(n){return _c(n)}static email(n){return yc(n)}static minLength(n){return bc(n)}static maxLength(n){return xc(n)}static pattern(n){return Cc(n)}static nullValidator(n){return xi()}static compose(n){return _s(n)}static composeAsync(n){return ys(n)}};function gc(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e<t?{min:{min:t,actual:n.value}}:null}}function vc(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e>t?{max:{max:t,actual:n.value}}:null}}function fs(t){return Hr(t.value)?{required:!0}:null}function _c(t){return t.value===!0?null:{required:!0}}function yc(t){return Hr(t.value)||pc.test(t.value)?null:{email:!0}}function bc(t){return n=>{let e=n.value?.length??$r(n.value);return e===null||e===0?null:e<t?{minlength:{requiredLength:t,actualLength:e}}:null}}function xc(t){return n=>{let e=n.value?.length??$r(n.value);return e!==null&&e>t?{maxlength:{requiredLength:t,actualLength:e}}:null}}function Cc(t){if(!t)return xi;let n,e;return typeof t=="string"?(e="",t.charAt(0)!=="^"&&(e+="^"),e+=t,t.charAt(t.length-1)!=="$"&&(e+="$"),n=new RegExp(e)):(e=t.toString(),n=t),i=>{if(Hr(i.value))return null;let r=i.value;return n.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function xi(t){return null}function ms(t){return t!=null}function hs(t){return Qt(t)?ne(t):t}function ps(t){let n={};return t.forEach(e=>{n=e!=null?p(p({},n),e):n}),Object.keys(n).length===0?null:n}function gs(t,n){return n.map(e=>e(t))}function Sc(t){return!t.validate}function vs(t){return t.map(n=>Sc(n)?n:e=>n.validate(e))}function _s(t){if(!t)return null;let n=t.filter(ms);return n.length==0?null:function(e){return ps(gs(e,n))}}function Gr(t){return t!=null?_s(vs(t)):null}function ys(t){if(!t)return null;let n=t.filter(ms);return n.length==0?null:function(e){let i=gs(e,n).map(hs);return ao(i).pipe(F(ps))}}function Wr(t){return t!=null?ys(vs(t)):null}function is(t,n){return t===null?[n]:Array.isArray(t)?[...t,n]:[t,n]}function bs(t){return t._rawValidators}function xs(t){return t._rawAsyncValidators}function Br(t){return t?Array.isArray(t)?t:[t]:[]}function Ci(t,n){return Array.isArray(t)?t.includes(n):t===n}function rs(t,n){let e=Br(n);return Br(t).forEach(r=>{Ci(e,r)||e.push(r)}),e}function os(t,n){return Br(n).filter(e=>!Ci(t,e))}var Si=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=Gr(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=Wr(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,e){return this.control?this.control.hasError(n,e):!1}getError(n,e){return this.control?this.control.getError(n,e):null}},Lt=class extends Si{name;get formDirective(){return null}get path(){return null}};var _n="VALID",bi="INVALID",Vt="PENDING",yn="DISABLED",Ke=class{},wi=class extends Ke{value;source;constructor(n,e){super(),this.value=n,this.source=e}},xn=class extends Ke{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e}},Cn=class extends Ke{touched;source;constructor(n,e){super(),this.touched=n,this.source=e}},kt=class extends Ke{status;source;constructor(n,e){super(),this.status=n,this.source=e}},Mi=class extends Ke{source;constructor(n){super(),this.source=n}},jt=class extends Ke{source;constructor(n){super(),this.source=n}};function Cs(t){return(Ii(t)?t.validators:t)||null}function wc(t){return Array.isArray(t)?Gr(t):t||null}function Ss(t,n){return(Ii(n)?n.asyncValidators:t)||null}function Mc(t){return Array.isArray(t)?Wr(t):t||null}function Ii(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function Nc(t,n,e){let i=t.controls;if(!(n?Object.keys(i):i).length)throw new T(1e3,"");if(!ws(i,e))throw new T(1001,"")}function Ec(t,n,e){t._forEachChild((i,r)=>{if(e[r]===void 0)throw new T(-1002,"")})}var Ni=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=N(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this._assignValidators(n),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return D(this.statusReactive)}set status(n){D(()=>this.statusReactive.set(n))}_status=I(()=>this.statusReactive());statusReactive=N(void 0);get valid(){return this.status===_n}get invalid(){return this.status===bi}get pending(){return this.status===Vt}get disabled(){return this.status===yn}get enabled(){return this.status!==yn}errors;get pristine(){return D(this.pristineReactive)}set pristine(n){D(()=>this.pristineReactive.set(n))}_pristine=I(()=>this.pristineReactive());pristineReactive=N(!0);get dirty(){return!this.pristine}get touched(){return D(this.touchedReactive)}set touched(n){D(()=>this.touchedReactive.set(n))}_touched=I(()=>this.touchedReactive());touchedReactive=N(!1);get untouched(){return!this.touched}_events=new P;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(rs(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(rs(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(os(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(os(n,this._rawAsyncValidators))}hasValidator(n){return Ci(this._rawValidators,n)}hasAsyncValidator(n){return Ci(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let e=this.touched===!1;this.touched=!0;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(A(p({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new Cn(!0,i))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n))}markAsUntouched(n={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:i})}),n.onlySelf||this._parent?._updateTouched(n,i),e&&n.emitEvent!==!1&&this._events.next(new Cn(!1,i))}markAsDirty(n={}){let e=this.pristine===!0;this.pristine=!1;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(A(p({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new xn(!1,i))}markAsPristine(n={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,i),e&&n.emitEvent!==!1&&this._events.next(new xn(!0,i))}markAsPending(n={}){this.status=Vt;let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new kt(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(A(p({},n),{sourceControl:e}))}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=yn,this.errors=null,this._forEachChild(r=>{r.disable(A(p({},n),{onlySelf:!0}))}),this._updateValue();let i=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new wi(this.value,i)),this._events.next(new kt(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(A(p({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=_n,this._forEachChild(i=>{i.enable(A(p({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(A(p({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===_n||this.status===Vt)&&this._runAsyncValidator(i,n.emitEvent)}let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new wi(this.value,e)),this._events.next(new kt(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(A(p({},n),{sourceControl:e}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?yn:_n}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=Vt,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:n!==!1};let i=hs(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((i,r)=>i&&i._find(r),this)}getError(n,e){let i=e?this.get(e):this;return i?.errors?i.errors[n]:null}hasError(n,e){return!!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,i){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||i)&&this._events.next(new kt(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,i)}_initObservables(){this.valueChanges=new U,this.statusChanges=new U}_calculateStatus(){return this._allControlsDisabled()?yn:this.errors?bi:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Vt)?Vt:this._anyControlsHaveStatus(bi)?bi:_n}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,n.onlySelf||this._parent?._updatePristine(n,e),r&&this._events.next(new xn(this.pristine,e))}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new Cn(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){Ii(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=wc(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=Mc(this._rawAsyncValidators)}_updateHasRequiredValidator(){D(()=>this._hasRequired.set(this.hasValidator(Sn.required)))}};function ws(t,n){return Object.hasOwn(t,n)}function Dc(t){return t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"}function Rc(t,n,e,i){switch(e){case"name":t.setAttribute(n,e,i);break;case"disabled":case"readonly":case"required":i?t.setAttribute(n,e,""):t.removeAttribute(n,e);break;case"max":case"min":case"minLength":case"maxLength":i!==void 0?t.setAttribute(n,e,i.toString()):t.removeAttribute(n,e);break}}var zr=class{kind;context;control;message;constructor({kind:n,context:e,control:i}){this.kind=n,this.context=e,this.control=i}};var Ac=(()=>{class t{_validator=xi;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let i=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(i),this._validator=this._enabled?this.createValidator(i):xi,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,features:[oe]})}return t})();var Ic={provide:qr,useExisting:Gt(()=>Ms),multi:!0};var Ms=(()=>{class t extends Ac{required;inputName="required";normalizeInput=ee;createValidator=e=>fs;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ht(t)))(r||t)}})();static \u0275dir=E({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(i,r){i&2&&ue("required",r._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[J([Ic]),De]})}return t})();var Ns=new b("",{factory:()=>Fc}),Fc="always";function as(t,n,e=!0){let i=()=>{};n?.valueAccessor?.registerOnChange(i),n?.valueAccessor?.registerOnTouched(i),Di(t,n),t&&(n._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}))}function Ei(t,n){t.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n)})}function Es(t,n){let e=bs(t);n.validator!==null?t.setValidators(is(e,n.validator)):typeof e=="function"&&t.setValidators([e]);let i=xs(t);n.asyncValidator!==null?t.setAsyncValidators(is(i,n.asyncValidator)):typeof i=="function"&&t.setAsyncValidators([i]);let r=()=>t.updateValueAndValidity();Ei(n._rawValidators,r),Ei(n._rawAsyncValidators,r)}function Di(t,n){let e=!1;if(t!==null){if(n.validator!==null){let r=bs(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.validator);o.length!==r.length&&(e=!0,t.setValidators(o))}}if(n.asyncValidator!==null){let r=xs(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.asyncValidator);o.length!==r.length&&(e=!0,t.setAsyncValidators(o))}}}let i=()=>{};return Ei(n._rawValidators,i),Ei(n._rawAsyncValidators,i),e}function Ds(t,n){t==null,Es(t,n)}function Tc(t,n){return Di(t,n)}function Pc(t){return Object.getPrototypeOf(t.constructor)===cc}function Rs(t,n){t._syncPendingControls(),n.forEach(e=>{let i=e.control;i.updateOn==="submit"&&i._pendingChange&&(e.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function Oc(t,n){if(!n)return null;Array.isArray(n);let e,i,r;return n.forEach(o=>{o.constructor===cs?e=o:Pc(o)?i=o:r=o}),r||i||e||null}function Vc(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}var Ri=class extends Si{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof jt&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=Oc(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;constructor(n,e,i){super(),this.injector=n,this.renderer=e,this.rawValueAccessors=i,this.injector?.get(mt)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let n=this.injector?.get(be);if(!this.control||!n)return;let e=n.markForCheck.bind(n);this.subscription=new Ee,this.subscription.add(this.control.valueChanges.subscribe(e)),this.subscription.add(this.control.statusChanges.subscribe(e)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=this.control.events.subscribe(i=>{i instanceof jt&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&this.control.addValidators(this.parseErrorsValidator)}ngControlCreate(n){!n.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=!0,n.listenToCustomControlModel(r=>{this.control?.setValue(r,{emitModelToViewChange:!1}),this.control?.markAsDirty(),this.viewToModelUpdate(r)}),n.listenToCustomControlOutput("touch",()=>{this.control?.markAsTouched()}),this.customControlBindings={},this.isNativeFormElement=Dc(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof Ms))}ngControlUpdate(n,e){if(!this.isCustomControlBased)return;let i=this.control,r=this.customControlBindings;Object.is(r.value,i.value)||(r.value=i.value,n.setCustomControlModelInput(i.value)),this.bindControlProperty(n,r,"touched",i.touched),this.bindControlProperty(n,r,"dirty",i.dirty),this.bindControlProperty(n,r,"valid",i.valid),this.bindControlProperty(n,r,"invalid",i.invalid),this.bindControlProperty(n,r,"pending",i.pending),this.bindControlProperty(n,r,"disabled",i.disabled),this.shouldBindRequired&&this.bindControlProperty(n,r,"required",this.isRequired);let o=i.errors;if(r.errors!==o){r.errors=o;let a=this._convertErrors(o);n.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(n,e,i,r){if(e[i]===r)return;e[i]=r;let o=n.setInputOnDirectives(i,r);this.isNativeFormElement&&!o&&(i==="disabled"||i==="required")&&this.renderer&&Rc(this.renderer,n.nativeElement,i,r)}_convertErrors(n){if(n===null)return[];let e=this.control;return Object.entries(n).map(([i,r])=>new zr({context:r,kind:i,control:e}))}setParseErrorSource(n){if(n===void 0)return;let e=null,i=I(()=>{let r=n();return r.length===0?null:r.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=(()=>e).bind(this),Be(()=>{e=i(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:!1}))}};var Ai=class extends Ni{constructor(n,e,i){super(Cs(e),Ss(i,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,e){let i=this._find(n);return i||(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,i={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(n,e={}){let i=this._find(n);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(n,e,i={}){let r=this._find(n);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(n){return this._find(n)?.enabled===!0}setValue(n,e={}){D(()=>{Ec(this,!0,n),Object.keys(n).forEach(i=>{Nc(this,!0,i),this.controls[i].setValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(i=>{let r=this._find(i);r&&r.patchValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(n={},e={}){this._forEachChild((i,r)=>{i.reset(n?n[r]:null,A(p({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new jt(this))}getRawValue(){return this._reduceChildren({},(n,e,i)=>(n[i]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(e,i)=>i._syncPendingControls()?!0:e);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let i=this.controls[e];i&&n(i,e)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[e,i]of Object.entries(this.controls))if(this.contains(e)&&n(i))return!0;return!1}_reduceValue(){let n={};return this._reduceChildren(n,(e,i,r)=>((i.enabled||this.disabled)&&(e[r]=i.value),e))}_reduceChildren(n,e){let i=n;return this._forEachChild((r,o)=>{i=e(i,r,o)}),i}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return ws(this.controls,n)?this.controls[n]:null}};var kc={provide:Lt,useExisting:Gt(()=>Qr)},bn=Promise.resolve(),Qr=(()=>{class t extends Lt{callSetDisabledState;get submitted(){return D(this.submittedReactive)}_submitted=I(()=>this.submittedReactive());submittedReactive=N(!1);_directives=new Set;form;ngSubmit=new U;options;constructor(e,i,r){super(),this.callSetDisabledState=r,this.form=new Ai({},Gr(e),Wr(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){bn.then(()=>{let i=this._findContainer(e.path);e.control=i.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){bn.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){bn.then(()=>{let i=this._findContainer(e.path),r=new Ai({});Ds(r,e),i.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){bn.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,i){bn.then(()=>{this.form.get(e.path).setValue(i)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),Rs(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Mi(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(i){return new(i||t)(V(qr,10),V(us,10),V(Ns,8))};static \u0275dir=E({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(i,r){i&1&&G("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[J([kc]),De]})}return t})();function ss(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function ls(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var Lc=class extends Ni{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,e,i){super(Cs(e),Ss(i,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Ii(e)&&(e.nonNullable||e.initialValueIsDefault)&&(ls(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,e={}){D(()=>{this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(n,e={}){this.setValue(n,e)}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new jt(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){ss(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){ss(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){ls(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var jc=t=>t instanceof Lc;var Uc=(()=>{class t extends Lt{callSetDisabledState;get submitted(){return D(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=I(()=>this._submittedReactive());_submittedReactive=N(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,i,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(i)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){this._checkFormPresent(),Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Di(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let i=this.form.get(e.path);return e._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),i}getControl(e){return this.form.get(e.path)}removeControl(e){as(e.control||null,e,!1),Vc(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,i){this.form.get(e.path).setValue(i)}onReset(){this.resetForm()}resetForm(e=void 0,i={}){this.form.reset(e,i),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,Rs(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Mi(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let i=e.control,r=this.form.get(e.path);i!==r&&(as(i||null,e),jc(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let i=this.form.get(e.path);Ds(i,e),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let i=this.form?.get(e.path);i&&Tc(i,e)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Es(this.form,this),this._oldForm&&Di(this._oldForm,this)}_checkFormPresent(){this.form}static \u0275fac=function(i){return new(i||t)(V(qr,10),V(us,10),V(Ns,8))};static \u0275dir=E({type:t,features:[De,oe]})}return t})(),Bc={provide:Lt,useExisting:Gt(()=>Zr)},Zr=(()=>{class t extends Uc{form=null;ngSubmit=new U;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ht(t)))(r||t)}})();static \u0275dir=E({type:t,selectors:[["","formGroup",""]],hostBindings:function(i,r){i&1&&G("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[J([Bc]),De]})}return t})();var As=new b("");var Is=new b("MAT_INPUT_VALUE_ACCESSOR");var Fs=(()=>{class t{isErrorState(e,i){return!!(e&&e.invalid&&(e.touched||i&&i.submitted))}isSignalErrorState(e){if(!e)return!1;let i=e().invalid(),r=e().touched();return i&&r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var Fi=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(n,e,i,r,o){this._defaultMatcher=n,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=o,e?Tn(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let n=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==n&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(n){if(this.formField&&n?.isSignalErrorState)return n.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,i=this.ngControl?this.ngControl.control:null;return n?.isErrorState(i,e)??!1}};var zc=["button","checkbox","file","hidden","image","radio","range","reset","submit"],Hc=new b("MAT_INPUT_CONFIG"),Ti=(()=>{class t{_elementRef=u(Q);_platform=u(yt);ngControl=u(Ri,{optional:!0,self:!0});_autofillMonitor=u(ts);_ngZone=u(X);_formField=u(Ur,{optional:!0});_renderer=u(ae);_uid=u(Re).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=u(Hc,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new P;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=bt(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(Sn.required)??!1}set required(e){this._required=bt(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&ir().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=bt(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>ir().has(e));constructor(){let e=u(Qr,{optional:!0}),i=u(Zr,{optional:!0}),r=u(Fs),o=u(Is,{optional:!0,self:!0}),a=u(As,{optional:!0,self:!0}),l=this._elementRef.nativeElement,s=l.nodeName.toLowerCase();o?Tn(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=l,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(l,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new Fi(r,a||this.ngControl,i,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=s==="select",this._isTextarea=s==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=l.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&Be(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let i=this._elementRef.nativeElement;i.type==="number"?(i.type="text",i.setSelectionRange(0,0),i.type="number"):i.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let i=this._elementRef.nativeElement;this._previousPlaceholder=e,e?i.setAttribute("placeholder",e):i.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){zc.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,i=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&i&&i.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute("aria-describedby",e.join(" ")):i.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let i=e.target;!i.value&&i.selectionStart===0&&i.selectionEnd===0&&(i.setSelectionRange(1,1),i.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(i,r){i&1&&G("focus",function(){return r._focusChanged(!0)})("blur",function(){return r._focusChanged(!1)})("input",function(){return r._onInput()}),i&2&&(kn("id",r.id)("disabled",r.disabled&&!r.disabledInteractive)("required",r.required),ue("name",r.name||null)("readonly",r._getReadonlyAttribute())("aria-disabled",r.disabled&&r.disabledInteractive?"true":null)("aria-invalid",r.empty&&r.required?null:r.errorState)("aria-required",r.required)("id",r.id),B("mat-input-server",r._isServer)("mat-mdc-form-field-textarea-control",r._isInFormField&&r._isTextarea)("mat-mdc-form-field-input-control",r._isInFormField)("mat-mdc-input-disabled-interactive",r.disabledInteractive)("mdc-text-field__input",r._isInFormField)("mat-mdc-native-select-inline",r._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",ee]},exportAs:["matInput"],features:[J([{provide:jr,useExisting:t}]),oe]})}return t})(),Pi=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=se({type:t});static \u0275inj=re({imports:[st,st,ns,$e]})}return t})();var $c=["*"];var qc=new b("MAT_CARD_CONFIG"),Ut=(()=>{class t{appearance;constructor(){let e=u(qc,{optional:!0});this.appearance=e?.appearance||"raised"}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=k({type:t,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(i,r){i&2&&B("mat-mdc-card-outlined",r.appearance==="outlined")("mdc-card--outlined",r.appearance==="outlined")("mat-mdc-card-filled",r.appearance==="filled")("mdc-card--filled",r.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:$c,decls:1,vars:0,template:function(i,r){i&1&&(ze(),q(0))},styles:[`.mat-mdc-card {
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
`],encapsulation:2})}return t})();var Ps=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return t})();var Bt=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=se({type:t});static \u0275inj=re({imports:[$e]})}return t})();function Os(t){let[n,e]=t.split(" ");return[n,parseInt(e,10)]}function Gc(t){return[...t].sort((n,e)=>{let[i,r]=Os(n.unidade),[o,a]=Os(e.unidade);return i.localeCompare(o)||r-a})}var zt=class t{http=u(_t);boletosMes$=this.http.get("data/boletos.json").pipe(F(n=>A(p({},n),{boletos:Gc(n.boletos)})),Le(1));carregar(){return this.boletosMes$}static \u0275fac=function(e){return new(e||t)};static \u0275prov=ye({token:t,factory:t.\u0275fac,providedIn:"root"})};var Zc=(t,n)=>n.documento;function Kc(t,n){if(t&1&&(c(0,"span",3),m(1),d(),c(2,"span",13),m(3),d(),c(4,"span",13),m(5),d()),t&2){let e=n,i=_();f(),le("",e.mes," \u2014 ",e.condominio),f(2),we("Pagador: ",e.pagador),f(2),le("Vencimento: ",i.formatarData(e.vencimento)," \u2022 Banco ",e.banco)}}function Yc(t,n){t&1&&(c(0,"span",3),m(1,"Carregando boletos\u2026"),d())}function Xc(t,n){if(t&1&&(c(0,"div",17),m(1),d()),t&2){let e=_().$implicit,i=_();f(),le("Doc. ",e.documento," \u2022 Venc. ",i.formatarData(n.vencimento))}}function Jc(t,n){if(t&1){let e=Kt();c(0,"mat-card",10)(1,"mat-card-content")(2,"div",14)(3,"span",15),m(4),d(),c(5,"span",16),m(6),d()(),x(7,Xc,2,2,"div",17),c(8,"div",18)(9,"div",19),m(10),d(),c(11,"button",20),G("click",function(){let r=dt(e).$implicit,o=_();return ct(o.copiar(r))}),m(12),d()()()()}if(t&2){let e,i=n.$implicit,r=_();f(4),we("Unidade ",i.unidade),f(2),g(r.formatarMoeda(i.valor)),f(),C((e=r.dados())?7:-1,e),f(3),g(i.linhaDigitavel),f(),B("boleto__copiar--copiado",r.copiadoId()===i.documento),f(),we(" ",r.copiadoId()===i.documento?"Copiado!":"Copiar"," ")}}function eu(t,n){t&1&&(c(0,"p",11),m(1,"Nenhum boleto encontrado para essa busca."),d())}var Oi=class t{boletosService=u(zt);dados=Me(this.boletosService.carregar());busca=N("");copiadoId=N(null);boletosFiltrados=I(()=>{let n=this.dados();if(!n)return[];let e=this.busca().trim().toLowerCase();return e?n.boletos.filter(i=>i.unidade.toLowerCase().includes(e)):n.boletos});totalBoletos=I(()=>this.dados()?.boletos.length??0);totalValor=I(()=>(this.dados()?.boletos??[]).reduce((n,e)=>n+e.valor,0));formatarMoeda(n){return n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}formatarData(n){let[e,i,r]=n.split("-");return`${r}/${i}/${e}`}async copiar(n){let e=n.linhaDigitavel;try{await navigator.clipboard.writeText(e)}catch{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.focus(),i.select(),document.execCommand("copy"),document.body.removeChild(i)}this.copiadoId.set(n.documento),setTimeout(()=>{this.copiadoId()===n.documento&&this.copiadoId.set(null)},1500)}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=k({type:t,selectors:[["app-boletos-page"]],decls:22,vars:4,consts:[["campoBusca",""],[1,"cabecalho"],[1,"cabecalho__conteudo"],[1,"cabecalho__titulo"],[1,"resumo"],[1,"resumo__total"],[1,"conteudo"],["appearance","outline",1,"busca"],["matPrefix",""],["matInput","","placeholder","Ex.: FL 0604",3,"input"],["appearance","outlined",1,"boleto"],[1,"vazio"],[1,"rodape"],[1,"cabecalho__info"],[1,"boleto__topo"],[1,"boleto__unidade"],[1,"boleto__valor"],[1,"boleto__meta"],[1,"boleto__linha-row"],[1,"boleto__linha"],["mat-flat-button","","color","primary",1,"boleto__copiar",3,"click"]],template:function(e,i){if(e&1){let r=Kt();c(0,"mat-toolbar",1)(1,"div",2),x(2,Kc,6,5)(3,Yc,2,0,"span",3),d()(),c(4,"div",4)(5,"span"),m(6),d(),c(7,"span",5),m(8),d()(),c(9,"main",6)(10,"mat-form-field",7)(11,"mat-label"),m(12,"Buscar unidade"),d(),c(13,"mat-icon",8),m(14,"search"),d(),c(15,"input",9,0),G("input",function(){dt(r);let a=He(16);return ct(i.busca.set(a.value))}),d()(),H(17,Jc,13,7,"mat-card",10,Zc,!1,eu,2,0,"p",11),d(),c(20,"footer",12),m(21,'Toque em "Copiar" para copiar a linha digit\xE1vel do boleto.'),d()}if(e&2){let r;f(2),C((r=i.dados())?2:3,r),f(4),we("",i.totalBoletos()," boletos"),f(2),g(i.formatarMoeda(i.totalValor())),f(9),$(i.boletosFiltrados())}},dependencies:[Ge,qe,st,Ot,at,Lr,Pi,Ti,Bt,Ut,Ps,Hn,zn,qn,$n],styles:["[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;width:100%}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85}.resumo[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin:-10px 12px 8px;padding:12px 16px;border-radius:12px;background:var(--%NS%mat-sys-surface-container);font:var(--%NS%mat-sys-body-medium);box-shadow:0 1px 3px #0000001f}.resumo__total[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium);color:var(--%NS%mat-sys-primary)}.conteudo[_ngcontent-%COMP%]{display:block;padding:4px 12px 24px}.busca[_ngcontent-%COMP%]{width:100%;margin-bottom:8px}.boleto[_ngcontent-%COMP%]{margin-bottom:10px}.boleto__topo[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:4px}.boleto__unidade[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);color:var(--%NS%mat-sys-primary)}.boleto__valor[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);white-space:nowrap}.boleto__meta[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);margin-bottom:8px}.boleto__linha-row[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px}.boleto__linha[_ngcontent-%COMP%]{flex:1;min-width:0;background:var(--%NS%mat-sys-surface-container-highest);border-radius:8px;padding:8px 10px;font-family:Courier New,monospace;font-size:.8rem;word-break:break-all}.boleto__copiar[_ngcontent-%COMP%]{align-self:stretch;min-height:40px}.boleto__copiar--copiado[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-tertiary)!important}.vazio[_ngcontent-%COMP%]{text-align:center;color:var(--%NS%mat-sys-on-surface-variant);padding:24px 0}.rodape[_ngcontent-%COMP%]{text-align:center;font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);padding:8px 16px 28px}@media(min-width:600px){.cabecalho__conteudo[_ngcontent-%COMP%], .resumo[_ngcontent-%COMP%], .conteudo[_ngcontent-%COMP%], .rodape[_ngcontent-%COMP%]{max-width:640px;margin-left:auto;margin-right:auto}.resumo[_ngcontent-%COMP%]{margin-top:-14px}.boleto__linha-row[_ngcontent-%COMP%]{flex-direction:row;align-items:stretch}.boleto__copiar[_ngcontent-%COMP%]{flex-shrink:0;align-self:auto}}"]})};var wn=(()=>{class t{_listeners=[];notify(e,i){for(let r of this._listeners)r(e,i)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(i=>e!==i)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var Xr=new b("CdkAccordion"),Vs=(()=>{class t{_stateChanges=new P;_openCloseAllActions=new P;id=u(Re).getId("cdk-accordion-");multi=!1;openAll(){this.multi&&this._openCloseAllActions.next(!0)}closeAll(){this._openCloseAllActions.next(!1)}ngOnChanges(e){this._stateChanges.next(e)}ngOnDestroy(){this._stateChanges.complete(),this._openCloseAllActions.complete()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["cdk-accordion"],["","cdkAccordion",""]],inputs:{multi:[2,"multi","multi",ee]},exportAs:["cdkAccordion"],features:[J([{provide:Xr,useExisting:t}]),oe]})}return t})(),ks=(()=>{class t{accordion=u(Xr,{optional:!0,skipSelf:!0});_changeDetectorRef=u(be);_expansionDispatcher=u(wn);_openCloseAllSubscription=Ee.EMPTY;closed=new U;opened=new U;destroyed=new U;expandedChange=new U;id=u(Re).getId("cdk-accordion-child-");get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let i=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,i)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=N(!1);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,i)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===i&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["cdk-accordion-item"],["","cdkAccordionItem",""]],inputs:{expanded:[2,"expanded","expanded",ee],disabled:[2,"disabled","disabled",ee]},outputs:{closed:"closed",opened:"opened",destroyed:"destroyed",expandedChange:"expandedChange"},exportAs:["cdkAccordionItem"],features:[J([{provide:Xr,useValue:void 0}])]})}return t})(),Ls=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=se({type:t});static \u0275inj=re({})}return t})();var iu=["body"],ru=["bodyWrapper"],ou=[[["mat-expansion-panel-header"]],"*",[["mat-action-row"]]],au=["mat-expansion-panel-header","*","mat-action-row"];function su(t,n){}var lu=[[["mat-panel-title"]],[["mat-panel-description"]],"*"],du=["mat-panel-title","mat-panel-description","*"];function cu(t,n){t&1&&(Je(0,"span",1),uo(),Je(1,"svg",2),Zt(2,"path",3),gt()())}var Jr=new b("MAT_ACCORDION"),js=new b("MAT_EXPANSION_PANEL"),uu=(()=>{class t{_template=u(yo);_expansionPanel=u(js,{optional:!0});static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["ng-template","matExpansionPanelContent",""]]})}return t})(),Us=new b("MAT_EXPANSION_PANEL_DEFAULT_OPTIONS"),eo=(()=>{class t extends ks{_viewContainerRef=u(Vn);_animationsDisabled=Bn();_document=u(ft);_ngZone=u(X);_elementRef=u(Q);_renderer=u(ae);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new U;afterCollapse=new U;_inputChanges=new P;accordion=u(Jr,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=u(Re).getId("mat-expansion-panel-header-");constructor(){super();let e=u(Us,{optional:!0});this._expansionDispatcher=u(wn),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?"expanded":"collapsed"}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(Xe(null),W(()=>this.expanded&&!this._portal),Ve(1)).subscribe(()=>{this._portal=new Bo(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,i=this._body.nativeElement;return e===i||i.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:i})=>{e===this._bodyWrapper?.nativeElement&&i==="grid-template-rows"&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this._transitionEndListener),e.classList.add("mat-expansion-panel-animations-enabled")},200)})}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=k({type:t,selectors:[["mat-expansion-panel"]],contentQueries:function(i,r,o){if(i&1&&et(o,uu,5),i&2){let a;L(a=j())&&(r._lazyContent=a.first)}},viewQuery:function(i,r){if(i&1&&Yt(iu,5)(ru,5),i&2){let o;L(o=j())&&(r._body=o.first),L(o=j())&&(r._bodyWrapper=o.first)}},hostAttrs:[1,"mat-expansion-panel"],hostVars:4,hostBindings:function(i,r){i&2&&B("mat-expanded",r.expanded)("mat-expansion-panel-spacing",r._hasSpacing())},inputs:{hideToggle:[2,"hideToggle","hideToggle",ee],togglePosition:"togglePosition"},outputs:{afterExpand:"afterExpand",afterCollapse:"afterCollapse"},exportAs:["matExpansionPanel"],features:[J([{provide:Jr,useValue:void 0},{provide:js,useExisting:t}]),De,oe],ngContentSelectors:au,decls:9,vars:4,consts:[["bodyWrapper",""],["body",""],[1,"mat-expansion-panel-content-wrapper"],["role","region",1,"mat-expansion-panel-content",3,"id"],[1,"mat-expansion-panel-body"],[3,"cdkPortalOutlet"]],template:function(i,r){i&1&&(ze(ou),q(0),c(1,"div",2,0)(3,"div",3,1)(5,"div",4),q(6,1),pt(7,su,0,0,"ng-template",5),d(),q(8,2),d()()),i&2&&(f(),ue("inert",r.expanded?null:""),f(2),fe("id",r.id),ue("aria-labelledby",r._headerId),f(4),fe("cdkPortalOutlet",r._portal))},dependencies:[zo],styles:[`.mat-expansion-panel {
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
`],encapsulation:2})}return t})();var to=(()=>{class t{panel=u(eo,{host:!0});_element=u(Q);_focusMonitor=u(Vo);_changeDetectorRef=u(be);_parentChangeSubscription=Ee.EMPTY;constructor(){u(Un).load(Uo);let e=this.panel,i=u(Us,{optional:!0}),r=u(new Ln("tabindex"),{optional:!0}),o=e.accordion?e.accordion._stateChanges.pipe(W(a=>!!(a.hideToggle||a.togglePosition))):Y;this.tabIndex=parseInt(r||"")||0,this._parentChangeSubscription=Rn(e.opened,e.closed,o,e._inputChanges.pipe(W(a=>!!(a.hideToggle||a.disabled||a.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(W(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,"program")),i&&(this.expandedHeight=i.expandedHeight,this.collapsedHeight=i.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:Lo(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,i){e?this._focusMonitor.focusVia(this._element,e,i):this._element.nativeElement.focus(i)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=k({type:t,selectors:[["mat-expansion-panel-header"]],hostAttrs:["role","button",1,"mat-expansion-panel-header","mat-focus-indicator"],hostVars:13,hostBindings:function(i,r){i&1&&G("click",function(){return r._toggle()})("keydown",function(a){return r._keydown(a)}),i&2&&(ue("id",r.panel._headerId)("tabindex",r.disabled?-1:r.tabIndex)("aria-controls",r._getPanelId())("aria-expanded",r._isExpanded())("aria-disabled",r.panel.disabled),vt("height",r._getHeaderHeight()),B("mat-expanded",r._isExpanded())("mat-expansion-toggle-indicator-after",r._getTogglePosition()==="after")("mat-expansion-toggle-indicator-before",r._getTogglePosition()==="before"))},inputs:{expandedHeight:"expandedHeight",collapsedHeight:"collapsedHeight",tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:Do(e)]},ngContentSelectors:du,decls:5,vars:3,consts:[[1,"mat-content"],[1,"mat-expansion-indicator"],["xmlns","http://www.w3.org/2000/svg","viewBox","0 -960 960 960","aria-hidden","true","focusable","false"],["d","M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"]],template:function(i,r){i&1&&(ze(lu),Je(0,"span",0),q(1),q(2,1),q(3,2),gt(),x(4,cu,3,0,"span",1)),i&2&&(B("mat-content-hide-toggle",!r._showToggle()),f(4),C(r._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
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
`],encapsulation:2})}return t})(),Bs=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["mat-panel-description"]],hostAttrs:[1,"mat-expansion-panel-header-description"]})}return t})(),zs=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=E({type:t,selectors:[["mat-panel-title"]],hostAttrs:[1,"mat-expansion-panel-header-title"]})}return t})(),Hs=(()=>{class t extends Vs{_keyManager;_ownHeaders=new vo;_headers;hideToggle=!1;displayMode="default";togglePosition="after";ngAfterContentInit(){this._headers.changes.pipe(Xe(this._headers)).subscribe(e=>{this._ownHeaders.reset(e.filter(i=>i.panel.accordion===this)),this._ownHeaders.notifyOnChanges()}),this._keyManager=new jo(this._ownHeaders).withWrap().withHomeAndEnd()}_handleHeaderKeydown(e){this._keyManager.onKeydown(e)}_handleHeaderFocus(e){this._keyManager.updateActiveItem(e)}ngOnDestroy(){super.ngOnDestroy(),this._keyManager?.destroy(),this._ownHeaders.destroy()}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ht(t)))(r||t)}})();static \u0275dir=E({type:t,selectors:[["mat-accordion"]],contentQueries:function(i,r,o){if(i&1&&et(o,to,5),i&2){let a;L(a=j())&&(r._headers=a)}},hostAttrs:[1,"mat-accordion"],hostVars:2,hostBindings:function(i,r){i&2&&B("mat-accordion-multi",r.multi)},inputs:{hideToggle:[2,"hideToggle","hideToggle",ee],displayMode:"displayMode",togglePosition:"togglePosition"},exportAs:["matAccordion"],features:[J([{provide:Jr,useExisting:t}]),De]})}return t})(),$s=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=se({type:t});static \u0275inj=re({imports:[Ls,Ho,$e]})}return t})();var Ht=class t{http=u(_t);extrato$=this.http.get("data/extrato-financeiro.json").pipe(Le(1));carregar(){return this.extrato$}static \u0275fac=function(e){return new(e||t)};static \u0275prov=ye({token:t,factory:t.\u0275fac,providedIn:"root"})};var mu=(t,n)=>n.pagador,hu=(t,n)=>n.unidade,pu=(t,n)=>n.destinatario,ki=(t,n)=>n.data+n.valor+n.tipoLancamento,gu=(t,n)=>n.documento+n.data,vu=(t,n)=>n.descricao+n.data,_u=(t,n)=>n.tipo,yu=(t,n)=>n.data+n.descricao;function bu(t,n){if(t&1&&(c(0,"span",3),m(1),d()),t&2){let e=n;f(),le("Per\xEDodo: ",e.d.periodoInicio," a ",e.d.periodoFim)}}function xu(t,n){t&1&&(c(0,"span",3),m(1,"Carregando extrato\u2026"),d())}function Cu(t,n){if(t&1&&(c(0,"span",20),m(1),d()),t&2){let e=_().$implicit;f(),g(e.tipoLancamento)}}function Su(t,n){if(t&1&&(c(0,"div",19)(1,"span",15),m(2),d(),c(3,"span",17),m(4),d(),x(5,Cu,2,1,"span",20),d()),t&2){let e=n.$implicit,i=_(3);f(2),g(e.data),f(2),g(i.brl(e.valor)),f(),C(e.tipoLancamento?5:-1)}}function wu(t,n){if(t&1&&(c(0,"div",12)(1,"div",14)(2,"span",15),m(3),d(),c(4,"span",16),m(5),d(),c(6,"span",17),m(7),d()(),c(8,"div",18),H(9,Su,6,3,"div",19,ki),d()()),t&2){let e=n.$implicit,i=_(2);f(3),g(e.pagador),f(2),we("",e.qtd,"x"),f(2),g(i.brl(e.total)),f(2),$(e.transacoes)}}function Mu(t,n){if(t&1&&(c(0,"span",20),m(1),d()),t&2){let e=_().$implicit;f(),g(e.tipoLancamento)}}function Nu(t,n){if(t&1&&(c(0,"div",13)(1,"span",15),m(2),d(),c(3,"span",16),m(4),d(),c(5,"span",17),m(6),d(),x(7,Mu,2,1,"span",20),d()),t&2){let e=n.$implicit,i=_(2);f(2),g(e.unidade),f(2),g(e.data),f(2),g(i.brl(e.valor)),f(),C(e.tipoLancamento?7:-1)}}function Eu(t,n){if(t&1&&(c(0,"span",20),m(1),d()),t&2){let e=_().$implicit;f(),g(e.tipoLancamento)}}function Du(t,n){if(t&1&&(c(0,"div",13)(1,"span",15),m(2),d(),c(3,"span",16),m(4),d(),c(5,"span",17),m(6),d(),x(7,Eu,2,1,"span",20),d()),t&2){let e=n.$implicit,i=_(3);f(2),g(e.descricao),f(2),g(e.data),f(2),g(i.brl(e.valor)),f(),C(e.tipoLancamento?7:-1)}}function Ru(t,n){if(t&1&&(c(0,"mat-expansion-panel")(1,"mat-expansion-panel-header")(2,"mat-panel-title"),m(3,"Outros pagamentos"),d(),c(4,"mat-panel-description"),m(5),d()(),H(6,Du,8,4,"div",13,vu),d()),t&2){let e=_(),i=_();f(5),le("",e.d.outrosPagamentos.length," \xB7 ",i.brl(e.totais.outros)),f(),$(e.d.outrosPagamentos)}}function Au(t,n){if(t&1&&(c(0,"span",20),m(1),d()),t&2){let e=_().$implicit;f(),g(e.tipoLancamento)}}function Iu(t,n){if(t&1&&(c(0,"div",19)(1,"span",15),m(2),d(),c(3,"span",17),m(4),d(),x(5,Au,2,1,"span",20),d()),t&2){let e=n.$implicit,i=_(3);f(2),g(e.data),f(2),g(i.brl(e.valor)),f(),C(e.tipoLancamento?5:-1)}}function Fu(t,n){if(t&1&&(c(0,"div",12)(1,"div",14)(2,"span",15),m(3),d(),c(4,"span",16),m(5),d(),c(6,"span",17),m(7),d()(),c(8,"div",18),H(9,Iu,6,3,"div",19,ki),d()()),t&2){let e=n.$implicit,i=_(2);f(3),g(e.destinatario),f(2),we("",e.qtd,"x"),f(2),g(i.brl(e.total)),f(2),$(e.transacoes)}}function Tu(t,n){if(t&1&&(c(0,"span",20),m(1),d()),t&2){let e=_().$implicit;f(),g(e.tipoLancamento)}}function Pu(t,n){if(t&1&&(c(0,"div",19)(1,"span",15),m(2),d(),c(3,"span",17),m(4),d(),x(5,Tu,2,1,"span",20),d()),t&2){let e=n.$implicit,i=_(2);f(2),g(e.data),f(2),g(i.brl(e.valor)),f(),C(e.tipoLancamento?5:-1)}}function Ou(t,n){if(t&1&&(c(0,"span",20),m(1),d()),t&2){let e=_().$implicit;f(),g(e.tipoLancamento)}}function Vu(t,n){if(t&1&&(c(0,"div",19)(1,"span",15),m(2),d(),c(3,"span",17),m(4),d(),x(5,Ou,2,1,"span",20),d()),t&2){let e=n.$implicit,i=_(2);f(2),g(e.data),f(2),g(i.brl(e.valor)),f(),C(e.tipoLancamento?5:-1)}}function ku(t,n){if(t&1&&(c(0,"div",13)(1,"span",15),m(2),d(),c(3,"span",16),m(4),d(),c(5,"span",17),m(6),d()()),t&2){let e=n.$implicit,i=_(2);f(2),le("Consulta Serasa (",e.tipo," ",e.documento,")"),f(2),g(e.data),f(2),g(i.brl(e.valor))}}function Lu(t,n){if(t&1&&(c(0,"div",13)(1,"span",15),m(2),d(),c(3,"span",16),m(4),d(),c(5,"span",17),m(6),d()()),t&2){let e=n.$implicit,i=_(3);f(2),g(e.tipo),f(2),we("",e.qtd,"x"),f(2),g(i.brl(e.total))}}function ju(t,n){if(t&1&&(c(0,"mat-expansion-panel")(1,"mat-expansion-panel-header")(2,"mat-panel-title"),m(3,"Outros tipos de transa\xE7\xE3o"),d(),c(4,"mat-panel-description"),m(5),d()(),H(6,Lu,7,3,"div",13,_u),d()),t&2){let e=_();f(5),g(e.d.outrosTipos.length),f(),$(e.d.outrosTipos)}}function Uu(t,n){if(t&1&&(c(0,"div",13)(1,"span",15),m(2),d(),c(3,"span",16),m(4),d(),c(5,"span",17),m(6),d()()),t&2){let e=n.$implicit,i=_(3);f(2),g(e.descricao),f(2),g(e.data),f(2),g(i.brl(e.valor))}}function Bu(t,n){if(t&1&&(c(0,"mat-expansion-panel")(1,"mat-expansion-panel-header")(2,"mat-panel-title"),m(3,"\u26A0\uFE0F Transa\xE7\xF5es estornadas"),d(),c(4,"mat-panel-description"),m(5),d()(),H(6,Uu,7,3,"div",13,yu),d()),t&2){let e=_();f(5),g(e.d.estornadas.length),f(),$(e.d.estornadas)}}function zu(t,n){if(t&1&&(c(0,"main",4)(1,"section",5)(2,"mat-card",6)(3,"span",7),m(4,"Saldo inicial"),d(),c(5,"span",8),m(6),d()(),c(7,"mat-card",6)(8,"span",7),m(9,"Saldo final"),d(),c(10,"span",8),m(11),d()(),c(12,"mat-card",6)(13,"span",7),m(14,"Varia\xE7\xE3o"),d(),c(15,"span",8),m(16),d()(),c(17,"mat-card",9)(18,"span",7),m(19,"Entradas"),d(),c(20,"span",8),m(21),d()(),c(22,"mat-card",10)(23,"span",7),m(24,"Sa\xEDdas"),d(),c(25,"span",8),m(26),d()(),c(27,"mat-card",6)(28,"span",7),m(29,"Transa\xE7\xF5es"),d(),c(30,"span",8),m(31),d()()(),c(32,"mat-accordion",11)(33,"mat-expansion-panel")(34,"mat-expansion-panel-header")(35,"mat-panel-title"),m(36,"Cobran\xE7as recebidas"),d(),c(37,"mat-panel-description"),m(38),d()(),H(39,wu,11,3,"div",12,mu),d(),c(41,"mat-expansion-panel")(42,"mat-expansion-panel-header")(43,"mat-panel-title"),m(44,"Condom\xEDnio por unidade"),d(),c(45,"mat-panel-description"),m(46),d()(),H(47,Nu,8,4,"div",13,hu),d(),x(49,Ru,8,2,"mat-expansion-panel"),c(50,"mat-expansion-panel")(51,"mat-expansion-panel-header")(52,"mat-panel-title"),m(53,"Pix enviados"),d(),c(54,"mat-panel-description"),m(55),d()(),H(56,Fu,11,3,"div",12,pu),d(),c(58,"mat-expansion-panel")(59,"mat-expansion-panel-header")(60,"mat-panel-title"),m(61,"Taxas da plataforma"),d(),c(62,"mat-panel-description"),m(63),d()(),c(64,"div",12)(65,"div",14)(66,"span",15),m(67,"Taxas de boleto/cart\xE3o/Pix"),d(),c(68,"span",16),m(69),d(),c(70,"span",17),m(71),d()(),c(72,"div",18),H(73,Pu,6,3,"div",19,ki),d()(),c(75,"div",12)(76,"div",14)(77,"span",15),m(78,"Mensalidade do plano Asaas"),d(),c(79,"span",16),m(80),d(),c(81,"span",17),m(82),d()(),c(83,"div",18),H(84,Vu,6,3,"div",19,ki),d()(),H(86,ku,7,4,"div",13,gu),d(),x(88,ju,8,1,"mat-expansion-panel"),x(89,Bu,8,1,"mat-expansion-panel"),d()()),t&2){let e=n,i=_();f(6),g(i.brl(e.d.saldoInicial)),f(5),g(i.brl(e.d.saldoFinal)),f(),B("stat--negativo",e.d.variacao<0)("stat--positivo",e.d.variacao>=0),f(4),g(i.brl(e.d.variacao)),f(5),g(i.brl(e.d.totalCredito)),f(5),g(i.brl(e.d.totalDebito)),f(5),g(e.d.qtdTransacoes),f(),fe("multi",!1),f(6),le("",e.d.cobrancas.length," pagadores \xB7 ",i.brl(e.totais.cobrancas)),f(),$(e.d.cobrancas),f(7),le("",e.d.condominioUnidades.length," unidades \xB7 ",i.brl(e.totais.condominio)),f(),$(e.d.condominioUnidades),f(2),C(e.d.outrosPagamentos.length?49:-1),f(6),le("",e.d.pixSaidas.length," destinat\xE1rios \xB7 ",i.brl(e.totais.pix)),f(),$(e.d.pixSaidas),f(7),g(i.brl(e.totais.taxas)),f(6),we("",e.d.taxas.boleto.qtd,"x"),f(2),g(i.brl(e.d.taxas.boleto.total)),f(2),$(e.d.taxas.boleto.transacoes),f(7),we("",e.d.taxas.asaas.qtd,"x"),f(2),g(i.brl(e.d.taxas.asaas.total)),f(2),$(e.d.taxas.asaas.transacoes),f(2),$(e.d.taxas.serasa),f(2),C(e.d.outrosTipos.length?88:-1),f(),C(e.d.estornadas.length?89:-1)}}var Li=class t{extratoService=u(Ht);dados=Me(this.extratoService.carregar());vista=I(()=>{let n=this.dados();return n?{d:n,totais:{cobrancas:n.cobrancas.reduce((e,i)=>e+i.total,0),condominio:n.condominioUnidades.reduce((e,i)=>e+i.valor,0),outros:n.outrosPagamentos.reduce((e,i)=>e+i.valor,0),pix:n.pixSaidas.reduce((e,i)=>e+i.total,0),taxas:n.taxas.boleto.total+n.taxas.asaas.total+n.taxas.serasa.reduce((e,i)=>e+i.valor,0)}}:null});brl(n){return n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=k({type:t,selectors:[["app-dashboard-page"]],decls:7,vars:2,consts:[[1,"cabecalho"],[1,"cabecalho__conteudo"],[1,"cabecalho__titulo"],[1,"cabecalho__info"],[1,"conteudo"],[1,"resumo-grid"],["appearance","outlined",1,"stat"],[1,"stat__label"],[1,"stat__valor"],["appearance","outlined",1,"stat","stat--positivo"],["appearance","outlined",1,"stat","stat--negativo"],[1,"secoes",3,"multi"],[1,"grupo"],[1,"linha"],[1,"linha","linha--grupo"],[1,"linha__nome"],[1,"linha__meta"],[1,"linha__valor"],[1,"sub-lista"],[1,"linha","linha--sub"],[1,"linha__tipo"]],template:function(e,i){if(e&1&&(c(0,"mat-toolbar",0)(1,"div",1)(2,"span",2),m(3,"Financeiro"),d(),x(4,bu,2,2,"span",3)(5,xu,2,0,"span",3),d()(),x(6,zu,90,25,"main",4)),e&2){let r,o;f(4),C((r=i.vista())?4:5,r),f(2),C((o=i.vista())?6:-1,o)}},dependencies:[Ge,qe,Bt,Ut,$s,Hs,eo,to,zs,Bs],styles:["[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;width:100%}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85}.conteudo[_ngcontent-%COMP%]{padding:12px 12px 24px}.resumo-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px}.stat[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;padding:10px 12px!important}.stat__label[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.stat__valor[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.stat--positivo[_ngcontent-%COMP%]   .stat__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-tertiary)}.stat--negativo[_ngcontent-%COMP%]   .stat__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.secoes[_ngcontent-%COMP%]{display:block}.linha[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 10px;padding:8px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant);font:var(--%NS%mat-sys-body-medium)}.linha[_ngcontent-%COMP%]:last-child{border-bottom:none}.linha__nome[_ngcontent-%COMP%]{flex:1;min-width:0;overflow-wrap:anywhere}.linha__meta[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);white-space:nowrap}.linha__valor[_ngcontent-%COMP%]{font-weight:600;white-space:nowrap}.linha__tipo[_ngcontent-%COMP%]{flex:1 1 100%;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);overflow-wrap:anywhere}.grupo[_ngcontent-%COMP%]{border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.grupo[_ngcontent-%COMP%]:last-child{border-bottom:none}.grupo[_ngcontent-%COMP%]   .linha--grupo[_ngcontent-%COMP%]{border-bottom:none}.sub-lista[_ngcontent-%COMP%]{padding:0 0 8px 12px;margin-left:2px;border-left:2px solid var(--%NS%mat-sys-outline-variant)}.linha--sub[_ngcontent-%COMP%]{border-bottom:none;padding:4px 0;font:var(--%NS%mat-sys-body-small)}.linha--sub[_ngcontent-%COMP%]   .linha__valor[_ngcontent-%COMP%]{font-weight:500}@media(min-width:600px){.conteudo[_ngcontent-%COMP%]{max-width:640px;margin-left:auto;margin-right:auto}.resumo-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}}"]})};var Hu=(t,n)=>n.titulo,$u=(t,n)=>n.categoria,qu=(t,n)=>n.rotulo;function Gu(t,n){if(t&1&&(c(0,"span",3),m(1),d()),t&2){let e=n;f(),le("",e.boletosMes.mes," \xB7 ",e.boletosMes.condominio)}}function Wu(t,n){t&1&&(c(0,"span",3),m(1,"Carregando dados\u2026"),d())}function Qu(t,n){if(t&1&&(c(0,"li",18),me(1,"span",19),c(2,"span",20),m(3),d(),c(4,"span",21),m(5),d()()),t&2){let e=n.$implicit,i=_(3);f(),vt("background",e.cor),f(2),g(e.categoria),f(2),le("",i.brl(e.valor)," \xB7 ",i.arredondar(e.percentual),"%")}}function Zu(t,n){if(t&1&&(c(0,"div",14),me(1,"div",16),c(2,"ul",17),H(3,Qu,6,5,"li",18,$u),d()()),t&2){let e=_(),i=_();f(),vt("background",i.roscaGradiente(e.resumoSaidas)),f(2),$(e.resumoSaidas)}}function Ku(t,n){t&1&&(c(0,"p",15),m(1,"Nenhuma sa\xEDda registrada neste per\xEDodo."),d())}function Yu(t,n){if(t&1&&(c(0,"div",23)(1,"div",24)(2,"span",25),m(3),d(),c(4,"span",26),m(5),d()(),c(6,"div",27),me(7,"div",28),d()()),t&2){let e=n.$implicit,i=_(2).$implicit,r=_(2);f(3),g(e.rotulo),f(2),g(r.brl(e.valor)),f(2),vt("width",r.percentual(e.valor,i.maiorValor),"%")}}function Xu(t,n){if(t&1&&(c(0,"div",22),H(1,Yu,8,4,"div",23,qu),d()),t&2){let e=_().$implicit;f(),$(e.itens)}}function Ju(t,n){if(t&1&&(c(0,"p",15),m(1),d()),t&2){let e=_().$implicit;f(),g(e.mensagemVazia)}}function ef(t,n){if(t&1&&(c(0,"mat-card",11)(1,"h2",12),m(2),d(),c(3,"p",13),m(4),d(),x(5,Xu,3,0,"div",22)(6,Ju,2,1,"p",15),d()),t&2){let e=n.$implicit;f(2),g(e.titulo),f(2),g(e.descricao),f(),C(e.itens.length?5:6)}}function tf(t,n){if(t&1&&(c(0,"main",4)(1,"section",6)(2,"mat-card",7)(3,"span",8),m(4,"Boletos do m\xEAs"),d(),c(5,"span",9),m(6),d()(),c(7,"mat-card",7)(8,"span",8),m(9,"Valor total de boletos"),d(),c(10,"span",9),m(11),d()(),c(12,"mat-card",10)(13,"span",8),m(14,"Total recebido no per\xEDodo"),d(),c(15,"span",9),m(16),d()(),c(17,"mat-card",7)(18,"span",8),m(19,"Taxas da plataforma"),d(),c(20,"span",9),m(21),d()()(),c(22,"mat-card",11)(23,"h2",12),m(24,"Para onde foi o dinheiro"),d(),c(25,"p",13),m(26,"Como as sa\xEDdas do condom\xEDnio se dividem neste per\xEDodo."),d(),x(27,Zu,5,2,"div",14)(28,Ku,2,0,"p",15),d(),H(29,ef,7,3,"mat-card",11,Hu),d()),t&2){let e=n,i=_();f(6),g(e.kpis.qtdBoletos),f(5),g(i.brl(e.kpis.valorBoletos)),f(5),g(i.brl(e.kpis.totalRecebido)),f(5),g(i.brl(e.kpis.totalTaxas)),f(6),C(e.resumoSaidas.length?27:28),f(2),$(e.blocosBarras)}}function nf(t,n){t&1&&(c(0,"main",5)(1,"p"),m(2,"Carregando dados\u2026"),d()())}var ji={pix:"light-dark(#005cbb, #abc7ff)",repasses:"light-dark(#006d3c, #6dddaa)",outros:"light-dark(#8a5300, #f0bd6c)",taxas:"var(--mat-sys-error)"},Ui=class t{extratoService=u(Ht);boletosService=u(zt);extrato=Me(this.extratoService.carregar());boletosMes=Me(this.boletosService.carregar());vista=I(()=>{let n=this.extrato(),e=this.boletosMes();if(!n||!e)return null;let i={qtdBoletos:e.boletos.length,valorBoletos:e.boletos.reduce((h,v)=>h+v.valor,0),totalRecebido:n.totalCredito,totalTaxas:n.taxas.boleto.total+n.taxas.asaas.total+n.taxas.serasa.reduce((h,v)=>h+v.valor,0)},r=of(n),o=rf(n.condominioUnidades),a=af(n),l=[{titulo:"Pix enviados por destinat\xE1rio",descricao:"Para quem foram os Pix enviados pelo condom\xEDnio neste per\xEDodo.",itens:r,maiorValor:r[0]?.valor??0,mensagemVazia:"Nenhum Pix enviado neste per\xEDodo."},{titulo:"Repasses por unidade",descricao:"Quanto foi repassado para cada unidade neste per\xEDodo.",itens:o,maiorValor:o[0]?.valor??0,mensagemVazia:"Nenhum repasse por unidade registrado neste per\xEDodo."},{titulo:"Cobran\xE7as recebidas por pagador",descricao:"Quanto cada pagador pagou ao condom\xEDnio neste per\xEDodo.",itens:a,maiorValor:a[0]?.valor??0,mensagemVazia:"Nenhuma cobran\xE7a recebida neste per\xEDodo."}],s=sf(n,i.totalTaxas);return{boletosMes:e,extrato:n,kpis:i,blocosBarras:l,resumoSaidas:s}});brl(n){return n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}percentual(n,e){return e>0?n/e*100:0}arredondar(n){return Math.round(n)}roscaGradiente(n){return n.length?`conic-gradient(${n.map(i=>`${i.cor} ${i.inicio}% ${i.fim}%`).join(", ")})`:"none"}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=k({type:t,selectors:[["app-dashboard-overview-page"]],decls:8,vars:2,consts:[[1,"cabecalho"],[1,"cabecalho__conteudo"],[1,"cabecalho__titulo"],[1,"cabecalho__info"],[1,"conteudo"],[1,"conteudo","conteudo--carregando"],[1,"kpis-grid"],["appearance","outlined",1,"kpi"],[1,"kpi__label"],[1,"kpi__valor"],["appearance","outlined",1,"kpi","kpi--positivo"],["appearance","outlined",1,"bloco-grafico"],[1,"bloco-grafico__titulo"],[1,"bloco-grafico__descricao"],[1,"rosca-container"],[1,"bloco-grafico__vazio"],[1,"rosca"],[1,"rosca-legenda"],[1,"rosca-legenda__item"],[1,"rosca-legenda__cor"],[1,"rosca-legenda__nome"],[1,"rosca-legenda__valor"],[1,"grafico__barras"],[1,"barra"],[1,"barra__cabecalho"],[1,"barra__rotulo"],[1,"barra__valor"],[1,"barra__trilha"],[1,"barra__preenchimento"]],template:function(e,i){if(e&1&&(c(0,"mat-toolbar",0)(1,"div",1)(2,"span",2),m(3,"Dashboard"),d(),x(4,Gu,2,2,"span",3)(5,Wu,2,0,"span",3),d()(),x(6,tf,31,5,"main",4)(7,nf,3,0,"main",5)),e&2){let r,o;f(4),C((r=i.vista())?4:5,r),f(2),C((o=i.vista())?6:7,o)}},dependencies:[Ge,qe,Bt,Ut],styles:["[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;width:100%}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85}.conteudo[_ngcontent-%COMP%]{padding:12px 12px 24px}.conteudo--carregando[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;min-height:40vh;color:var(--%NS%mat-sys-on-surface-variant)}.kpis-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:20px}.kpi[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px;padding:14px 12px!important}.kpi__label[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.kpi__valor[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-headline-small);line-height:1.1;overflow-wrap:anywhere}.kpi--positivo[_ngcontent-%COMP%]   .kpi__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-tertiary)}.bloco-grafico[_ngcontent-%COMP%]{display:block;padding:16px!important;margin-bottom:16px}.bloco-grafico__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium);margin:0 0 4px}.bloco-grafico__descricao[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);margin:0 0 16px}.bloco-grafico__vazio[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium);margin:0}.grafico__barras[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:14px}.rosca-container[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:20px}.rosca[_ngcontent-%COMP%]{width:160px;height:160px;border-radius:50%;flex-shrink:0}.rosca-legenda[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;width:100%;display:flex;flex-direction:column;gap:10px}.rosca-legenda__item[_ngcontent-%COMP%]{display:flex;align-items:baseline;gap:8px;font:var(--%NS%mat-sys-body-medium)}.rosca-legenda__cor[_ngcontent-%COMP%]{width:12px;height:12px;border-radius:3px;flex-shrink:0;align-self:center}.rosca-legenda__nome[_ngcontent-%COMP%]{flex:1;min-width:0;overflow-wrap:anywhere}.rosca-legenda__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);white-space:nowrap}.barra[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px}.barra__cabecalho[_ngcontent-%COMP%]{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font:var(--%NS%mat-sys-body-medium)}.barra__rotulo[_ngcontent-%COMP%]{overflow-wrap:anywhere}.barra__valor[_ngcontent-%COMP%]{font-weight:600;white-space:nowrap}.barra__trilha[_ngcontent-%COMP%]{height:10px;border-radius:6px;background:var(--%NS%mat-sys-surface-container-high);overflow:hidden}.barra__preenchimento[_ngcontent-%COMP%]{height:100%;border-radius:6px;background:var(--%NS%mat-sys-primary)}@media(min-width:600px){.conteudo[_ngcontent-%COMP%]{max-width:640px;margin-left:auto;margin-right:auto}.kpis-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(4,1fr)}.rosca-container[_ngcontent-%COMP%]{flex-direction:row;align-items:center}.rosca[_ngcontent-%COMP%]{width:180px;height:180px}}"]})};function rf(t){let n=new Map;for(let e of t)n.set(e.unidade,(n.get(e.unidade)??0)+Math.abs(e.valor));return[...n.entries()].map(([e,i])=>({rotulo:e,valor:i})).sort((e,i)=>i.valor-e.valor)}function of(t){return t.pixSaidas.map(n=>({rotulo:n.destinatario,valor:Math.abs(n.total)})).sort((n,e)=>e.valor-n.valor)}function af(t){return t.cobrancas.map(n=>({rotulo:n.pagador,valor:n.total})).sort((n,e)=>e.valor-n.valor)}function sf(t,n){let e=t.pixSaidas.reduce((s,h)=>s+Math.abs(h.total),0),i=t.condominioUnidades.reduce((s,h)=>s+Math.abs(h.valor),0),r=t.outrosPagamentos.reduce((s,h)=>s+Math.abs(h.valor),0),o=[{categoria:"Pix enviados",valor:e,cor:ji.pix},{categoria:"Repasses de condom\xEDnio",valor:i,cor:ji.repasses},{categoria:"Outros pagamentos",valor:r,cor:ji.outros},{categoria:"Taxas da plataforma",valor:Math.abs(n),cor:ji.taxas}].filter(s=>s.valor>0),a=o.reduce((s,h)=>s+h.valor,0),l=0;return o.map(s=>{let h=a>0?s.valor/a*100:0,v=l;return l+=h,A(p({},s),{percentual:h,inicio:v,fim:l})})}var qs="pqt-acesso-token",$t=class t{http=u(_t);acesso$=this.http.get(`data/acesso.json?t=${Date.now()}`).pipe(Le(1));carregar(){return this.acesso$}sessaoValida(n){let e=this.tokenGuardado();return!e||e!==n.token?!1:new Date<new Date(n.expiraEm)}registrarLogin(n){try{localStorage.setItem(qs,n)}catch{}}tokenGuardado(){try{return localStorage.getItem(qs)}catch{return null}}static \u0275fac=function(e){return new(e||t)};static \u0275prov=ye({token:t,factory:t.\u0275fac,providedIn:"root"})};function lf(t,n){t&1&&(c(0,"span",5),m(1),d()),t&2&&(f(),g(n))}function df(t,n){t&1&&(c(0,"span"),m(1,"Digite o token de acesso que voc\xEA recebeu para continuar."),d())}function cf(t,n){t&1&&(c(0,"p",8),m(1),d()),t&2&&(f(),g(n))}var Bi=class t{acessoService=u($t);router=u(ve);dados=Me(this.acessoService.carregar());erro=N(null);mensagemInicial=I(()=>{if(!this.acessoService.tokenGuardado())return null;let e=this.dados();return e?this.acessoService.sessaoValida(e)?null:"Seu token de acesso expirou. Solicite um novo token.":null});entrar(n){let e=this.dados();if(!e){this.erro.set("N\xE3o foi poss\xEDvel carregar as informa\xE7\xF5es de acesso. Tente novamente em instantes.");return}let i=n.trim();if(i!==e.token){this.erro.set("Token incorreto.");return}if(new Date>=new Date(e.expiraEm)){this.erro.set("Este token expirou. Solicite um novo token.");return}this.acessoService.registrarLogin(i),this.erro.set(null),this.router.navigateByUrl("/")}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=k({type:t,selectors:[["app-login-page"]],decls:15,vars:2,consts:[["campoToken",""],[1,"cabecalho"],[1,"cabecalho__titulo"],[1,"conteudo"],[1,"instrucao"],[1,"instrucao--aviso"],["appearance","outline",1,"campo-token"],["matInput","","autocomplete","off","autocapitalize","off","autocorrect","off","spellcheck","false",3,"keyup.enter"],[1,"erro"],["mat-flat-button","","color","primary",1,"botao-entrar",3,"click"]],template:function(e,i){if(e&1){let r=Kt();c(0,"mat-toolbar",1)(1,"span",2),m(2,"Acesso"),d()(),c(3,"main",3)(4,"p",4),x(5,lf,2,1,"span",5)(6,df,2,0,"span"),d(),c(7,"mat-form-field",6)(8,"mat-label"),m(9,"Token de acesso"),d(),c(10,"input",7,0),G("keyup.enter",function(){dt(r);let a=He(11);return ct(i.entrar(a.value))}),d()(),x(12,cf,2,1,"p",8),c(13,"button",9),G("click",function(){dt(r);let a=He(11);return ct(i.entrar(a.value))}),m(14," Entrar "),d()()}if(e&2){let r,o;f(5),C((r=i.mensagemInicial())?5:6,r),f(7),C((o=i.erro())?12:-1,o)}},dependencies:[Ge,qe,st,Ot,at,Pi,Ti,Hn,zn],styles:["[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;padding:24px 16px;max-width:400px;margin:0 auto}.instrucao[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-medium);margin:0}.instrucao--aviso[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.campo-token[_ngcontent-%COMP%]{width:100%}.erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error);font:var(--%NS%mat-sys-body-small);margin:-4px 0 0}.botao-entrar[_ngcontent-%COMP%]{align-self:stretch;min-height:44px}"]})};var Mn=()=>{let t=u($t),n=u(ve);return t.carregar().pipe(F(e=>t.sessaoValida(e)?!0:n.createUrlTree(["/login"])),lt(()=>S(n.createUrlTree(["/login"]))))};var Gs=[{path:"login",component:Bi},{path:"",redirectTo:"boletos",pathMatch:"full"},{path:"boletos",component:Oi,canActivate:[Mn]},{path:"contratos",loadComponent:()=>import("./chunk-4ZC6SXSD.js").then(t=>t.ContratosPage),canActivate:[Mn]},{path:"checagem",redirectTo:"contratos",pathMatch:"full"},{path:"checagem/**",redirectTo:"contratos"},{path:"dashboard",component:Ui,canActivate:[Mn]},{path:"financeiro",component:Li,canActivate:[Mn]},{path:"**",redirectTo:"boletos"}];var Ws={providers:[mo(),Pr(Gs),To(),Ua()]};var uf=(t,n)=>n.rota;function ff(t,n){if(t&1&&(c(0,"a",3)(1,"mat-icon"),m(2),d(),c(3,"span"),m(4),d()()),t&2){let e=n.$implicit;fe("routerLink",e.rota),f(2),g(e.icone),f(2),g(e.rotulo)}}function mf(t,n){if(t&1&&(c(0,"nav",2),H(1,ff,5,3,"a",3,uf),d()),t&2){let e=_();f(),$(e.itensMenu)}}var hf=[{rota:"/boletos",icone:"receipt_long",rotulo:"Boletos",visivel:!0},{rota:"/contratos",icone:"description",rotulo:"Contratos",visivel:!0},{rota:"/dashboard",icone:"dashboard",rotulo:"Dashboard",visivel:!1},{rota:"/financeiro",icone:"bar_chart",rotulo:"Financeiro",visivel:!1}],zi=class t{router=u(ve);url=Me(this.router.events.pipe(W(n=>n instanceof ge),F(n=>n.urlAfterRedirects)),{initialValue:this.router.url});emLogin=I(()=>this.url().startsWith("/login"));itensMenu=hf.filter(n=>n.visivel);static \u0275fac=function(e){return new(e||t)};static \u0275cmp=k({type:t,selectors:[["app-root"]],decls:4,vars:1,consts:[[1,"app-shell"],[1,"app-shell__conteudo"],[1,"app-shell__nav"],["routerLinkActive","app-shell__nav-item--ativo",1,"app-shell__nav-item",3,"routerLink"]],template:function(e,i){e&1&&(c(0,"div",0)(1,"div",1),me(2,"router-outlet"),d(),x(3,mf,3,0,"nav",2),d()),e&2&&(f(3),C(i.emLogin()?-1:3))},dependencies:[pn,Pt,Tr,qn,$n],styles:[".app-shell[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-height:100%}.app-shell__conteudo[_ngcontent-%COMP%]{flex:1;padding-bottom:64px}.app-shell__nav[_ngcontent-%COMP%]{position:fixed;left:0;right:0;bottom:0;display:flex;background:var(--%NS%mat-sys-surface-container);border-top:1px solid var(--%NS%mat-sys-outline-variant);box-shadow:0 -1px 4px #00000014;z-index:10}.app-shell__nav-item[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 0 10px;text-decoration:none;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-label-small)}.app-shell__nav-item--ativo[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}"]})};Fo(zi,Ws).catch(t=>console.error(t));
