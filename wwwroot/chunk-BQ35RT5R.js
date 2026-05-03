import {
  Toast,
  ToastModule
} from "./chunk-DYUF5FGY.js";
import {
  UserProfileService,
  clearStockSession
} from "./chunk-MQ32AFSL.js";
import {
  Dropdown,
  DropdownModule,
  ProductApiService
} from "./chunk-HJJYG5CS.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-VVF4WA5F.js";
import "./chunk-QQJLIWCE.js";
import "./chunk-K7GZKYSU.js";
import {
  BadgeDirective,
  BadgeModule,
  BaseComponent,
  ButtonDirective,
  ButtonModule,
  ConnectedOverlayScrollHandler,
  DefaultValueAccessor,
  FormsModule,
  InputText,
  InputTextModule,
  NgControlStatus,
  NgModel,
  zindexutils
} from "./chunk-YRZBESY3.js";
import {
  $dt,
  BaseStyle,
  CommonModule,
  DatePipe,
  MessageService,
  NgClass,
  NgIf,
  NgStyle,
  NgTemplateOutlet,
  OverlayService,
  PrimeTemplate,
  SharedModule,
  absolutePosition,
  addClass,
  appendChild,
  findSingle,
  getOffset,
  isIOS,
  isPlatformBrowser,
  isTouchDevice
} from "./chunk-BWLI4TLD.js";
import {
  animate,
  state,
  style,
  transition,
  trigger
} from "./chunk-76NC3G22.js";
import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  ContentChildren,
  EventEmitter,
  HostListener,
  Injectable,
  Input,
  NgModule,
  NgZone,
  Output,
  ViewEncapsulation,
  __spreadProps,
  __spreadValues,
  booleanAttribute,
  catchError,
  computed,
  inject,
  numberAttribute,
  of,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-BXTKXI6W.js";

