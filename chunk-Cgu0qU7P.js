import{$n as up,A as Hl,C as GI,Dt as _i,E as HI,En as op,F as Kf,Gn as tu,Gt as dp,I as LI,In as rE,J as Pe,K as Oy,Ln as rh,Mt as bI,N as Jf,Nn as qe,Ot as _o,P as Jo,Tt as _I,U as NI,Z as Ps,an as he,at as SI,bt as Z,c as B,cn as iI,ct as UI,d as Bl,dn as jI,dr as zL,er as ur,et as Qf,fr as zf,h as DE,ht as Wf,in as hc,ir as wE,it as SE,j as Ih,jt as bE,kn as pl,kt as aI,l as BI,lt as Uf,mn as lc,mt as WL,nn as hE,or as xg,p as Bt$1,pn as jf,pt as WI,r as $f,rn as ha,rr as vh,rt as S,un as ih,ur as yh,v as E,w as GL,x as Ep,yt as Yf}from"./chunk-PiVm5yEu.js";import{C as cc,E as ed,O as he$1,P as js,R as no,S as bv,T as e_,V as pc,W as sd,Y as yv,_ as Ut,a as Is,d as Or,f as Pe$1,g as Us,j as io,m as Rn,p as Qy,q as y_,t as Ay,v as Yl,y as __}from"./chunk-CnMmRhbX.js";import{A as na,C as ht,E as ke,F as ta,I as tn$1,O as me,P as rt,T as je,_ as et,d as Rn$1,f as Tn$1,h as ci,j as nt,k as mt,p as _a,w as it,y as ft}from"./main-FAMZWS7D.js";import{C as un$1,T as xi,_ as Zn,a as Ei,b as mi,c as Oi,d as Ri,f as Rt$1,g as Ze,i as Dt,l as Pt,m as St,n as Cn$1,p as Si,r as Di,s as Ni,t as Ci,u as Qe,v as cn$1,w as wn$1,x as qe$1,y as he$2}from"./chunk-GlwEtPkJ.js";import{t as a}from"./chunk-DoY31aXm.js";var jt=[`text`];var Wt=[[[`mat-icon`]],`*`];var Kt=[`mat-icon`,`*`];function Ht(i,s){if(i&1&&Wf(0,`mat-pseudo-checkbox`,1),i&2){let e=jI();Uf(`disabled`,e.disabled)(`state`,e.selected?`checked`:`unchecked`)}}function Gt(i,s){if(i&1&&Wf(0,`mat-pseudo-checkbox`,3),i&2)Uf(`disabled`,jI().disabled)}function Qt(i,s){if(i&1&&(Jo(0,`span`,4),hE(1),lc()),i&2){let e=jI();Oy(),hc(`(`,e.group.label,`)`)}}var ye=new S(`MAT_OPTION_PARENT_COMPONENT`);var ve=new S(`MatOptgroup`);var fe=class{source;isUserInput;constructor(s,e=!1){this.source=s,this.isUserInput=e}};var j=(()=>{class i{_element=E(ur);_changeDetectorRef=E(WL);_parent=E(ye,{optional:!0});group=E(ve,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=E(io).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=_o(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Pe;_text;_stateChanges=new Z;constructor(){let e=E(Rn);e.load(Us),e.load(ed),this._signalDisableRipple=!!this._parent&&Ps(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let n=this._getHostElement();typeof n.focus==`function`&&n.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!Is(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new fe(this,e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=iI({type:i,selectors:[[`mat-option`]],viewQuery:function(t,n){if(t&1&&Jf(jt,7),t&2){let r;UI(r=WI())&&(n._text=r.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(t,n){t&1&&Yf(`click`,function(){return n._selectViaInteraction()})(`keydown`,function(m){return n._handleKeydown(m)}),t&2&&(Qf(`id`,n.id),$f(`aria-selected`,n.selected)(`aria-disabled`,n.disabled.toString()),op(`mdc-list-item--selected`,n.selected)(`mat-mdc-option-multiple`,n.multiple)(`mat-mdc-option-active`,n.active)(`mdc-list-item--disabled`,n.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,GL]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:Kt,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(t,n){t&1&&(HI(Wt),bI(0,Ht,1,2,`mat-pseudo-checkbox`,1),BI(1),Jo(2,`span`,2,0),BI(4,1),lc(),bI(5,Gt,1,1,`mat-pseudo-checkbox`,3),bI(6,Qt,2,1,`span`,4),Wf(7,`div`,5)),t&2&&(_I(n.multiple?0:-1),Oy(5),_I(!n.multiple&&n.selected&&!n.hideSingleSelectionIndicator?5:-1),Oy(),_I(n.group&&n.group._inert?6:-1),Oy(),Uf(`matRippleTrigger`,n._getHostElement())(`matRippleDisabled`,n.disabled||n.disableRipple))},dependencies:[St,Ay],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})}return i})();function It(i,s,e){if(e.length){let t=s.toArray(),n=e.toArray(),r=0;for(let m=0;m<i+1;m++)t[m].group&&t[m].group===n[r]&&r++;return r}return 0}function Rt(i,s,e,t){return i<e?i:i+s>e+t?Math.max(0,i-t+s):e}var Ft=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=aI({type:i});static ɵinj=pl({imports:[Pe$1]})}return i})();var be=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=aI({type:i});static ɵinj=pl({imports:[js,Ft,j,Pe$1]})}return i})();var $t=[`trigger`];var Zt=[`panel`];var en=[[[`mat-select-trigger`]],`*`];var tn=[`mat-select-trigger`,`*`];function nn(i,s){if(i&1&&(Jo(0,`span`,4),hE(1),lc()),i&2){let e=jI();Oy(),up(e.placeholder)}}function an(i,s){i&1&&BI(0)}function on(i,s){if(i&1&&(Jo(0,`span`,11),hE(1),lc()),i&2){let e=jI(2);Oy(),up(e.triggerValue)}}function rn(i,s){if(i&1&&(Jo(0,`span`,5),bI(1,an,1,0)(2,on,2,1,`span`,11),lc()),i&2){let e=jI();Oy(),_I(e.customTrigger?1:2)}}function ln(i,s){if(i&1){let e=LI();Jo(0,`div`,12,1),Yf(`keydown`,function(n){Hl(e);return Bl(jI()._handleKeydown(n))}),BI(2,1),lc()}if(i&2){let e=jI();rE(e.panelClass),op(`mat-select-panel-animations-enabled`,!e._animationsDisabled)(`mat-primary`,e._parentFormField?.color===`primary`)(`mat-accent`,e._parentFormField?.color===`accent`)(`mat-warn`,e._parentFormField?.color===`warn`)(`mat-undefined`,!e._parentFormField?.color),$f(`id`,e.id+`-panel`)(`aria-multiselectable`,e.multiple)(`aria-label`,e.ariaLabel||null)(`aria-labelledby`,e._getPanelAriaLabelledby())}}var sn=new S(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=E(he);return()=>qe$1(i)}});var cn=new S(`MAT_SELECT_CONFIG`);var dn=new S(`MatSelectTrigger`);var xe=class{source;value;constructor(s,e){this.source=s,this.value=e}};var Bt=(()=>{class i{_viewportRuler=E(he$2);_changeDetectorRef=E(WL);_elementRef=E(ur);_dir=E(Yl,{optional:!0});_idGenerator=E(io);_renderer=E(ha);_parentFormField=E(it,{optional:!0});ngControl=E(ke,{self:!0,optional:!0});_liveAnnouncer=E(sd);_defaultOptions=E(cn,{optional:!0});_animationsDisabled=Ut();_popoverLocation;_initialized=new Z;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let n=this.panel.nativeElement,r=It(e,this.options,this.optionGroups),m=t._getHostElement();e===0&&r===1?n.scrollTop=0:n.scrollTop=Rt(m.offsetTop,m.offsetHeight,n.scrollTop,n.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new xe(this,e)}_scrollStrategyFactory=E(sn);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new Z;_errorStateTracker;stateChanges=new Z;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=_o(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(me.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=rh(()=>{let e=this.options;return e?e.changes.pipe(yh(e),vh(()=>ih(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(vh(()=>this.optionSelectionChanges))});openedChange=new Pe;_openedStream=this.openedChange.pipe(Bt$1(e=>e),qe(()=>{}));_closedStream=this.openedChange.pipe(Bt$1(e=>!e),qe(()=>{}));selectionChange=new Pe;valueChange=new Pe;constructor(){let e=E(Tn$1),t=E(ft,{optional:!0}),n=E(mt,{optional:!0}),r=E(new Ep(`tabindex`),{optional:!0}),m=E(Qe,{optional:!0}),k=E(Rn$1,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new je(e,k||this.ngControl,n,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=r==null?0:parseInt(r)||0,this._popoverLocation=m?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new ht(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Ih(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Ih(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(yh(null),Ih(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let n=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?n.setAttribute(`aria-labelledby`,e):n.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(_i(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(n),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,r=>{r.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),n=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,n=t===40||t===38||t===37||t===39,r=t===13||t===32,m=this._keyManager;if(!m.isTyping()&&r&&!Is(e)||(this.multiple||e.altKey)&&n)e.preventDefault(),this.open();else if(!this.multiple){let k=this.selected;m.onKeydown(e);let v=this.selected;v&&k!==v&&this._liveAnnouncer.announce(v.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,n=e.keyCode,r=n===40||n===38,m=t.isTyping();if(r&&e.altKey)e.preventDefault(),this.close();else if(!m&&(n===13||n===32)&&t.activeItem&&!Is(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!m&&this._multiple&&n===65&&e.ctrlKey){e.preventDefault();let k=this.options.some(v=>!v.disabled&&!v.selected);this.options.forEach(v=>{v.disabled||(k?v.select():v.deselect())})}else{let k=t.activeItemIndex;t.onKeydown(e),this._multiple&&r&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==k&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!Is(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(n=>{if(this._selectionModel.isSelected(n))return!1;try{return(n.value!=null||this.canSelectNullableOptions)&&this._compareWith(n.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof Ze?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new no(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=ih(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Ih(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),ih(...this.options.map(t=>t._stateChanges)).pipe(Ih(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let n=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(n!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),n!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,n)=>this.sortComparator?this.sortComparator(t,n,e):e.indexOf(t)-e.indexOf(n)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(n=>n.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=he$1(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||i)};static ɵcmp=iI({type:i,selectors:[[`mat-select`]],contentQueries:function(t,n,r){if(t&1&&Kf(r,dn,5)(r,j,5)(r,ve,5),t&2){let m;UI(m=WI())&&(n.customTrigger=m.first),UI(m=WI())&&(n.options=m),UI(m=WI())&&(n.optionGroups=m)}},viewQuery:function(t,n){if(t&1&&Jf($t,5)(Zt,5)(wn$1,5),t&2){let r;UI(r=WI())&&(n.trigger=r.first),UI(r=WI())&&(n.panel=r.first),UI(r=WI())&&(n._overlayDir=r.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(t,n){t&1&&Yf(`keydown`,function(m){return n._handleKeydown(m)})(`focus`,function(){return n._onFocus()})(`blur`,function(){return n._onBlur()}),t&2&&($f(`id`,n.id)(`tabindex`,n.disabled?-1:n.tabIndex)(`aria-controls`,n.panelOpen?n.id+`-panel`:null)(`aria-expanded`,n.panelOpen)(`aria-label`,n.ariaLabel||null)(`aria-required`,n.required.toString())(`aria-disabled`,n.disabled.toString())(`aria-invalid`,n.errorState)(`aria-activedescendant`,n._getAriaActiveDescendant()),op(`mat-mdc-select-disabled`,n.disabled)(`mat-mdc-select-invalid`,n.errorState)(`mat-mdc-select-required`,n.required)(`mat-mdc-select-empty`,n.empty)(`mat-mdc-select-multiple`,n.multiple)(`mat-select-open`,n.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,GL],disableRipple:[2,`disableRipple`,`disableRipple`,GL],tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:zL(e)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,GL],placeholder:`placeholder`,required:[2,`required`,`required`,GL],multiple:[2,`multiple`,`multiple`,GL],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,GL],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,zL],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,GL]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[DE([{provide:nt,useExisting:i},{provide:ye,useExisting:i}]),xg],ngContentSelectors:tn,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(t,n){if(t&1&&(HI(en),Jo(0,`div`,2,0),Yf(`click`,function(){return n.open()}),Jo(3,`div`,3),bI(4,nn,2,1,`span`,4)(5,rn,3,1,`span`,5),lc(),Jo(6,`div`,6)(7,`div`,7),tu(),Jo(8,`svg`,8),Wf(9,`path`,9),lc()()()(),jf(10,ln,3,16,`ng-template`,10),Yf(`detach`,function(){return n.close()})(`backdropClick`,function(){return n.close()})(`overlayKeydown`,function(m){return n._handleOverlayKeydown(m)})),t&2){let r=GI(1);Oy(3),$f(`id`,n._valueId),Oy(),_I(n.empty?4:5),Oy(6),Uf(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,n._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,n._scrollStrategy)(`cdkConnectedOverlayOrigin`,n._preferredOverlayOrigin||r)(`cdkConnectedOverlayPositions`,n._positions)(`cdkConnectedOverlayWidth`,n._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,n._popoverLocation)}},dependencies:[Ze,wn$1],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})}return i})();var zt=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=aI({type:i});static ɵinj=pl({imports:[Cn$1,be,Pe$1,Pt,rt,be]})}return i})();var pn=i=>[`/checagem`,i];var un=(i,s)=>s[0];var hn=(i,s)=>s.codigo;function _n(i,s){if(i&1&&(Jo(0,`span`,6),hE(1),lc()),i&2){let e=jI();Oy(),dp(`Validação de contratos • `,e.validacao.contratos().length,` contratos • `,e.totalConcluidos(),` concluídos`)}}function gn(i,s){i&1&&(Jo(0,`span`,6),hE(1,`Validação de contratos`),lc())}function fn(i,s){i&1&&(Jo(0,`p`,16)(1,`mat-icon`,14),hE(2,`error`),lc(),hE(3),lc()),i&2&&(Oy(3),hc(` `,s))}function yn(i,s){i&1&&zf(0)}function vn(i,s){if(i&1){let e=LI();Jo(0,`main`,8)(1,`mat-icon`,10),hE(2,`fact_check`),lc(),Jo(3,`h1`,11),hE(4,`Conferência dos dados dos contratos`),lc(),Jo(5,`p`,12),hE(6,` Abra o arquivo `),Jo(7,`strong`),hE(8,`contratos.json`),lc(),hE(9,` que está neste aparelho para conferir, campo a campo, os dados extraídos dos contratos de locação. `),lc(),Jo(10,`p`,13)(11,`mat-icon`,14),hE(12,`lock`),lc(),Jo(13,`span`),hE(14,`O arquivo é lido só neste aparelho: nada é enviado para a internet. Suas marcações ficam salvas como rascunho neste navegador.`),lc()(),Jo(15,`button`,15),Yf(`click`,function(){Hl(e),jI();return Bl(GI(7).click())}),Jo(16,`mat-icon`),hE(17,`folder_open`),lc(),hE(18,` Abrir arquivo de contratos `),lc(),bI(19,fn,4,1,`p`,16),jf(20,yn,1,0,`ng-container`,17),lc()}if(i&2){let e,t=jI(),n=GI(11);Oy(19),_I((e=t.erro())?19:-1,e),Oy(),Uf(`ngTemplateOutlet`,n)}}function bn(i,s){if(i&1&&(Jo(0,`mat-option`,25),hE(1),lc()),i&2){let e=s.$implicit;Uf(`value`,e[0]),Oy(),up(e[1])}}function xn(i,s){if(i&1&&(Jo(0,`span`,45)(1,`mat-icon`,14),hE(2,`warning`),lc(),hE(3),lc()),i&2){let e=s;Oy(3),dp(` `,e,` `,e===1?`alerta`:`alertas`)}}function Cn(i,s){i&1&&(Jo(0,`span`,46)(1,`mat-icon`,14),hE(2,`task_alt`),lc(),hE(3,` Concluído`),lc())}function Sn(i,s){if(i&1&&(Jo(0,`li`)(1,`a`,41)(2,`div`,42)(3,`span`,43),hE(4),lc(),Jo(5,`span`,44),hE(6),lc(),bI(7,xn,4,2,`span`,45),bI(8,Cn,4,0,`span`,46),lc(),Jo(9,`span`,47),hE(10),lc(),Jo(11,`span`,48),hE(12),lc(),Jo(13,`span`,49),hE(14),lc(),Jo(15,`div`,50),Wf(16,`mat-progress-bar`,51),Jo(17,`span`),hE(18),lc()()()()),i&2){let e,t=s.$implicit,n=jI(2),r=n.progresso(t);Oy(),Uf(`routerLink`,wE(14,pn,t.codigo)),Oy(3),up(t.codigo),Oy(),rE(`selo selo--`+t.status_prazo),Oy(),up(n.rotulosPrazo[t.status_prazo]),Oy(),_I((e=n.contarAlertas(t))?7:-1,e),Oy(),_I(r.concluido?8:-1),Oy(2),up(n.valorCampo(t,`unidade`)||`Imóvel não informado`),Oy(2),up(n.nomesLocatarios(t)),Oy(2),dp(``,n.valorCampo(t,`inicio`)||`—`,` a `,n.valorCampo(t,`fim`)||`—`),Oy(2),Uf(`value`,r.pct),Oy(2),dp(``,r.marcados,`/`,r.total)}}function Mn(i,s){i&1&&(Jo(0,`li`,33),hE(1,`Nenhum contrato encontrado com esses filtros.`),lc())}function On(i,s){i&1&&zf(0)}function kn(i,s){if(i&1){let e=LI();Jo(0,`main`,9)(1,`section`,18)(2,`mat-form-field`,19)(3,`mat-label`),hE(4,`Buscar por código ou nome`),lc(),Jo(5,`mat-icon`,20),hE(6,`search`),lc(),Jo(7,`input`,21,2),Yf(`input`,function(){Hl(e);let n=GI(8);return Bl(jI().filtrar({busca:n.value}))}),lc()(),Jo(9,`mat-form-field`,22)(10,`mat-label`),hE(11,`Situação do prazo`),lc(),Jo(12,`mat-select`,23),Yf(`selectionChange`,function(n){Hl(e);return Bl(jI().filtrar({situacao:n.value}))}),Jo(13,`mat-option`,24),hE(14,`Todas`),lc(),NI(15,bn,2,2,`mat-option`,25,un),lc()(),Jo(17,`mat-button-toggle-group`,26),Yf(`change`,function(n){Hl(e);return Bl(jI().definirAndamento(n.value))}),Jo(18,`mat-button-toggle`,27),hE(19,`Todos`),lc(),Jo(20,`mat-button-toggle`,28),hE(21,`Pendentes`),lc(),Jo(22,`mat-button-toggle`,29),hE(23,`Concluídos`),lc()(),Jo(24,`mat-checkbox`,30),Yf(`change`,function(n){Hl(e);return Bl(jI().filtrar({comAlertas:n.checked}))}),hE(25,`Só com alertas`),lc()(),Jo(26,`p`,31),hE(27),lc(),Jo(28,`ul`,32),NI(29,Sn,19,16,`li`,null,hn,!1,Mn,2,0,`li`,33),lc(),Jo(32,`section`,34)(33,`h2`,35),hE(34,`Exportar todos os contratos`),lc(),Jo(35,`p`,36),hE(36,`Arquivos gerados neste aparelho, com dados pessoais: compartilhe só com quem precisa.`),lc(),Jo(37,`div`,37)(38,`button`,38),Yf(`click`,function(){Hl(e);return Bl(jI().exportarTudoJson())}),Jo(39,`mat-icon`),hE(40,`data_object`),lc(),hE(41,` Validações (JSON) `),lc(),Jo(42,`button`,39),Yf(`click`,function(){Hl(e);return Bl(jI().exportarTudoPlanilha())}),Jo(43,`mat-icon`),hE(44,`table_view`),lc(),hE(45,` Planilha de correções (CSV) `),lc()(),Jo(46,`button`,40),Yf(`click`,function(){Hl(e);return Bl(jI().trocarArquivo())}),Jo(47,`mat-icon`),hE(48,`swap_horiz`),lc(),hE(49,` Trocar arquivo`),lc(),jf(50,On,1,0,`ng-container`,17),lc()()}if(i&2){let e=jI(),t=GI(11);Oy(7),Uf(`value`,e.filtros().busca),Oy(5),Uf(`value`,e.filtros().situacao),Oy(3),SI(e.situacoes),Oy(2),Uf(`value`,e.filtros().andamento),Oy(7),Uf(`checked`,e.filtros().comAlertas),Oy(3),dp(` `,e.contratosVisiveis().length,` de `,e.validacao.contratos().length,` contratos `),Oy(2),SI(e.contratosVisiveis()),Oy(21),Uf(`ngTemplateOutlet`,t)}}function wn(i,s){if(i&1){let e=LI();Jo(0,`p`,55),hE(1,` Apagar todas as marcações, correções e comentários salvos neste aparelho? Isso não pode ser desfeito. `),lc(),Jo(2,`div`,56)(3,`button`,57),Yf(`click`,function(){Hl(e);return Bl(jI(2).apagarDados())}),hE(4,`Apagar`),lc(),Jo(5,`button`,40),Yf(`click`,function(){Hl(e);return Bl(jI(2).confirmandoApagar.set(!1))}),hE(6,`Cancelar`),lc()()}}function En(i,s){if(i&1){let e=LI();Jo(0,`button`,58),Yf(`click`,function(){Hl(e);return Bl(jI(2).confirmandoApagar.set(!0))}),Jo(1,`mat-icon`),hE(2,`delete_sweep`),lc(),hE(3,` Apagar dados deste aparelho `),lc()}}function Nn(i,s){i&1&&(Jo(0,`p`,54),hE(1,`Os rascunhos salvos neste aparelho foram apagados.`),lc())}function Pn(i,s){if(i&1&&(Jo(0,`div`,52),bI(1,wn,7,0)(2,En,4,0,`button`,53),bI(3,Nn,2,0,`p`,54),lc()),i&2){let e=jI();Oy(),_I(e.confirmandoApagar()?1:2),Oy(2),_I(e.dadosApagados()?3:-1)}}var Tn=`Não foi possível ler o arquivo escolhido.`;var qt=class i{validacao=E(cc);download=E(a);erro=_o(null);confirmandoApagar=_o(!1);dadosApagados=_o(!1);filtros=_o(Ni);situacoes=Object.entries(Ci);rotulosPrazo=Ci;contratosOrdenados=SE(()=>Ei(this.validacao.contratos()));contratosVisiveis=SE(()=>Di(this.contratosOrdenados(),this.filtros(),s=>this.validacao.concluido(s)));totalConcluidos=SE(()=>this.validacao.contratos().filter(s=>this.validacao.concluido(s.codigo)).length);nomesLocatarios=Ri;contarAlertas=Dt;valorCampo=Oi;async abrirArquivo(s){let e=s.target,t=e.files?.[0];if(e.value=``,!t)return;let n;try{n=await t.text()}catch{this.erro.set(Tn);return}this.erro.set(this.validacao.abrirArquivo(n)),this.dadosApagados.set(!1),this.filtros.set(Ni)}trocarArquivo(){this.validacao.fecharArquivo(),this.erro.set(null)}apagarDados(){this.validacao.apagarDadosDoAparelho(),this.confirmandoApagar.set(!1),this.dadosApagados.set(!0)}filtrar(s){this.filtros.update(e=>B(B({},e),s))}definirAndamento(s){this.filtrar({andamento:s})}progresso(s){let e=this.validacao.resumo(s.codigo);return{marcados:e.marcados,total:e.total,concluido:e.concluido,pct:e.total?Math.round(e.marcados/e.total*100):0}}exportarTudoJson(){this.download.baixar(`validacoes.json`,JSON.stringify(this.validacao.todasValidacoes(),null,2),`application/json;charset=utf-8`)}exportarTudoPlanilha(){this.download.baixar(`correcoes.csv`,this.validacao.csv(),`text/csv;charset=utf-8`)}static ɵfac=function(e){return new(e||i)};static ɵcmp=iI({type:i,selectors:[[`app-checagem-page`]],decls:12,vars:2,consts:[[`seletorArquivo`,``],[`apagar`,``],[`campoBusca`,``],[1,`cabecalho`],[1,`cabecalho__conteudo`],[1,`cabecalho__titulo`],[1,`cabecalho__info`],[`type`,`file`,`accept`,`.json,application/json`,`aria-label`,`Arquivo de contratos`,1,`seletor-arquivo`,3,`change`],[1,`conteudo`,`conteudo--abrir`],[1,`conteudo`],[`aria-hidden`,`true`,1,`abrir__icone`],[1,`abrir__titulo`],[1,`abrir__texto`],[1,`abrir__texto`,`abrir__texto--privacidade`],[`aria-hidden`,`true`],[`mat-flat-button`,``,`type`,`button`,1,`abrir__botao`,3,`click`],[`role`,`alert`,1,`erro`],[4,`ngTemplateOutlet`],[`aria-label`,`Filtros da lista`,1,`filtros`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`filtros__busca`],[`matPrefix`,``],[`matInput`,``,3,`input`,`value`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`filtros__situacao`],[3,`selectionChange`,`value`],[`value`,`todas`],[3,`value`],[`hideSingleSelectionIndicator`,``,`aria-label`,`Andamento da validação`,1,`filtros__andamento`,3,`change`,`value`],[`value`,`todos`],[`value`,`pendentes`],[`value`,`concluidos`],[3,`change`,`checked`],[`aria-live`,`polite`,1,`contador`],[1,`lista`],[1,`vazio`],[`aria-labelledby`,`titulo-acoes`,1,`acoes`],[`id`,`titulo-acoes`],[1,`nota`],[1,`acoes__botoes`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[`mat-button`,``,`type`,`button`,3,`click`],[1,`contrato`,3,`routerLink`],[1,`contrato__topo`],[1,`contrato__codigo`],[1,`selo`],[1,`selo`,`selo--alertas`],[1,`selo`,`selo--concluido`],[1,`contrato__imovel`],[1,`contrato__locatarios`],[1,`contrato__datas`],[1,`contrato__progresso`],[`mode`,`determinate`,`aria-hidden`,`true`,3,`value`],[1,`apagar`],[`mat-button`,``,`type`,`button`,1,`apagar__botao`],[`role`,`status`,1,`nota`],[`role`,`alert`,1,`apagar__pergunta`],[1,`apagar__botoes`],[`mat-flat-button`,``,`type`,`button`,1,`apagar__confirmar`,3,`click`],[`mat-button`,``,`type`,`button`,1,`apagar__botao`,3,`click`]],template:function(e,t){e&1&&(Jo(0,`mat-toolbar`,3)(1,`div`,4)(2,`span`,5),hE(3,`Checagem`),lc(),bI(4,_n,2,2,`span`,6)(5,gn,2,0,`span`,6),lc()(),Jo(6,`input`,7,0),Yf(`change`,function(r){return t.abrirArquivo(r)}),lc(),bI(8,vn,21,2,`main`,8)(9,kn,51,8,`main`,9),jf(10,Pn,4,2,`ng-template`,null,1,bE)),e&2&&(Oy(4),_I(t.validacao.carregado()?4:5),Oy(4),_I(t.validacao.carregado()?9:8))},dependencies:[pc,Or,e_,Qy,Zn,cn$1,Rt$1,_a,mi,un$1,rt,tn$1,et,ci,__,y_,na,ta,Si,xi,zt,Bt,j,yv,bv],styles:[`[_nghost-%COMP%]{display:block;min-height:100%}.cabecalho[_ngcontent-%COMP%]{height:auto;min-height:56px;gap:4px;padding:12px 16px 14px;background:var(--%NS%mat-sys-primary);color:var(--%NS%mat-sys-on-primary)}.cabecalho[_ngcontent-%COMP%]   a[mat-icon-button][_ngcontent-%COMP%]{flex:none;margin-left:-8px;color:inherit}.cabecalho__conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;min-width:0}.cabecalho__titulo[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.cabecalho__info[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);opacity:.85;white-space:normal;overflow-wrap:anywhere}.selo[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:2px;padding:2px 8px;border-radius:999px;background:var(--%NS%mat-sys-surface-container-high);color:var(--%NS%mat-sys-on-surface);font:var(--%NS%mat-sys-label-small);white-space:nowrap}.selo--vigente[_ngcontent-%COMP%]{background:#e8f5e9;color:#1b5e20}.selo--prazo_encerrado[_ngcontent-%COMP%]{background:#eceff1;color:#37474f}.selo--indeterminado[_ngcontent-%COMP%]{background:#e3f2fd;color:#0d47a1}.selo--alertas[_ngcontent-%COMP%]{background:#ffe0b2;color:#8a4b00}.selo--concluido[_ngcontent-%COMP%]{background:#2e7d32;color:#fff}.seletor-arquivo[_ngcontent-%COMP%]{display:none}.conteudo[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;max-width:760px;margin:0 auto;padding:12px 12px 24px}.conteudo--abrir[_ngcontent-%COMP%]{align-items:center;padding:32px 20px;text-align:center}.abrir__icone[_ngcontent-%COMP%]{width:48px;height:48px;font-size:48px;color:var(--%NS%mat-sys-primary)}.abrir__titulo[_ngcontent-%COMP%]{margin:0;font:var(--%NS%mat-sys-title-large)}.abrir__texto[_ngcontent-%COMP%]{margin:0;max-width:420px;font:var(--%NS%mat-sys-body-medium);color:var(--%NS%mat-sys-on-surface-variant)}.abrir__texto--privacidade[_ngcontent-%COMP%]{display:flex;gap:8px;padding:10px 12px;border-radius:10px;background:var(--%NS%mat-sys-surface-container);text-align:left}.abrir__texto--privacidade[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{flex:none;color:var(--%NS%mat-sys-primary)}.abrir__botao[_ngcontent-%COMP%]{margin-top:8px}.erro[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px;margin:0;max-width:420px;color:var(--%NS%mat-sys-error);font:var(--%NS%mat-sys-body-medium);text-align:left}.filtros[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}.filtros__busca[_ngcontent-%COMP%]{flex:1 1 100%}.filtros__situacao[_ngcontent-%COMP%]{flex:1 1 180px}.filtros__andamento[_ngcontent-%COMP%]{flex:1 1 auto}.filtros__andamento[_ngcontent-%COMP%]   mat-button-toggle[_ngcontent-%COMP%]{flex:1}.contador[_ngcontent-%COMP%]{margin:0;font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.lista[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:10px;margin:0;padding:0;list-style:none}.contrato[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border:1px solid var(--%NS%mat-sys-outline-variant);border-radius:12px;background:var(--%NS%mat-sys-surface);color:inherit;text-decoration:none}.contrato[_ngcontent-%COMP%]:hover, .contrato[_ngcontent-%COMP%]:focus-visible{background:var(--%NS%mat-sys-surface-container-low)}.contrato[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%mat-sys-primary);outline-offset:2px}.contrato__topo[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.contrato__topo[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:14px;height:14px;font-size:14px}.contrato__codigo[_ngcontent-%COMP%]{margin-right:4px;font:var(--%NS%mat-sys-title-medium)}.contrato__imovel[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-large)}.contrato__locatarios[_ngcontent-%COMP%], .contrato__datas[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-medium);color:var(--%NS%mat-sys-on-surface-variant);overflow-wrap:anywhere}.contrato__progresso[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;margin-top:4px;font:var(--%NS%mat-sys-label-medium)}.vazio[_ngcontent-%COMP%]{padding:24px 0;text-align:center;color:var(--%NS%mat-sys-on-surface-variant)}.acoes[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;margin-top:8px;padding-top:12px;border-top:1px solid var(--%NS%mat-sys-outline-variant)}.acoes[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font:var(--%NS%mat-sys-title-medium)}.acoes[_ngcontent-%COMP%] > button[_ngcontent-%COMP%]{align-self:flex-start}.acoes__botoes[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px}.nota[_ngcontent-%COMP%]{margin:0;font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.apagar[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin-top:8px}.conteudo--abrir[_ngcontent-%COMP%]   .apagar[_ngcontent-%COMP%]{align-items:center}.apagar__pergunta[_ngcontent-%COMP%]{margin:0;max-width:420px;font:var(--%NS%mat-sys-body-medium)}.apagar__botoes[_ngcontent-%COMP%]{display:flex;gap:8px}.apagar__confirmar[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-error);color:var(--%NS%mat-sys-on-error)}.apagar__botao[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}`]})};export{qt as ChecagemPage};