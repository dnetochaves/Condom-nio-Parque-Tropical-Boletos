import{$ as QL,$n as up,A as Hl,B as M,Bn as rr,Bt as dc,C as GI,Ct as _,Dn as or,Dt as _i$1,E as HI,En as op,Et as _e$2,F as Kf,Fn as qp,Gn as tu,Gt as dp,H as Me$1,Hn as se$1,Ht as di$1,I as LI,It as cg,J as Pe$2,K as Oy,Kn as uI,Kt as du,M as Ip,Mt as bI,N as Jf,Nn as qe,Ot as _o,P as Jo,Pn as qf,Pt as bi$1,Q as Pt$1,Qn as uo,Rn as ro,Rt as ct$1,St as Zg,Tn as oh,Tt as _I,U as NI,Vn as sc,Vt as dg,Xn as ui$1,Y as Pf,Z as Ps,_t as Xf,an as he$1,ar as we$1,at as SI,bt as Z,c as B,cn as iI,ct as UI,d as Bl,dn as jI,dr as zL,en as gh,er as ur,et as Qf,f as Bo,gn as lr,h as DE,ht as Wf,in as hc,it as SE,j as Ih,jn as qI,jt as bE,kn as pl,kt as aI,l as BI,ln as ie,lt as Uf,mn as lc,mt as WL,n as $L,nn as hE,or as xg,ot as Tv,p as Bt$1,pn as jf,pt as WI,qn as uc,qt as ep,r as $f,rn as ha$1,rt as S,st as U$1,t as $,tn as gn$2,tt as Qn$1,u as BL,un as ih,ur as yh,v as E,vt as Yc,w as GL,wn as oe,x as Ep,xt as ZL,yt as Yf,zn as rp}from"./chunk-PiVm5yEu.js";import{B as or$1,C as cc,D as eo,H as pi$1,L as my,M as iu,S as bv,T as e_,U as ro$1,V as pc,X as zl,Y as yv,_ as Ut$2,a as Is,d as Or,f as Pe$3,g as Us,i as Gi$1,j as io,k as ib,l as Le$1,m as Rn$1,n as Bl$1,o as Jg,p as Qy,q as y_,s as Ke,u as Oc,v as Yl,w as de$1,x as be$1,y as __,z as oe$1}from"./chunk-CnMmRhbX.js";var Je=class{_box;_destroyed=new Z;_resizeSubject=new Z;_resizeObserver;_elementObservables=new Map;constructor(t){this._box=t,typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(t){return this._elementObservables.has(t)||this._elementObservables.set(t,new _(e=>{let n=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(t,{box:this._box}),()=>{this._resizeObserver?.unobserve(t),n.unsubscribe(),this._elementObservables.delete(t)}}).pipe(Bt$1(e=>e.some(n=>n.target===t)),Yc({bufferSize:1,refCount:!0}),Ih(this._destroyed))),this._elementObservables.get(t)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}};var Ht$1=(()=>{class i{_cleanupErrorListener;_observers=new Map;_ngZone=E(_e$2);constructor(){}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,n){let r=n?.box||`content-box`;return this._observers.has(r)||this._observers.set(r,new Je(r)),this._observers.get(r).observe(e)}static ɵfac=function(n){return new(n||i)};static ɵprov=lr({token:i,factory:i.ɵfac})}return i})();var zn=[`notch`];var Hn=[`*`];var Gt$1=[`iconPrefixContainer`];var Ut$1=[`textPrefixContainer`];var qt$1=[`iconSuffixContainer`];var Wt$1=[`textSuffixContainer`];var Gn=[`textField`];var Un=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]];var qn=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function Wn(i,t){i&1&&Wf(0,`span`,21)}function $n(i,t){if(i&1&&(Jo(0,`label`,20),BI(1,1),bI(2,Wn,1,0,`span`,21),lc()),i&2){let e=jI(2);Uf(`floating`,e._shouldLabelFloat())(`monitorResize`,e._hasOutline())(`id`,e._labelId),$f(`for`,e._control.disableAutomaticLabeling?null:e._control.id),Oy(2),_I(!e.hideRequiredMarker&&e._control.required?2:-1)}}function Zn(i,t){if(i&1&&bI(0,$n,3,5,`label`,20),i&2)_I(jI()._hasFloatingLabel()?0:-1)}function Qn(i,t){i&1&&Wf(0,`div`,7)}function Xn(i,t){}function Yn(i,t){if(i&1&&jf(0,Xn,0,0,`ng-template`,13),i&2){jI(2);Uf(`ngTemplateOutlet`,GI(1))}}function Kn(i,t){if(i&1&&(Jo(0,`div`,9),bI(1,Yn,1,1,null,13),lc()),i&2){let e=jI();Uf(`matFormFieldNotchedOutlineOpen`,e._shouldLabelFloat()),Oy(),_I(e._forceDisplayInfixLabel()?-1:1)}}function Jn(i,t){i&1&&(Jo(0,`div`,10,2),BI(2,2),lc())}function ei(i,t){i&1&&(Jo(0,`div`,11,3),BI(2,3),lc())}function ti(i,t){}function ni(i,t){if(i&1&&jf(0,ti,0,0,`ng-template`,13),i&2){jI();Uf(`ngTemplateOutlet`,GI(1))}}function ii(i,t){i&1&&(Jo(0,`div`,14,4),BI(2,4),lc())}function ri(i,t){i&1&&(Jo(0,`div`,15,5),BI(2,5),lc())}function oi(i,t){i&1&&Wf(0,`div`,16)}function ai(i,t){i&1&&(Jo(0,`div`,18),BI(1,6),lc())}function si(i,t){if(i&1&&(Jo(0,`mat-hint`,22),hE(1),lc()),i&2){let e=jI(2);Uf(`id`,e._hintLabelId),Oy(),up(e.hintLabel)}}function li(i,t){if(i&1&&(Jo(0,`div`,19),bI(1,si,2,2,`mat-hint`,22),BI(2,7),Wf(3,`div`,23),BI(4,8),lc()),i&2){let e=jI();Oy(),_I(e.hintLabel?1:-1)}}var et$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[`mat-label`]]})}return i})();var di=new S(`MatError`);var tt$1=(()=>{class i{align=`start`;id=E(io).getId(`mat-mdc-hint-`);static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(n,r){n&2&&(Qf(`id`,r.id),$f(`align`,null),op(`mat-mdc-form-field-hint-end`,r.align===`end`))},inputs:{align:`align`,id:`id`}})}return i})();var Jt$1=new S(`MatPrefix`);var ci=(()=>{class i{set _isTextSelector(e){this._isText=!0}_isText=!1;static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[``,`matPrefix`,``],[``,`matIconPrefix`,``],[``,`matTextPrefix`,``]],inputs:{_isTextSelector:[0,`matTextPrefix`,`_isTextSelector`]},features:[DE([{provide:Jt$1,useExisting:i}])]})}return i})();var ui=new S(`MatSuffix`);var en=new S(`FloatingLabelParent`);var $t$1=(()=>{class i{_elementRef=E(ur);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=E(Ht$1);_ngZone=E(_e$2);_parent=E(en);_resizeSubscription=new U$1;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return fi(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(n,r){n&2&&op(`mdc-floating-label--float-above`,r.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return i})();function fi(i){let t=i;if(t.offsetParent!==null)return t.scrollWidth;let e=t.cloneNode(!0);e.style.setProperty(`position`,`absolute`),e.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(e);let n=e.scrollWidth;return e.remove(),n}var Zt$1=`mdc-line-ripple--active`;var De$1=`mdc-line-ripple--deactivating`;var Qt$1=(()=>{class i{_elementRef=E(ur);_cleanupTransitionEnd;constructor(){let e=E(_e$2),n=E(ha$1);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=n.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(De$1),e.add(Zt$1)}deactivate(){this._elementRef.nativeElement.classList.add(De$1)}_handleTransitionEnd=e=>{let n=this._elementRef.nativeElement.classList,r=n.contains(De$1);e.propertyName===`opacity`&&r&&n.remove(Zt$1,De$1)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return i})();var Xt$1=(()=>{class i{_elementRef=E(ur);_ngZone=E(_e$2);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,n=e.querySelector(`.mdc-floating-label`);n?(e.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(n.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>n.style.transitionDuration=``)}))):e.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(e){let n=this._notch.nativeElement;!this.open||!e?n.style.width=``:n.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${e}px)`)}static ɵfac=function(n){return new(n||i)};static ɵcmp=iI({type:i,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(n,r){if(n&1&&Jf(zn,5),n&2){let o;UI(o=WI())&&(r._notch=o.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(n,r){n&2&&op(`mdc-notched-outline--notched`,r.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:Hn,decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(n,r){n&1&&(HI(),qf(0,`div`,1),uc(1,`div`,2,0),BI(3),dc(),qf(4,`div`,3))},encapsulation:2})}return i})();var nt$1=(()=>{class i{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i})}return i})();var it$1=new S(`MatFormField`);var mi=new S(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var Yt$1=`fill`;var hi=`auto`;var Kt$1=`fixed`;var pi=`translateY(-50%)`;var tn=(()=>{class i{_elementRef=E(ur);_changeDetectorRef=E(WL);_platform=E(oe$1);_idGenerator=E(io);_ngZone=E(_e$2);_defaults=E(mi,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=BL(`iconPrefixContainer`);_textPrefixContainerSignal=BL(`textPrefixContainer`);_iconSuffixContainerSignal=BL(`iconSuffixContainer`);_textSuffixContainerSignal=BL(`textSuffixContainer`);_prefixSuffixContainers=SE(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=$L(et$1);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=my(e)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||hi}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let n=e||this._defaults?.appearance||Yt$1;this._appearanceSignal.set(n)}_appearanceSignal=_o(Yt$1);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||Kt$1}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||Kt$1}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new Z;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Ut$2();constructor(){let e=this._defaults,n=E(Yl);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),du(()=>this._currentDirection=n.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=SE(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(e){let n=this._control,r=`mat-mdc-form-field-type-`;e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),n.controlType&&this._elementRef.nativeElement.classList.add(r+n.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=n.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=n.stateChanges.pipe(yh([void 0,void 0]),qe(()=>[n.errorState,n.userAriaDescribedBy]),gh(),Bt$1(([[o,a],[f,P]])=>o!==f||a!==P)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),n.ngControl&&n.ngControl.valueChanges&&(this._valueChanges=n.ngControl.valueChanges.pipe(Ih(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),ih(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,e),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,e)}_syncOutlineLabelOffset(){QL({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=SE(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(e){let n=this._control?this._control.ngControl:null;return n&&n[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&e.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let o=this._hintChildren?this._hintChildren.find(f=>f.align===`start`):null,a=this._hintChildren?this._hintChildren.find(f=>f.align===`end`):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let n=this._control.describedByIds,r;if(n){let o=this._describedByIds||e;r=e.concat(n.filter(a=>a&&!o.includes(a)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,n=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,f=n?.getBoundingClientRect().width??0,P=r?.getBoundingClientRect().width??0,U=o?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${pi} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${a+f}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,a+f+P+U]}_writeOutlinedLabelStyles(e){if(e!==null){let[n,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=n),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let n=e.getRootNode();return n&&n!==e}return document.documentElement.contains(e)}static ɵfac=function(n){return new(n||i)};static ɵcmp=iI({type:i,selectors:[[`mat-form-field`]],contentQueries:function(n,r,o){if(n&1&&(Xf(o,r._labelChild,et$1,5),Kf(o,nt$1,5)(o,Jt$1,5)(o,ui,5)(o,di,5)(o,tt$1,5)),n&2){qI();let a;UI(a=WI())&&(r._formFieldControl=a.first),UI(a=WI())&&(r._prefixChildren=a),UI(a=WI())&&(r._suffixChildren=a),UI(a=WI())&&(r._errorChildren=a),UI(a=WI())&&(r._hintChildren=a)}},viewQuery:function(n,r){if(n&1&&(ep(r._iconPrefixContainerSignal,Gt$1,5)(r._textPrefixContainerSignal,Ut$1,5)(r._iconSuffixContainerSignal,qt$1,5)(r._textSuffixContainerSignal,Wt$1,5),Jf(Gn,5)(Gt$1,5)(Ut$1,5)(qt$1,5)(Wt$1,5)($t$1,5)(Xt$1,5)(Qt$1,5)),n&2){qI(4);let o;UI(o=WI())&&(r._textField=o.first),UI(o=WI())&&(r._iconPrefixContainer=o.first),UI(o=WI())&&(r._textPrefixContainer=o.first),UI(o=WI())&&(r._iconSuffixContainer=o.first),UI(o=WI())&&(r._textSuffixContainer=o.first),UI(o=WI())&&(r._floatingLabel=o.first),UI(o=WI())&&(r._notchedOutline=o.first),UI(o=WI())&&(r._lineRipple=o.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(n,r){n&2&&op(`mat-mdc-form-field-label-always-float`,r._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,r._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,r._hasIconSuffix)(`mat-form-field-invalid`,r._control.errorState)(`mat-form-field-disabled`,r._control.disabled)(`mat-form-field-autofilled`,r._control.autofilled)(`mat-form-field-appearance-fill`,r.appearance==`fill`)(`mat-form-field-appearance-outline`,r.appearance==`outline`)(`mat-form-field-hide-placeholder`,r._hasFloatingLabel()&&!r._shouldLabelFloat())(`mat-primary`,r.color!==`accent`&&r.color!==`warn`)(`mat-accent`,r.color===`accent`)(`mat-warn`,r.color===`warn`)(`ng-untouched`,r._shouldForward(`untouched`))(`ng-touched`,r._shouldForward(`touched`))(`ng-pristine`,r._shouldForward(`pristine`))(`ng-dirty`,r._shouldForward(`dirty`))(`ng-valid`,r._shouldForward(`valid`))(`ng-invalid`,r._shouldForward(`invalid`))(`ng-pending`,r._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[DE([{provide:it$1,useExisting:i},{provide:en,useExisting:i}])],ngContentSelectors:qn,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(n,r){if(n&1&&(HI(Un),jf(0,Zn,1,1,`ng-template`,null,0,bE),Jo(2,`div`,6,1),Yf(`click`,function(a){return r._control.onContainerClick(a)}),bI(4,Qn,1,0,`div`,7),Jo(5,`div`,8),bI(6,Kn,2,2,`div`,9),bI(7,Jn,3,0,`div`,10),bI(8,ei,3,0,`div`,11),Jo(9,`div`,12),bI(10,ni,1,1,null,13),BI(11),lc(),bI(12,ii,3,0,`div`,14),bI(13,ri,3,0,`div`,15),lc(),bI(14,oi,1,0,`div`,16),lc(),Jo(15,`div`,17),bI(16,ai,2,0,`div`,18)(17,li,5,1,`div`,19),lc()),n&2){let o;Oy(2),op(`mdc-text-field--filled`,!r._hasOutline())(`mdc-text-field--outlined`,r._hasOutline())(`mdc-text-field--no-label`,!r._hasFloatingLabel())(`mdc-text-field--disabled`,r._control.disabled)(`mdc-text-field--invalid`,r._control.errorState),Oy(2),_I(!r._hasOutline()&&!r._control.disabled?4:-1),Oy(2),_I(r._hasOutline()?6:-1),Oy(),_I(r._hasIconPrefix?7:-1),Oy(),_I(r._hasTextPrefix?8:-1),Oy(2),_I(!r._hasOutline()||r._forceDisplayInfixLabel()?10:-1),Oy(2),_I(r._hasTextSuffix?12:-1),Oy(),_I(r._hasIconSuffix?13:-1),Oy(),_I(r._hasOutline()?-1:14),Oy(),op(`mat-mdc-form-field-subscript-dynamic-size`,r.subscriptSizing===`dynamic`);let a=r._getSubscriptMessageType();Oy(),_I((o=a)===`error`?16:o===`hint`?17:-1)}},dependencies:[$t$1,Xt$1,pc,Qt$1,tt$1],styles:[`.mdc-text-field {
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
`],encapsulation:2})}return i})();var rt$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=aI({type:i});static ɵinj=pl({imports:[ib,tn,Pe$3]})}return i})();var gi=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=iI({type:i,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(n,r){},styles:[`textarea.cdk-textarea-autosize {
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
`],encapsulation:2})}return i})();var _i={passive:!0};var nn=(()=>{class i{_platform=E(oe$1);_ngZone=E(_e$2);_renderer=E(or).createRenderer(null,null);_styleLoader=E(Rn$1);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return ct$1;this._styleLoader.load(gi);let n=Le$1(e),r=this._monitoredElements.get(n);if(r)return r.subject;let o=new Z,a=`cdk-text-field-autofilled`,f=U=>{U.animationName===`cdk-text-field-autofill-start`&&!n.classList.contains(a)?(n.classList.add(a),this._ngZone.run(()=>o.next({target:U.target,isAutofilled:!0}))):U.animationName===`cdk-text-field-autofill-end`&&n.classList.contains(a)&&(n.classList.remove(a),this._ngZone.run(()=>o.next({target:U.target,isAutofilled:!1})))},P=this._ngZone.runOutsideAngular(()=>(n.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(n,`animationstart`,f,_i)));return this._monitoredElements.set(n,{subject:o,unlisten:P}),o}stopMonitoring(e){let n=Le$1(e),r=this._monitoredElements.get(n);r&&(r.unlisten(),r.subject.complete(),n.classList.remove(`cdk-text-field-autofill-monitored`),n.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(n))}ngOnDestroy(){this._monitoredElements.forEach((e,n)=>this.stopMonitoring(n))}static ɵfac=function(n){return new(n||i)};static ɵprov=lr({token:i,factory:i.ɵfac})}return i})();var rn=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=aI({type:i});static ɵinj=pl({})}return i})();var un$1=(()=>{class i{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,n){this._renderer=e,this._elementRef=n}setProperty(e,n){this._renderer.setProperty(this._elementRef.nativeElement,e,n)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty(`disabled`,e)}static ɵfac=function(n){return new(n||i)(ui$1(ha$1),ui$1(ur))};static ɵdir=uI({type:i})}return i})();var vi=(()=>{class i extends un$1{static ɵfac=(()=>{let e;return function(r){return(e||(e=Zg(i)))(r||i)}})();static ɵdir=uI({type:i,features:[Pf]})}return i})();var bi=new S(``);var yi={provide:bi,useExisting:ro(()=>fn$1),multi:!0};function xi(){let i=be$1()?be$1().getUserAgent():``;return/android (\d+)/.test(i.toLowerCase())}var Ci=new S(``);var fn$1=(()=>{class i extends un$1{_compositionMode;_composing=!1;constructor(e,n,r){super(e,n),this._compositionMode=r,this._compositionMode??=!xi()}writeValue(e){let n=e??``;this.setProperty(`value`,n)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static ɵfac=function(n){return new(n||i)(ui$1(ha$1),ui$1(ur),ui$1(Ci,8))};static ɵdir=uI({type:i,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(n,r){n&1&&Yf(`input`,function(a){return r._handleInput(a.target.value)})(`blur`,function(){return r.onTouched()})(`compositionstart`,function(){return r._compositionStart()})(`compositionend`,function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[DE([yi]),Pf]})}return i})();function st(i){return i==null||lt(i)===0}function lt(i){return i==null?null:Array.isArray(i)||typeof i==`string`?i.length:i instanceof Set?i.size:null}var dt=new S(``);var mn=new S(``);var Si=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var me$1=class{static min(t){return Ni(t)}static max(t){return Mi(t)}static required(t){return hn(t)}static requiredTrue(t){return Di(t)}static email(t){return wi(t)}static minLength(t){return Ei(t)}static maxLength(t){return Fi(t)}static pattern(t){return Ai(t)}static nullValidator(t){return Ee()}static compose(t){return yn(t)}static composeAsync(t){return xn$1(t)}};function Ni(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e<i?{min:{min:i,actual:t.value}}:null}}function Mi(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e>i?{max:{max:i,actual:t.value}}:null}}function hn(i){return st(i.value)?{required:!0}:null}function Di(i){return i.value===!0?null:{required:!0}}function wi(i){return st(i.value)||Si.test(i.value)?null:{email:!0}}function Ei(i){return t=>{let e=t.value?.length??lt(t.value);return e===null||e===0?null:e<i?{minlength:{requiredLength:i,actualLength:e}}:null}}function Fi(i){return t=>{let e=t.value?.length??lt(t.value);return e!==null&&e>i?{maxlength:{requiredLength:i,actualLength:e}}:null}}function Ai(i){if(!i)return Ee;let t,e;return typeof i==`string`?(e=``,i.charAt(0)!==`^`&&(e+=`^`),e+=i,i.charAt(i.length-1)!==`$`&&(e+=`$`),t=new RegExp(e)):(e=i.toString(),t=i),n=>{if(st(n.value))return null;let r=n.value;return t.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function Ee(i){return null}function pn(i){return i!=null}function gn$1(i){return sc(i)?we$1(i):i}function _n(i){let t={};return i.forEach(e=>{t=e!=null?B(B({},t),e):t}),Object.keys(t).length===0?null:t}function vn(i,t){return t.map(e=>e(i))}function Vi(i){return!i.validate}function bn(i){return i.map(t=>Vi(t)?t:e=>t.validate(e))}function yn(i){if(!i)return null;let t=i.filter(pn);return t.length==0?null:function(e){return _n(vn(e,t))}}function ct(i){return i!=null?yn(bn(i)):null}function xn$1(i){if(!i)return null;let t=i.filter(pn);return t.length==0?null:function(e){return oh(vn(e,t).map(gn$1)).pipe(qe(_n))}}function ut$1(i){return i!=null?xn$1(bn(i)):null}function on(i,t){return i===null?[t]:Array.isArray(i)?[...i,t]:[i,t]}function Cn(i){return i._rawValidators}function Sn(i){return i._rawAsyncValidators}function ot$1(i){return i?Array.isArray(i)?i:[i]:[]}function Fe$1(i,t){return Array.isArray(i)?i.includes(t):i===t}function an(i,t){let e=ot$1(t);return ot$1(i).forEach(r=>{Fe$1(e,r)||e.push(r)}),e}function sn(i,t){return ot$1(t).filter(e=>!Fe$1(i,e))}var Ae$1=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(t){this._rawValidators=t||[],this._composedValidatorFn=ct(this._rawValidators)}_setAsyncValidators(t){this._rawAsyncValidators=t||[],this._composedAsyncValidatorFn=ut$1(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(t){this._onDestroyCallbacks.push(t)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(t=>t()),this._onDestroyCallbacks=[]}reset(t=void 0){this.control?.reset(t)}hasError(t,e){return this.control?this.control.hasError(t,e):!1}getError(t,e){return this.control?this.control.getError(t,e):null}};var J=class extends Ae$1{name;get formDirective(){return null}get path(){return null}};var le=`VALID`;var we=`INVALID`;var Y=`PENDING`;var de=`DISABLED`;var z$1=class{};var Ve=class extends z$1{value;source;constructor(t,e){super(),this.value=t,this.source=e}};var ue$1=class extends z$1{pristine;source;constructor(t,e){super(),this.pristine=t,this.source=e}};var fe$2=class extends z$1{touched;source;constructor(t,e){super(),this.touched=t,this.source=e}};var K=class extends z$1{status;source;constructor(t,e){super(),this.status=t,this.source=e}};var Re=class extends z$1{source;constructor(t){super(),this.source=t}};var ee=class extends z$1{source;constructor(t){super(),this.source=t}};function Nn(i){return(Le(i)?i.validators:i)||null}function Ri(i){return Array.isArray(i)?ct(i):i||null}function Mn(i,t){return(Le(t)?t.asyncValidators:i)||null}function Ii(i){return Array.isArray(i)?ut$1(i):i||null}function Le(i){return i!=null&&!Array.isArray(i)&&typeof i==`object`}function Ti(i,t,e){let n=i.controls;if(!(t?Object.keys(n):n).length)throw new M(1e3,``);if(!Dn(n,e))throw new M(1001,``)}function Oi(i,t,e){i._forEachChild((n,r)=>{if(e[r]===void 0)throw new M(-1002,``)})}var Ie$1=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=_o(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(t,e){this._assignValidators(t),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(t){this._rawValidators=this._composedValidatorFn=t,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(t){this._rawAsyncValidators=this._composedAsyncValidatorFn=t}get parent(){return this._parent}get status(){return Ip(this.statusReactive)}set status(t){Ip(()=>this.statusReactive.set(t))}_status=SE(()=>this.statusReactive());statusReactive=_o(void 0);get valid(){return this.status===le}get invalid(){return this.status===we}get pending(){return this.status===Y}get disabled(){return this.status===de}get enabled(){return this.status!==de}errors;get pristine(){return Ip(this.pristineReactive)}set pristine(t){Ip(()=>this.pristineReactive.set(t))}_pristine=SE(()=>this.pristineReactive());pristineReactive=_o(!0);get dirty(){return!this.pristine}get touched(){return Ip(this.touchedReactive)}set touched(t){Ip(()=>this.touchedReactive.set(t))}_touched=SE(()=>this.touchedReactive());touchedReactive=_o(!1);get untouched(){return!this.touched}_events=new Z;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(t){this._assignValidators(t)}setAsyncValidators(t){this._assignAsyncValidators(t)}addValidators(t){this.setValidators(an(t,this._rawValidators))}addAsyncValidators(t){this.setAsyncValidators(an(t,this._rawAsyncValidators))}removeValidators(t){this.setValidators(sn(t,this._rawValidators))}removeAsyncValidators(t){this.setAsyncValidators(sn(t,this._rawAsyncValidators))}hasValidator(t){return Fe$1(this._rawValidators,t)}hasAsyncValidator(t){return Fe$1(this._rawAsyncValidators,t)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(t={}){let e=this.touched===!1;this.touched=!0;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsTouched($(B({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new fe$2(!0,n))}markAllAsDirty(t={}){this.markAsDirty({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(t))}markAllAsTouched(t={}){this.markAsTouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(t))}markAsUntouched(t={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let n=t.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:n})}),t.onlySelf||this._parent?._updateTouched(t,n),e&&t.emitEvent!==!1&&this._events.next(new fe$2(!1,n))}markAsDirty(t={}){let e=this.pristine===!0;this.pristine=!1;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsDirty($(B({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new ue$1(!1,n))}markAsPristine(t={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let n=t.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:t.emitEvent})}),t.onlySelf||this._parent?._updatePristine(t,n),e&&t.emitEvent!==!1&&this._events.next(new ue$1(!0,n))}markAsPending(t={}){this.status=Y;let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new K(this.status,e)),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.markAsPending($(B({},t),{sourceControl:e}))}disable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=de,this.errors=null,this._forEachChild(r=>{r.disable($(B({},t),{onlySelf:!0}))}),this._updateValue();let n=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Ve(this.value,n)),this._events.next(new K(this.status,n)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors($(B({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=le,this._forEachChild(n=>{n.enable($(B({},t),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent}),this._updateAncestors($(B({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(n=>n(!1))}_updateAncestors(t,e){t.onlySelf||(this._parent?.updateValueAndValidity(t),t.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(t){this._parent=t}getRawValue(){return this.value}updateValueAndValidity(t={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let n=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===le||this.status===Y)&&this._runAsyncValidator(n,t.emitEvent)}let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Ve(this.value,e)),this._events.next(new K(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.updateValueAndValidity($(B({},t),{sourceControl:e}))}_updateTreeValidity(t={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(t)),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?de:le}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(t,e){if(this.asyncValidator){this.status=Y,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:t!==!1};let n=gn$1(this.asyncValidator(this));this._asyncValidationSubscription=n.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:t})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let t=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,t}return!1}setErrors(t,e={}){this.errors=t,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(t){let e=t;return e==null||(Array.isArray(e)||(e=e.split(`.`)),e.length===0)?null:e.reduce((n,r)=>n&&n._find(r),this)}getError(t,e){let n=e?this.get(e):this;return n?.errors?n.errors[t]:null}hasError(t,e){return!!this.getError(t,e)}get root(){let t=this;for(;t._parent;)t=t._parent;return t}_updateControlsErrors(t,e,n){this.status=this._calculateStatus(),t&&this.statusChanges.emit(this.status),(t||n)&&this._events.next(new K(this.status,e)),this._parent&&this._parent._updateControlsErrors(t,e,n)}_initObservables(){this.valueChanges=new Pe$2,this.statusChanges=new Pe$2}_calculateStatus(){return this._allControlsDisabled()?de:this.errors?we:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Y)?Y:this._anyControlsHaveStatus(we)?we:le}_anyControlsHaveStatus(t){return this._anyControls(e=>e.status===t)}_anyControlsDirty(){return this._anyControls(t=>t.dirty)}_anyControlsTouched(){return this._anyControls(t=>t.touched)}_updatePristine(t,e){let n=!this._anyControlsDirty(),r=this.pristine!==n;this.pristine=n,t.onlySelf||this._parent?._updatePristine(t,e),r&&this._events.next(new ue$1(this.pristine,e))}_updateTouched(t={},e){this.touched=this._anyControlsTouched(),this._events.next(new fe$2(this.touched,e)),t.onlySelf||this._parent?._updateTouched(t,e)}_onDisabledChange=[];_registerOnCollectionChange(t){this._onCollectionChange=t}_setUpdateStrategy(t){Le(t)&&t.updateOn!=null&&(this._updateOn=t.updateOn)}_parentMarkedDirty(t){return!t&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(t){return null}_assignValidators(t){this._rawValidators=Array.isArray(t)?t.slice():t,this._composedValidatorFn=Ri(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(t){this._rawAsyncValidators=Array.isArray(t)?t.slice():t,this._composedAsyncValidatorFn=Ii(this._rawAsyncValidators)}_updateHasRequiredValidator(){Ip(()=>this._hasRequired.set(this.hasValidator(me$1.required)))}};function Dn(i,t){return Object.hasOwn(i,t)}function ki(i){return i.tagName===`INPUT`||i.tagName===`SELECT`||i.tagName===`TEXTAREA`}function Pi(i,t,e,n){switch(e){case`name`:i.setAttribute(t,e,n);break;case`disabled`:case`readonly`:case`required`:n?i.setAttribute(t,e,``):i.removeAttribute(t,e);break;case`max`:case`min`:case`minLength`:case`maxLength`:n!==void 0?i.setAttribute(t,e,n.toString()):i.removeAttribute(t,e);break}}var at$1=class{kind;context;control;message;constructor({kind:t,context:e,control:n}){this.kind=t,this.context=e,this.control=n}};var Li=(()=>{class i{_validator=Ee;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let n=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(n),this._validator=this._enabled?this.createValidator(n):Ee,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,features:[xg]})}return i})();var ji={provide:dt,useExisting:ro(()=>wn),multi:!0};var wn=(()=>{class i extends Li{required;inputName=`required`;normalizeInput=GL;createValidator=e=>hn;enabled(e){return e}static ɵfac=(()=>{let e;return function(r){return(e||(e=Zg(i)))(r||i)}})();static ɵdir=uI({type:i,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(n,r){n&2&&$f(`required`,r._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[DE([ji]),Pf]})}return i})();var En=new S(``,{factory:()=>Bi});var Bi=`always`;function ln(i,t,e=!0){let n=()=>{};t?.valueAccessor?.registerOnChange(n),t?.valueAccessor?.registerOnTouched(n),Oe$1(i,t),i&&(t._invokeOnDestroyCallbacks(),i._registerOnCollectionChange(()=>{}))}function Te$1(i,t){i.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(t)})}function Fn(i,t){let e=Cn(i);t.validator!==null?i.setValidators(on(e,t.validator)):typeof e==`function`&&i.setValidators([e]);let n=Sn(i);t.asyncValidator!==null?i.setAsyncValidators(on(n,t.asyncValidator)):typeof n==`function`&&i.setAsyncValidators([n]);let r=()=>i.updateValueAndValidity();Te$1(t._rawValidators,r),Te$1(t._rawAsyncValidators,r)}function Oe$1(i,t){let e=!1;if(i!==null){if(t.validator!==null){let r=Cn(i);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==t.validator);o.length!==r.length&&(e=!0,i.setValidators(o))}}if(t.asyncValidator!==null){let r=Sn(i);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==t.asyncValidator);o.length!==r.length&&(e=!0,i.setAsyncValidators(o))}}}let n=()=>{};return Te$1(t._rawValidators,n),Te$1(t._rawAsyncValidators,n),e}function An(i,t){Fn(i,t)}function zi(i,t){return Oe$1(i,t)}function Hi(i){return Object.getPrototypeOf(i.constructor)===vi}function Vn(i,t){i._syncPendingControls(),t.forEach(e=>{let n=e.control;n.updateOn===`submit`&&n._pendingChange&&(e.viewToModelUpdate(n._pendingValue),n._pendingChange=!1)})}function Gi(i,t){if(!t)return null;let e,n,r;return t.forEach(o=>{o.constructor===fn$1?e=o:Hi(o)?n=o:r=o}),r||n||e||null}function Ui(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}var ke$1=class extends Ae$1{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(t){this.userOnReset=t,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof ee&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=Gi(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;constructor(t,e,n){super(),this.injector=t,this.renderer=e,this.rawValueAccessors=n,this.injector?.get(ie)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let t=this.injector?.get(WL);if(!this.control||!t)return;let e=t.markForCheck.bind(t);this.subscription=new U$1,this.subscription.add(this.control.valueChanges.subscribe(e)),this.subscription.add(this.control.statusChanges.subscribe(e)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=this.control.events.subscribe(n=>{n instanceof ee&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&this.control.addValidators(this.parseErrorsValidator)}ngControlCreate(t){!t.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!t.customControl||(this.isCustomControlBased=!0,t.listenToCustomControlModel(r=>{this.control?.setValue(r,{emitModelToViewChange:!1}),this.control?.markAsDirty(),this.viewToModelUpdate(r)}),t.listenToCustomControlOutput(`touch`,()=>{this.control?.markAsTouched()}),this.customControlBindings={},this.isNativeFormElement=ki(t.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof wn))}ngControlUpdate(t,e){if(!this.isCustomControlBased)return;let n=this.control,r=this.customControlBindings;Object.is(r.value,n.value)||(r.value=n.value,t.setCustomControlModelInput(n.value)),this.bindControlProperty(t,r,`touched`,n.touched),this.bindControlProperty(t,r,`dirty`,n.dirty),this.bindControlProperty(t,r,`valid`,n.valid),this.bindControlProperty(t,r,`invalid`,n.invalid),this.bindControlProperty(t,r,`pending`,n.pending),this.bindControlProperty(t,r,`disabled`,n.disabled),this.shouldBindRequired&&this.bindControlProperty(t,r,`required`,this.isRequired);let o=n.errors;if(r.errors!==o){r.errors=o;let a=this._convertErrors(o);t.setInputOnDirectives(`errors`,a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(t,e,n,r){if(e[n]===r)return;e[n]=r;let o=t.setInputOnDirectives(n,r);this.isNativeFormElement&&!o&&(n===`disabled`||n===`required`)&&this.renderer&&Pi(this.renderer,t.nativeElement,n,r)}_convertErrors(t){if(t===null)return[];let e=this.control;return Object.entries(t).map(([n,r])=>new at$1({context:r,kind:n,control:e}))}setParseErrorSource(t){if(t===void 0)return;let e=null,n=SE(()=>{let r=t();return r.length===0?null:r.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=(()=>e).bind(this),du(()=>{e=n(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(t){this.parseErrorsValidator&&(t?.removeValidators(this.parseErrorsValidator),t?.updateValueAndValidity({emitEvent:!1}))}};var Pe$1=class extends Ie$1{constructor(t,e,n){super(Nn(e),Mn(n,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(t,e){return this._find(t)||(this.controls[t]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(t,e,n={}){this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}removeControl(t,e={}){let n=this._find(t);n&&n._registerOnCollectionChange(()=>{}),delete this.controls[t],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(t,e,n={}){let r=this._find(t);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[t],e&&this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}contains(t){return this._find(t)?.enabled===!0}setValue(t,e={}){Ip(()=>{Oi(this,!0,t),Object.keys(t).forEach(n=>{Ti(this,!0,n),this.controls[n].setValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(t,e={}){t!=null&&(Object.keys(t).forEach(n=>{let r=this._find(n);r&&r.patchValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t={},e={}){this._forEachChild((n,r)=>{n.reset(t?t[r]:null,$(B({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new ee(this))}getRawValue(){return this._reduceChildren({},(t,e,n)=>(t[n]=e.getRawValue(),t))}_syncPendingControls(){let t=this._reduceChildren(!1,(e,n)=>n._syncPendingControls()?!0:e);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){Object.keys(this.controls).forEach(e=>{let n=this.controls[e];n&&t(n,e)})}_setUpControls(){this._forEachChild(t=>{t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(t){for(let[e,n]of Object.entries(this.controls))if(this.contains(e)&&t(n))return!0;return!1}_reduceValue(){return this._reduceChildren({},(e,n,r)=>((n.enabled||this.disabled)&&(e[r]=n.value),e))}_reduceChildren(t,e){let n=t;return this._forEachChild((r,o)=>{n=e(n,r,o)}),n}_allControlsDisabled(){for(let t of Object.keys(this.controls))if(this.controls[t].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(t){return Dn(this.controls,t)?this.controls[t]:null}};var qi={provide:J,useExisting:ro(()=>ft$1)};var ce$1=Promise.resolve();var ft$1=(()=>{class i extends J{callSetDisabledState;get submitted(){return Ip(this.submittedReactive)}_submitted=SE(()=>this.submittedReactive());submittedReactive=_o(!1);_directives=new Set;form;ngSubmit=new Pe$2;options;constructor(e,n,r){super(),this.callSetDisabledState=r,this.form=new Pe$1({},ct(e),ut$1(n))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){ce$1.then(()=>{e.control=this._findContainer(e.path).registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){ce$1.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){ce$1.then(()=>{let n=this._findContainer(e.path),r=new Pe$1({});An(r,e),n.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){ce$1.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,n){ce$1.then(()=>{this.form.get(e.path).setValue(n)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),Vn(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Re(this.control)),e?.target?.method===`dialog`}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static ɵfac=function(n){return new(n||i)(ui$1(dt,10),ui$1(mn,10),ui$1(En,8))};static ɵdir=uI({type:i,selectors:[[`form`,3,`ngNoForm`,``,3,`formGroup`,``,3,`formArray`,``],[`ng-form`],[``,`ngForm`,``]],hostBindings:function(n,r){n&1&&Yf(`submit`,function(a){return r.onSubmit(a)})(`reset`,function(){return r.onReset()})},inputs:{options:[0,`ngFormOptions`,`options`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[DE([qi]),Pf]})}return i})();function dn(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}function cn(i){return typeof i==`object`&&i!==null&&Object.keys(i).length===2&&`value`in i&&`disabled`in i}var Wi=class extends Ie$1{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(t=null,e,n){super(Nn(e),Mn(n,e)),this._applyFormState(t),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Le(e)&&(e.nonNullable||e.initialValueIsDefault)&&(cn(t)?this.defaultValue=t.value:this.defaultValue=t)}setValue(t,e={}){Ip(()=>{this.value=this._pendingValue=t,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(n=>n(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(t,e={}){this.setValue(t,e)}reset(t=this.defaultValue,e={}){this._applyFormState(t),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new ee(this))}_updateValue(){}_anyControls(t){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(t){this._onChange.push(t)}_unregisterOnChange(t){dn(this._onChange,t)}registerOnDisabledChange(t){this._onDisabledChange.push(t)}_unregisterOnDisabledChange(t){dn(this._onDisabledChange,t)}_forEachChild(t){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(t){cn(t)?(this.value=this._pendingValue=t.value,t.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=t}};var $i=i=>i instanceof Wi;var Zi=(()=>{class i extends J{callSetDisabledState;get submitted(){return Ip(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=SE(()=>this._submittedReactive());_submittedReactive=_o(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,n,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(n)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){this._checkFormPresent(),Object.hasOwn(e,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Oe$1(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let n=this.form.get(e.path);return e._setupWithForm(n,this.callSetDisabledState),n.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),n}getControl(e){return this.form.get(e.path)}removeControl(e){ln(e.control||null,e,!1),Ui(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,n){this.form.get(e.path).setValue(n)}onReset(){this.resetForm()}resetForm(e=void 0,n={}){this.form.reset(e,n),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,Vn(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Re(this.control)),e?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(e=>{let n=e.control,r=this.form.get(e.path);n!==r&&(ln(n||null,e),$i(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let n=this.form.get(e.path);An(n,e),n.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let n=this.form?.get(e.path);n&&zi(n,e)&&n.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Fn(this.form,this),this._oldForm&&Oe$1(this._oldForm,this)}_checkFormPresent(){this.form}static ɵfac=function(n){return new(n||i)(ui$1(dt,10),ui$1(mn,10),ui$1(En,8))};static ɵdir=uI({type:i,features:[Pf,xg]})}return i})();var Qi={provide:J,useExisting:ro(()=>mt$1)};var mt$1=(()=>{class i extends Zi{form=null;ngSubmit=new Pe$2;get control(){return this.form}static ɵfac=(()=>{let e;return function(r){return(e||(e=Zg(i)))(r||i)}})();static ɵdir=uI({type:i,selectors:[[``,`formGroup`,``]],hostBindings:function(n,r){n&1&&Yf(`submit`,function(a){return r.onSubmit(a)})(`reset`,function(){return r.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[DE([Qi]),Pf]})}return i})();var Rn=new S(``);var In=new S(`MAT_INPUT_VALUE_ACCESSOR`);var Tn=(()=>{class i{isErrorState(e,n){return!!(e&&e.invalid&&(e.touched||n&&n.submitted))}isSignalErrorState(e){if(!e)return!1;let n=e().invalid(),r=e().touched();return n&&r}static ɵfac=function(n){return new(n||i)};static ɵprov=lr({token:i,factory:i.ɵfac})}return i})();var je=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(t,e,n,r,o){this._defaultMatcher=t,this._parentFormGroup=n,this._parentForm=r,this._stateChanges=o,e?Ps(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let t=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==t&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(t){if(this.formField&&t?.isSignalErrorState)return t.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,n=this.ngControl?this.ngControl.control:null;return t?.isErrorState(n,e)??!1}};var Xi=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var Yi=new S(`MAT_INPUT_CONFIG`);var ta$1=(()=>{class i{_elementRef=E(ur);_platform=E(oe$1);ngControl=E(ke$1,{optional:!0,self:!0});_autofillMonitor=E(nn);_ngZone=E(_e$2);_formField=E(it$1,{optional:!0});_renderer=E(ha$1);_uid=E(io).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=E(Yi,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new Z;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=my(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(me$1.required)??!1}set required(e){this._required=my(e)}_required;get type(){return this._type}set type(e){this._type=e||`text`,this._validateType(),!this._isTextarea&&Jg().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=my(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(e=>Jg().has(e));constructor(){let e=E(ft$1,{optional:!0}),n=E(mt$1,{optional:!0}),r=E(Tn),o=E(In,{optional:!0,self:!0}),a=E(Rn,{optional:!0,self:!0}),f=this._elementRef.nativeElement,P=f.nodeName.toLowerCase();o?Ps(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=f,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(f,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new je(r,a||this.ngControl,n,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=P===`select`,this._isTextarea=P===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=f.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&du(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let n=this._elementRef.nativeElement;n.type===`number`?(n.type=`text`,n.setSelectionRange(0,0),n.type=`number`):n.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let n=this._elementRef.nativeElement;this._previousPlaceholder=e,e?n.setAttribute(`placeholder`,e):n.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){Xi.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,n=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&n&&n.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let n=this._elementRef.nativeElement;e.length?n.setAttribute(`aria-describedby`,e.join(` `)):n.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let n=e.target;!n.value&&n.selectionStart===0&&n.selectionEnd===0&&(n.setSelectionRange(1,1),n.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(n,r){n&1&&Yf(`focus`,function(){return r._focusChanged(!0)})(`blur`,function(){return r._focusChanged(!1)})(`input`,function(){return r._onInput()}),n&2&&(Qf(`id`,r.id)(`disabled`,r.disabled&&!r.disabledInteractive)(`required`,r.required),$f(`name`,r.name||null)(`readonly`,r._getReadonlyAttribute())(`aria-disabled`,r.disabled&&r.disabledInteractive?`true`:null)(`aria-invalid`,r.empty&&r.required?null:r.errorState)(`aria-required`,r.required)(`id`,r.id),op(`mat-input-server`,r._isServer)(`mat-mdc-form-field-textarea-control`,r._isInFormField&&r._isTextarea)(`mat-mdc-form-field-input-control`,r._isInFormField)(`mat-mdc-input-disabled-interactive`,r.disabledInteractive)(`mdc-text-field__input`,r._isInFormField)(`mat-mdc-native-select-inline`,r._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,GL]},exportAs:[`matInput`],features:[DE([{provide:nt$1,useExisting:i}]),xg]})}return i})();var na$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=aI({type:i});static ɵinj=pl({imports:[rt$1,rt$1,rn,Pe$3]})}return i})();var Ki=[`*`];var Ji=[[[``,`mat-card-avatar`,``],[``,`matCardAvatar`,``]],[[`mat-card-title`],[`mat-card-subtitle`],[``,`mat-card-title`,``],[``,`mat-card-subtitle`,``],[``,`matCardTitle`,``],[``,`matCardSubtitle`,``]],`*`];var er=[`[mat-card-avatar], [matCardAvatar]`,`mat-card-title, mat-card-subtitle,
      [mat-card-title], [mat-card-subtitle],
      [matCardTitle], [matCardSubtitle]`,`*`];var tr=new S(`MAT_CARD_CONFIG`);var ua$1=(()=>{class i{appearance;constructor(){let e=E(tr,{optional:!0});this.appearance=e?.appearance||`raised`}static ɵfac=function(n){return new(n||i)};static ɵcmp=iI({type:i,selectors:[[`mat-card`]],hostAttrs:[1,`mat-mdc-card`,`mdc-card`],hostVars:8,hostBindings:function(n,r){n&2&&op(`mat-mdc-card-outlined`,r.appearance===`outlined`)(`mdc-card--outlined`,r.appearance===`outlined`)(`mat-mdc-card-filled`,r.appearance===`filled`)(`mdc-card--filled`,r.appearance===`filled`)},inputs:{appearance:`appearance`},exportAs:[`matCard`],ngContentSelectors:Ki,decls:1,vars:0,template:function(n,r){n&1&&(HI(),BI(0))},styles:[`.mat-mdc-card {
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
`],encapsulation:2})}return i})();var fa=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[`mat-card-title`],[``,`mat-card-title`,``],[``,`matCardTitle`,``]],hostAttrs:[1,`mat-mdc-card-title`]})}return i})();var ma$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[`mat-card-content`]],hostAttrs:[1,`mat-mdc-card-content`]})}return i})();var ha=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[`mat-card-subtitle`],[``,`mat-card-subtitle`,``],[``,`matCardSubtitle`,``]],hostAttrs:[1,`mat-mdc-card-subtitle`]})}return i})();var pa$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=iI({type:i,selectors:[[`mat-card-header`]],hostAttrs:[1,`mat-mdc-card-header`],ngContentSelectors:er,decls:4,vars:0,consts:[[1,`mat-mdc-card-header-text`]],template:function(n,r){n&1&&(HI(Ji),BI(0),uc(1,`div`,0),BI(2,1),dc(),BI(3,2))},encapsulation:2})}return i})();var ga$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=uI({type:i,selectors:[[``,`mat-card-avatar`,``],[``,`matCardAvatar`,``]],hostAttrs:[1,`mat-mdc-card-avatar`]})}return i})();var _a$1=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=aI({type:i});static ɵinj=pl({imports:[Pe$3]})}return i})();var nr=(()=>{class i{_listeners=[];notify(e,n){for(let r of this._listeners)r(e,n)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(n=>e!==n)}}ngOnDestroy(){this._listeners=[]}static ɵfac=function(n){return new(n||i)};static ɵprov=lr({token:i,factory:i.ɵfac})}return i})();var ht$1=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new Z;bulk={select:t=>this._select(t),deselect:t=>this._deselect(t),setSelection:t=>this._setSelection(t)};constructor(t=!1,e,n=!0,r){this._multiple=t,this._emitChanges=n,this.compareWith=r,e&&e.length&&(t?e.forEach(o=>this._markSelected(o)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...t){return this._select(t)}deselect(...t){return this._deselect(t)}setSelection(...t){return this._setSelection(t)}toggle(t){return this.isSelected(t)?this.deselect(t):this.select(t)}clear(t=!0){this._unmarkAll();let e=this._hasQueuedChanges();return t&&this._emitChangeEvent(),e}isSelected(t){return this._selection.has(this._getConcreteValue(t))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(t){this._multiple&&this.selected&&this._selected.sort(t)}isMultipleSelection(){return this._multiple}_select(t){this._verifyValueAssignment(t),t.forEach(n=>this._markSelected(n));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(t){this._verifyValueAssignment(t),t.forEach(n=>this._unmarkSelected(n));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(t){this._verifyValueAssignment(t);let e=this.selected,n=new Set(t.map(o=>this._getConcreteValue(o)));t.forEach(o=>this._markSelected(o)),e.filter(o=>!n.has(this._getConcreteValue(o,n))).forEach(o=>this._unmarkSelected(o));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(t){t=this._getConcreteValue(t),this.isSelected(t)||(this._multiple||this._unmarkAll(),this.isSelected(t)||this._selection.add(t),this._emitChanges&&this._selectedToEmit.push(t))}_unmarkSelected(t){t=this._getConcreteValue(t),this.isSelected(t)&&(this._selection.delete(t),this._emitChanges&&this._deselectedToEmit.push(t))}_unmarkAll(){this.isEmpty()||this._selection.forEach(t=>this._unmarkSelected(t))}_verifyValueAssignment(t){t.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(t,e){if(this.compareWith){e=e??this._selection;for(let n of e)if(this.compareWith(t,n))return n;return t}else return t}};var he=class{_attachedHost=null;attach(t){return this._attachedHost=t,t.attach(this)}detach(){let t=this._attachedHost;t!=null&&(this._attachedHost=null,t.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(t){this._attachedHost=t}};var pt$1=class extends he{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(t,e,n,r,o,a){super(),this.component=t,this.viewContainerRef=e,this.injector=n,this.projectableNodes=r,this.bindings=o||null,this.directives=a||null}};var gt$1=class extends he{templateRef;viewContainerRef;context;injector;constructor(t,e,n,r){super(),this.templateRef=t,this.viewContainerRef=e,this.context=n,this.injector=r}get origin(){return this.templateRef.elementRef}attach(t,e=this.context){return this.context=e,super.attach(t)}detach(){return this.context=void 0,super.detach()}};var _t$1=class extends he{element;constructor(t){super(),this.element=t instanceof ur?t.nativeElement:t}};var Be=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(t){if(t instanceof pt$1)return this._attachedPortal=t,this.attachComponentPortal(t);if(t instanceof gt$1)return this._attachedPortal=t,this.attachTemplatePortal(t);if(this.attachDomPortal&&t instanceof _t$1)return this._attachedPortal=t,this.attachDomPortal(t)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(t){this._disposeFn=t}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var On=class extends Be{outletElement;_appRef;_defaultInjector;constructor(t,e,n){super(),this.outletElement=t,this._appRef=e,this._defaultInjector=n}attachComponentPortal(t){let e;if(t.viewContainerRef){let n=t.injector||t.viewContainerRef.injector,r=n.get(gn$2,null,{optional:!0})||void 0;e=t.viewContainerRef.createComponent(t.component,{index:t.viewContainerRef.length,injector:n,ngModuleRef:r,projectableNodes:t.projectableNodes||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0}),this.setDisposeFn(()=>e.destroy())}else{let n=this._appRef,r=t.injector||this._defaultInjector||he$1.NULL,o=r.get(oe,n.injector);e=ZL(t.component,{elementInjector:r,environmentInjector:o,projectableNodes:t.projectableNodes||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0}),n.attachView(e.hostView),this.setDisposeFn(()=>{n.viewCount>0&&n.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=t,e}attachTemplatePortal(t){let e=t.viewContainerRef,n=e.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return n.rootNodes.forEach(r=>this.outletElement.appendChild(r)),n.detectChanges(),this.setDisposeFn(()=>{let r=e.indexOf(n);r!==-1&&e.remove(r)}),this._attachedPortal=t,n}attachDomPortal=t=>{let e=t.element;e.parentNode;let n=this.outletElement.ownerDocument.createComment(`dom-portal`);e.parentNode.insertBefore(n,e),this.outletElement.appendChild(e),this._attachedPortal=t,super.setDisposeFn(()=>{n.parentNode&&n.parentNode.replaceChild(e,n)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(t){return t.hostView.rootNodes[0]}};var Ra=(()=>{class i extends Be{_moduleRef=E(gn$2,{optional:!0});_document=E(Qn$1);_viewContainerRef=E(di$1);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new Pe$2;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let n=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,r=n.createComponent(e.component,{index:n.length,injector:e.injector||n.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return n!==this._viewContainerRef&&this._getRootNode().appendChild(r.hostView.rootNodes[0]),super.setDisposeFn(()=>r.destroy()),this._attachedPortal=e,this._attachedRef=r,this.attached.emit(r),r}attachTemplatePortal(e){e.setAttachedHost(this);let n=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=n,this.attached.emit(n),n}attachDomPortal=e=>{let n=e.element;n.parentNode;let r=this._document.createComment(`dom-portal`);e.setAttachedHost(this),n.parentNode.insertBefore(r,n),this._getRootNode().appendChild(n),this._attachedPortal=e,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(n,r)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static ɵfac=(()=>{let e;return function(r){return(e||(e=Zg(i)))(r||i)}})();static ɵdir=uI({type:i,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[Pf]})}return i})();var Ia=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=aI({type:i});static ɵinj=pl({})}return i})();var R=new S(`CdkAccordion`);var fe$1=(()=>{class t{_stateChanges=new Z;_openCloseAllActions=new Z;id=E(io).getId(`cdk-accordion-`);multi=!1;openAll(){this.multi&&this._openCloseAllActions.next(!0)}closeAll(){this._openCloseAllActions.next(!1)}ngOnChanges(e){this._stateChanges.next(e)}ngOnDestroy(){this._stateChanges.complete(),this._openCloseAllActions.complete()}static ɵfac=function(n){return new(n||t)};static ɵdir=uI({type:t,selectors:[[`cdk-accordion`],[``,`cdkAccordion`,``]],inputs:{multi:[2,`multi`,`multi`,GL]},exportAs:[`cdkAccordion`],features:[DE([{provide:R,useExisting:t}]),xg]})}return t})();var be=(()=>{class t{accordion=E(R,{optional:!0,skipSelf:!0});_changeDetectorRef=E(WL);_expansionDispatcher=E(nr);_openCloseAllSubscription=U$1.EMPTY;closed=new Pe$2;opened=new Pe$2;destroyed=new Pe$2;expandedChange=new Pe$2;id=E(io).getId(`cdk-accordion-child-`);get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let n=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,n)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=_o(!1);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,n)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===n&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static ɵfac=function(n){return new(n||t)};static ɵdir=uI({type:t,selectors:[[`cdk-accordion-item`],[``,`cdkAccordionItem`,``]],inputs:{expanded:[2,`expanded`,`expanded`,GL],disabled:[2,`disabled`,`disabled`,GL]},outputs:{closed:`closed`,opened:`opened`,destroyed:`destroyed`,expandedChange:`expandedChange`},exportAs:[`cdkAccordionItem`],features:[DE([{provide:R,useValue:void 0}])]})}return t})();var _e$1=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=aI({type:t});static ɵinj=pl({})}return t})();var Ne=[`body`];var Me=[`bodyWrapper`];var Ae=[[[`mat-expansion-panel-header`]],`*`,[[`mat-action-row`]]];var De=[`mat-expansion-panel-header`,`*`,`mat-action-row`];function Pe(t,we){}var ke=[[[`mat-panel-title`]],[[`mat-panel-description`]],`*`];var Te=[`mat-panel-title`,`mat-panel-description`,`*`];function Ie(t,we){t&1&&(uc(0,`span`,1),tu(),uc(1,`svg`,2),qf(2,`path`,3),dc()())}var j$1=new S(`MAT_ACCORDION`);var ye=new S(`MAT_EXPANSION_PANEL`);var He=(()=>{class t{_template=E(rr);_expansionPanel=E(ye,{optional:!0});static ɵfac=function(n){return new(n||t)};static ɵdir=uI({type:t,selectors:[[`ng-template`,`matExpansionPanelContent`,``]]})}return t})();var ve=new S(`MAT_EXPANSION_PANEL_DEFAULT_OPTIONS`);var Oe=(()=>{class t extends be{_viewContainerRef=E(di$1);_animationsDisabled=Ut$2();_document=E(Qn$1);_ngZone=E(_e$2);_elementRef=E(ur);_renderer=E(ha$1);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new Pe$2;afterCollapse=new Pe$2;_inputChanges=new Z;accordion=E(j$1,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=E(io).getId(`mat-expansion-panel-header-`);constructor(){super();let e=E(ve,{optional:!0});this._expansionDispatcher=E(nr),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?`expanded`:`collapsed`}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(yh(null),Bt$1(()=>this.expanded&&!this._portal),_i$1(1)).subscribe(()=>{this._portal=new gt$1(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,n=this._body.nativeElement;return e===n||n.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:n})=>{e===this._bodyWrapper?.nativeElement&&n===`grid-template-rows`&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,`transitionend`,this._transitionEndListener),e.classList.add(`mat-expansion-panel-animations-enabled`)},200)})}static ɵfac=function(n){return new(n||t)};static ɵcmp=iI({type:t,selectors:[[`mat-expansion-panel`]],contentQueries:function(n,a,r){if(n&1&&Kf(r,He,5),n&2){let o;UI(o=WI())&&(a._lazyContent=o.first)}},viewQuery:function(n,a){if(n&1&&Jf(Ne,5)(Me,5),n&2){let r;UI(r=WI())&&(a._body=r.first),UI(r=WI())&&(a._bodyWrapper=r.first)}},hostAttrs:[1,`mat-expansion-panel`],hostVars:4,hostBindings:function(n,a){n&2&&op(`mat-expanded`,a.expanded)(`mat-expansion-panel-spacing`,a._hasSpacing())},inputs:{hideToggle:[2,`hideToggle`,`hideToggle`,GL],togglePosition:`togglePosition`},outputs:{afterExpand:`afterExpand`,afterCollapse:`afterCollapse`},exportAs:[`matExpansionPanel`],features:[DE([{provide:j$1,useValue:void 0},{provide:ye,useExisting:t}]),Pf,xg],ngContentSelectors:De,decls:9,vars:4,consts:[[`bodyWrapper`,``],[`body`,``],[1,`mat-expansion-panel-content-wrapper`],[`role`,`region`,1,`mat-expansion-panel-content`,3,`id`],[1,`mat-expansion-panel-body`],[3,`cdkPortalOutlet`]],template:function(n,a){n&1&&(HI(Ae),BI(0),Jo(1,`div`,2,0)(3,`div`,3,1)(5,`div`,4),BI(6,1),jf(7,Pe,0,0,`ng-template`,5),lc(),BI(8,2),lc()()),n&2&&(Oy(),$f(`inert`,a.expanded?null:``),Oy(2),Uf(`id`,a.id),$f(`aria-labelledby`,a._headerId),Oy(4),Uf(`cdkPortalOutlet`,a._portal))},dependencies:[Ra],styles:[`.mat-expansion-panel {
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
`],encapsulation:2})}return t})();var Fe=(()=>{class t{panel=E(Oe,{host:!0});_element=E(ur);_focusMonitor=E(eo);_changeDetectorRef=E(WL);_parentChangeSubscription=U$1.EMPTY;constructor(){E(Rn$1).load(Us);let e=this.panel,n=E(ve,{optional:!0}),a=E(new Ep(`tabindex`),{optional:!0}),r=e.accordion?e.accordion._stateChanges.pipe(Bt$1(o=>!!(o.hideToggle||o.togglePosition))):ct$1;this.tabIndex=parseInt(a||``)||0,this._parentChangeSubscription=ih(e.opened,e.closed,r,e._inputChanges.pipe(Bt$1(o=>!!(o.hideToggle||o.disabled||o.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(Bt$1(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,`program`)),n&&(this.expandedHeight=n.expandedHeight,this.collapsedHeight=n.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:Is(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,n){e?this._focusMonitor.focusVia(this._element,e,n):this._element.nativeElement.focus(n)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static ɵfac=function(n){return new(n||t)};static ɵcmp=iI({type:t,selectors:[[`mat-expansion-panel-header`]],hostAttrs:[`role`,`button`,1,`mat-expansion-panel-header`,`mat-focus-indicator`],hostVars:13,hostBindings:function(n,a){n&1&&Yf(`click`,function(){return a._toggle()})(`keydown`,function(o){return a._keydown(o)}),n&2&&($f(`id`,a.panel._headerId)(`tabindex`,a.disabled?-1:a.tabIndex)(`aria-controls`,a._getPanelId())(`aria-expanded`,a._isExpanded())(`aria-disabled`,a.panel.disabled),rp(`height`,a._getHeaderHeight()),op(`mat-expanded`,a._isExpanded())(`mat-expansion-toggle-indicator-after`,a._getTogglePosition()===`after`)(`mat-expansion-toggle-indicator-before`,a._getTogglePosition()===`before`))},inputs:{expandedHeight:`expandedHeight`,collapsedHeight:`collapsedHeight`,tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:zL(e)]},ngContentSelectors:Te,decls:5,vars:3,consts:[[1,`mat-content`],[1,`mat-expansion-indicator`],[`xmlns`,`http://www.w3.org/2000/svg`,`viewBox`,`0 -960 960 960`,`aria-hidden`,`true`,`focusable`,`false`],[`d`,`M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z`]],template:function(n,a){n&1&&(HI(ke),uc(0,`span`,0),BI(1),BI(2,1),BI(3,2),dc(),bI(4,Ie,3,0,`span`,1)),n&2&&(op(`mat-content-hide-toggle`,!a._showToggle()),Oy(4),_I(a._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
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
`],encapsulation:2})}return t})();var gn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵdir=uI({type:t,selectors:[[`mat-panel-description`]],hostAttrs:[1,`mat-expansion-panel-header-description`]})}return t})();var un=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵdir=uI({type:t,selectors:[[`mat-panel-title`]],hostAttrs:[1,`mat-expansion-panel-header-title`]})}return t})();var xn=(()=>{class t extends fe$1{_keyManager;_ownHeaders=new Bo;_headers;hideToggle=!1;displayMode=`default`;togglePosition=`after`;ngAfterContentInit(){this._headers.changes.pipe(yh(this._headers)).subscribe(e=>{this._ownHeaders.reset(e.filter(n=>n.panel.accordion===this)),this._ownHeaders.notifyOnChanges()}),this._keyManager=new ro$1(this._ownHeaders).withWrap().withHomeAndEnd()}_handleHeaderKeydown(e){this._keyManager.onKeydown(e)}_handleHeaderFocus(e){this._keyManager.updateActiveItem(e)}ngOnDestroy(){super.ngOnDestroy(),this._keyManager?.destroy(),this._ownHeaders.destroy()}static ɵfac=(()=>{let e;return function(a){return(e||(e=Zg(t)))(a||t)}})();static ɵdir=uI({type:t,selectors:[[`mat-accordion`]],contentQueries:function(n,a,r){if(n&1&&Kf(r,Fe,5),n&2){let o;UI(o=WI())&&(a._headers=o)}},hostAttrs:[1,`mat-accordion`],hostVars:2,hostBindings:function(n,a){n&2&&op(`mat-accordion-multi`,a.multi)},inputs:{hideToggle:[2,`hideToggle`,`hideToggle`,GL],displayMode:`displayMode`,togglePosition:`togglePosition`},exportAs:[`matAccordion`],features:[DE([{provide:j$1,useExisting:t}]),Pf]})}return t})();var fn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=aI({type:t});static ɵinj=pl({imports:[_e$1,Ia,Pe$3]})}return t})();function C(r,e){let v=!e?.manualCleanup?e?.injector?.get(ie)??E(ie):null,a=f(e?.equal),n;e?.requireSync?n=_o({kind:0},{equal:a}):n=_o({kind:1,value:e?.initialValue},{equal:a});let s,d=r.subscribe({next:t=>n.set({kind:1,value:t}),error:t=>{n.set({kind:2,error:t}),s?.()},complete:()=>{s?.()}});if(e?.requireSync&&n().kind===0)throw new M(601,!1);return s=v?.onDestroy(d.unsubscribe.bind(d)),SE(()=>{let t=n();switch(t.kind){case 1:return t.value;case 2:throw t.error;case 0:throw new M(601,!1)}},{equal:e?.equal})}function f(r=Object.is){return(e,o)=>e.kind===1&&o.kind===1&&r(e.value,o.value)}var nt=`@`;var ot=(()=>{class a{doc;delegate;zone;animationType;moduleImpl;_rendererFactoryPromise=null;scheduler=null;injector=E(he$1);loadingSchedulerFn=E(it,{optional:!0});_engine;constructor(e,o,d,m,g){this.doc=e,this.delegate=o,this.zone=d,this.animationType=m,this.moduleImpl=g}ngOnDestroy(){this._engine?.flush()}loadImpl(){let e=()=>this.moduleImpl??import(`./chunk-DHYHSsQ2.js`).then(d=>d),o;return this.loadingSchedulerFn?o=this.loadingSchedulerFn(e):o=e(),o.catch(d=>{throw new M(5300,!1)}).then(({ɵcreateEngine:d,ɵAnimationRendererFactory:m})=>{this._engine=d(this.animationType,this.doc);let g=new m(this.delegate,this._engine,this.zone);return this.delegate=g,g})}createRenderer(e,o){let d=this.delegate.createRenderer(e,o);if(d.ɵtype===0)return d;typeof d.throwOnSyntheticProps==`boolean`&&(d.throwOnSyntheticProps=!1);let m=new xe(d);return o?.data?.animation&&!this._rendererFactoryPromise&&(this._rendererFactoryPromise=this.loadImpl()),this._rendererFactoryPromise?.then(g=>{let T=g.createRenderer(e,o);m.use(T),this.scheduler??=this.injector.get(Me$1,null,{optional:!0}),this.scheduler?.notify(10)}).catch(g=>{m.use(d)}),m}begin(){this.delegate.begin?.()}end(){this.delegate.end?.()}whenRenderingDone(){return this.delegate.whenRenderingDone?.()??Promise.resolve()}componentReplaced(e){this._engine?.flush(),this.delegate.componentReplaced?.(e)}static ɵfac=function(o){Tv()};static ɵprov=se$1({token:a,factory:a.ɵfac})}return a})();var xe=class{delegate;replay=[];ɵtype=1;constructor(t){this.delegate=t}use(t){if(this.delegate=t,this.replay!==null){for(let e of this.replay)e(t);this.replay=null}}get data(){return this.delegate.data}destroy(){this.replay=null,this.delegate.destroy()}createElement(t,e){return this.delegate.createElement(t,e)}createComment(t){return this.delegate.createComment(t)}createText(t){return this.delegate.createText(t)}get destroyNode(){return this.delegate.destroyNode}appendChild(t,e){this.delegate.appendChild(t,e)}insertBefore(t,e,o,d){this.delegate.insertBefore(t,e,o,d)}removeChild(t,e,o,d){this.delegate.removeChild(t,e,o,d)}selectRootElement(t,e){return this.delegate.selectRootElement(t,e)}parentNode(t){return this.delegate.parentNode(t)}nextSibling(t){return this.delegate.nextSibling(t)}setAttribute(t,e,o,d){this.delegate.setAttribute(t,e,o,d)}removeAttribute(t,e,o){this.delegate.removeAttribute(t,e,o)}addClass(t,e){this.delegate.addClass(t,e)}removeClass(t,e){this.delegate.removeClass(t,e)}setStyle(t,e,o,d){this.delegate.setStyle(t,e,o,d)}removeStyle(t,e,o){this.delegate.removeStyle(t,e,o)}setProperty(t,e,o){this.shouldReplay(e)&&this.replay.push(d=>d.setProperty(t,e,o)),this.delegate.setProperty(t,e,o)}setValue(t,e){this.delegate.setValue(t,e)}listen(t,e,o,d){return this.shouldReplay(e)&&this.replay.push(m=>m.listen(t,e,o,d)),this.delegate.listen(t,e,o,d)}shouldReplay(t){return this.replay!==null&&t.startsWith(nt)}};var it=new S(``);function Xe(a=`animations`){return Pt$1(`NgAsyncAnimations`),uo([{provide:or,useFactory:()=>new ot(E(Qn$1),E(pi$1),E(_e$2),a)},{provide:dg,useValue:a===`noop`?`NoopAnimations`:`BrowserAnimations`}])}function Ze(a){let[t,e]=a.split(` `);return[t,parseInt(e,10)]}function rt(a){return[...a].sort((t,e)=>{let[o,d]=Ze(t.unidade),[m,g]=Ze(e.unidade);return o.localeCompare(m)||d-g})}var j=class a{http=E(or$1);boletosMes$=this.http.get(`data/boletos.json`).pipe(qe(t=>$(B({},t),{boletos:rt(t.boletos)})),Yc(1));carregar(){return this.boletosMes$}static ɵfac=function(e){return new(e||a)};static ɵprov=se$1({token:a,factory:a.ɵfac,providedIn:`root`})};var mt=(a,t)=>t.documento;function pt(a,t){if(a&1&&(Jo(0,`span`,3),hE(1),lc(),Jo(2,`span`,13),hE(3),lc(),Jo(4,`span`,13),hE(5),lc()),a&2){let e=t,o=jI();Oy(),dp(``,e.mes,` — `,e.condominio),Oy(2),hc(`Pagador: `,e.pagador),Oy(2),dp(`Vencimento: `,o.formatarData(e.vencimento),` • Banco `,e.banco)}}function ut(a,t){a&1&&(Jo(0,`span`,3),hE(1,`Carregando boletos…`),lc())}function _t(a,t){if(a&1&&(Jo(0,`div`,17),hE(1),lc()),a&2){let e=jI().$implicit,o=jI();Oy(),dp(`Doc. `,e.documento,` • Venc. `,o.formatarData(t.vencimento))}}function gt(a,t){if(a&1){let e=LI();Jo(0,`mat-card`,10)(1,`mat-card-content`)(2,`div`,14)(3,`span`,15),hE(4),lc(),Jo(5,`span`,16),hE(6),lc()(),bI(7,_t,2,2,`div`,17),Jo(8,`div`,18)(9,`div`,19),hE(10),lc(),Jo(11,`button`,20),Yf(`click`,function(){let d=Hl(e).$implicit;return Bl(jI().copiar(d))}),hE(12),lc()()()()}if(a&2){let e,o=t.$implicit,d=jI();Oy(4),hc(`Unidade `,o.unidade),Oy(2),up(d.formatarMoeda(o.valor)),Oy(),_I((e=d.dados())?7:-1,e),Oy(3),up(o.linhaDigitavel),Oy(),op(`boleto__copiar--copiado`,d.copiadoId()===o.documento),Oy(),hc(` `,d.copiadoId()===o.documento?`Copiado!`:`Copiar`,` `)}}function xt(a,t){a&1&&(Jo(0,`p`,11),hE(1,`Nenhum boleto encontrado para essa busca.`),lc())}var se=class a{boletosService=E(j);dados=C(this.boletosService.carregar());busca=_o(``);copiadoId=_o(null);boletosFiltrados=SE(()=>{let t=this.dados();if(!t)return[];let e=this.busca().trim().toLowerCase();return e?t.boletos.filter(o=>o.unidade.toLowerCase().includes(e)):t.boletos});totalBoletos=SE(()=>this.dados()?.boletos.length??0);totalValor=SE(()=>(this.dados()?.boletos??[]).reduce((t,e)=>t+e.valor,0));formatarMoeda(t){return t.toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`})}formatarData(t){let[e,o,d]=t.split(`-`);return`${d}/${o}/${e}`}async copiar(t){let e=t.linhaDigitavel;try{await navigator.clipboard.writeText(e)}catch{let o=document.createElement(`textarea`);o.value=e,o.style.position=`fixed`,o.style.opacity=`0`,document.body.appendChild(o),o.focus(),o.select(),document.execCommand(`copy`),document.body.removeChild(o)}this.copiadoId.set(t.documento),setTimeout(()=>{this.copiadoId()===t.documento&&this.copiadoId.set(null)},1500)}static ɵfac=function(e){return new(e||a)};static ɵcmp=iI({type:a,selectors:[[`app-boletos-page`]],decls:22,vars:4,consts:[[`campoBusca`,``],[1,`cabecalho`],[1,`cabecalho__conteudo`],[1,`cabecalho__titulo`],[1,`resumo`],[1,`resumo__total`],[1,`conteudo`],[`appearance`,`outline`,1,`busca`],[`matPrefix`,``],[`matInput`,``,`placeholder`,`Ex.: FL 0604`,3,`input`],[`appearance`,`outlined`,1,`boleto`],[1,`vazio`],[1,`rodape`],[1,`cabecalho__info`],[1,`boleto__topo`],[1,`boleto__unidade`],[1,`boleto__valor`],[1,`boleto__meta`],[1,`boleto__linha-row`],[1,`boleto__linha`],[`mat-flat-button`,``,`color`,`primary`,1,`boleto__copiar`,3,`click`]],template:function(e,o){if(e&1){let d=LI();Jo(0,`mat-toolbar`,1)(1,`div`,2),bI(2,pt,6,5)(3,ut,2,0,`span`,3),lc()(),Jo(4,`div`,4)(5,`span`),hE(6),lc(),Jo(7,`span`,5),hE(8),lc()(),Jo(9,`main`,6)(10,`mat-form-field`,7)(11,`mat-label`),hE(12,`Buscar unidade`),lc(),Jo(13,`mat-icon`,8),hE(14,`search`),lc(),Jo(15,`input`,9,0),Yf(`input`,function(){Hl(d);let g=GI(16);return Bl(o.busca.set(g.value))}),lc()(),NI(17,gt,13,7,`mat-card`,10,mt,!1,xt,2,0,`p`,11),lc(),Jo(20,`footer`,12),hE(21,`Toque em "Copiar" para copiar a linha digitável do boleto.`),lc()}if(e&2){let d;Oy(2),_I((d=o.dados())?2:3,d),Oy(4),hc(``,o.totalBoletos(),` boletos`),Oy(2),up(o.formatarMoeda(o.totalValor())),Oy(9),SI(o.boletosFiltrados())}},dependencies:[yv,bv,rt$1,tn,et$1,ci,na$1,ta$1,_a$1,ua$1,ma$1,e_,Qy,__,y_],styles:[`[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;width:100%}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85}.resumo[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin:-10px 12px 8px;padding:12px 16px;border-radius:12px;background:var(--%NS%mat-sys-surface-container);font:var(--%NS%mat-sys-body-medium);box-shadow:0 1px 3px #0000001f}.resumo__total[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium);color:var(--%NS%mat-sys-primary)}.conteudo[_ngcontent-%COMP%]{display:block;padding:4px 12px 24px}.busca[_ngcontent-%COMP%]{width:100%;margin-bottom:8px}.boleto[_ngcontent-%COMP%]{margin-bottom:10px}.boleto__topo[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:4px}.boleto__unidade[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);color:var(--%NS%mat-sys-primary)}.boleto__valor[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);white-space:nowrap}.boleto__meta[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);margin-bottom:8px}.boleto__linha-row[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px}.boleto__linha[_ngcontent-%COMP%]{flex:1;min-width:0;background:var(--%NS%mat-sys-surface-container-highest);border-radius:8px;padding:8px 10px;font-family:Courier New,monospace;font-size:.8rem;word-break:break-all}.boleto__copiar[_ngcontent-%COMP%]{align-self:stretch;min-height:40px}.boleto__copiar--copiado[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-tertiary)!important}.vazio[_ngcontent-%COMP%]{text-align:center;color:var(--%NS%mat-sys-on-surface-variant);padding:24px 0}.rodape[_ngcontent-%COMP%]{text-align:center;font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);padding:8px 16px 28px}@media(min-width:600px){.cabecalho__conteudo[_ngcontent-%COMP%], .resumo[_ngcontent-%COMP%], .conteudo[_ngcontent-%COMP%], .rodape[_ngcontent-%COMP%]{max-width:640px;margin-left:auto;margin-right:auto}.resumo[_ngcontent-%COMP%]{margin-top:-14px}.boleto__linha-row[_ngcontent-%COMP%]{flex-direction:row;align-items:stretch}.boleto__copiar[_ngcontent-%COMP%]{flex-shrink:0;align-self:auto}}`]})};var fe=a=>{let t=E(cc),e=a.paramMap.get(`codigo`)??``;return t.contrato(e)?!0:E(Ke).createUrlTree([`/checagem`])};var U=class a{http=E(or$1);extrato$=this.http.get(`data/extrato-financeiro.json`).pipe(Yc(1));carregar(){return this.extrato$}static ɵfac=function(e){return new(e||a)};static ɵprov=se$1({token:a,factory:a.ɵfac,providedIn:`root`})};var vt=(a,t)=>t.pagador;var ft=(a,t)=>t.unidade;var bt=(a,t)=>t.destinatario;var ce=(a,t)=>t.data+t.valor+t.tipoLancamento;var ht=(a,t)=>t.documento+t.data;var yt=(a,t)=>t.descricao+t.data;var Ct=(a,t)=>t.tipo;var St=(a,t)=>t.data+t.descricao;function Mt(a,t){if(a&1&&(Jo(0,`span`,3),hE(1),lc()),a&2){let e=t;Oy(),dp(`Período: `,e.d.periodoInicio,` a `,e.d.periodoFim)}}function Pt(a,t){a&1&&(Jo(0,`span`,3),hE(1,`Carregando extrato…`),lc())}function Et(a,t){if(a&1&&(Jo(0,`span`,20),hE(1),lc()),a&2){let e=jI().$implicit;Oy(),up(e.tipoLancamento)}}function It(a,t){if(a&1&&(Jo(0,`div`,19)(1,`span`,15),hE(2),lc(),Jo(3,`span`,17),hE(4),lc(),bI(5,Et,2,1,`span`,20),lc()),a&2){let e=t.$implicit,o=jI(3);Oy(2),up(e.data),Oy(2),up(o.brl(e.valor)),Oy(),_I(e.tipoLancamento?5:-1)}}function Ot(a,t){if(a&1&&(Jo(0,`div`,12)(1,`div`,14)(2,`span`,15),hE(3),lc(),Jo(4,`span`,16),hE(5),lc(),Jo(6,`span`,17),hE(7),lc()(),Jo(8,`div`,18),NI(9,It,6,3,`div`,19,ce),lc()()),a&2){let e=t.$implicit,o=jI(2);Oy(3),up(e.pagador),Oy(2),hc(``,e.qtd,`x`),Oy(2),up(o.brl(e.total)),Oy(2),SI(e.transacoes)}}function wt(a,t){if(a&1&&(Jo(0,`span`,20),hE(1),lc()),a&2){let e=jI().$implicit;Oy(),up(e.tipoLancamento)}}function Tt(a,t){if(a&1&&(Jo(0,`div`,13)(1,`span`,15),hE(2),lc(),Jo(3,`span`,16),hE(4),lc(),Jo(5,`span`,17),hE(6),lc(),bI(7,wt,2,1,`span`,20),lc()),a&2){let e=t.$implicit,o=jI(2);Oy(2),up(e.unidade),Oy(2),up(e.data),Oy(2),up(o.brl(e.valor)),Oy(),_I(e.tipoLancamento?7:-1)}}function Nt(a,t){if(a&1&&(Jo(0,`span`,20),hE(1),lc()),a&2){let e=jI().$implicit;Oy(),up(e.tipoLancamento)}}function Dt(a,t){if(a&1&&(Jo(0,`div`,13)(1,`span`,15),hE(2),lc(),Jo(3,`span`,16),hE(4),lc(),Jo(5,`span`,17),hE(6),lc(),bI(7,Nt,2,1,`span`,20),lc()),a&2){let e=t.$implicit,o=jI(3);Oy(2),up(e.descricao),Oy(2),up(e.data),Oy(2),up(o.brl(e.valor)),Oy(),_I(e.tipoLancamento?7:-1)}}function kt(a,t){if(a&1&&(Jo(0,`mat-expansion-panel`)(1,`mat-expansion-panel-header`)(2,`mat-panel-title`),hE(3,`Outros pagamentos`),lc(),Jo(4,`mat-panel-description`),hE(5),lc()(),NI(6,Dt,8,4,`div`,13,yt),lc()),a&2){let e=jI(),o=jI();Oy(5),dp(``,e.d.outrosPagamentos.length,` · `,o.brl(e.totais.outros)),Oy(),SI(e.d.outrosPagamentos)}}function Ft(a,t){if(a&1&&(Jo(0,`span`,20),hE(1),lc()),a&2){let e=jI().$implicit;Oy(),up(e.tipoLancamento)}}function Bt(a,t){if(a&1&&(Jo(0,`div`,19)(1,`span`,15),hE(2),lc(),Jo(3,`span`,17),hE(4),lc(),bI(5,Ft,2,1,`span`,20),lc()),a&2){let e=t.$implicit,o=jI(3);Oy(2),up(e.data),Oy(2),up(o.brl(e.valor)),Oy(),_I(e.tipoLancamento?5:-1)}}function At(a,t){if(a&1&&(Jo(0,`div`,12)(1,`div`,14)(2,`span`,15),hE(3),lc(),Jo(4,`span`,16),hE(5),lc(),Jo(6,`span`,17),hE(7),lc()(),Jo(8,`div`,18),NI(9,Bt,6,3,`div`,19,ce),lc()()),a&2){let e=t.$implicit,o=jI(2);Oy(3),up(e.destinatario),Oy(2),hc(``,e.qtd,`x`),Oy(2),up(o.brl(e.total)),Oy(2),SI(e.transacoes)}}function Rt(a,t){if(a&1&&(Jo(0,`span`,20),hE(1),lc()),a&2){let e=jI().$implicit;Oy(),up(e.tipoLancamento)}}function $t(a,t){if(a&1&&(Jo(0,`div`,19)(1,`span`,15),hE(2),lc(),Jo(3,`span`,17),hE(4),lc(),bI(5,Rt,2,1,`span`,20),lc()),a&2){let e=t.$implicit,o=jI(2);Oy(2),up(e.data),Oy(2),up(o.brl(e.valor)),Oy(),_I(e.tipoLancamento?5:-1)}}function Lt(a,t){if(a&1&&(Jo(0,`span`,20),hE(1),lc()),a&2){let e=jI().$implicit;Oy(),up(e.tipoLancamento)}}function Vt(a,t){if(a&1&&(Jo(0,`div`,19)(1,`span`,15),hE(2),lc(),Jo(3,`span`,17),hE(4),lc(),bI(5,Lt,2,1,`span`,20),lc()),a&2){let e=t.$implicit,o=jI(2);Oy(2),up(e.data),Oy(2),up(o.brl(e.valor)),Oy(),_I(e.tipoLancamento?5:-1)}}function jt(a,t){if(a&1&&(Jo(0,`div`,13)(1,`span`,15),hE(2),lc(),Jo(3,`span`,16),hE(4),lc(),Jo(5,`span`,17),hE(6),lc()()),a&2){let e=t.$implicit,o=jI(2);Oy(2),dp(`Consulta Serasa (`,e.tipo,` `,e.documento,`)`),Oy(2),up(e.data),Oy(2),up(o.brl(e.valor))}}function Ut(a,t){if(a&1&&(Jo(0,`div`,13)(1,`span`,15),hE(2),lc(),Jo(3,`span`,16),hE(4),lc(),Jo(5,`span`,17),hE(6),lc()()),a&2){let e=t.$implicit,o=jI(3);Oy(2),up(e.tipo),Oy(2),hc(``,e.qtd,`x`),Oy(2),up(o.brl(e.total))}}function zt(a,t){if(a&1&&(Jo(0,`mat-expansion-panel`)(1,`mat-expansion-panel-header`)(2,`mat-panel-title`),hE(3,`Outros tipos de transação`),lc(),Jo(4,`mat-panel-description`),hE(5),lc()(),NI(6,Ut,7,3,`div`,13,Ct),lc()),a&2){let e=jI();Oy(5),up(e.d.outrosTipos.length),Oy(),SI(e.d.outrosTipos)}}function Gt(a,t){if(a&1&&(Jo(0,`div`,13)(1,`span`,15),hE(2),lc(),Jo(3,`span`,16),hE(4),lc(),Jo(5,`span`,17),hE(6),lc()()),a&2){let e=t.$implicit,o=jI(3);Oy(2),up(e.descricao),Oy(2),up(e.data),Oy(2),up(o.brl(e.valor))}}function qt(a,t){if(a&1&&(Jo(0,`mat-expansion-panel`)(1,`mat-expansion-panel-header`)(2,`mat-panel-title`),hE(3,`⚠️ Transações estornadas`),lc(),Jo(4,`mat-panel-description`),hE(5),lc()(),NI(6,Gt,7,3,`div`,13,St),lc()),a&2){let e=jI();Oy(5),up(e.d.estornadas.length),Oy(),SI(e.d.estornadas)}}function Ht(a,t){if(a&1&&(Jo(0,`main`,4)(1,`section`,5)(2,`mat-card`,6)(3,`span`,7),hE(4,`Saldo inicial`),lc(),Jo(5,`span`,8),hE(6),lc()(),Jo(7,`mat-card`,6)(8,`span`,7),hE(9,`Saldo final`),lc(),Jo(10,`span`,8),hE(11),lc()(),Jo(12,`mat-card`,6)(13,`span`,7),hE(14,`Variação`),lc(),Jo(15,`span`,8),hE(16),lc()(),Jo(17,`mat-card`,9)(18,`span`,7),hE(19,`Entradas`),lc(),Jo(20,`span`,8),hE(21),lc()(),Jo(22,`mat-card`,10)(23,`span`,7),hE(24,`Saídas`),lc(),Jo(25,`span`,8),hE(26),lc()(),Jo(27,`mat-card`,6)(28,`span`,7),hE(29,`Transações`),lc(),Jo(30,`span`,8),hE(31),lc()()(),Jo(32,`mat-accordion`,11)(33,`mat-expansion-panel`)(34,`mat-expansion-panel-header`)(35,`mat-panel-title`),hE(36,`Cobranças recebidas`),lc(),Jo(37,`mat-panel-description`),hE(38),lc()(),NI(39,Ot,11,3,`div`,12,vt),lc(),Jo(41,`mat-expansion-panel`)(42,`mat-expansion-panel-header`)(43,`mat-panel-title`),hE(44,`Condomínio por unidade`),lc(),Jo(45,`mat-panel-description`),hE(46),lc()(),NI(47,Tt,8,4,`div`,13,ft),lc(),bI(49,kt,8,2,`mat-expansion-panel`),Jo(50,`mat-expansion-panel`)(51,`mat-expansion-panel-header`)(52,`mat-panel-title`),hE(53,`Pix enviados`),lc(),Jo(54,`mat-panel-description`),hE(55),lc()(),NI(56,At,11,3,`div`,12,bt),lc(),Jo(58,`mat-expansion-panel`)(59,`mat-expansion-panel-header`)(60,`mat-panel-title`),hE(61,`Taxas da plataforma`),lc(),Jo(62,`mat-panel-description`),hE(63),lc()(),Jo(64,`div`,12)(65,`div`,14)(66,`span`,15),hE(67,`Taxas de boleto/cartão/Pix`),lc(),Jo(68,`span`,16),hE(69),lc(),Jo(70,`span`,17),hE(71),lc()(),Jo(72,`div`,18),NI(73,$t,6,3,`div`,19,ce),lc()(),Jo(75,`div`,12)(76,`div`,14)(77,`span`,15),hE(78,`Mensalidade do plano Asaas`),lc(),Jo(79,`span`,16),hE(80),lc(),Jo(81,`span`,17),hE(82),lc()(),Jo(83,`div`,18),NI(84,Vt,6,3,`div`,19,ce),lc()(),NI(86,jt,7,4,`div`,13,ht),lc(),bI(88,zt,8,1,`mat-expansion-panel`),bI(89,qt,8,1,`mat-expansion-panel`),lc()()),a&2){let e=t,o=jI();Oy(6),up(o.brl(e.d.saldoInicial)),Oy(5),up(o.brl(e.d.saldoFinal)),Oy(),op(`stat--negativo`,e.d.variacao<0)(`stat--positivo`,e.d.variacao>=0),Oy(4),up(o.brl(e.d.variacao)),Oy(5),up(o.brl(e.d.totalCredito)),Oy(5),up(o.brl(e.d.totalDebito)),Oy(5),up(e.d.qtdTransacoes),Oy(),Uf(`multi`,!1),Oy(6),dp(``,e.d.cobrancas.length,` pagadores · `,o.brl(e.totais.cobrancas)),Oy(),SI(e.d.cobrancas),Oy(7),dp(``,e.d.condominioUnidades.length,` unidades · `,o.brl(e.totais.condominio)),Oy(),SI(e.d.condominioUnidades),Oy(2),_I(e.d.outrosPagamentos.length?49:-1),Oy(6),dp(``,e.d.pixSaidas.length,` destinatários · `,o.brl(e.totais.pix)),Oy(),SI(e.d.pixSaidas),Oy(7),up(o.brl(e.totais.taxas)),Oy(6),hc(``,e.d.taxas.boleto.qtd,`x`),Oy(2),up(o.brl(e.d.taxas.boleto.total)),Oy(2),SI(e.d.taxas.boleto.transacoes),Oy(7),hc(``,e.d.taxas.asaas.qtd,`x`),Oy(2),up(o.brl(e.d.taxas.asaas.total)),Oy(2),SI(e.d.taxas.asaas.transacoes),Oy(2),SI(e.d.taxas.serasa),Oy(2),_I(e.d.outrosTipos.length?88:-1),Oy(),_I(e.d.estornadas.length?89:-1)}}var me=class a{extratoService=E(U);dados=C(this.extratoService.carregar());vista=SE(()=>{let t=this.dados();return t?{d:t,totais:{cobrancas:t.cobrancas.reduce((e,o)=>e+o.total,0),condominio:t.condominioUnidades.reduce((e,o)=>e+o.valor,0),outros:t.outrosPagamentos.reduce((e,o)=>e+o.valor,0),pix:t.pixSaidas.reduce((e,o)=>e+o.total,0),taxas:t.taxas.boleto.total+t.taxas.asaas.total+t.taxas.serasa.reduce((e,o)=>e+o.valor,0)}}:null});brl(t){return t.toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`})}static ɵfac=function(e){return new(e||a)};static ɵcmp=iI({type:a,selectors:[[`app-dashboard-page`]],decls:7,vars:2,consts:[[1,`cabecalho`],[1,`cabecalho__conteudo`],[1,`cabecalho__titulo`],[1,`cabecalho__info`],[1,`conteudo`],[1,`resumo-grid`],[`appearance`,`outlined`,1,`stat`],[1,`stat__label`],[1,`stat__valor`],[`appearance`,`outlined`,1,`stat`,`stat--positivo`],[`appearance`,`outlined`,1,`stat`,`stat--negativo`],[1,`secoes`,3,`multi`],[1,`grupo`],[1,`linha`],[1,`linha`,`linha--grupo`],[1,`linha__nome`],[1,`linha__meta`],[1,`linha__valor`],[1,`sub-lista`],[1,`linha`,`linha--sub`],[1,`linha__tipo`]],template:function(e,o){if(e&1&&(Jo(0,`mat-toolbar`,0)(1,`div`,1)(2,`span`,2),hE(3,`Financeiro`),lc(),bI(4,Mt,2,2,`span`,3)(5,Pt,2,0,`span`,3),lc()(),bI(6,Ht,90,25,`main`,4)),e&2){let d,m;Oy(4),_I((d=o.vista())?4:5,d),Oy(2),_I((m=o.vista())?6:-1,m)}},dependencies:[yv,bv,_a$1,ua$1,fn,xn,Oe,Fe,un,gn],styles:[`[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;width:100%}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85}.conteudo[_ngcontent-%COMP%]{padding:12px 12px 24px}.resumo-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px}.stat[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;padding:10px 12px!important}.stat__label[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.stat__valor[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.stat--positivo[_ngcontent-%COMP%]   .stat__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-tertiary)}.stat--negativo[_ngcontent-%COMP%]   .stat__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.secoes[_ngcontent-%COMP%]{display:block}.linha[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 10px;padding:8px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant);font:var(--%NS%mat-sys-body-medium)}.linha[_ngcontent-%COMP%]:last-child{border-bottom:none}.linha__nome[_ngcontent-%COMP%]{flex:1;min-width:0;overflow-wrap:anywhere}.linha__meta[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);white-space:nowrap}.linha__valor[_ngcontent-%COMP%]{font-weight:600;white-space:nowrap}.linha__tipo[_ngcontent-%COMP%]{flex:1 1 100%;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);overflow-wrap:anywhere}.grupo[_ngcontent-%COMP%]{border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.grupo[_ngcontent-%COMP%]:last-child{border-bottom:none}.grupo[_ngcontent-%COMP%]   .linha--grupo[_ngcontent-%COMP%]{border-bottom:none}.sub-lista[_ngcontent-%COMP%]{padding:0 0 8px 12px;margin-left:2px;border-left:2px solid var(--%NS%mat-sys-outline-variant)}.linha--sub[_ngcontent-%COMP%]{border-bottom:none;padding:4px 0;font:var(--%NS%mat-sys-body-small)}.linha--sub[_ngcontent-%COMP%]   .linha__valor[_ngcontent-%COMP%]{font-weight:500}@media(min-width:600px){.conteudo[_ngcontent-%COMP%]{max-width:640px;margin-left:auto;margin-right:auto}.resumo-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}}`]})};var Yt=(a,t)=>t.titulo;var Qt=(a,t)=>t.categoria;var Wt=(a,t)=>t.rotulo;function Kt(a,t){if(a&1&&(Jo(0,`span`,3),hE(1),lc()),a&2){let e=t;Oy(),dp(``,e.boletosMes.mes,` · `,e.boletosMes.condominio)}}function Xt(a,t){a&1&&(Jo(0,`span`,3),hE(1,`Carregando dados…`),lc())}function Zt(a,t){if(a&1&&(Jo(0,`li`,18),Wf(1,`span`,19),Jo(2,`span`,20),hE(3),lc(),Jo(4,`span`,21),hE(5),lc()()),a&2){let e=t.$implicit,o=jI(3);Oy(),rp(`background`,e.cor),Oy(2),up(e.categoria),Oy(2),dp(``,o.brl(e.valor),` · `,o.arredondar(e.percentual),`%`)}}function Jt(a,t){if(a&1&&(Jo(0,`div`,14),Wf(1,`div`,16),Jo(2,`ul`,17),NI(3,Zt,6,5,`li`,18,Qt),lc()()),a&2){let e=jI(),o=jI();Oy(),rp(`background`,o.roscaGradiente(e.resumoSaidas)),Oy(2),SI(e.resumoSaidas)}}function ea(a,t){a&1&&(Jo(0,`p`,15),hE(1,`Nenhuma saída registrada neste período.`),lc())}function ta(a,t){if(a&1&&(Jo(0,`div`,23)(1,`div`,24)(2,`span`,25),hE(3),lc(),Jo(4,`span`,26),hE(5),lc()(),Jo(6,`div`,27),Wf(7,`div`,28),lc()()),a&2){let e=t.$implicit,o=jI(2).$implicit,d=jI(2);Oy(3),up(e.rotulo),Oy(2),up(d.brl(e.valor)),Oy(2),rp(`width`,d.percentual(e.valor,o.maiorValor),`%`)}}function aa(a,t){if(a&1&&(Jo(0,`div`,22),NI(1,ta,8,4,`div`,23,Wt),lc()),a&2){let e=jI().$implicit;Oy(),SI(e.itens)}}function na(a,t){if(a&1&&(Jo(0,`p`,15),hE(1),lc()),a&2){let e=jI().$implicit;Oy(),up(e.mensagemVazia)}}function oa(a,t){if(a&1&&(Jo(0,`mat-card`,11)(1,`h2`,12),hE(2),lc(),Jo(3,`p`,13),hE(4),lc(),bI(5,aa,3,0,`div`,22)(6,na,2,1,`p`,15),lc()),a&2){let e=t.$implicit;Oy(2),up(e.titulo),Oy(2),up(e.descricao),Oy(),_I(e.itens.length?5:6)}}function ia(a,t){if(a&1&&(Jo(0,`main`,4)(1,`section`,6)(2,`mat-card`,7)(3,`span`,8),hE(4,`Boletos do mês`),lc(),Jo(5,`span`,9),hE(6),lc()(),Jo(7,`mat-card`,7)(8,`span`,8),hE(9,`Valor total de boletos`),lc(),Jo(10,`span`,9),hE(11),lc()(),Jo(12,`mat-card`,10)(13,`span`,8),hE(14,`Total recebido no período`),lc(),Jo(15,`span`,9),hE(16),lc()(),Jo(17,`mat-card`,7)(18,`span`,8),hE(19,`Taxas da plataforma`),lc(),Jo(20,`span`,9),hE(21),lc()()(),Jo(22,`mat-card`,11)(23,`h2`,12),hE(24,`Para onde foi o dinheiro`),lc(),Jo(25,`p`,13),hE(26,`Como as saídas do condomínio se dividem neste período.`),lc(),bI(27,Jt,5,2,`div`,14)(28,ea,2,0,`p`,15),lc(),NI(29,oa,7,3,`mat-card`,11,Yt),lc()),a&2){let e=t,o=jI();Oy(6),up(e.kpis.qtdBoletos),Oy(5),up(o.brl(e.kpis.valorBoletos)),Oy(5),up(o.brl(e.kpis.totalRecebido)),Oy(5),up(o.brl(e.kpis.totalTaxas)),Oy(6),_I(e.resumoSaidas.length?27:28),Oy(2),SI(e.blocosBarras)}}function ra(a,t){a&1&&(Jo(0,`main`,5)(1,`p`),hE(2,`Carregando dados…`),lc()())}var pe={pix:`light-dark(#005cbb, #abc7ff)`,repasses:`light-dark(#006d3c, #6dddaa)`,outros:`light-dark(#8a5300, #f0bd6c)`,taxas:`var(--mat-sys-error)`};var ue=class a{extratoService=E(U);boletosService=E(j);extrato=C(this.extratoService.carregar());boletosMes=C(this.boletosService.carregar());vista=SE(()=>{let t=this.extrato(),e=this.boletosMes();if(!t||!e)return null;let o={qtdBoletos:e.boletos.length,valorBoletos:e.boletos.reduce((b,G)=>b+G.valor,0),totalRecebido:t.totalCredito,totalTaxas:t.taxas.boleto.total+t.taxas.asaas.total+t.taxas.serasa.reduce((b,G)=>b+G.valor,0)},d=sa(t),m=la(t.condominioUnidades),g=da(t);return{boletosMes:e,extrato:t,kpis:o,blocosBarras:[{titulo:`Pix enviados por destinatário`,descricao:`Para quem foram os Pix enviados pelo condomínio neste período.`,itens:d,maiorValor:d[0]?.valor??0,mensagemVazia:`Nenhum Pix enviado neste período.`},{titulo:`Repasses por unidade`,descricao:`Quanto foi repassado para cada unidade neste período.`,itens:m,maiorValor:m[0]?.valor??0,mensagemVazia:`Nenhum repasse por unidade registrado neste período.`},{titulo:`Cobranças recebidas por pagador`,descricao:`Quanto cada pagador pagou ao condomínio neste período.`,itens:g,maiorValor:g[0]?.valor??0,mensagemVazia:`Nenhuma cobrança recebida neste período.`}],resumoSaidas:ca(t,o.totalTaxas)}});brl(t){return t.toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`})}percentual(t,e){return e>0?t/e*100:0}arredondar(t){return Math.round(t)}roscaGradiente(t){return t.length?`conic-gradient(${t.map(o=>`${o.cor} ${o.inicio}% ${o.fim}%`).join(`, `)})`:`none`}static ɵfac=function(e){return new(e||a)};static ɵcmp=iI({type:a,selectors:[[`app-dashboard-overview-page`]],decls:8,vars:2,consts:[[1,`cabecalho`],[1,`cabecalho__conteudo`],[1,`cabecalho__titulo`],[1,`cabecalho__info`],[1,`conteudo`],[1,`conteudo`,`conteudo--carregando`],[1,`kpis-grid`],[`appearance`,`outlined`,1,`kpi`],[1,`kpi__label`],[1,`kpi__valor`],[`appearance`,`outlined`,1,`kpi`,`kpi--positivo`],[`appearance`,`outlined`,1,`bloco-grafico`],[1,`bloco-grafico__titulo`],[1,`bloco-grafico__descricao`],[1,`rosca-container`],[1,`bloco-grafico__vazio`],[1,`rosca`],[1,`rosca-legenda`],[1,`rosca-legenda__item`],[1,`rosca-legenda__cor`],[1,`rosca-legenda__nome`],[1,`rosca-legenda__valor`],[1,`grafico__barras`],[1,`barra`],[1,`barra__cabecalho`],[1,`barra__rotulo`],[1,`barra__valor`],[1,`barra__trilha`],[1,`barra__preenchimento`]],template:function(e,o){if(e&1&&(Jo(0,`mat-toolbar`,0)(1,`div`,1)(2,`span`,2),hE(3,`Dashboard`),lc(),bI(4,Kt,2,2,`span`,3)(5,Xt,2,0,`span`,3),lc()(),bI(6,ia,31,5,`main`,4)(7,ra,3,0,`main`,5)),e&2){let d,m;Oy(4),_I((d=o.vista())?4:5,d),Oy(2),_I((m=o.vista())?6:7,m)}},dependencies:[yv,bv,_a$1,ua$1],styles:[`[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;width:100%}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85}.conteudo[_ngcontent-%COMP%]{padding:12px 12px 24px}.conteudo--carregando[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;min-height:40vh;color:var(--%NS%mat-sys-on-surface-variant)}.kpis-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:20px}.kpi[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px;padding:14px 12px!important}.kpi__label[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.kpi__valor[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-headline-small);line-height:1.1;overflow-wrap:anywhere}.kpi--positivo[_ngcontent-%COMP%]   .kpi__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-tertiary)}.bloco-grafico[_ngcontent-%COMP%]{display:block;padding:16px!important;margin-bottom:16px}.bloco-grafico__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium);margin:0 0 4px}.bloco-grafico__descricao[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);margin:0 0 16px}.bloco-grafico__vazio[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium);margin:0}.grafico__barras[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:14px}.rosca-container[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;gap:20px}.rosca[_ngcontent-%COMP%]{width:160px;height:160px;border-radius:50%;flex-shrink:0}.rosca-legenda[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;width:100%;display:flex;flex-direction:column;gap:10px}.rosca-legenda__item[_ngcontent-%COMP%]{display:flex;align-items:baseline;gap:8px;font:var(--%NS%mat-sys-body-medium)}.rosca-legenda__cor[_ngcontent-%COMP%]{width:12px;height:12px;border-radius:3px;flex-shrink:0;align-self:center}.rosca-legenda__nome[_ngcontent-%COMP%]{flex:1;min-width:0;overflow-wrap:anywhere}.rosca-legenda__valor[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);white-space:nowrap}.barra[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px}.barra__cabecalho[_ngcontent-%COMP%]{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font:var(--%NS%mat-sys-body-medium)}.barra__rotulo[_ngcontent-%COMP%]{overflow-wrap:anywhere}.barra__valor[_ngcontent-%COMP%]{font-weight:600;white-space:nowrap}.barra__trilha[_ngcontent-%COMP%]{height:10px;border-radius:6px;background:var(--%NS%mat-sys-surface-container-high);overflow:hidden}.barra__preenchimento[_ngcontent-%COMP%]{height:100%;border-radius:6px;background:var(--%NS%mat-sys-primary)}@media(min-width:600px){.conteudo[_ngcontent-%COMP%]{max-width:640px;margin-left:auto;margin-right:auto}.kpis-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(4,1fr)}.rosca-container[_ngcontent-%COMP%]{flex-direction:row;align-items:center}.rosca[_ngcontent-%COMP%]{width:180px;height:180px}}`]})};function la(a){let t=new Map;for(let e of a)t.set(e.unidade,(t.get(e.unidade)??0)+Math.abs(e.valor));return[...t.entries()].map(([e,o])=>({rotulo:e,valor:o})).sort((e,o)=>o.valor-e.valor)}function sa(a){return a.pixSaidas.map(t=>({rotulo:t.destinatario,valor:Math.abs(t.total)})).sort((t,e)=>e.valor-t.valor)}function da(a){return a.cobrancas.map(t=>({rotulo:t.pagador,valor:t.total})).sort((t,e)=>e.valor-t.valor)}function ca(a,t){let e=a.pixSaidas.reduce((f,b)=>f+Math.abs(b.total),0),o=a.condominioUnidades.reduce((f,b)=>f+Math.abs(b.valor),0),d=a.outrosPagamentos.reduce((f,b)=>f+Math.abs(b.valor),0),m=[{categoria:`Pix enviados`,valor:e,cor:pe.pix},{categoria:`Repasses de condomínio`,valor:o,cor:pe.repasses},{categoria:`Outros pagamentos`,valor:d,cor:pe.outros},{categoria:`Taxas da plataforma`,valor:Math.abs(t),cor:pe.taxas}].filter(f=>f.valor>0),g=m.reduce((f,b)=>f+b.valor,0),T=0;return m.map(f=>{let b=g>0?f.valor/g*100:0,G=T;return T+=b,$(B({},f),{percentual:b,inicio:G,fim:T})})}var et=`pqt-acesso-token`;var z=class a{http=E(or$1);acesso$=this.http.get(`data/acesso.json?t=${Date.now()}`).pipe(Yc(1));carregar(){return this.acesso$}sessaoValida(t){let e=this.tokenGuardado();return!e||e!==t.token?!1:new Date<new Date(t.expiraEm)}registrarLogin(t){try{localStorage.setItem(et,t)}catch{}}tokenGuardado(){try{return localStorage.getItem(et)}catch{return null}}static ɵfac=function(e){return new(e||a)};static ɵprov=se$1({token:a,factory:a.ɵfac,providedIn:`root`})};function ma(a,t){a&1&&(Jo(0,`span`,5),hE(1),lc()),a&2&&(Oy(),up(t))}function pa(a,t){a&1&&(Jo(0,`span`),hE(1,`Digite o token de acesso que você recebeu para continuar.`),lc())}function ua(a,t){a&1&&(Jo(0,`p`,8),hE(1),lc()),a&2&&(Oy(),up(t))}var _e=class a{acessoService=E(z);router=E(Ke);dados=C(this.acessoService.carregar());erro=_o(null);mensagemInicial=SE(()=>{if(!this.acessoService.tokenGuardado())return null;let e=this.dados();return e?this.acessoService.sessaoValida(e)?null:`Seu token de acesso expirou. Solicite um novo token.`:null});entrar(t){let e=this.dados();if(!e){this.erro.set(`Não foi possível carregar as informações de acesso. Tente novamente em instantes.`);return}let o=t.trim();if(o!==e.token){this.erro.set(`Token incorreto.`);return}if(new Date>=new Date(e.expiraEm)){this.erro.set(`Este token expirou. Solicite um novo token.`);return}this.acessoService.registrarLogin(o),this.erro.set(null),this.router.navigateByUrl(`/`)}static ɵfac=function(e){return new(e||a)};static ɵcmp=iI({type:a,selectors:[[`app-login-page`]],decls:15,vars:2,consts:[[`campoToken`,``],[1,`cabecalho`],[1,`cabecalho__titulo`],[1,`conteudo`],[1,`instrucao`],[1,`instrucao--aviso`],[`appearance`,`outline`,1,`campo-token`],[`matInput`,``,`autocomplete`,`off`,`autocapitalize`,`off`,`autocorrect`,`off`,`spellcheck`,`false`,3,`keyup.enter`],[1,`erro`],[`mat-flat-button`,``,`color`,`primary`,1,`botao-entrar`,3,`click`]],template:function(e,o){if(e&1){let d=LI();Jo(0,`mat-toolbar`,1)(1,`span`,2),hE(2,`Acesso`),lc()(),Jo(3,`main`,3)(4,`p`,4),bI(5,ma,2,1,`span`,5)(6,pa,2,0,`span`),lc(),Jo(7,`mat-form-field`,6)(8,`mat-label`),hE(9,`Token de acesso`),lc(),Jo(10,`input`,7,0),Yf(`keyup.enter`,function(){Hl(d);let g=GI(11);return Bl(o.entrar(g.value))}),lc()(),bI(12,ua,2,1,`p`,8),Jo(13,`button`,9),Yf(`click`,function(){Hl(d);let g=GI(11);return Bl(o.entrar(g.value))}),hE(14,` Entrar `),lc()()}if(e&2){let d,m;Oy(5),_I((d=o.mensagemInicial())?5:6,d),Oy(7),_I((m=o.erro())?12:-1,m)}},dependencies:[yv,bv,rt$1,tn,et$1,na$1,ta$1,e_,Qy],styles:[`[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;padding:24px 16px;max-width:400px;margin:0 auto}.instrucao[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-medium);margin:0}.instrucao--aviso[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.campo-token[_ngcontent-%COMP%]{width:100%}.erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error);font:var(--%NS%mat-sys-body-small);margin:-4px 0 0}.botao-entrar[_ngcontent-%COMP%]{align-self:stretch;min-height:44px}`]})};var N=()=>{let a=E(z),t=E(Ke);return a.carregar().pipe(qe(e=>a.sessaoValida(e)?!0:t.createUrlTree([`/login`])),bi$1(()=>qp(t.createUrlTree([`/login`]))))};var tt=[{path:`login`,component:_e},{path:``,redirectTo:`boletos`,pathMatch:`full`},{path:`boletos`,component:se,canActivate:[N]},{path:`checagem`,loadComponent:()=>import(`./chunk-Cgu0qU7P.js`).then(a=>a.ChecagemPage),canActivate:[N]},{path:`checagem/:codigo`,loadComponent:()=>import(`./chunk-D87-Y5je.js`).then(a=>a.ContratoDetalhePage),canActivate:[N,fe]},{path:`checagem/:codigo/resumo`,loadComponent:()=>import(`./chunk-BWBlgxc4.js`).then(a=>a.ContratoResumoPage),canActivate:[N,fe]},{path:`dashboard`,component:ue,canActivate:[N]},{path:`financeiro`,component:me,canActivate:[N]},{path:`**`,redirectTo:`boletos`}];var at={providers:[cg(),zl(tt),iu(),Xe()]};var _a=(a,t)=>t.rota;function ga(a,t){if(a&1&&(Jo(0,`a`,3)(1,`mat-icon`),hE(2),lc(),Jo(3,`span`),hE(4),lc()()),a&2){let e=t.$implicit;Uf(`routerLink`,e.rota),Oy(2),up(e.icone),Oy(2),up(e.rotulo)}}function xa(a,t){if(a&1&&(Jo(0,`nav`,2),NI(1,ga,5,3,`a`,3,_a),lc()),a&2){let e=jI();Oy(),SI(e.itensMenu)}}var va=[{rota:`/boletos`,icone:`receipt_long`,rotulo:`Boletos`,visivel:!0},{rota:`/checagem`,icone:`check_circle`,rotulo:`Checagem`,visivel:!0},{rota:`/dashboard`,icone:`dashboard`,rotulo:`Dashboard`,visivel:!1},{rota:`/financeiro`,icone:`bar_chart`,rotulo:`Financeiro`,visivel:!1}];Oc(class a{router=E(Ke);url=C(this.router.events.pipe(Bt$1(t=>t instanceof de$1),qe(t=>t.urlAfterRedirects)),{initialValue:this.router.url});emLogin=SE(()=>this.url().startsWith(`/login`));itensMenu=va.filter(t=>t.visivel);static ɵfac=function(e){return new(e||a)};static ɵcmp=iI({type:a,selectors:[[`app-root`]],decls:4,vars:1,consts:[[1,`app-shell`],[1,`app-shell__conteudo`],[1,`app-shell__nav`],[`routerLinkActive`,`app-shell__nav-item--ativo`,1,`app-shell__nav-item`,3,`routerLink`]],template:function(e,o){e&1&&(Jo(0,`div`,0)(1,`div`,1),Wf(2,`router-outlet`),lc(),bI(3,xa,3,0,`nav`,2),lc()),e&2&&(Oy(3),_I(o.emLogin()?-1:3))},dependencies:[Gi$1,Or,Bl$1,__,y_],styles:[`.app-shell[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-height:100%}.app-shell__conteudo[_ngcontent-%COMP%]{flex:1;padding-bottom:64px}.app-shell__nav[_ngcontent-%COMP%]{position:fixed;left:0;right:0;bottom:0;display:flex;background:var(--%NS%mat-sys-surface-container);border-top:1px solid var(--%NS%mat-sys-outline-variant);box-shadow:0 -1px 4px #00000014;z-index:10}.app-shell__nav-item[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 0 10px;text-decoration:none;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-label-small)}.app-shell__nav-item--ativo[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}`]})},at).catch(a=>console.error(a));export{na$1 as A,ht$1 as C,ma$1 as D,ke$1 as E,ta$1 as F,tn as I,tt$1 as L,pa$1 as M,pt$1 as N,me$1 as O,rt$1 as P,ua$1 as R,ha as S,je as T,et$1 as _,fn as a,ga$1 as b,Ia as c,Rn as d,Tn as f,dt as g,ci as h,Oe as i,nt$1 as j,mt$1 as k,On as l,bi as m,Fe as n,un as o,_a$1 as p,He as r,Be as s,C as t,Ra as u,fa as v,it$1 as w,gt$1 as x,ft$1 as y};