// node_modules/primeng/fesm2022/primeng-popover.mjs
var _c0 = ["content"];
var _c1 = ["*"];
var _c2 = (a0, a1) => ({
  showTransitionParams: a0,
  hideTransitionParams: a1
});
var _c3 = (a0, a1) => ({
  value: a0,
  params: a1
});
var _c4 = (a0) => ({
  closeCallback: a0
});
function Popover_div_0_3_ng_template_0_Template(rf, ctx) {
}
function Popover_div_0_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, Popover_div_0_3_ng_template_0_Template, 0, 0, "ng-template");
  }
}
function Popover_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("click", function Popover_div_0_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOverlayClick($event));
    })("@animation.start", function Popover_div_0_Template_div_animation_animation_start_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAnimationStart($event));
    })("@animation.done", function Popover_div_0_Template_div_animation_animation_done_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAnimationEnd($event));
    });
    \u0275\u0275elementStart(1, "div", 2);
    \u0275\u0275listener("click", function Popover_div_0_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onContentClick($event));
    })("mousedown", function Popover_div_0_Template_div_mousedown_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onContentClick($event));
    });
    \u0275\u0275projection(2);
    \u0275\u0275template(3, Popover_div_0_3_Template, 1, 0, null, 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.styleClass);
    \u0275\u0275property("ngClass", "p-popover p-component")("ngStyle", ctx_r1.style)("@animation", \u0275\u0275pureFunction2(13, _c3, ctx_r1.overlayVisible ? "open" : "close", \u0275\u0275pureFunction2(10, _c2, ctx_r1.showTransitionOptions, ctx_r1.hideTransitionOptions)));
    \u0275\u0275attribute("aria-modal", ctx_r1.overlayVisible)("aria-label", ctx_r1.ariaLabel)("aria-labelledBy", ctx_r1.ariaLabelledBy);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.contentTemplate || ctx_r1._contentTemplate)("ngTemplateOutletContext", \u0275\u0275pureFunction1(16, _c4, ctx_r1.onCloseClick.bind(ctx_r1)));
  }
}
var theme = ({
  dt
}) => `
.p-popover {
    margin-top: ${dt("popover.gutter")};
    background: ${dt("popover.background")};
    color: ${dt("popover.color")};
    border: 1px solid ${dt("popover.border.color")};
    border-radius: ${dt("popover.border.radius")};
    box-shadow: ${dt("popover.shadow")};
    position: absolute
}

.p-popover-content {
    padding: ${dt("popover.content.padding")};
}

.p-popover-flipped {
    margin-top: calc(${dt("popover.gutter")} * -1);
    margin-bottom: ${dt("popover.gutter")};
}

.p-popover-enter-from {
    opacity: 0;
    transform: scaleY(0.8);
}

.p-popover-leave-to {
    opacity: 0;
}

.p-popover-enter-active {
    transition: transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1);
}

.p-popover-leave-active {
    transition: opacity 0.1s linear;
}

.p-popover:after,
.p-popover:before {
    bottom: 100%;
    left: calc(${dt("popover.arrow.offset")} + ${dt("popover.arrow.left")});
    content: " ";
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
}

.p-popover:after {
    border-width: calc(${dt("popover.gutter")} - 2px);
    margin-left: calc(-1 * (${dt("popover.gutter")} - 2px));
    border-style: solid;
    border-color: transparent;
    border-bottom-color: ${dt("popover.background")};
}

.p-popover:before {
    border-width: ${dt("popover.gutter")};
    margin-left: calc(-1 * ${dt("popover.gutter")});
    border-style: solid;
    border-color: transparent;
    border-bottom-color: ${dt("popover.border.color")};
}

.p-popover-flipped:after,
.p-popover-flipped:before {
    bottom: auto;
    top: 100%;
}

.p-popover.p-popover-flipped:after {
    border-bottom-color: transparent;
    border-top-color: ${dt("popover.background")};
}

.p-popover.p-popover-flipped:before {
    border-bottom-color: transparent;
    border-top-color: ${dt("popover.border.color")};
}

`;
var classes = {
  root: "p-popover p-component",
  content: "p-popover-content"
};
var PopoverStyle = class _PopoverStyle extends BaseStyle {
  name = "popover";
  theme = theme;
  classes = classes;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275PopoverStyle_BaseFactory;
    return function PopoverStyle_Factory(__ngFactoryType__) {
      return (\u0275PopoverStyle_BaseFactory || (\u0275PopoverStyle_BaseFactory = \u0275\u0275getInheritedFactory(_PopoverStyle)))(__ngFactoryType__ || _PopoverStyle);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _PopoverStyle,
    factory: _PopoverStyle.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PopoverStyle, [{
    type: Injectable
  }], null, null);
})();
var Popover = class _Popover extends BaseComponent {
  /**
   * Defines a string that labels the input for accessibility.
   * @group Props
   */
  ariaLabel;
  /**
   * Establishes relationships between the component and label(s) where its value should be one or more element IDs.
   * @group Props
   */
  ariaLabelledBy;
  /**
   * Enables to hide the overlay when outside is clicked.
   * @group Props
   */
  dismissable = true;
  /**
   * Inline style of the component.
   * @group Props
   */
  style;
  /**
   * Style class of the component.
   * @group Props
   */
  styleClass;
  /**
   * Target element to attach the panel, valid values are "body" or a local ng-template variable of another element (note: use binding with brackets for template variables, e.g. [appendTo]="mydiv" for a div element having #mydiv as variable name).
   * @group Props
   */
  appendTo = "body";
  /**
   * Whether to automatically manage layering.
   * @group Props
   */
  autoZIndex = true;
  /**
   * Aria label of the close icon.
   * @group Props
   */
  ariaCloseLabel;
  /**
   * Base zIndex value to use in layering.
   * @group Props
   */
  baseZIndex = 0;
  /**
   * When enabled, first button receives focus on show.
   * @group Props
   */
  focusOnShow = true;
  /**
   * Transition options of the show animation.
   * @group Props
   */
  showTransitionOptions = ".12s cubic-bezier(0, 0, 0.2, 1)";
  /**
   * Transition options of the hide animation.
   * @group Props
   */
  hideTransitionOptions = ".1s linear";
  /**
   * Callback to invoke when an overlay becomes visible.
   * @group Emits
   */
  onShow = new EventEmitter();
  /**
   * Callback to invoke when an overlay gets hidden.
   * @group Emits
   */
  onHide = new EventEmitter();
  container;
  overlayVisible = false;
  render = false;
  isOverlayAnimationInProgress = false;
  selfClick = false;
  documentClickListener;
  target;
  willHide;
  scrollHandler;
  documentResizeListener;
  /**
   * Custom content template.
   * @group Templates
   */
  contentTemplate;
  templates;
  _contentTemplate;
  destroyCallback;
  overlayEventListener;
  overlaySubscription;
  _componentStyle = inject(PopoverStyle);
  zone = inject(NgZone);
  overlayService = inject(OverlayService);
  ngAfterContentInit() {
    this.templates.forEach((item) => {
      switch (item.getType()) {
        case "content":
          this._contentTemplate = item.template;
          break;
      }
    });
  }
  bindDocumentClickListener() {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.documentClickListener) {
        let documentEvent = isIOS() ? "touchstart" : "click";
        const documentTarget = this.el ? this.el.nativeElement.ownerDocument : this.document;
        this.documentClickListener = this.renderer.listen(documentTarget, documentEvent, (event) => {
          if (!this.dismissable) {
            return;
          }
          if (!this.container?.contains(event.target) && this.target !== event.target && !this.target.contains(event.target) && !this.selfClick) {
            this.hide();
          }
          this.selfClick = false;
          this.cd.markForCheck();
        });
      }
    }
  }
  unbindDocumentClickListener() {
    if (this.documentClickListener) {
      this.documentClickListener();
      this.documentClickListener = null;
      this.selfClick = false;
    }
  }
  /**
   * Toggles the visibility of the panel.
   * @param {Event} event - Browser event
   * @param {Target} target - Target element.
   * @group Method
   */
  toggle(event, target) {
    if (this.isOverlayAnimationInProgress) {
      return;
    }
    if (this.overlayVisible) {
      if (this.hasTargetChanged(event, target)) {
        this.destroyCallback = () => {
          this.show(null, target || event.currentTarget || event.target);
        };
      }
      this.hide();
    } else {
      this.show(event, target);
    }
  }
  /**
   * Displays the panel.
   * @param {Event} event - Browser event
   * @param {Target} target - Target element.
   * @group Method
   */
  show(event, target) {
    target && event && event.stopPropagation();
    if (this.isOverlayAnimationInProgress) {
      return;
    }
    this.target = target || event.currentTarget || event.target;
    this.overlayVisible = true;
    this.render = true;
    this.cd.markForCheck();
  }
  onOverlayClick(event) {
    this.overlayService.add({
      originalEvent: event,
      target: this.el.nativeElement
    });
    this.selfClick = true;
  }
  onContentClick(event) {
    const targetElement = event.target;
    this.selfClick = event.offsetX < targetElement.clientWidth && event.offsetY < targetElement.clientHeight;
  }
  hasTargetChanged(event, target) {
    return this.target != null && this.target !== (target || event.currentTarget || event.target);
  }
  appendContainer() {
    if (this.appendTo) {
      if (this.appendTo === "body") this.renderer.appendChild(this.document.body, this.container);
      else appendChild(this.appendTo, this.container);
    }
  }
  restoreAppend() {
    if (this.container && this.appendTo) {
      this.renderer.appendChild(this.el.nativeElement, this.container);
    }
  }
  align() {
    if (this.autoZIndex) {
      zindexutils.set("overlay", this.container, this.baseZIndex + this.config.zIndex.overlay);
    }
    absolutePosition(this.container, this.target, false);
    const containerOffset = getOffset(this.container);
    const targetOffset = getOffset(this.target);
    const borderRadius = this.document.defaultView?.getComputedStyle(this.container).getPropertyValue("border-radius");
    let arrowLeft = 0;
    if (containerOffset.left < targetOffset.left) {
      arrowLeft = targetOffset.left - containerOffset.left - parseFloat(borderRadius) * 2;
    }
    this.container?.style.setProperty($dt("popover.arrow.left").name, `${arrowLeft}px`);
    if (containerOffset.top < targetOffset.top) {
      this.container.setAttribute("data-p-popover-flipped", "true");
      addClass(this.container, "p-popover-flipped");
    }
  }
  onAnimationStart(event) {
    if (event.toState === "open") {
      this.container = event.element;
      this.container?.setAttribute(this.attrSelector, "");
      this.appendContainer();
      this.align();
      this.bindDocumentClickListener();
      this.bindDocumentResizeListener();
      this.bindScrollListener();
      if (this.focusOnShow) {
        this.focus();
      }
      this.overlayEventListener = (e) => {
        if (this.container && this.container.contains(e.target)) {
          this.selfClick = true;
        }
      };
      this.overlaySubscription = this.overlayService.clickObservable.subscribe(this.overlayEventListener);
      this.onShow.emit(null);
    }
    this.isOverlayAnimationInProgress = true;
  }
  onAnimationEnd(event) {
    switch (event.toState) {
      case "void":
        if (this.destroyCallback) {
          this.destroyCallback();
          this.destroyCallback = null;
        }
        if (this.overlaySubscription) {
          this.overlaySubscription.unsubscribe();
        }
        break;
      case "close":
        if (this.autoZIndex) {
          zindexutils.clear(this.container);
        }
        if (this.overlaySubscription) {
          this.overlaySubscription.unsubscribe();
        }
        this.onContainerDestroy();
        this.onHide.emit({});
        this.render = false;
        break;
    }
    this.isOverlayAnimationInProgress = false;
  }
  focus() {
    let focusable = findSingle(this.container, "[autofocus]");
    if (focusable) {
      this.zone.runOutsideAngular(() => {
        setTimeout(() => focusable.focus(), 5);
      });
    }
  }
  /**
   * Hides the panel.
   * @group Method
   */
  hide() {
    this.overlayVisible = false;
    this.cd.markForCheck();
  }
  onCloseClick(event) {
    this.hide();
    event.preventDefault();
  }
  onEscapeKeydown(event) {
    this.hide();
  }
  onWindowResize() {
    if (this.overlayVisible && !isTouchDevice()) {
      this.hide();
    }
  }
  bindDocumentResizeListener() {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.documentResizeListener) {
        const window = this.document.defaultView;
        this.documentResizeListener = this.renderer.listen(window, "resize", this.onWindowResize.bind(this));
      }
    }
  }
  unbindDocumentResizeListener() {
    if (this.documentResizeListener) {
      this.documentResizeListener();
      this.documentResizeListener = null;
    }
  }
  bindScrollListener() {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.scrollHandler) {
        this.scrollHandler = new ConnectedOverlayScrollHandler(this.target, () => {
          if (this.overlayVisible) {
            this.hide();
          }
        });
      }
      this.scrollHandler.bindScrollListener();
    }
  }
  unbindScrollListener() {
    if (this.scrollHandler) {
      this.scrollHandler.unbindScrollListener();
    }
  }
  onContainerDestroy() {
    if (!this.cd.destroyed) {
      this.target = null;
    }
    this.unbindDocumentClickListener();
    this.unbindDocumentResizeListener();
    this.unbindScrollListener();
  }
  ngOnDestroy() {
    if (this.scrollHandler) {
      this.scrollHandler.destroy();
      this.scrollHandler = null;
    }
    if (this.container && this.autoZIndex) {
      zindexutils.clear(this.container);
    }
    if (!this.cd.destroyed) {
      this.target = null;
    }
    this.destroyCallback = null;
    if (this.container) {
      this.restoreAppend();
      this.onContainerDestroy();
    }
    if (this.overlaySubscription) {
      this.overlaySubscription.unsubscribe();
    }
    super.ngOnDestroy();
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275Popover_BaseFactory;
    return function Popover_Factory(__ngFactoryType__) {
      return (\u0275Popover_BaseFactory || (\u0275Popover_BaseFactory = \u0275\u0275getInheritedFactory(_Popover)))(__ngFactoryType__ || _Popover);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _Popover,
    selectors: [["p-popover"]],
    contentQueries: function Popover_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, _c0, 4);
        \u0275\u0275contentQuery(dirIndex, PrimeTemplate, 4);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.contentTemplate = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.templates = _t);
      }
    },
    hostBindings: function Popover_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function Popover_keydown_escape_HostBindingHandler($event) {
          return ctx.onEscapeKeydown($event);
        }, false, \u0275\u0275resolveDocument);
      }
    },
    inputs: {
      ariaLabel: "ariaLabel",
      ariaLabelledBy: "ariaLabelledBy",
      dismissable: [2, "dismissable", "dismissable", booleanAttribute],
      style: "style",
      styleClass: "styleClass",
      appendTo: "appendTo",
      autoZIndex: [2, "autoZIndex", "autoZIndex", booleanAttribute],
      ariaCloseLabel: "ariaCloseLabel",
      baseZIndex: [2, "baseZIndex", "baseZIndex", numberAttribute],
      focusOnShow: [2, "focusOnShow", "focusOnShow", booleanAttribute],
      showTransitionOptions: "showTransitionOptions",
      hideTransitionOptions: "hideTransitionOptions"
    },
    outputs: {
      onShow: "onShow",
      onHide: "onHide"
    },
    features: [\u0275\u0275ProvidersFeature([PopoverStyle]), \u0275\u0275InheritDefinitionFeature],
    ngContentSelectors: _c1,
    decls: 1,
    vars: 1,
    consts: [["role", "dialog", 3, "ngClass", "ngStyle", "class", "click", 4, "ngIf"], ["role", "dialog", 3, "click", "ngClass", "ngStyle"], [1, "p-popover-content", 3, "click", "mousedown"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"]],
    template: function Popover_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275template(0, Popover_div_0_Template, 4, 18, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275property("ngIf", ctx.render);
      }
    },
    dependencies: [CommonModule, NgClass, NgIf, NgTemplateOutlet, NgStyle, SharedModule],
    encapsulation: 2,
    data: {
      animation: [trigger("animation", [state("void", style({
        transform: "scaleY(0.8)",
        opacity: 0
      })), state("close", style({
        opacity: 0
      })), state("open", style({
        transform: "translateY(0)",
        opacity: 1
      })), transition("void => open", animate("{{showTransitionParams}}")), transition("open => close", animate("{{hideTransitionParams}}"))])]
    },
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Popover, [{
    type: Component,
    args: [{
      selector: "p-popover",
      standalone: true,
      imports: [CommonModule, SharedModule],
      template: `
        <div
            *ngIf="render"
            [ngClass]="'p-popover p-component'"
            [ngStyle]="style"
            [class]="styleClass"
            (click)="onOverlayClick($event)"
            [@animation]="{
                value: overlayVisible ? 'open' : 'close',
                params: { showTransitionParams: showTransitionOptions, hideTransitionParams: hideTransitionOptions }
            }"
            (@animation.start)="onAnimationStart($event)"
            (@animation.done)="onAnimationEnd($event)"
            role="dialog"
            [attr.aria-modal]="overlayVisible"
            [attr.aria-label]="ariaLabel"
            [attr.aria-labelledBy]="ariaLabelledBy"
        >
            <div class="p-popover-content" (click)="onContentClick($event)" (mousedown)="onContentClick($event)">
                <ng-content></ng-content>
                <ng-template *ngTemplateOutlet="contentTemplate || _contentTemplate; context: { closeCallback: onCloseClick.bind(this) }"></ng-template>
            </div>
        </div>
    `,
      animations: [trigger("animation", [state("void", style({
        transform: "scaleY(0.8)",
        opacity: 0
      })), state("close", style({
        opacity: 0
      })), state("open", style({
        transform: "translateY(0)",
        opacity: 1
      })), transition("void => open", animate("{{showTransitionParams}}")), transition("open => close", animate("{{hideTransitionParams}}"))])],
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      providers: [PopoverStyle]
    }]
  }], null, {
    ariaLabel: [{
      type: Input
    }],
    ariaLabelledBy: [{
      type: Input
    }],
    dismissable: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    style: [{
      type: Input
    }],
    styleClass: [{
      type: Input
    }],
    appendTo: [{
      type: Input
    }],
    autoZIndex: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    ariaCloseLabel: [{
      type: Input
    }],
    baseZIndex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    focusOnShow: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    showTransitionOptions: [{
      type: Input
    }],
    hideTransitionOptions: [{
      type: Input
    }],
    onShow: [{
      type: Output
    }],
    onHide: [{
      type: Output
    }],
    contentTemplate: [{
      type: ContentChild,
      args: ["content", {
        descendants: false
      }]
    }],
    templates: [{
      type: ContentChildren,
      args: [PrimeTemplate]
    }],
    onEscapeKeydown: [{
      type: HostListener,
      args: ["document:keydown.escape", ["$event"]]
    }]
  });
})();
var PopoverModule = class _PopoverModule {
  static \u0275fac = function PopoverModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PopoverModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _PopoverModule,
    imports: [Popover, SharedModule],
    exports: [Popover, SharedModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [Popover, SharedModule, SharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PopoverModule, [{
    type: NgModule,
    args: [{
      imports: [Popover, SharedModule],
      exports: [Popover, SharedModule]
    }]
  }], null, null);
})();

