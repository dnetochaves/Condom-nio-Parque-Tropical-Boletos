import{B as K,C as P,E as Qt,F as lt,H as U,I as ct,J as Jt,K as te,L as ht,M as dt,N as ee,O as ie,P as pt,c as Ht,g as Wt,j as jt,k as X,l as st,m as at,o as Zt,q as $t,r as Gt,u as rt,v as Kt,w as Ut,y as qt}from"./chunk-NULWH73E.js";import{$ as Pt,Ab as Y,Bb as C,Fb as Vt,Gb as nt,H as St,Hb as ot,L as wt,Nb as $,Ob as Yt,Pb as _,Q as xt,Qb as y,Ra as D,Rb as S,Sa as a,Sb as Xt,T as F,Ta as it,Ua as Z,V as l,Va as Rt,Wb as G,Y as Ot,a as v,aa as Et,b as yt,ca as E,cb as O,cc as zt,d as bt,da as M,eb as N,fb as Dt,g as m,gb as At,ha as R,jb as Bt,k as j,kb as g,lb as A,mb as B,nb as Tt,o as Ct,ob as It,pa as Mt,pb as L,qb as V,rb as Ft,sb as h,tb as c,ub as Nt,x as kt,ya as x,yb as Lt,za as et}from"./chunk-4SIEQZMG.js";var q=class{enable(){}disable(){}attach(){}};var T=class{positionStrategy;scrollStrategy=new q;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(i){if(i){let t=Object.keys(i);for(let e of t)i[e]!==void 0&&(this[e]=i[e])}}};var se=(()=>{class n{_attachedOverlays=[];_document=l(M);_isAttached=!1;ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let e=this._attachedOverlays.indexOf(t);e>-1&&this._attachedOverlays.splice(e,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,e,o){return o.observers.length<1?!1:t.eventPredicate?t.eventPredicate(e):!0}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})(),ae=(()=>{class n extends se{_ngZone=l(R);_renderer=l(Z).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let e=this._attachedOverlays;for(let o=e.length-1;o>-1;o--){let s=e[o];if(this.canReceiveEvent(s,t,s._keydownEvents)){this._ngZone.run(()=>s._keydownEvents.next(t));break}}};static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})(),re=(()=>{class n extends se{_platform=l(X);_ngZone=l(R);_renderer=l(Z).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let e=this._document.body,o={capture:!0},s=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[s.listen(e,"pointerdown",this._pointerDownListener,o),s.listen(e,"click",this._clickListener,o),s.listen(e,"auxclick",this._clickListener,o),s.listen(e,"contextmenu",this._clickListener,o)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=e.style.cursor,e.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=st(t)};_clickListener=t=>{let e=st(t),o=t.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:e;this._pointerDownEventTarget=null;let s=this._attachedOverlays.slice();for(let r=s.length-1;r>-1;r--){let d=s[r],p=d._outsidePointerEvents;if(!(!d.hasAttached()||!this.canReceiveEvent(d,t,p))){if(ne(d.overlayElement,e)||ne(d.overlayElement,o))break;this._ngZone?this._ngZone.run(()=>p.next(t)):p.next(t)}}};static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();function ne(n,i){let t=typeof ShadowRoot<"u"&&ShadowRoot,e=i;for(;e;){if(e===n)return!0;e=t&&e instanceof ShadowRoot?e.host:e.parentNode}return!1}var le=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275cmp=O({type:n,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(e,o){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return n})(),ge=(()=>{class n{_platform=l(X);_containerElement;_document=l(M);_styleLoader=l(rt);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t="cdk-overlay-container";if(this._platform.isBrowser||at()){let o=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let s=0;s<o.length;s++)o[s].remove()}let e=this._document.createElement("div");e.classList.add(t),at()?e.setAttribute("platform","test"):this._platform.isBrowser||e.setAttribute("platform","server"),this._document.body.appendChild(e),this._containerElement=e}_loadStyles(){this._styleLoader.load(le)}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})(),_t=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(i,t,e,o){this._renderer=t,this._ngZone=e,this.element=i.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=t.listen(this.element,"click",o)}detach(){this._ngZone.runOutsideAngular(()=>{let i=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(i,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),i.style.pointerEvents="none",i.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function ce(n){return n&&n.nodeType===1}var Q=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new m;_attachments=new m;_detachments=new m;_positionStrategy;_scrollStrategy;_locationChanges=bt.EMPTY;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new m;_outsidePointerEvents=new m;_afterNextRenderRef;constructor(i,t,e,o,s,r,d,p,k,f=!1,u,b){this._portalOutlet=i,this._host=t,this._pane=e,this._config=o,this._ngZone=s,this._keyboardDispatcher=r,this._document=d,this._location=p,this._outsideClickDispatcher=k,this._animationsDisabled=f,this._injector=u,this._renderer=b,o.scrollStrategy&&(this._scrollStrategy=o.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=o.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(i){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(i);return this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=D(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation&&(this._locationChanges=this._location.subscribe(()=>this.dispose())),this._outsideClickDispatcher.add(this),typeof t?.onDestroy=="function"&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let i=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges.unsubscribe(),this._outsideClickDispatcher.remove(this),i}dispose(){if(this._disposed)return;let i=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges.unsubscribe(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,i&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(i){i!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=i,this.hasAttached()&&(i.attach(this),this.updatePosition()))}updateSize(i){this._config=v(v({},this._config),i),this._updateElementSize()}setDirection(i){this._config=yt(v({},this._config),{direction:i}),this._updateElementDirection()}addPanelClass(i){this._pane&&this._toggleClasses(this._pane,i,!0)}removePanelClass(i){this._pane&&this._toggleClasses(this._pane,i,!1)}getDirection(){let i=this._config.direction;return i?typeof i=="string"?i:i.value:"ltr"}updateScrollStrategy(i){i!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=i,this.hasAttached()&&(i.attach(this),i.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let i=this._pane.style;i.width=P(this._config.width),i.height=P(this._config.height),i.minWidth=P(this._config.minWidth),i.minHeight=P(this._config.minHeight),i.maxWidth=P(this._config.maxWidth),i.maxHeight=P(this._config.maxHeight)}_togglePointerEvents(i){this._pane.style.pointerEvents=i?"":"none"}_attachHost(){if(!this._host.parentElement){let i=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;ce(i)?i.after(this._host):i?.type==="parent"?i.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let i="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new _t(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(i))}):this._backdropRef.element.classList.add(i)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(i,t,e){let o=Kt(t||[]).filter(s=>!!s);o.length&&(e?i.classList.add(...o):i.classList.remove(...o))}_detachContentWhenEmpty(){let i=!1;try{this._detachContentAfterRenderRef=D(()=>{i=!0,this._detachContent()},{injector:this._injector})}catch(t){if(i)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let i=this._scrollStrategy;i?.disable(),i?.detach?.()}};var oe="cdk-global-overlay-wrapper";function ut(n){return new J}var J=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(i){let t=i.getConfig();this._overlayRef=i,this._width&&!t.width&&i.updateSize({width:this._width}),this._height&&!t.height&&i.updateSize({height:this._height}),i.hostElement.classList.add(oe),this._isDisposed=!1}top(i=""){return this._bottomOffset="",this._topOffset=i,this._alignItems="flex-start",this}left(i=""){return this._xOffset=i,this._xPosition="left",this}bottom(i=""){return this._topOffset="",this._bottomOffset=i,this._alignItems="flex-end",this}right(i=""){return this._xOffset=i,this._xPosition="right",this}start(i=""){return this._xOffset=i,this._xPosition="start",this}end(i=""){return this._xOffset=i,this._xPosition="end",this}width(i=""){return this._overlayRef?this._overlayRef.updateSize({width:i}):this._width=i,this}height(i=""){return this._overlayRef?this._overlayRef.updateSize({height:i}):this._height=i,this}centerHorizontally(i=""){return this.left(i),this._xPosition="center",this}centerVertically(i=""){return this.top(i),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let i=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement.style,e=this._overlayRef.getConfig(),{width:o,height:s,maxWidth:r,maxHeight:d}=e,p=(o==="100%"||o==="100vw")&&(!r||r==="100%"||r==="100vw"),k=(s==="100%"||s==="100vh")&&(!d||d==="100%"||d==="100vh"),f=this._xPosition,u=this._xOffset,b=this._overlayRef.getConfig().direction==="rtl",H="",W="",w="";p?w="flex-start":f==="center"?(w="center",b?W=u:H=u):b?f==="left"||f==="end"?(w="flex-end",H=u):(f==="right"||f==="start")&&(w="flex-start",W=u):f==="left"||f==="start"?(w="flex-start",H=u):(f==="right"||f==="end")&&(w="flex-end",W=u),i.position=this._cssPosition,i.marginLeft=p?"0":H,i.marginTop=k?"0":this._topOffset,i.marginBottom=this._bottomOffset,i.marginRight=p?"0":W,t.justifyContent=w,t.alignItems=k?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let i=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement,e=t.style;t.classList.remove(oe),e.justifyContent=e.alignItems=i.marginTop=i.marginBottom=i.marginLeft=i.marginRight=i.position="",this._overlayRef=null,this._isDisposed=!0}};var he=new F("OVERLAY_DEFAULT_CONFIG");function mt(n,i){n.get(rt).load(le);let t=n.get(ge),e=n.get(M),o=n.get(K),s=n.get(Bt),r=n.get(Zt),d=n.get(Rt,null,{optional:!0})||n.get(Z).createRenderer(null,null),p=new T(i),k=n.get(he,null,{optional:!0})?.usePopover??!0;p.direction=p.direction||r.value,!e.body||!("showPopover"in e.body)?p.usePopover=!1:p.usePopover=i?.usePopover??k;let f=e.createElement("div"),u=e.createElement("div");f.id=o.getId("cdk-overlay-"),f.classList.add("cdk-overlay-pane"),u.appendChild(f),p.usePopover&&(u.setAttribute("popover","manual"),u.classList.add("cdk-overlay-popover"));let b=p.usePopover?p.positionStrategy?.getPopoverInsertionPoint?.():null;return ce(b)?b.after(u):b?.type==="parent"?b.element.appendChild(u):t.getContainerElement().appendChild(u),new Q(new ie(f,s,n),u,f,p,n.get(R),n.get(ae),e,n.get(Ht),n.get(re),i?.disableAnimations??n.get(Mt,null,{optional:!0})==="NoopAnimations",n.get(Ot),d)}function ye(n,i){if(n&1){let t=Lt();h(0,"div",1)(1,"button",2),Y("click",function(){Pt(t);let o=C();return Et(o.action())}),_(2),c()()}if(n&2){let t=C();a(2),S(" ",t.data.action," ")}}var be=["label"];function Ce(n,i){}var ke=Math.pow(2,31)-1,z=class{_overlayRef;instance;containerInstance;_afterDismissed=new m;_afterOpened=new m;_onAction=new m;_durationTimeoutId;_dismissedByAction=!1;constructor(i,t){this._overlayRef=t,this.containerInstance=i,i._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(i){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(i,ke))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}},de=new F("MatSnackBarData"),I=class{politeness="polite";announcementMessage="";viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition="center";verticalPosition="bottom"},Se=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275dir=N({type:n,selectors:[["","matSnackBarLabel",""]],hostAttrs:[1,"mat-mdc-snack-bar-label","mdc-snackbar__label"]})}return n})(),we=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275dir=N({type:n,selectors:[["","matSnackBarActions",""]],hostAttrs:[1,"mat-mdc-snack-bar-actions","mdc-snackbar__actions"]})}return n})(),xe=(()=>{class n{static \u0275fac=function(e){return new(e||n)};static \u0275dir=N({type:n,selectors:[["","matSnackBarAction",""]],hostAttrs:[1,"mat-mdc-snack-bar-action","mdc-snackbar__action"]})}return n})(),Oe=(()=>{class n{snackBarRef=l(z);data=l(de);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=O({type:n,selectors:[["simple-snack-bar"]],hostAttrs:[1,"mat-mdc-simple-snack-bar"],exportAs:["matSnackBar"],decls:3,vars:2,consts:[["matSnackBarLabel",""],["matSnackBarActions",""],["matButton","","matSnackBarAction","",3,"click"]],template:function(e,o){e&1&&(h(0,"div",0),_(1),c(),A(2,ye,3,1,"div",1)),e&2&&(a(),S(" ",o.data.message,`
`),a(),B(o.hasAction?2:-1))},dependencies:[U,Se,we,xe],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})}return n})(),gt="_mat-snack-bar-enter",vt="_mat-snack-bar-exit",Pe=(()=>{class n extends ee{_ngZone=l(R);_elementRef=l(et);_changeDetectorRef=l(zt);_platform=l(X);_animationsDisabled=lt();snackBarConfig=l(I);_document=l(M);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=l(E);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new m;_onExit=new m;_onEnter=new m;_animationState="void";_live;_label;_role;_liveElementId=l(K).getId("mat-snack-bar-container-live-");constructor(){super();let t=this.snackBarConfig;t.politeness==="assertive"&&!t.announcementMessage?this._live="assertive":t.politeness==="off"?this._live="off":this._live="polite",this._platform.FIREFOX&&(this._live==="polite"&&(this._role="status"),this._live==="assertive"&&(this._role="alert"))}attachComponentPortal(t){this._assertNotAttached();let e=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),e}attachTemplatePortal(t){this._assertNotAttached();let e=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),e}attachDomPortal=t=>{this._assertNotAttached();let e=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),e};onAnimationEnd(t){t===vt?this._completeExit():t===gt&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState="visible",this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?D(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(gt)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-snack-bar-fallback-visible"),this.onAnimationEnd(gt)},200)))}exit(){return this._destroyed?j(void 0):(this._ngZone.run(()=>{this._animationState="hidden",this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute("mat-exit",""),clearTimeout(this._announceTimeoutId),this._animationsDisabled?D(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(vt)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(vt),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,e=this.snackBarConfig.panelClass;e&&(Array.isArray(e)?e.forEach(r=>t.classList.add(r)):t.classList.add(e)),this._exposeToModals();let o=this._label.nativeElement,s="mdc-snackbar__label";o.classList.toggle(s,!o.querySelector(`.${s}`))}_exposeToModals(){let t=this._liveElementId,e=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let o=0;o<e.length;o++){let s=e[o],r=s.getAttribute("aria-owns");this._trackedModals.add(s),r?r.indexOf(t)===-1&&s.setAttribute("aria-owns",r+" "+t):s.setAttribute("aria-owns",t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let e=t.getAttribute("aria-owns");if(e){let o=e.replace(this._liveElementId,"").trim();o.length>0?t.setAttribute("aria-owns",o):t.removeAttribute("aria-owns")}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,e=t.querySelector("[aria-hidden]"),o=t.querySelector("[aria-live]");if(e&&o){let s=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&e.contains(document.activeElement)&&(s=document.activeElement),e.removeAttribute("aria-hidden"),o.appendChild(e),s?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=O({type:n,selectors:[["mat-snack-bar-container"]],viewQuery:function(e,o){if(e&1&&Vt(pt,7)(be,7),e&2){let s;nt(s=ot())&&(o._portalOutlet=s.first),nt(s=ot())&&(o._label=s.first)}},hostAttrs:[1,"mdc-snackbar","mat-mdc-snack-bar-container"],hostVars:6,hostBindings:function(e,o){e&1&&Y("animationend",function(r){return o.onAnimationEnd(r.animationName)})("animationcancel",function(r){return o.onAnimationEnd(r.animationName)}),e&2&&$("mat-snack-bar-container-enter",o._animationState==="visible")("mat-snack-bar-container-exit",o._animationState==="hidden")("mat-snack-bar-container-animations-enabled",!o._animationsDisabled)},features:[Dt],decls:6,vars:3,consts:[["label",""],[1,"mdc-snackbar__surface","mat-mdc-snackbar-surface"],[1,"mat-mdc-snack-bar-label"],["aria-hidden","true"],["cdkPortalOutlet",""]],template:function(e,o){e&1&&(h(0,"div",1)(1,"div",2,0)(3,"div",3),At(4,Ce,0,0,"ng-template",4),c(),Nt(5,"div"),c()()),e&2&&(a(5),g("aria-live",o._live)("role",o._role)("id",o._liveElementId))},dependencies:[pt],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--%NS%mat-snack-bar-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-snack-bar-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-snack-bar-container-color, var(--%NS%mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--%NS%mat-snack-bar-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-snack-bar-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-snack-bar-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  line-height: var(--%NS%mat-snack-bar-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--%NS%mat-snack-bar-button-color, var(--%NS%mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --%NS%mat-button-text-state-layer-color: currentColor;
  --%NS%mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2,changeDetection:1})}return n})(),Ee=new F("mat-snack-bar-default-options",{providedIn:"root",factory:()=>new I}),pe=(()=>{class n{_live=l(qt);_injector=l(E);_breakpointObserver=l(Ut);_parentSnackBar=l(n,{optional:!0,skipSelf:!0});_defaultConfig=l(Ee);_animationsDisabled=lt();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=Oe;snackBarContainerComponent=Pe;handsetCssClass="mat-mdc-snack-bar-handset";get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,e){return this._attach(t,e)}openFromTemplate(t,e){return this._attach(t,e)}open(t,e="",o){let s=v(v({},this._defaultConfig),o);return s.data={message:t,action:e},s.announcementMessage===t&&(s.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,s)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,e){let o=e&&e.viewContainerRef&&e.viewContainerRef.injector,s=E.create({parent:o||this._injector,providers:[{provide:I,useValue:e}]}),r=new ht(this.snackBarContainerComponent,e.viewContainerRef,s),d=t.attach(r);return d.instance.snackBarConfig=e,d.instance}_attach(t,e){let o=v(v(v({},new I),this._defaultConfig),e),s=this._createOverlay(o),r=this._attachSnackBarContainer(s,o),d=new z(r,s);if(t instanceof it){let p=new dt(t,null,{$implicit:o.data,snackBarRef:d});d.instance=r.attachTemplatePortal(p)}else{let p=this._createInjector(o,d),k=new ht(t,void 0,p),f=r.attachComponentPortal(k);d.instance=f.instance}return this._breakpointObserver.observe(Qt.HandsetPortrait).pipe(wt(s.detachments())).subscribe(p=>{s.overlayElement.classList.toggle(this.handsetCssClass,p.matches)}),o.announcementMessage&&r._onAnnounce.subscribe(()=>{this._live.announce(o.announcementMessage,o.politeness)}),this._animateSnackBar(d,o),this._openedSnackBarRef=d,this._openedSnackBarRef}_animateSnackBar(t,e){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),e.announcementMessage&&this._live.clear()}),e.duration&&e.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(e.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let e=new T;e.direction=t.direction;let o=ut(this._injector),s=t.direction==="rtl",r=t.horizontalPosition==="left"||t.horizontalPosition==="start"&&!s||t.horizontalPosition==="end"&&s,d=!r&&t.horizontalPosition!=="center";return r?o.left("0"):d?o.right("0"):o.centerHorizontally(),t.verticalPosition==="top"?o.top("0"):o.bottom("0"),e.positionStrategy=o,e.disableAnimations=this._animationsDisabled,mt(this._injector,e)}_createInjector(t,e){let o=t&&t.viewContainerRef&&t.viewContainerRef.injector;return E.create({parent:o||this._injector,providers:[{provide:z,useValue:e},{provide:de,useValue:t.data}]})}static \u0275fac=function(e){return new(e||n)};static \u0275prov=x({token:n,factory:n.\u0275fac})}return n})();var tt=class n{http=l(Wt);lista$=this.http.get("data/lista-contratos.json").pipe(St(1));carregar(){return this.lista$}static \u0275fac=function(t){return new(t||n)};static \u0275prov=xt({token:n,factory:n.\u0275fac,providedIn:"root"})};var Me=(n,i)=>i.prazo,Re=(n,i)=>i.pasta;function De(n,i){n&1&&(h(0,"p",4),_(1,"Carregando a lista de contratos\u2026"),c())}function Ae(n,i){n&1&&(h(0,"p",5)(1,"mat-icon",6),_(2,"error"),c(),_(3," N\xE3o foi poss\xEDvel carregar a lista de contratos. "),c())}function Be(n,i){if(n&1&&(h(0,"th",16),_(1),c()),n&2){let t=i.$implicit;a(),y(t)}}function Te(n,i){if(n&1&&(h(0,"span",22),_(1),c()),n&2){let t=C().$implicit;a(),S("(",t.estadoCivil,")")}}function Ie(n,i){if(n&1&&(h(0,"span",20),_(1),A(2,Te,2,1,"span",22),c()),n&2){let t=i.$implicit;a(),S("",t.nome," "),a(),B(t.estadoCivil?2:-1)}}function Fe(n,i){if(n&1&&(h(0,"tr")(1,"td",17),_(2),c(),h(3,"td"),_(4),c(),h(5,"td"),_(6),c(),h(7,"td"),_(8),c(),h(9,"td",18)(10,"span",19),L(11,Ie,3,2,"span",20,Tt),c()(),h(13,"td",21),_(14),c()()),n&2){let t=i.$implicit,e=C(4);g("data-pasta",t.pasta),a(),g("data-rotulo",e.colunas[0]),a(),y(t.pasta),a(),g("data-rotulo",e.colunas[1]),a(),y(t.imovel),a(),g("data-rotulo",e.colunas[2]),a(),y(t.inicio),a(),g("data-rotulo",e.colunas[3]),a(),y(t.fim),a(),g("data-rotulo",e.colunas[4]),a(2),V(t.locatarios),a(2),$("tabela__observacao--vazia",!t.observacao),g("data-rotulo",e.colunas[5]),a(),S(" ",t.observacao," ")}}function Ne(n,i){if(n&1&&(h(0,"section",12)(1,"h2",14),_(2),c(),h(3,"table",15)(4,"thead")(5,"tr"),L(6,Be,2,1,"th",16,It),c()(),h(8,"tbody"),L(9,Fe,15,14,"tr",null,Re),c()()()),n&2){let t=i.$implicit,e=C(3);g("aria-labelledby","secao-"+t.prazo),a(),Ft("id","secao-"+t.prazo),a(),Xt(" ",t.titulo," (",t.contratos.length,") "),a(),Yt("tabela tabela--"+t.prazo),a(3),V(e.colunas),a(3),V(t.contratos)}}function Le(n,i){if(n&1&&(h(0,"header",7)(1,"p",8),_(2),c(),h(3,"h1",9),_(4),c(),h(5,"p",10),_(6),c(),h(7,"p",11),_(8),c()(),L(9,Ne,11,6,"section",12,Me),h(11,"p",13),_(12),c()),n&2){let t=i,e=C(2);a(2),y(t.empresa),a(2),y(t.titulo),a(2),y(e.resumo()),a(2),y(t.comoLer),a(),V(e.secoes()),a(3),S("",t.empresa," - lista de contratos")}}function Ve(n,i){if(n&1&&A(0,Le,13,5),n&2){let t,e=C();B((t=e.lista())?0:-1,t)}}var Ye={vigente:"Prazo vigente",encerrado:"Prazo encerrado - confirmar situa\xE7\xE3o"},_e=class n{snackBar=l(pe);colunas=["Pasta","Im\xF3vel","In\xEDcio","Fim","Locat\xE1rios (como no contrato)","Observa\xE7\xE3o"];static CARREGANDO={tipo:"carregando"};estado=jt(l(tt).carregar().pipe(Ct(i=>({tipo:"ok",lista:i})),kt(()=>j({tipo:"erro"}))),{initialValue:n.CARREGANDO});lista=G(()=>{let i=this.estado();return i.tipo==="ok"?i.lista:null});secoes=G(()=>{let i=this.lista()?.contratos??[];return["vigente","encerrado"].map(t=>({prazo:t,titulo:Ye[t],contratos:i.filter(e=>e.prazo===t)}))});resumo=G(()=>{let i=this.lista();if(!i)return"";let[t,e]=this.secoes().map(o=>o.contratos.length);return`Situa\xE7\xE3o em ${i.situacaoEm} | ${i.contratos.length} contratos: ${t} com prazo vigente e ${e} com prazo encerrado | Propriet\xE1rio: ${i.proprietario}`});async compartilhar(){let i=location.href,t=this.lista()?.titulo??"Contratos de loca\xE7\xE3o";if(typeof navigator.share=="function"){try{await navigator.share({title:t,url:i})}catch{}return}try{await navigator.clipboard.writeText(i),this.snackBar.open("Link copiado","OK",{duration:3e3})}catch{this.snackBar.open("N\xE3o foi poss\xEDvel copiar o link.","OK",{duration:3e3})}}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=O({type:n,selectors:[["app-contratos-page"]],decls:11,vars:1,consts:[[1,"cabecalho"],[1,"cabecalho__titulo"],["mat-button","","type","button",1,"cabecalho__compartilhar",3,"click"],[1,"conteudo"],[1,"aviso"],["role","alert",1,"aviso","aviso--erro"],["aria-hidden","true"],[1,"documento"],[1,"documento__empresa"],[1,"documento__titulo"],[1,"documento__resumo"],[1,"documento__como-ler"],[1,"secao"],[1,"rodape"],[1,"secao__titulo",3,"id"],[1,"tabela"],["scope","col"],[1,"tabela__pasta"],[1,"tabela__locatarios"],[1,"locatarios"],[1,"locatario"],[1,"tabela__observacao"],[1,"locatario__civil"]],template:function(t,e){if(t&1&&(h(0,"mat-toolbar",0)(1,"span",1),_(2,"Contratos"),c(),h(3,"button",2),Y("click",function(){return e.compartilhar()}),h(4,"mat-icon"),_(5,"share"),c(),_(6," Compartilhar "),c()(),h(7,"main",3),A(8,De,2,0,"p",4)(9,Ae,4,0,"p",5)(10,Ve,1,1),c()),t&2){let o;a(8),B((o=e.estado().tipo)==="carregando"?8:o==="erro"?9:o==="ok"?10:-1)}},dependencies:[ct,U,te,Jt,Gt,$t],styles:['@charset "UTF-8";[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;min-height:56px;justify-content:space-between;padding:8px 8px 8px 16px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__compartilhar[_ngcontent-%COMP%]{color:inherit}.conteudo[_ngcontent-%COMP%]{display:block;max-width:1100px;margin:0 auto;padding:16px 12px 24px}.aviso[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;color:var(--%NS%mat-sys-on-surface-variant)}.aviso--erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.documento__empresa[_ngcontent-%COMP%]{margin:0;font-size:26px;font-weight:700;color:#14365c}.documento__titulo[_ngcontent-%COMP%]{margin:6px 0 4px;font-size:18px;font-weight:700;color:#111}.documento__resumo[_ngcontent-%COMP%], .documento__como-ler[_ngcontent-%COMP%]{margin:4px 0;font-size:12px;color:#666;white-space:pre-wrap}.documento__como-ler[_ngcontent-%COMP%]{margin-top:10px}.secao__titulo[_ngcontent-%COMP%]{margin:20px 0 8px;font-size:18px;font-weight:700;color:#14365c}.tabela[_ngcontent-%COMP%]{width:100%;border-collapse:collapse;font-size:13px}.tabela[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{padding:6px 8px;background:#14365c;color:#fff;font-weight:600;text-align:left;border:1px solid #14365c}.tabela[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:8px;vertical-align:top;border:1px solid #c9d1d9}.tabela--vigente[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(2n){background:#e8f5e9}.tabela--encerrado[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(2n){background:#fff6d9}.tabela__pasta[_ngcontent-%COMP%]{white-space:nowrap}.locatarios[_ngcontent-%COMP%], .locatario[_ngcontent-%COMP%]{display:block}.locatario__civil[_ngcontent-%COMP%]{color:#888}.tabela__observacao[_ngcontent-%COMP%]{width:22%;font-size:12px;color:#555}.rodape[_ngcontent-%COMP%]{margin:24px 0 0;font-size:11px;color:#888}@media(max-width:719px){.tabela[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.tabela[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%], .tabela[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], .tabela[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{display:block}.tabela[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]{margin-bottom:10px;border:1px solid #c9d1d9;border-left:4px solid #14365c;border-radius:8px;background:#fff;overflow:hidden}.tabela[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{display:grid;grid-template-columns:96px minmax(0,1fr);gap:8px;padding:6px 10px;border:none;border-bottom:1px solid #eef0f2;overflow-wrap:anywhere}.tabela[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:before{content:attr(data-rotulo);font-weight:600;color:#14365c}.tabela[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:last-child{border-bottom:none}.tabela[_ngcontent-%COMP%]   .tabela__pasta[_ngcontent-%COMP%]{background:#14365c;color:#fff;font-weight:600}.tabela[_ngcontent-%COMP%]   .tabela__pasta[_ngcontent-%COMP%]:before{color:#cfd8e3}.tabela[_ngcontent-%COMP%]   .tabela__locatarios[_ngcontent-%COMP%]:before{content:"Locat\\e1rios"}.tabela[_ngcontent-%COMP%]   .tabela__observacao[_ngcontent-%COMP%]{width:auto}.tabela[_ngcontent-%COMP%]   .tabela__observacao--vazia[_ngcontent-%COMP%]{display:none}.tabela--vigente[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(2n), .tabela--encerrado[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(2n){background:#fff}.tabela--vigente[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]{background:#e8f5e9}.tabela--encerrado[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]{background:#fff6d9}}']})};export{_e as ContratosPage};