// src/app/core/services/panel-desk.service.ts
var MSG_KEY = "stockPanelMessages";
var NOTIF_KEY = "stockPanelNotifications";
var PanelDeskService = class _PanelDeskService {
  messagesSignal = signal(this.readList(MSG_KEY, () => this.demoMessages()));
  notificationsSignal = signal(this.readList(NOTIF_KEY, () => this.demoNotifications()));
  messages = this.messagesSignal.asReadonly();
  notifications = this.notificationsSignal.asReadonly();
  unreadMessageCount = computed(() => this.messagesSignal().filter((m) => !m.read).length);
  unreadNotificationCount = computed(() => this.notificationsSignal().filter((n) => !n.read).length);
  markMessageRead(id) {
    this.messagesSignal.update((list) => list.map((m) => m.id === id ? __spreadProps(__spreadValues({}, m), { read: true }) : m));
    this.writeList(MSG_KEY, this.messagesSignal());
  }
  markNotificationRead(id) {
    this.notificationsSignal.update((list) => list.map((n) => n.id === id ? __spreadProps(__spreadValues({}, n), { read: true }) : n));
    this.writeList(NOTIF_KEY, this.notificationsSignal());
  }
  markAllMessagesRead() {
    this.messagesSignal.update((list) => list.map((m) => __spreadProps(__spreadValues({}, m), { read: true })));
    this.writeList(MSG_KEY, this.messagesSignal());
  }
  markAllNotificationsRead() {
    this.notificationsSignal.update((list) => list.map((n) => __spreadProps(__spreadValues({}, n), { read: true })));
    this.writeList(NOTIF_KEY, this.notificationsSignal());
  }
  readList(key, demo) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        const d = demo();
        this.writeList(key, d);
        return d;
      }
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr) || arr.length === 0) {
        const d = demo();
        this.writeList(key, d);
        return d;
      }
      return arr;
    } catch {
      const d = demo();
      this.writeList(key, d);
      return d;
    }
  }
  writeList(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
    }
  }
  demoMessages() {
    const t = (/* @__PURE__ */ new Date()).toISOString();
    return [
      {
        id: "m1",
        title: "Depo ekibi",
        detail: "Yeni sevkiyat etiketleri sisteme i\u015Flendi. Kontrol eder misiniz?",
        time: t,
        read: false
      },
      {
        id: "m2",
        title: "Sistem",
        detail: "Haftal\u0131k stok \xF6zeti raporu haz\u0131r.",
        time: t,
        read: false
      }
    ];
  }
  demoNotifications() {
    const t = (/* @__PURE__ */ new Date()).toISOString();
    return [
      {
        id: "n1",
        title: "Kritik stok",
        detail: "3 \xFCr\xFCn minimum seviyenin alt\u0131nda.",
        time: t,
        read: false
      },
      {
        id: "n2",
        title: "Senkronizasyon",
        detail: "Son veri g\xFCncellemesi ba\u015Far\u0131yla tamamland\u0131.",
        time: t,
        read: true
      }
    ];
  }
  static \u0275fac = function PanelDeskService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PanelDeskService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PanelDeskService, factory: _PanelDeskService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PanelDeskService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/layout/shell.component.ts
var _c02 = (a0) => ({ exact: a0 });
var _forTrack0 = ($index, $item) => $item.path;
var _forTrack1 = ($index, $item) => $item.id;
function ShellComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 12);
    \u0275\u0275element(1, "i");
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r2 = ctx.$implicit;
    \u0275\u0275property("routerLink", l_r2.path)("routerLinkActiveOptions", \u0275\u0275pureFunction1(5, _c02, l_r2.path === "/dashboard"));
    \u0275\u0275advance();
    \u0275\u0275classMap(l_r2.icon + " nav-icon");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r2.label);
  }
}
function ShellComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 26);
  }
  if (rf & 2) {
    \u0275\u0275property("src", ctx, \u0275\u0275sanitizeUrl);
  }
}
function ShellComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 27);
  }
}
function ShellComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1, "Hen\xFCz mesaj yok.");
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_Conditional_39_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function ShellComponent_Conditional_39_For_1_Template_button_click_0_listener() {
      const m_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r6 = \u0275\u0275nextContext(2);
      const msgPop_r3 = \u0275\u0275reference(32);
      return \u0275\u0275resetView(ctx_r6.openDeskItem(m_r6, "msg", msgPop_r3));
    });
    \u0275\u0275elementStart(1, "span", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 37);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 38);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r6 = ctx.$implicit;
    \u0275\u0275classProp("desk-item--unread", !m_r6.read);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r6.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r6.detail);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 5, m_r6.time, "short"));
  }
}
function ShellComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ShellComponent_Conditional_39_For_1_Template, 8, 8, "button", 34, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r6 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r6.desk.messages());
  }
}
function ShellComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1, "Hen\xFCz bildirim yok.");
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_Conditional_48_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function ShellComponent_Conditional_48_For_1_Template_button_click_0_listener() {
      const n_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r6 = \u0275\u0275nextContext(2);
      const notifPop_r4 = \u0275\u0275reference(41);
      return \u0275\u0275resetView(ctx_r6.openDeskItem(n_r9, "notif", notifPop_r4));
    });
    \u0275\u0275elementStart(1, "span", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 37);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 38);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r9 = ctx.$implicit;
    \u0275\u0275classProp("desk-item--unread", !n_r9.read);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r9.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r9.detail);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 5, n_r9.time, "short"));
  }
}
function ShellComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ShellComponent_Conditional_48_For_1_Template, 8, 8, "button", 34, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r6 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r6.desk.notifications());
  }
}
var ShellComponent = class _ShellComponent {
  router = inject(Router);
  messages = inject(MessageService);
  productApi = inject(ProductApiService);
  desk = inject(PanelDeskService);
  userProfile = inject(UserProfileService);
  globalSearch = "";
  jumpSelection = null;
  moduleShortcuts = [
    { label: "Dashboard", value: "/dashboard" },
    { label: "Kategori y\xF6netimi", value: "/categories" },
    { label: "Depolar", value: "/warehouses" },
    { label: "Tedarik\xE7iler", value: "/suppliers" },
    { label: "\xDCr\xFCn y\xF6netimi", value: "/products" },
    { label: "Stok hareketleri", value: "/stock-movements" },
    { label: "Raporlar", value: "/reports" },
    { label: "Profil", value: "/profile" },
    { label: "Admin giri\u015F", value: "/admin" }
  ];
  links = [
    { path: "/dashboard", label: "Dashboard", icon: "pi pi-th-large" },
    { path: "/products", label: "\xDCr\xFCnler", icon: "pi pi-box" },
    { path: "/categories", label: "Kategoriler", icon: "pi pi-tags" },
    { path: "/warehouses", label: "Depolar", icon: "pi pi-building" },
    { path: "/suppliers", label: "Tedarik\xE7iler", icon: "pi pi-truck" },
    { path: "/stock-movements", label: "Hareketler", icon: "pi pi-arrows-v" },
    { path: "/reports", label: "Raporlar", icon: "pi pi-chart-bar" },
    { path: "/profile", label: "Profil", icon: "pi pi-user" }
  ];
  onModuleJump(ev) {
    const v = ev?.value;
    if (typeof v === "string" && v.length > 0) {
      void this.router.navigateByUrl(v);
    }
    setTimeout(() => this.jumpSelection = null);
  }
  runGlobalSearch() {
    const q = this.globalSearch.trim();
    if (!q) {
      void this.router.navigate(["/products"], {});
      return;
    }
    this.productApi.getByBarcode(q).pipe(catchError(() => of(null))).subscribe((p) => {
      if (p) {
        void this.router.navigate(["/products"], {
          queryParams: { editId: p.id }
        });
      } else {
        void this.router.navigate(["/products"], {
          queryParams: { search: q }
        });
      }
    });
  }
  markAllMsgs(pop) {
    this.desk.markAllMessagesRead();
    pop.hide();
  }
  markAllNotifs(pop) {
    this.desk.markAllNotificationsRead();
    pop.hide();
  }
  openDeskItem(item, kind, pop) {
    if (kind === "msg") {
      this.desk.markMessageRead(item.id);
    } else {
      this.desk.markNotificationRead(item.id);
    }
    pop.hide();
    this.messages.add({
      severity: "info",
      summary: item.title,
      detail: item.detail
    });
  }
  logout() {
    clearStockSession();
    this.userProfile.reloadFromStorage();
    void this.router.navigateByUrl("/admin");
  }
  static \u0275fac = function ShellComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ShellComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShellComponent, selectors: [["app-shell"]], decls: 49, vars: 15, consts: [["msgPop", ""], ["notifPop", ""], ["position", "top-center"], [1, "app-layout"], [1, "sidebar", "glass-panel"], [1, "brand"], [1, "brand-mark"], [1, "pi", "pi-box"], [1, "brand-text"], [1, "brand-title"], [1, "brand-sub"], [1, "nav"], ["routerLinkActive", "nav-item--active", 1, "nav-item", 3, "routerLink", "routerLinkActiveOptions"], [1, "sidebar-foot"], ["pButton", "", "type", "button", "label", "\xC7\u0131k\u0131\u015F", "icon", "pi pi-sign-out", 1, "p-button-outlined", "logout-btn", 3, "click"], [1, "layout-main"], [1, "topbar", "glass-panel"], ["optionLabel", "label", "optionValue", "value", "placeholder", "Mod\xFCl", "styleClass", "topbar-dropdown", 3, "ngModelChange", "onChange", "options", "ngModel", "showClear"], [1, "search-wrap"], [1, "pi", "pi-search", "search-ico"], ["pInputText", "", "type", "text", "placeholder", "\xDCr\xFCn ara\u2026 Enter veya Ara", 1, "topbar-search", 3, "ngModelChange", "keyup.enter", "ngModel"], ["pButton", "", "type", "button", "icon", "pi pi-search", "aria-label", "Ara", "title", "\xDCr\xFCn listesinde ara", 1, "p-button-text", "topbar-search-btn", 3, "click"], [1, "topbar-spacer"], ["pButton", "", "type", "button", "icon", "pi pi-envelope", "aria-label", "Mesajlar", "pBadge", "", "severity", "danger", 1, "p-button-rounded", "p-button-text", "topbar-icon", 3, "click", "value", "badgeDisabled"], ["pButton", "", "type", "button", "icon", "pi pi-bell", "aria-label", "Bildirimler", "pBadge", "", "severity", "danger", 1, "p-button-rounded", "p-button-text", "topbar-icon", 3, "click", "value", "badgeDisabled"], ["routerLink", "/profile", 1, "user-avatar", 3, "title"], ["alt", "", 3, "src"], [1, "pi", "pi-user"], [1, "content"], ["styleClass", "desk-pop", 3, "dismissable"], [1, "desk-pop__head"], ["pButton", "", "type", "button", "label", "T\xFCm\xFCn\xFC okundu i\u015Faretle", 1, "p-button-text", "p-button-sm", "desk-pop__action", 3, "click"], [1, "desk-pop__body"], [1, "desk-empty"], ["type", "button", 1, "desk-item", 3, "desk-item--unread"], ["type", "button", 1, "desk-item", 3, "click"], [1, "desk-item__title"], [1, "desk-item__detail"], [1, "desk-item__time"]], template: function ShellComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275element(0, "p-toast", 2);
      \u0275\u0275elementStart(1, "div", 3)(2, "aside", 4)(3, "div", 5)(4, "div", 6);
      \u0275\u0275element(5, "i", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 8)(7, "span", 9);
      \u0275\u0275text(8, "Stok Y\xF6netim Sistemi");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "span", 10);
      \u0275\u0275text(10, "Stok paneli");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "nav", 11);
      \u0275\u0275repeaterCreate(12, ShellComponent_For_13_Template, 4, 7, "a", 12, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 13)(15, "button", 14);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_15_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.logout());
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "div", 15)(17, "header", 16)(18, "p-dropdown", 17);
      \u0275\u0275twoWayListener("ngModelChange", function ShellComponent_Template_p_dropdown_ngModelChange_18_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.jumpSelection, $event) || (ctx.jumpSelection = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("onChange", function ShellComponent_Template_p_dropdown_onChange_18_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModuleJump($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 18);
      \u0275\u0275element(20, "i", 19);
      \u0275\u0275elementStart(21, "input", 20);
      \u0275\u0275twoWayListener("ngModelChange", function ShellComponent_Template_input_ngModelChange_21_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.globalSearch, $event) || (ctx.globalSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("keyup.enter", function ShellComponent_Template_input_keyup_enter_21_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.runGlobalSearch());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "button", 21);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_22_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.runGlobalSearch());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275element(23, "span", 22);
      \u0275\u0275elementStart(24, "button", 23);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_24_listener($event) {
        \u0275\u0275restoreView(_r1);
        const msgPop_r3 = \u0275\u0275reference(32);
        return \u0275\u0275resetView(msgPop_r3.toggle($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "button", 24);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_25_listener($event) {
        \u0275\u0275restoreView(_r1);
        const notifPop_r4 = \u0275\u0275reference(41);
        return \u0275\u0275resetView(notifPop_r4.toggle($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "a", 25);
      \u0275\u0275template(27, ShellComponent_Conditional_27_Template, 1, 1, "img", 26)(28, ShellComponent_Conditional_28_Template, 1, 0, "i", 27);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "main", 28);
      \u0275\u0275element(30, "router-outlet");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "p-popover", 29, 0)(33, "div", 30)(34, "strong");
      \u0275\u0275text(35, "Mesajlar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "button", 31);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_36_listener() {
        \u0275\u0275restoreView(_r1);
        const msgPop_r3 = \u0275\u0275reference(32);
        return \u0275\u0275resetView(ctx.markAllMsgs(msgPop_r3));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "div", 32);
      \u0275\u0275template(38, ShellComponent_Conditional_38_Template, 2, 0, "p", 33)(39, ShellComponent_Conditional_39_Template, 2, 0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "p-popover", 29, 1)(42, "div", 30)(43, "strong");
      \u0275\u0275text(44, "Bildirimler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "button", 31);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_45_listener() {
        \u0275\u0275restoreView(_r1);
        const notifPop_r4 = \u0275\u0275reference(41);
        return \u0275\u0275resetView(ctx.markAllNotifs(notifPop_r4));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(46, "div", 32);
      \u0275\u0275template(47, ShellComponent_Conditional_47_Template, 2, 0, "p", 33)(48, ShellComponent_Conditional_48_Template, 2, 0);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      let tmp_13_0;
      \u0275\u0275advance(12);
      \u0275\u0275repeater(ctx.links);
      \u0275\u0275advance(6);
      \u0275\u0275property("options", ctx.moduleShortcuts);
      \u0275\u0275twoWayProperty("ngModel", ctx.jumpSelection);
      \u0275\u0275property("showClear", true);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.globalSearch);
      \u0275\u0275advance(3);
      \u0275\u0275property("value", ctx.desk.unreadMessageCount())("badgeDisabled", ctx.desk.unreadMessageCount() === 0);
      \u0275\u0275advance();
      \u0275\u0275property("value", ctx.desk.unreadNotificationCount())("badgeDisabled", ctx.desk.unreadNotificationCount() === 0);
      \u0275\u0275advance();
      \u0275\u0275property("title", ctx.userProfile.displayName());
      \u0275\u0275attribute("aria-label", "Profil: " + ctx.userProfile.displayName());
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_13_0 = ctx.userProfile.avatarUrl()) ? 27 : 28, tmp_13_0);
      \u0275\u0275advance(4);
      \u0275\u0275property("dismissable", true);
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.desk.messages().length === 0 ? 38 : 39);
      \u0275\u0275advance(2);
      \u0275\u0275property("dismissable", true);
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.desk.notifications().length === 0 ? 47 : 48);
    }
  }, dependencies: [
    DatePipe,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ButtonModule,
    ButtonDirective,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    DropdownModule,
    Dropdown,
    InputTextModule,
    InputText,
    ToastModule,
    Toast,
    Popover,
    BadgeModule,
    BadgeDirective
  ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n}\n.app-layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  background: #f0f2f5;\n}\n.glass-panel[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.82);\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  border: 1px solid rgba(255, 255, 255, 0.65);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.06);\n}\n.sidebar[_ngcontent-%COMP%] {\n  width: 268px;\n  flex-shrink: 0;\n  margin: 1rem 0 1rem 1rem;\n  border-radius: 18px;\n  display: flex;\n  flex-direction: column;\n  color: #334155;\n  align-self: stretch;\n}\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  padding: 1.25rem 1.2rem 1rem;\n  border-bottom: 1px solid rgba(226, 232, 240, 0.9);\n}\n.brand-mark[_ngcontent-%COMP%] {\n  width: 2.75rem;\n  height: 2.75rem;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      #38bdf8,\n      #6366f1);\n  color: #fff;\n  font-size: 1.2rem;\n  box-shadow: 0 6px 16px rgba(99, 102, 241, 0.35);\n}\n.brand-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.1rem;\n  min-width: 0;\n}\n.brand-title[_ngcontent-%COMP%] {\n  font-weight: 800;\n  font-size: 1.05rem;\n  line-height: 1.2;\n  letter-spacing: -0.02em;\n  color: #0f172a;\n}\n.brand-sub[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.nav[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding: 0.85rem 0.65rem;\n  flex: 1;\n  gap: 0.2rem;\n}\n.nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.72rem 1rem;\n  color: #475569;\n  text-decoration: none;\n  font-weight: 600;\n  font-size: 0.88rem;\n  border-radius: 12px;\n  border: 1px solid transparent;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    box-shadow 0.15s ease;\n}\n.nav-item[_ngcontent-%COMP%]:hover {\n  background: rgba(148, 163, 184, 0.12);\n  color: #1e293b;\n}\n.nav-item--active[_ngcontent-%COMP%] {\n  background: #1e293b;\n  color: #f8fafc;\n  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.18);\n}\n.nav-item--active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  color: #e2e8f0;\n}\n.nav-icon[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  opacity: 0.92;\n}\n.sidebar-foot[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem 1.1rem;\n  border-top: 1px solid rgba(226, 232, 240, 0.9);\n}\n[_nghost-%COMP%]     .logout-btn {\n  width: 100%;\n  border-radius: 12px;\n  justify-content: center;\n  color: #64748b;\n  border-color: #e2e8f0;\n}\n.layout-main[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  padding: 1rem 1rem 1rem 0.75rem;\n}\n.topbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  padding: 0.65rem 1.1rem;\n  border-radius: 16px;\n  flex-wrap: wrap;\n  margin-bottom: 0.5rem;\n}\n[_nghost-%COMP%]     .topbar-dropdown {\n  min-width: 11rem;\n  border-radius: 12px;\n}\n.search-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1;\n  min-width: 12rem;\n  max-width: 26rem;\n}\n.search-ico[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0.95rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #94a3b8;\n  font-size: 0.95rem;\n  pointer-events: none;\n  z-index: 1;\n}\n[_nghost-%COMP%]     .search-wrap .topbar-search {\n  width: 100%;\n  border-radius: 999px;\n  padding-left: 2.5rem;\n  padding-right: 2.75rem;\n  background: rgba(248, 250, 252, 0.95);\n  border: 1px solid #e2e8f0;\n}\n.topbar-search-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.15rem;\n  top: 50%;\n  transform: translateY(-50%);\n  z-index: 1;\n}\n.topbar-spacer[_ngcontent-%COMP%] {\n  flex: 1;\n}\n[_nghost-%COMP%]     .topbar-icon {\n  color: #64748b;\n}\n.user-avatar[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 2.4rem;\n  height: 2.4rem;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      #8b5cf6);\n  color: #fff;\n  font-size: 0.95rem;\n  cursor: pointer;\n  text-decoration: none;\n  overflow: hidden;\n  box-shadow: 0 4px 12px rgba(14, 165, 233, 0.35);\n}\n.user-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 0.35rem 0 1.5rem;\n  max-width: 1540px;\n  width: 100%;\n  margin: 0 auto;\n  box-sizing: border-box;\n}\n[_nghost-%COMP%]     .desk-pop.p-popover {\n  min-width: min(22rem, 100vw - 2rem);\n  max-width: 24rem;\n}\n[_nghost-%COMP%]     .desk-pop .p-popover-content {\n  padding: 0;\n}\n.desk-pop__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid #e2e8f0;\n  font-size: 0.95rem;\n  color: #0f172a;\n}\n.desk-pop__action[_ngcontent-%COMP%] {\n  font-size: 0.75rem !important;\n  padding: 0.35rem 0.5rem !important;\n  white-space: nowrap;\n}\n.desk-pop__body[_ngcontent-%COMP%] {\n  max-height: 18rem;\n  overflow-y: auto;\n}\n.desk-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.2rem;\n  width: 100%;\n  padding: 0.75rem 1rem;\n  border: 0;\n  border-bottom: 1px solid #f1f5f9;\n  background: #fff;\n  text-align: left;\n  cursor: pointer;\n  font: inherit;\n  color: #334155;\n}\n.desk-item[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.desk-item--unread[_ngcontent-%COMP%] {\n  background: #f0f9ff;\n}\n.desk-item--unread[_ngcontent-%COMP%]   .desk-item__title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #0c4a6e;\n}\n.desk-item__title[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n}\n.desk-item__detail[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n  line-height: 1.35;\n}\n.desk-item__time[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #94a3b8;\n}\n.desk-empty[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 1.25rem 1rem;\n  font-size: 0.85rem;\n  color: #94a3b8;\n  text-align: center;\n}\n/*# sourceMappingURL=shell.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShellComponent, [{
    type: Component,
    args: [{ selector: "app-shell", standalone: true, imports: [
      DatePipe,
      RouterOutlet,
      RouterLink,
      RouterLinkActive,
      ButtonModule,
      FormsModule,
      DropdownModule,
      InputTextModule,
      ToastModule,
      Popover,
      BadgeModule
    ], template: `<p-toast position="top-center" />\r
\r
<div class="app-layout">\r
  <aside class="sidebar glass-panel">\r
    <div class="brand">\r
      <div class="brand-mark">\r
        <i class="pi pi-box"></i>\r
      </div>\r
      <div class="brand-text">\r
        <span class="brand-title">Stok Y\xF6netim Sistemi</span>\r
        <span class="brand-sub">Stok paneli</span>\r
      </div>\r
    </div>\r
    <nav class="nav">\r
      @for (l of links; track l.path) {\r
        <a\r
          [routerLink]="l.path"\r
          routerLinkActive="nav-item--active"\r
          [routerLinkActiveOptions]="{ exact: l.path === '/dashboard' }"\r
          class="nav-item"\r
        >\r
          <i [class]="l.icon + ' nav-icon'"></i>\r
          <span>{{ l.label }}</span>\r
        </a>\r
      }\r
    </nav>\r
    <div class="sidebar-foot">\r
      <button\r
        pButton\r
        type="button"\r
        label="\xC7\u0131k\u0131\u015F"\r
        icon="pi pi-sign-out"\r
        class="p-button-outlined logout-btn"\r
        (click)="logout()"\r
      ></button>\r
    </div>\r
  </aside>\r
  <div class="layout-main">\r
    <header class="topbar glass-panel">\r
      <p-dropdown\r
        [options]="moduleShortcuts"\r
        [(ngModel)]="jumpSelection"\r
        optionLabel="label"\r
        optionValue="value"\r
        placeholder="Mod\xFCl"\r
        [showClear]="true"\r
        styleClass="topbar-dropdown"\r
        (onChange)="onModuleJump($event)"\r
      />\r
      <div class="search-wrap">\r
        <i class="pi pi-search search-ico"></i>\r
        <input\r
          pInputText\r
          type="text"\r
          class="topbar-search"\r
          placeholder="\xDCr\xFCn ara\u2026 Enter veya Ara"\r
          [(ngModel)]="globalSearch"\r
          (keyup.enter)="runGlobalSearch()"\r
        />\r
        <button\r
          pButton\r
          type="button"\r
          icon="pi pi-search"\r
          class="p-button-text topbar-search-btn"\r
          aria-label="Ara"\r
          title="\xDCr\xFCn listesinde ara"\r
          (click)="runGlobalSearch()"\r
        ></button>\r
      </div>\r
      <span class="topbar-spacer"></span>\r
      <button\r
        pButton\r
        type="button"\r
        icon="pi pi-envelope"\r
        class="p-button-rounded p-button-text topbar-icon"\r
        aria-label="Mesajlar"\r
        pBadge\r
        [value]="desk.unreadMessageCount()"\r
        [badgeDisabled]="desk.unreadMessageCount() === 0"\r
        severity="danger"\r
        (click)="msgPop.toggle($event)"\r
      ></button>\r
      <button\r
        pButton\r
        type="button"\r
        icon="pi pi-bell"\r
        class="p-button-rounded p-button-text topbar-icon"\r
        aria-label="Bildirimler"\r
        pBadge\r
        [value]="desk.unreadNotificationCount()"\r
        [badgeDisabled]="desk.unreadNotificationCount() === 0"\r
        severity="danger"\r
        (click)="notifPop.toggle($event)"\r
      ></button>\r
      <a routerLink="/profile" class="user-avatar" [title]="userProfile.displayName()" [attr.aria-label]="'Profil: ' + userProfile.displayName()">\r
        @if (userProfile.avatarUrl(); as av) {\r
          <img [src]="av" alt="" />\r
        } @else {\r
          <i class="pi pi-user"></i>\r
        }\r
      </a>\r
    </header>\r
    <main class="content">\r
      <router-outlet />\r
    </main>\r
  </div>\r
</div>\r
\r
<p-popover #msgPop [dismissable]="true" styleClass="desk-pop">\r
  <div class="desk-pop__head">\r
    <strong>Mesajlar</strong>\r
    <button\r
      pButton\r
      type="button"\r
      label="T\xFCm\xFCn\xFC okundu i\u015Faretle"\r
      class="p-button-text p-button-sm desk-pop__action"\r
      (click)="markAllMsgs(msgPop)"\r
    ></button>\r
  </div>\r
  <div class="desk-pop__body">\r
    @if (desk.messages().length === 0) {\r
      <p class="desk-empty">Hen\xFCz mesaj yok.</p>\r
    } @else {\r
      @for (m of desk.messages(); track m.id) {\r
        <button type="button" class="desk-item" [class.desk-item--unread]="!m.read" (click)="openDeskItem(m, 'msg', msgPop)">\r
          <span class="desk-item__title">{{ m.title }}</span>\r
          <span class="desk-item__detail">{{ m.detail }}</span>\r
          <span class="desk-item__time">{{ m.time | date: 'short' }}</span>\r
        </button>\r
      }\r
    }\r
  </div>\r
</p-popover>\r
\r
<p-popover #notifPop [dismissable]="true" styleClass="desk-pop">\r
  <div class="desk-pop__head">\r
    <strong>Bildirimler</strong>\r
    <button\r
      pButton\r
      type="button"\r
      label="T\xFCm\xFCn\xFC okundu i\u015Faretle"\r
      class="p-button-text p-button-sm desk-pop__action"\r
      (click)="markAllNotifs(notifPop)"\r
    ></button>\r
  </div>\r
  <div class="desk-pop__body">\r
    @if (desk.notifications().length === 0) {\r
      <p class="desk-empty">Hen\xFCz bildirim yok.</p>\r
    } @else {\r
      @for (n of desk.notifications(); track n.id) {\r
        <button type="button" class="desk-item" [class.desk-item--unread]="!n.read" (click)="openDeskItem(n, 'notif', notifPop)">\r
          <span class="desk-item__title">{{ n.title }}</span>\r
          <span class="desk-item__detail">{{ n.detail }}</span>\r
          <span class="desk-item__time">{{ n.time | date: 'short' }}</span>\r
        </button>\r
      }\r
    }\r
  </div>\r
</p-popover>\r
`, styles: ["/* src/app/layout/shell.component.scss */\n:host {\n  display: block;\n  min-height: 100vh;\n}\n.app-layout {\n  display: flex;\n  min-height: 100vh;\n  background: #f0f2f5;\n}\n.glass-panel {\n  background: rgba(255, 255, 255, 0.82);\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  border: 1px solid rgba(255, 255, 255, 0.65);\n  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.06);\n}\n.sidebar {\n  width: 268px;\n  flex-shrink: 0;\n  margin: 1rem 0 1rem 1rem;\n  border-radius: 18px;\n  display: flex;\n  flex-direction: column;\n  color: #334155;\n  align-self: stretch;\n}\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  padding: 1.25rem 1.2rem 1rem;\n  border-bottom: 1px solid rgba(226, 232, 240, 0.9);\n}\n.brand-mark {\n  width: 2.75rem;\n  height: 2.75rem;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      #38bdf8,\n      #6366f1);\n  color: #fff;\n  font-size: 1.2rem;\n  box-shadow: 0 6px 16px rgba(99, 102, 241, 0.35);\n}\n.brand-text {\n  display: flex;\n  flex-direction: column;\n  gap: 0.1rem;\n  min-width: 0;\n}\n.brand-title {\n  font-weight: 800;\n  font-size: 1.05rem;\n  line-height: 1.2;\n  letter-spacing: -0.02em;\n  color: #0f172a;\n}\n.brand-sub {\n  font-size: 0.72rem;\n  color: #64748b;\n  font-weight: 600;\n}\n.nav {\n  display: flex;\n  flex-direction: column;\n  padding: 0.85rem 0.65rem;\n  flex: 1;\n  gap: 0.2rem;\n}\n.nav-item {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.72rem 1rem;\n  color: #475569;\n  text-decoration: none;\n  font-weight: 600;\n  font-size: 0.88rem;\n  border-radius: 12px;\n  border: 1px solid transparent;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    box-shadow 0.15s ease;\n}\n.nav-item:hover {\n  background: rgba(148, 163, 184, 0.12);\n  color: #1e293b;\n}\n.nav-item--active {\n  background: #1e293b;\n  color: #f8fafc;\n  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.18);\n}\n.nav-item--active .nav-icon {\n  color: #e2e8f0;\n}\n.nav-icon {\n  font-size: 1.05rem;\n  opacity: 0.92;\n}\n.sidebar-foot {\n  padding: 0.75rem 1rem 1.1rem;\n  border-top: 1px solid rgba(226, 232, 240, 0.9);\n}\n:host ::ng-deep .logout-btn {\n  width: 100%;\n  border-radius: 12px;\n  justify-content: center;\n  color: #64748b;\n  border-color: #e2e8f0;\n}\n.layout-main {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  padding: 1rem 1rem 1rem 0.75rem;\n}\n.topbar {\n  display: flex;\n  align-items: center;\n  gap: 0.85rem;\n  padding: 0.65rem 1.1rem;\n  border-radius: 16px;\n  flex-wrap: wrap;\n  margin-bottom: 0.5rem;\n}\n:host ::ng-deep .topbar-dropdown {\n  min-width: 11rem;\n  border-radius: 12px;\n}\n.search-wrap {\n  position: relative;\n  flex: 1;\n  min-width: 12rem;\n  max-width: 26rem;\n}\n.search-ico {\n  position: absolute;\n  left: 0.95rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #94a3b8;\n  font-size: 0.95rem;\n  pointer-events: none;\n  z-index: 1;\n}\n:host ::ng-deep .search-wrap .topbar-search {\n  width: 100%;\n  border-radius: 999px;\n  padding-left: 2.5rem;\n  padding-right: 2.75rem;\n  background: rgba(248, 250, 252, 0.95);\n  border: 1px solid #e2e8f0;\n}\n.topbar-search-btn {\n  position: absolute;\n  right: 0.15rem;\n  top: 50%;\n  transform: translateY(-50%);\n  z-index: 1;\n}\n.topbar-spacer {\n  flex: 1;\n}\n:host ::ng-deep .topbar-icon {\n  color: #64748b;\n}\n.user-avatar {\n  display: inline-flex;\n  width: 2.4rem;\n  height: 2.4rem;\n  flex-shrink: 0;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      #8b5cf6);\n  color: #fff;\n  font-size: 0.95rem;\n  cursor: pointer;\n  text-decoration: none;\n  overflow: hidden;\n  box-shadow: 0 4px 12px rgba(14, 165, 233, 0.35);\n}\n.user-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.content {\n  flex: 1;\n  padding: 0.35rem 0 1.5rem;\n  max-width: 1540px;\n  width: 100%;\n  margin: 0 auto;\n  box-sizing: border-box;\n}\n:host ::ng-deep .desk-pop.p-popover {\n  min-width: min(22rem, 100vw - 2rem);\n  max-width: 24rem;\n}\n:host ::ng-deep .desk-pop .p-popover-content {\n  padding: 0;\n}\n.desk-pop__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.5rem;\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid #e2e8f0;\n  font-size: 0.95rem;\n  color: #0f172a;\n}\n.desk-pop__action {\n  font-size: 0.75rem !important;\n  padding: 0.35rem 0.5rem !important;\n  white-space: nowrap;\n}\n.desk-pop__body {\n  max-height: 18rem;\n  overflow-y: auto;\n}\n.desk-item {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.2rem;\n  width: 100%;\n  padding: 0.75rem 1rem;\n  border: 0;\n  border-bottom: 1px solid #f1f5f9;\n  background: #fff;\n  text-align: left;\n  cursor: pointer;\n  font: inherit;\n  color: #334155;\n}\n.desk-item:hover {\n  background: #f8fafc;\n}\n.desk-item--unread {\n  background: #f0f9ff;\n}\n.desk-item--unread .desk-item__title {\n  font-weight: 700;\n  color: #0c4a6e;\n}\n.desk-item__title {\n  font-size: 0.88rem;\n}\n.desk-item__detail {\n  font-size: 0.8rem;\n  color: #64748b;\n  line-height: 1.35;\n}\n.desk-item__time {\n  font-size: 0.7rem;\n  color: #94a3b8;\n}\n.desk-empty {\n  margin: 0;\n  padding: 1.25rem 1rem;\n  font-size: 0.85rem;\n  color: #94a3b8;\n  text-align: center;\n}\n/*# sourceMappingURL=shell.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShellComponent, { className: "ShellComponent", filePath: "src/app/layout/shell.component.ts", lineNumber: 38 });
})();
export {
  ShellComponent
};
//# sourceMappingURL=chunk-BQ35RT5R.js.map
