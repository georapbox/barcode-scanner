let e;var t,i="u">typeof globalThis?globalThis:"u">typeof self?self:"u">typeof window?window:"u">typeof global?global:{},o={},r={},a=i.parcelRequirea202;null==a&&((a=function(e){if(e in o)return o[e].exports;if(e in r){var t=r[e];delete r[e];var i={id:e,exports:{}};return o[e]=i,t.call(i.exports,i,i.exports),i.exports}var a=Error("Cannot find module '"+e+"'");throw a.code="MODULE_NOT_FOUND",a}).register=function(e,t){r[e]=t},i.parcelRequirea202=a),(0,a.register)("1EtxM",function(e,t){var i;e.exports=(i="lvgjM",import("./"+(i=a.i?.[i]||i))).then(()=>a("9DYbo"))}),Object.assign(a.i??={},{lvgjM:"es.cddb09cf.js"});var s=`
  :host {
    box-sizing: border-box;
    display: inline-block;
    scroll-margin: 2px;
    cursor: pointer;
  }

  :host(:focus-visible) {
    outline: 2px solid currentColor;
  }

  :host([disabled]) {
    opacity: 0.7;
    cursor: not-allowed;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  .tab {
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
    width: 100%;
    padding: 0.375rem 0.75rem;
    white-space: nowrap;
  }

  :host([selected]) .label {
    text-decoration: underline 0.125em;
    text-underline-offset: 0.25em;
  }

  .close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.25rem;
    font-size: inherit;
    cursor: pointer;
  }
`,n=document.createElement("template");n.innerHTML=`
  <style>${s}</style>

  <div part="base" class="tab">
    <span part="label" class="label">
      <slot></slot>
    </span>
  </div>
`;var l="Press Delete to close this tab.",d=document.createElement("template");d.innerHTML=`
  <span part="close" class="close">
    <slot name="close-icon">
      <svg part="close-icon" aria-hidden="true" width="0.875em" height="0.875em" viewBox="0 0 16 16" fill="currentColor">
        <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
      </svg>
    </slot>
  </span>
`;var c=class extends HTMLElement{#e=!1;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"})).appendChild(n.content.cloneNode(!0))}static get observedAttributes(){return["selected","disabled","closable"]}attributeChangedCallback(e,t,i){"selected"===e&&t!==i&&(this.setAttribute("aria-selected",this.selected.toString()),this.setAttribute("tabindex",this.disabled||!this.selected?"-1":"0")),"disabled"===e&&t!==i&&(this.setAttribute("aria-disabled",this.disabled.toString()),this.setAttribute("tabindex",this.disabled||!this.selected?"-1":"0")),("closable"===e||"disabled"===e)&&t!==i&&this.#t()}connectedCallback(){this.#i("selected"),this.#i("disabled"),this.#i("closable"),this.setAttribute("slot","tab"),this.setAttribute("role","tab"),this.setAttribute("aria-selected",this.selected.toString()),this.setAttribute("tabindex",this.disabled||!this.selected?"-1":"0"),this.#t(),this.addEventListener("keydown",this.#o)}disconnectedCallback(){this.removeEventListener("keydown",this.#o)}get selected(){return this.hasAttribute("selected")}set selected(e){this.toggleAttribute("selected",!!e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",!!e)}get closable(){return this.hasAttribute("closable")}set closable(e){this.toggleAttribute("closable",!!e)}#t(){let e=this.shadowRoot?.querySelector('[part~="close"]')??null;if(this.closable&&!this.disabled){if(this.setAttribute("aria-keyshortcuts","Delete"),this.hasAttribute("aria-description")||(this.setAttribute("aria-description",l),this.#e=!0),!e){let e=d.content.querySelector('[part~="close"]')?.cloneNode(!0);e&&(e.addEventListener("click",this.#r),this.shadowRoot?.querySelector('[part~="base"]')?.appendChild(e))}}else this.removeAttribute("aria-keyshortcuts"),this.#e&&(this.getAttribute("aria-description")===l&&this.removeAttribute("aria-description"),this.#e=!1),e&&(e.removeEventListener("click",this.#r),e.remove())}#r=e=>{e.stopPropagation(),this.#a()};#o=e=>{"Delete"!==e.key||!this.closable||this.disabled||e.target!==this||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||(e.preventDefault(),this.#a())};#a(){let e=new CustomEvent("tab-close",{bubbles:!0,composed:!0,detail:{tab:this}});this.dispatchEvent(e)}#i(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}},h=`
  :host {
    box-sizing: border-box;
    display: block;
  }

  :host(:focus-visible) {
    outline: 2px solid currentColor;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }
`,u=document.createElement("template");u.innerHTML=`
  <style>${h}</style>

  <div part="base">
    <slot></slot>
  </div>
`;var p=class extends HTMLElement{#e=!1;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"})).appendChild(u.content.cloneNode(!0))}connectedCallback(){this.setAttribute("slot","panel"),this.setAttribute("role","tabpanel"),this.#e||(this.hidden=!0,this.#e=!0)}},m=`
  :host {
    box-sizing: border-box;
    display: block;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  .tab-group {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .tablist {
    display: flex;
    min-width: 0;
    padding: 0.25rem;
    overflow-x: auto;
    scroll-behavior: smooth;
  }

  @media (prefers-reduced-motion: reduce) {
    .tablist {
      scroll-behavior: auto;
    }
  }

  .panels {
    padding: 1rem 0;
  }

  /* placement="bottom" */
  :host([placement="bottom"]) .tablist {
    order: 1;
  }

  /* placement="start" and placement="end" */
  :host([placement="start"]) .tab-group,
  :host([placement="end"]) .tab-group {
    flex-direction: row;
  }

  :host([placement="start"]) .tablist,
  :host([placement="end"]) .tablist {
    flex-direction: column;
    align-items: flex-start;
  }

  :host([placement="start"]) .panels,
  :host([placement="end"]) .panels {
    flex: 1;
    padding: 0 1rem;
  }

  /* placement="end" */
  :host([placement="end"]) .tablist {
    order: 1;
  }
`,b=document.createElement("template");b.innerHTML=`
  <style>${m}</style>

  <div part="base" class="tab-group">
    <div part="tablist" class="tablist" role="tablist" tabindex="-1">
      <slot name="tab"></slot>
    </div>

    <div part="panels" class="panels">
      <slot name="panel"></slot>
    </div>
  </div>
`;var g=class extends HTMLElement{#e=!1;#t=null;#r=null;#o=null;#a=null;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"})).appendChild(b.content.cloneNode(!0)),this.#t=e.querySelector('slot[name="tab"]'),this.#r=e.querySelector('slot[name="panel"]'),this.#o=e.querySelector('[part~="tablist"]')}static get observedAttributes(){return["placement","tablist-label"]}attributeChangedCallback(e,t,i){t!==i&&("placement"===e&&this.#s(),"tablist-label"===e&&(null===i?this.#o?.removeAttribute("aria-label"):this.#o?.setAttribute("aria-label",i)))}get placement(){let e=this.getAttribute("placement");return"top"===e||"bottom"===e||"start"===e||"end"===e?e:"top"}set placement(e){null!=e&&this.setAttribute("placement",e)}get activation(){return"manual"===this.getAttribute("activation")?"manual":"auto"}set activation(e){this.setAttribute("activation",e||"auto")}get noTabCycling(){return this.hasAttribute("no-tab-cycling")}set noTabCycling(e){this.toggleAttribute("no-tab-cycling",!!e)}get tablistLabel(){return this.getAttribute("tablist-label")}set tablistLabel(e){null==e?this.removeAttribute("tablist-label"):this.setAttribute("tablist-label",e)}connectedCallback(){this.#n("placement"),this.#n("activation"),this.#n("noTabCycling"),this.#n("tablistLabel"),this.#t?.addEventListener("slotchange",this.#l),this.#r?.addEventListener("slotchange",this.#l),this.#o?.addEventListener("click",this.#d),this.#o?.addEventListener("keydown",this.#c),this.addEventListener("tab-close",this.#h),this.#u(),this.#s()}disconnectedCallback(){this.#t?.removeEventListener("slotchange",this.#l),this.#r?.removeEventListener("slotchange",this.#l),this.#o?.removeEventListener("click",this.#d),this.#o?.removeEventListener("keydown",this.#c),this.removeEventListener("tab-close",this.#h)}#i(){return CSS.supports("selector(:dir(rtl))")?this.matches(":dir(rtl)")?"rtl":"ltr":"rtl"===getComputedStyle(this).direction?"rtl":"ltr"}#u(){this.hidden=0===this.#p().length}#m(){let e=this.#p();this.#u(),e.forEach(e=>{let t=e.nextElementSibling;if(!(t instanceof p)){e.ariaControlsElements=[];return}e.ariaControlsElements=[t],t.ariaLabelledByElements=[e]})}#b(){return Array.from(this.children).filter(e=>e instanceof p)}#p(){return Array.from(this.children).filter(e=>e instanceof c)}#g(e){if(!(e instanceof c)||e.parentElement!==this)return null;let t=e.nextElementSibling;return t instanceof p?t:null}#v(){return this.#p().find(e=>!e.disabled)||null}#f(){let e=this.#p();for(let t=e.length-1;t>=0;t--)if(!e[t].disabled)return e[t];return null}#y(){let e=this.#p(),t=this.#w(),i=-1===t?e.length:t;for(let t=1;t<=e.length;t++){let o=i-t;if(this.noTabCycling&&o<0)break;let r=e[(o+e.length)%e.length];if(!r.disabled)return r}return null}#E(){let e=this.#p(),t=this.#w();for(let i=1;i<=e.length;i++){let o=t+i;if(this.noTabCycling&&o>=e.length)break;let r=e[o%e.length];if(!r.disabled)return r}return null}#w(){let e=this.#p();return"manual"===this.activation?e.findIndex(e=>e.matches(":focus")):e.findIndex(e=>e.selected)}#x(){let e=this.#p(),t=this.#b();e.forEach(e=>e.selected=!1),t.forEach(e=>e.hidden=!0)}#s(){let e="start"===this.placement||"end"===this.placement;this.#o?.setAttribute("aria-orientation",e?"vertical":"horizontal")}#A(e){this.#x(),e&&(e.selected=!0);let t=this.#g(e);t&&(t.hidden=!1),this.#a=e}#k(e,{focus:t=!0}={}){t&&e.focus({preventScroll:!0}),requestAnimationFrame(()=>{e.scrollIntoView({inline:"nearest",block:"nearest"})})}#l=e=>{this.#m();let t=this.#p(),i=t.find(e=>e.selected&&!e.disabled)??t.find(e=>!e.disabled)??null,o=this.#a;this.#A(i),this.#e&&this.#L(i,o),"tab"===e.currentTarget.name&&(this.#e=!0)};#c=e=>{let t;if(!(e.target instanceof c)||e.target.parentElement!==this||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;if("Enter"===e.key||" "===e.key){this.selectTab(e.target),e.preventDefault();return}let i=this.placement,o="top"===i||"bottom"===i?"horizontal":"vertical";if(("horizontal"!==o||"ArrowUp"!==e.key&&"ArrowDown"!==e.key)&&("vertical"!==o||"ArrowLeft"!==e.key&&"ArrowRight"!==e.key)){switch(e.key){case"ArrowLeft":t="ltr"===this.#i()?this.#y():this.#E();break;case"ArrowRight":t="ltr"===this.#i()?this.#E():this.#y();break;case"ArrowUp":t=this.#y();break;case"ArrowDown":t=this.#E();break;case"Home":t=this.#v();break;case"End":t=this.#f();break;default:return}t&&("manual"===this.activation?this.#k(t):this.selectTab(t)),e.preventDefault()}};#d=e=>{let t=e.composedPath().find(e=>e instanceof c);t?.parentElement===this&&this.selectTab(t)};#h=e=>{let{tab:t}=e.detail;if(!(t instanceof c)||t.parentElement!==this)return;let i=t===this.#a,o=t.matches(":focus"),r=this.#g(t),a=this.#p(),s=a.indexOf(t),n=a.slice(s+1).find(e=>!e.disabled),l=a.slice(0,s).reverse().find(e=>!e.disabled),d=n??l??null;t.remove(),r?.remove(),d&&(i?this.selectTab(d):o&&this.#k(d))};#L(e,t){if(e===t)return;let i=new CustomEvent("tab-change",{bubbles:!0,composed:!0,detail:{currentTab:e,previousTab:t}});this.dispatchEvent(i)}#n(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}selectTab(e,t={}){if(!e||e.disabled||e.selected||!this.#p().includes(e))return;let i=this.#a;this.#A(e),this.#k(e,t),this.#L(e,i)}selectTabByIndex(e,t){let i=this.#p()[e];i&&this.selectTab(i,t)}static define(e={}){let{prefix:t="",registry:i=globalThis.customElements}=e,o=(e,o)=>{let r=`${t?`${t}-`:""}${e}`;i.get(r)||i.define(r,o)};o("tab-trigger",c),o("tab-panel",p),o("tab-group",this)}},v=`
  :host {
    display: inline-block;
  }
`,f=document.createElement("template");f.innerHTML=`
  <style>${v}</style>
  <slot name="button"><button type="button" part="button"><slot name="button-content">Share</slot></button></slot>
`;var y=class e extends HTMLElement{#o;#p;#n=[];constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open",delegatesFocus:!0}).appendChild(f.content.cloneNode(!0)),this.#o=this.shadowRoot?.querySelector('slot[name="button"]')||null,this.#p=this.#E()}static get observedAttributes(){return["disabled"]}attributeChangedCallback(e,t,i){"disabled"===e&&t!==i&&this.#p&&(this.#p.toggleAttribute("disabled",this.disabled),this.#p.setAttribute("aria-disabled",this.disabled.toString()),this.#p.part&&this.#p.part.contains("button")&&this.#p.part.toggle("button--disabled",this.disabled))}connectedCallback(){this.#e("shareUrl"),this.#e("shareTitle"),this.#e("shareText"),this.#e("shareFiles"),this.#e("disabled"),this.#o?.addEventListener("slotchange",this.#i),this.#p?.addEventListener("click",this.#a)}disconnectedCallback(){this.#o?.removeEventListener("slotchange",this.#i),this.#p?.removeEventListener("click",this.#a)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",!!e)}get shareUrl(){return this.getAttribute("share-url")||""}set shareUrl(e){this.setAttribute("share-url",e)}get shareTitle(){return this.getAttribute("share-title")||""}set shareTitle(e){this.setAttribute("share-title",e)}get shareText(){return this.getAttribute("share-text")||""}set shareText(e){this.setAttribute("share-text",e)}get shareFiles(){return this.#n}set shareFiles(e){Array.isArray(e)&&e.length>0&&(this.#n=e)}async share(){if(!this.disabled)try{let e={};this.shareUrl&&(e.url=this.shareUrl),this.shareTitle&&(e.title=this.shareTitle),this.shareText&&(e.text=this.shareText),Array.isArray(this.shareFiles)&&this.shareFiles.length>0&&navigator.canShare&&navigator.canShare({files:this.shareFiles})&&(e.files=this.shareFiles),await navigator.share(e),this.dispatchEvent(new CustomEvent("web-share:success",{bubbles:!0,composed:!0,detail:{shareData:e}}))}catch(e){if(e instanceof Error&&"AbortError"===e.name)return void this.dispatchEvent(new CustomEvent("web-share:abort",{bubbles:!0,composed:!0,detail:{error:e}}));this.dispatchEvent(new CustomEvent("web-share:error",{bubbles:!0,composed:!0,detail:{error:e}}))}}#a=e=>{e.preventDefault(),this.disabled||this.share()};#i=e=>{e.target&&"button"===e.target.name&&(this.#p?.removeEventListener("click",this.#a),this.#p=this.#E(),this.#p&&(this.#p.addEventListener("click",this.#a),"BUTTON"===this.#p.nodeName||this.#p.hasAttribute("role")||this.#p.setAttribute("role","button")))};#E(){return this.#o&&this.#o.assignedElements({flatten:!0}).find(e=>"BUTTON"===e.nodeName||"button"===e.getAttribute("slot"))||null}#e(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}static defineCustomElement(t="web-share"){"u">typeof window&&!window.customElements.get(t)&&window.customElements.define(t,e)}},w=new Map([["aac","audio/aac"],["abw","application/x-abiword"],["arc","application/x-freearc"],["avif","image/avif"],["avi","video/x-msvideo"],["azw","application/vnd.amazon.ebook"],["bin","application/octet-stream"],["bmp","image/bmp"],["bz","application/x-bzip"],["bz2","application/x-bzip2"],["cda","application/x-cdf"],["csh","application/x-csh"],["css","text/css"],["csv","text/csv"],["doc","application/msword"],["docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document"],["eot","application/vnd.ms-fontobject"],["epub","application/epub+zip"],["gz","application/gzip"],["gif","image/gif"],["heic","image/heic"],["heif","image/heif"],["htm","text/html"],["html","text/html"],["ico","image/vnd.microsoft.icon"],["ics","text/calendar"],["jar","application/java-archive"],["jpeg","image/jpeg"],["jpg","image/jpeg"],["jxl","image/jxl"],["js","text/javascript"],["json","application/json"],["jsonld","application/ld+json"],["markdown","text/markdown"],["md","text/markdown"],["mid","audio/midi"],["midi","audio/midi"],["mjs","text/javascript"],["mp3","audio/mpeg"],["mp4","video/mp4"],["mpeg","video/mpeg"],["mpkg","application/vnd.apple.installer+xml"],["odp","application/vnd.oasis.opendocument.presentation"],["ods","application/vnd.oasis.opendocument.spreadsheet"],["odt","application/vnd.oasis.opendocument.text"],["oga","audio/ogg"],["ogv","video/ogg"],["ogx","application/ogg"],["opus","audio/opus"],["otf","font/otf"],["png","image/png"],["pdf","application/pdf"],["php","application/x-httpd-php"],["ppt","application/vnd.ms-powerpoint"],["pptx","application/vnd.openxmlformats-officedocument.presentationml.presentation"],["rar","application/vnd.rar"],["rtf","application/rtf"],["sh","application/x-sh"],["svg","image/svg+xml"],["swf","application/x-shockwave-flash"],["tar","application/x-tar"],["tif","image/tiff"],["tiff","image/tiff"],["ts","video/mp2t"],["ttf","font/ttf"],["txt","text/plain"],["vsd","application/vnd.visio"],["wav","audio/wav"],["weba","audio/webm"],["webm","video/webm"],["webp","image/webp"],["woff","font/woff"],["woff2","font/woff2"],["xhtml","application/xhtml+xml"],["xls","application/vnd.ms-excel"],["xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],["xml","application/xml"],["xul","application/vnd.mozilla.xul+xml"],["zip","application/zip"],["7z","application/x-7z-compressed"],["mkv","video/x-matroska"],["mov","video/quicktime"],["msg","application/vnd.ms-outlook"]]),E=[".DS_Store","Thumbs.db"],x=(e,t)=>{let i=(e=>{let{name:t}=e;if(t&&-1!==t.lastIndexOf(".")&&!e.type){let i=(t.split(".").pop()||"").toLowerCase(),o=w.get(i);o&&Object.defineProperty(e,"type",{value:o,writable:!1,configurable:!1,enumerable:!0})}return e})(e);if("string"!=typeof i.path){let{webkitRelativePath:o}=e;Object.defineProperty(i,"path",{value:"string"==typeof t?t:o||e.name,writable:!1,configurable:!1,enumerable:!0})}return i},A=async e=>await new Promise((t,i)=>{e.readEntries(t,i)}),k=async e=>{let t=[],i=await A(e);for(;i.length>0;)t.push(...i),i=await A(e);return t},L=e=>new Promise((t,i)=>{e.file(i=>t(x(i,e.fullPath)),i)}),C=async e=>{let t=[],i=[];for(let t of e){if("file"!==t.kind)continue;let e=t.getAsEntry?t.getAsEntry():t.webkitGetAsEntry();i.push(e)}for(;i.length>0;){let e=i.shift();if(e)if(e.isFile){let i=await L(e);-1===E.indexOf(i.name)&&t.push(i)}else e.isDirectory&&i.push(...await k(e.createReader()))}return t},z=async e=>{let t=[];for(let i of e)-1===E.indexOf(i.name)&&t.push(x(i));return t},S=async e=>e.dataTransfer?e.dataTransfer.items?await C(e.dataTransfer.items):await z(e.dataTransfer.files):await z(e.target.files),_=String.raw,T=String.raw,R=document.createElement("template"),M=_`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  :host {
    --dropzone-border-width: 2px;
    --dropzone-border-style: dashed;
    --dropzone-border-radius: 0.25rem;
    --dropzone-border-color: #6c757d;
    --dropzone-border-color-dragover: #0d6efd;
    --dropzone-border-color-hover: var(--dropzone-border-color-dragover);
    --dropzone-background-color: #ffffff;
    --dropzone-background-color-dragover: #f4f4f5;
    --dropzone-background-color-hover: var(--dropzone-background-color-dragover);
    --dropzone-body-color: #3f3f46;
    --dropzone-body-color-dragover: var(--dropzone-body-color);
    --dropzone-body-color-hover: var(--dropzone-body-color-dragover);
    --dropzone-focus-shadow-rgb: 49, 132, 253;
    --dropzone-focus-box-shadow: 0 0 0 0.25rem rgba(var(--dropzone-focus-shadow-rgb), 0.5);
    --transition-duration: 0.2s; /* for backwards compatibility */
    --dropzone-transition-duration: var(--transition-duration);

    display: block;
  }

  :host(:not([no-style])) .dropzone {
    border: var(--dropzone-border-width) var(--dropzone-border-style) var(--dropzone-border-color);
    border-radius: var(--dropzone-border-radius);
    padding: 3rem 1rem;
    overflow: hidden;
    background-color: var(--dropzone-background-color);
    color: var(--dropzone-body-color);
    text-align: center;
    cursor: pointer;
    transition:
      border var(--dropzone-transition-duration) ease-in-out,
      background-color var(--dropzone-transition-duration) ease-in-out,
      color var(--dropzone-transition-duration) ease-in-out,
      box-shadow var(--dropzone-transition-duration) ease-in-out;
  }

  :host(:not([no-style])[disabled]) .dropzone {
    opacity: 0.8;
    cursor: not-allowed;
    user-select: none;
  }

  :host(:not([no-style]):not([disabled])) .dropzone--dragover {
    border-color: var(--dropzone-border-color-dragover);
    background-color: var(--dropzone-background-color-dragover);
    color: var(--dropzone-body-color-dragover);
  }

  :host(:not([no-style]):not([disabled])) .dropzone:focus-visible {
    outline: none;
    box-shadow: var(--dropzone-focus-box-shadow);
  }

  @media (hover: hover) {
    :host(:not([no-style]):not([disabled])) .dropzone:not(.dropzone--dragover):hover {
      border-color: var(--dropzone-border-color-hover);
      background-color: var(--dropzone-background-color-hover);
      color: var(--dropzone-body-color-hover);
    }
  }
`;R.innerHTML=T`
  <style>
    ${M}
  </style>

  <input type="file" id="file-input" hidden />

  <div part="dropzone" class="dropzone" id="dropzone" tabindex="0" role="button" aria-disabled="false">
    <slot><span>Drag 'n' drop files here, or click to select files</span></slot>
  </div>
`;var O=class e extends HTMLElement{static ERROR_CODES={FILE_DIALOG_OPEN_FAILED:"FILE_DIALOG_OPEN_FAILED",FILE_INPUT_CHANGE_FAILED:"FILE_INPUT_CHANGE_FAILED",DROP_EVENT_PROCESSING_FAILED:"DROP_EVENT_PROCESSING_FAILED",UNKNOWN_ERROR:"UNKNOWN_ERROR"};static REJECTION_CODES={TOO_MANY_FILES:"TOO_MANY_FILES",FILE_TOO_LARGE:"FILE_TOO_LARGE",FILE_TOO_SMALL:"FILE_TOO_SMALL",INVALID_MIME_TYPE:"INVALID_MIME_TYPE"};#p=null;#o=null;constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open",delegatesFocus:!0}).appendChild(R.content.cloneNode(!0)),this.shadowRoot&&(this.#p=this.shadowRoot.getElementById("file-input"),this.#o=this.shadowRoot.getElementById("dropzone"))}static get observedAttributes(){return["accept","disabled","multiple"]}attributeChangedCallback(e,t,i){"accept"===e&&t!==i&&this.#p&&(this.#p.accept=this.accept),"disabled"===e&&t!==i&&this.#p&&(this.#p.disabled=this.disabled,this.disabled?(this.#o?.removeAttribute("tabindex"),this.#o?.setAttribute("aria-disabled","true")):(this.#o?.setAttribute("tabindex","0"),this.#o?.setAttribute("aria-disabled","false"))),"multiple"===e&&t!==i&&this.#p&&(this.#p.multiple=this.multiple)}connectedCallback(){this.#a("accept"),this.#a("disabled"),this.#a("maxFiles"),this.#a("maxSize"),this.#a("minSize"),this.#a("multiple"),this.#a("autoFocus"),this.#a("noStyle"),this.#p?.addEventListener("change",this.#n),this.#o?.addEventListener("dragenter",this.#e),this.#o?.addEventListener("dragover",this.#t),this.#o?.addEventListener("dragleave",this.#i),this.#o?.addEventListener("drop",this.#k),this.#o?.addEventListener("click",this.#r),this.#o?.addEventListener("keyup",this.#y),this.autoFocus&&this.#o?.focus()}disconnectedCallback(){this.#p?.removeEventListener("change",this.#n),this.#o?.removeEventListener("dragenter",this.#e),this.#o?.removeEventListener("dragover",this.#t),this.#o?.removeEventListener("dragleave",this.#i),this.#o?.removeEventListener("drop",this.#k),this.#o?.removeEventListener("click",this.#r),this.#o?.removeEventListener("keyup",this.#y)}get accept(){return this.getAttribute("accept")||""}set accept(e){this.setAttribute("accept",null!=e?e.toString():e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",!!e)}get maxFiles(){let e=Number(this.getAttribute("max-files"))||0;return e<=0?1/0:Math.floor(Math.abs(e))}set maxFiles(e){this.setAttribute("max-files",null!=e?e.toString():e)}get maxSize(){let e=this.getAttribute("max-size");if(null===e)return 1/0;let t=Number(e);return Number.isNaN(t)?1/0:t}set maxSize(e){this.setAttribute("max-size",null!=e?e.toString():e)}get minSize(){let e=this.getAttribute("min-size");if(null===e)return 0;let t=Number(e);return Number.isNaN(t)?0:t}set minSize(e){this.setAttribute("min-size",null!=e?e.toString():e)}get multiple(){return this.hasAttribute("multiple")}set multiple(e){this.toggleAttribute("multiple",!!e)}get autoFocus(){return this.hasAttribute("auto-focus")}set autoFocus(e){this.toggleAttribute("auto-focus",!!e)}get noStyle(){return this.hasAttribute("no-style")}set noStyle(e){this.toggleAttribute("no-style",!!e)}#l(e,t,{cancelable:i=!1}={}){let o={bubbles:!0,composed:!0,cancelable:i},r=void 0===t?new Event(e,o):new CustomEvent(e,{...o,detail:t});return this.dispatchEvent(r)}#n=async t=>{try{this.#w(await S(t))}catch(t){this.#l("dropzone-error",{code:e.ERROR_CODES.FILE_INPUT_CHANGE_FAILED,error:t})}};#e=()=>{this.disabled||this.#l("dropzone-dragenter")};#t=e=>{if(e.preventDefault(),this.disabled){e.dataTransfer.dropEffect="none";return}e.dataTransfer.dropEffect="copy",this.#o&&(this.#o.classList.add("dropzone--dragover"),this.#o.part.add("dropzone--dragover")),this.#l("dropzone-dragover")};#i=()=>{this.disabled||(this.#o&&(this.#o.classList.remove("dropzone--dragover"),this.#o.part.remove("dropzone--dragover")),this.#l("dropzone-dragleave"))};#k=async t=>{if(!this.disabled){t.preventDefault(),this.#o&&(this.#o.classList.remove("dropzone--dragover"),this.#o.part.remove("dropzone--dragover"));try{this.#w(await S(t))}catch(t){this.#l("dropzone-error",{code:e.ERROR_CODES.DROP_EVENT_PROCESSING_FAILED,error:t})}}};#r=()=>{this.disabled||this.openFileDialog()};#y=e=>{this.disabled||(" "===e.key||"Enter"===e.key)&&this.openFileDialog()};#w(t){if(!Array.isArray(t)||!t.length)return;let i=[],o=[],r=t.length;if(!this.multiple&&r>1)for(let i of t)o.push({file:i,errors:[{code:e.REJECTION_CODES.TOO_MANY_FILES,message:"Too many files selected. Only 1 file is allowed."}]});else if(this.multiple&&r>this.maxFiles)for(let i of t)o.push({file:i,errors:[{code:e.REJECTION_CODES.TOO_MANY_FILES,message:`Too many files selected. Only ${this.maxFiles} ${this.maxFiles>1?"files are":"file is"} allowed.`}]});else for(let r of t){let t=function(e,t=""){if(!t)return!0;let i=[...new Set(t.split(",").map(e=>e.trim()).filter(Boolean))],o=e.type,r=o.replace(/\/.*$/,"");for(let t of i)if("."===t.charAt(0)){if(-1!==e.name.toLowerCase().indexOf(t.toLowerCase(),e.name.length-t.length))return!0}else if(/\/\*$/.test(t)){if(r===t.replace(/\/.*$/,""))return!0}else if(o===t)return!0;return!1}(r,this.accept),a=r.size>this.maxSize,s=r.size<this.minSize;if(!t||a||s){let i=[];t||i.push({code:e.REJECTION_CODES.INVALID_MIME_TYPE,message:`File type "${r.type}" is not accepted.`}),a&&i.push({code:e.REJECTION_CODES.FILE_TOO_LARGE,message:`File size ${r.size} exceeds the maximum size of ${this.maxSize}.`}),s&&i.push({code:e.REJECTION_CODES.FILE_TOO_SMALL,message:`File size ${r.size} is smaller than the minimum size of ${this.minSize}.`}),o.push({file:r,errors:i})}else i.push(r)}this.#l("dropzone-drop",{acceptedFiles:i,rejectedFiles:o}),i.length>0&&this.#l("dropzone-drop-accepted",{acceptedFiles:i}),o.length>0&&this.#l("dropzone-drop-rejected",{rejectedFiles:o}),this.#p&&(this.#p.value=this.#p.defaultValue)}openFileDialog(){if(!(this.disabled||!this.#p)){if("showPicker"in HTMLInputElement.prototype&&"function"==typeof this.#p.showPicker){try{this.#p.showPicker()}catch(t){this.#l("dropzone-error",{code:e.ERROR_CODES.FILE_DIALOG_OPEN_FAILED,error:t})}return}this.#p.click()}}#a(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}static define(t="files-dropzone"){let i=globalThis.customElements;!i||i.get(t)||i.define(t,e)}},D=`
  :host {
    display: contents;
  }
`,N=document.createElement("template");N.innerHTML=`
  <style>${D}</style>
  <slot></slot>
`;var I=class extends HTMLElement{#p=null;#o=null;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"})).appendChild(N.content.cloneNode(!0)),this.#p=e.querySelector("slot")}static get observedAttributes(){return["paused"]}attributeChangedCallback(e,t,i){"paused"===e&&null===t!=(null===i)&&(this.paused?this.#t():this.#e())}get paused(){return this.hasAttribute("paused")}set paused(e){this.toggleAttribute("paused",!!e)}connectedCallback(){this.isConnected&&(this.#i("paused"),"function"==typeof ResizeObserver&&(this.#o=new ResizeObserver(this.#l),this.paused||this.#e(),this.#p?.addEventListener("slotchange",this.#a)))}disconnectedCallback(){this.#t(),this.#o=null,this.#p?.removeEventListener("slotchange",this.#a)}connectedMoveCallback(){}#e(){if(!(!this.#o||!this.#p))for(let e of(this.#o.disconnect(),this.#p.assignedElements()))this.#o.observe(e)}#t(){this.#o?.disconnect()}#a=()=>{this.paused||this.#e()};#l=e=>{this.#n("resize-observer-change",{entries:e})};#n(e,t,{cancelable:i=!1}={}){let o={bubbles:!0,composed:!0,cancelable:i},r=void 0===t?new Event(e,o):new CustomEvent(e,{...o,detail:t});return this.dispatchEvent(r)}#i(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}static define(e={}){let{prefix:t="",registry:i=globalThis.customElements}=e;if(!i)return;let o=t?`${t}-resize-observer`:"resize-observer";i.get(o)||i.define(o,this)}},F=["top-start","top-center","top-end","center-start","center","center-end","bottom-start","bottom-center","bottom-end"],B=`
  :host {
    --modal-width: 32rem;
    --modal-height: fit-content;
    --modal-border-color: initial;
    --modal-border-style: solid;
    --modal-border-width: initial;
    --modal-border-radius: 0;
    --modal-box-shadow: none;
    --modal-background-color: canvas;
    --modal-color: canvastext;

    --modal-header-spacing: 1rem;
    --modal-footer-spacing: 1rem;
    --modal-header-background-color: transparent;
    --modal-header-color: initial;

    --modal-body-spacing: 1rem;
    --modal-body-background-color: transparent;
    --modal-body-color: initial;
    --modal-footer-background-color: transparent;
    --modal-footer-color: initial;

    --modal-close-padding: 0.4375rem;
    --modal-close-border: none;
    --modal-close-border-radius: 0;
    --modal-close-background-color: transparent;
    --modal-close-color: inherit;
    --modal-close-font-size: 1rem;

    --modal-backdrop-background: rgba(0, 0, 0, 0.5);
    --modal-backdrop-filter: none;

    display: contents;
    box-sizing: border-box;
  }

  :host *,
  :host *:after,
  :host *:before {
    box-sizing: inherit;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  /* Dialog */
  .dialog {
    --dialog-placement-margin: calc((2em + 6px) / 2);

    width: var(--modal-width);
    height: var(--modal-height);
    padding: 0;
    border-color: var(--modal-border-color);
    border-style: var(--modal-border-style);
    border-width: var(--modal-border-width);
    border-radius: var(--modal-border-radius);
    box-shadow: var(--modal-box-shadow);
    background-color: var(--modal-background-color);
    color: var(--modal-color);
  }

  .dialog[open] {
    display: flex;
  }

  :host([fullscreen]) .dialog {
    max-width: 100%;
    max-height: 100%;
    width: 100%;
    height: 100%;
  }

  .dialog::backdrop {
    background: var(--modal-backdrop-background, rgba(0, 0, 0, 0.5));
    backdrop-filter: var(--modal-backdrop-filter, none);
    opacity: 0;
  }

  .dialog[open]::backdrop {
    opacity: 1;
  }

  /* Dialog placement */
  :host(:not([fullscreen])) .dialog {
    margin: auto;
  }

  :host(:not([fullscreen])[placement="top-start"]) .dialog {
    margin-block-start: var(--dialog-placement-margin);
    margin-inline-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="top-center"]) .dialog {
    margin-block-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="top-end"]) .dialog {
    margin-block-start: var(--dialog-placement-margin);
    margin-inline-end: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="center-start"]) .dialog {
    margin-inline-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="center"]) .dialog {
    margin: auto;
  }

  :host(:not([fullscreen])[placement="center-end"]) .dialog {
    margin-inline-end: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="bottom-start"]) .dialog {
    margin-block-end: var(--dialog-placement-margin);
    margin-inline-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="bottom-center"]) .dialog {
    margin-block-end: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="bottom-end"]) .dialog {
    margin-block-end: var(--dialog-placement-margin);
    margin-inline-end: var(--dialog-placement-margin);
  }

  /* Dialog animations */
  @media (prefers-reduced-motion: no-preference) {
    .dialog:not(.dialog--no-animations),
    .dialog:not(.dialog--no-animations)::backdrop {
      transition-duration: 0.3s;
      transition-behavior: allow-discrete;
    }

    .dialog:not(.dialog--no-animations) {
      transition-property: transform, opacity, display, overlay;
    }

    .dialog:not(.dialog--no-animations)::backdrop {
      transition-property: opacity, display, overlay;
    }

    /* 1. IS-OPEN STATE */
    .dialog[open]:not(.dialog--no-animations) {
      transform: scale(1);
      opacity: 1;
    }

    /* 2. EXIT STATE */
    .dialog:not(.dialog--no-animations) {
      transform: scale(0.95);
      opacity: 0;
    }

    /* 0. BEFORE-OPEN STATE */
    @starting-style {
      .dialog[open]:not(.dialog--no-animations) {
        transform: scale(0.95);
        opacity: 0;
      }

      .dialog[open]:not(.dialog--no-animations)::backdrop {
        opacity: 0;
      }
    }
  }

  /* Dialog panel, header, body, footer */
  .dialog__panel {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    width: 100%;
  }

  .dialog__header {
    display: flex;
    align-items: center;
    padding: var(--modal-header-spacing);
    column-gap: 0.5rem;
    background-color: var(--modal-header-background-color);
    color: var(--modal-header-color);
  }

  :host([no-close-button]) .dialog__header {
    column-gap: 0;
  }

  .dialog__title {
    display: block;
    flex: 1 1 auto;
    padding: 0;
    margin: 0;
  }

  .dialog__body {
    display: block;
    flex: 1 1 auto;
    padding: var(--modal-body-spacing);
    overflow: auto;
    background-color: var(--modal-body-background-color);
    color: var(--modal-body-color);
  }

  .dialog__footer {
    flex: 0 0 auto;
    text-align: end;
    padding: var(--modal-footer-spacing);
    background-color: var(--modal-footer-background-color);
    color: var(--modal-footer-color);
  }

  .dialog__close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--modal-close-padding);
    border: var(--modal-close-border);
    border-radius: var(--modal-close-border-radius);
    background-color: var(--modal-close-background-color);
    color: var(--modal-close-color);
    font-size: var(--modal-close-font-size);
  }

  .dialog__close:not(:disabled) {
    cursor: pointer;
  }

  .dialog__close:disabled {
    cursor: not-allowed;
  }

  /*
   * Dialog scroll containment
   * https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/prevent-page-scroll-under-modal-dialog
   */
  :host(:not([no-scroll-containment])) .dialog,
  :host(:not([no-scroll-containment])) .dialog__body {
    overscroll-behavior: contain;
  }

  :host(:not([no-scroll-containment])) .dialog::backdrop {
    overflow: hidden;
    overscroll-behavior: contain;
  }
`,H=document.createElement("template");H.innerHTML=`
  <style>${B}</style>

  <dialog part="base" class="dialog" closedby="any" aria-labelledby="title">
    <div part="panel" class="dialog__panel">
      <header part="header" class="dialog__header">
        <slot name="title" part="title" class="dialog__title" id="title"></slot>

        <form method="dialog">
          <button type="submit" part="close" class="dialog__close" aria-label="Close">
            <slot name="close">
              <svg part="close-icon" xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
              </svg>
            </slot>
          </button>
        </form>
      </header>

      <slot part="body" class="dialog__body"></slot>

      <footer part="footer" class="dialog__footer" hidden>
        <slot name="footer"></slot>
      </footer>
    </div>
  </dialog>
`;var V=class e extends HTMLElement{static CLOSE_REQUEST_REASONS={CLOSE_BUTTON:"close-button",INVOKER:"invoker",NATIVE:"native",PROGRAMMATIC:"programmatic"};#l=null;#t=null;#i=null;constructor(){super();let e=this.shadowRoot;e||(e=this.attachShadow({mode:"open"})).appendChild(H.content.cloneNode(!0)),this.#l=e.querySelector("dialog"),this.#t=e.querySelector('form[method="dialog"]'),this.#i=e.querySelector('slot[name="footer"]')}static get observedAttributes(){return["open","no-header","no-animations","no-close-button","close-label","closed-by"]}attributeChangedCallback(e,t,i){if(null!==this.#l){if("open"===e&&t!==i&&(this.open?(this.#l.classList.toggle("dialog--no-animations",this.noAnimations),this.#l.showModal(),this.#p("modal-open")):this.#l.close()),"closed-by"===e&&t!==i&&this.#l.setAttribute("closedby",this.closedBy),"no-header"===e&&t!==i){let e=this.#l.querySelector(".dialog__header");null!==e&&(e.hidden=this.noHeader)}if("no-animations"===e&&t!==i&&this.#l.classList.toggle("dialog--no-animations",this.noAnimations),"no-close-button"===e&&t!==i){let e=this.#l.querySelector(".dialog__close");null!==e&&(e.hidden=this.noCloseButton)}"close-label"===e&&t!==i&&this.#y()}}connectedCallback(){this.#o("open"),this.#o("closedBy"),this.#o("noHeader"),this.#o("noAnimations"),this.#o("noCloseButton"),this.#o("fullscreen"),this.#o("noScrollContainment"),this.#o("placement"),this.#o("closeLabel"),this.#l?.addEventListener("close",this.#r),this.#l?.addEventListener("cancel",this.#a),this.#t?.addEventListener("submit",this.#n),this.#i?.addEventListener("slotchange",this.#k),this.addEventListener("command",this.#e)}disconnectedCallback(){this.#l?.removeEventListener("close",this.#r),this.#l?.removeEventListener("cancel",this.#a),this.#t?.removeEventListener("submit",this.#n),this.#i?.removeEventListener("slotchange",this.#k),this.removeEventListener("command",this.#e)}get open(){return this.hasAttribute("open")}set open(e){this.toggleAttribute("open",!!e)}get closedBy(){let e=this.getAttribute("closed-by");return"any"===e||"closerequest"===e||"none"===e?e:"any"}set closedBy(e){null==e?this.removeAttribute("closed-by"):this.setAttribute("closed-by",e)}get noHeader(){return this.hasAttribute("no-header")}set noHeader(e){this.toggleAttribute("no-header",!!e)}get noAnimations(){return this.hasAttribute("no-animations")}set noAnimations(e){this.toggleAttribute("no-animations",!!e)}get noCloseButton(){return this.hasAttribute("no-close-button")}set noCloseButton(e){this.toggleAttribute("no-close-button",!!e)}get fullscreen(){return this.hasAttribute("fullscreen")}set fullscreen(e){this.toggleAttribute("fullscreen",!!e)}get noScrollContainment(){return this.hasAttribute("no-scroll-containment")}set noScrollContainment(e){this.toggleAttribute("no-scroll-containment",!!e)}get placement(){let e=this.getAttribute("placement");return F.find(t=>t===e)??"center"}set placement(e){this.setAttribute("placement",null!=e?e.toString():e)}get closeLabel(){return this.getAttribute("close-label")||"Close"}set closeLabel(e){this.setAttribute("close-label",null!=e?e.toString():e)}#y(){let e=this.#l?.querySelector(".dialog__close");e&&e.setAttribute("aria-label",this.closeLabel)}#r=()=>{!this.#l||this.#l.open||(this.open=!1,this.#p("modal-close"))};#a=t=>{this.#p("modal-request-close",{reason:e.CLOSE_REQUEST_REASONS.NATIVE},{cancelable:!0})||t.preventDefault()};#n=t=>{this.#p("modal-request-close",{reason:e.CLOSE_REQUEST_REASONS.CLOSE_BUTTON},{cancelable:!0})||t.preventDefault()};#e=t=>{"--modal-open"===t.command?this.show():"--modal-close"===t.command&&this.open&&this.#p("modal-request-close",{reason:e.CLOSE_REQUEST_REASONS.INVOKER},{cancelable:!0})&&this.hide()};#k=()=>{let e=this.#l?.querySelector(".dialog__footer")||null;e&&(e.hidden=!this.#i?.assignedElements().length)};#p(e,t,{cancelable:i=!1}={}){let o={bubbles:!0,composed:!0,cancelable:i},r=void 0===t?new Event(e,o):new CustomEvent(e,{...o,detail:t});return this.dispatchEvent(r)}#o(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}show(){this.open||(this.open=!0)}hide(){this.open&&(this.open=!1)}requestClose(){this.open&&this.#p("modal-request-close",{reason:e.CLOSE_REQUEST_REASONS.PROGRAMMATIC},{cancelable:!0})&&this.hide()}static define(e={}){let{prefix:t="",registry:i=globalThis.customElements}=e;if(!i)return;let o=t?`${t}-modal-element`:"modal-element";i.get(o)||i.define(o,this)}},q=String.raw,P=class e extends EventTarget{#a=!1;#p=0;#o=0;#i=0;#t=0;#r=0;constructor(e){super();let{elapsed:t,duration:i}={elapsed:0,duration:1/0,...e};if("number"!=typeof t||Number.isNaN(t))throw TypeError("elapsed option must be a number");if("number"!=typeof i||Number.isNaN(i))throw TypeError("duration option must be a number");this.#a=!1,this.#p=Math.max(0,i),this.#o=Math.min(Math.max(0,t),this.#p),this.#i=this.#o,this.#t=0,this.#r=this.#o}#l(e){this.dispatchEvent(new Event(e))}#e=()=>{if(!this.#a)return;let t=e.now()-this.#t+this.#r;this.#o=Math.min(t,this.#p),this.#l("tick"),t<this.#p?requestAnimationFrame(this.#e):(this.#a=!1,this.#r=this.#o,this.#l("finish"))};on(e,t,i){return this.addEventListener(e,t,i),this}off(e,t,i){return this.removeEventListener(e,t,i),this}start(){return this.#a||this.#o>=this.#p||(this.#a=!0,this.#t=e.now(),this.#l("start"),requestAnimationFrame(this.#e)),this}stop(){return this.#a&&(this.#a=!1,this.#r=this.#o,this.#l("stop")),this}reset(){return this.#a=!1,this.#o=this.#i,this.#r=this.#i,this.#t=0,this.#l("reset"),this}time(){return{elapsed:this.#o,remaining:this.remaining}}get elapsed(){return this.#o}get remaining(){return Math.max(0,this.#p-this.#o)}get running(){return this.#a}static now(){return"performance"in window?performance.now():Date.now()}},j="alert-after-show",$="alert-after-hide",U=String.raw,G=String.raw,Z=((e=Object.assign(document.createElement("div"),{className:"alert-toast-stack"})).attachShadow({mode:"open"}).innerHTML=q`
    <style>
      :host {
        display: contents;
        box-sizing: border-box;
      }

      :host *,
      :host *::before,
      :host *::after {
        box-sizing: inherit;
      }

      .stack {
        position: fixed;
        top: 0;
        right: 0;
        z-index: 1000;
        width: 30rem;
        max-width: 100%;
        max-height: 100%;
        overflow: auto;
        scrollbar-width: none;
      }

      @media (prefers-reduced-motion: no-preference) {
        .stack {
          scroll-behavior: smooth;
        }
      }

      .stack > ::slotted(*) {
        margin: 1rem;
      }
    </style>

    <div class="stack" part="base"><slot></slot></div>
  `,e),K=G`
  :host {
    --alert-border-radius: 0.25rem;
    --alert-top-border-width: 0.1875rem;
    --alert-countdown-height: 0.1875rem;
    --alert-fg-color: #3f3f46;
    --alert-bg-color: #ffffff;
    --alert-border-color: #e4e4e7;
    --alert-base-variant-color: var(--alert-fg-color);
    --alert-info-variant-color: #0584c7;
    --alert-success-variant-color: #16a34a;
    --alert-neutral-variant-color: #52525b;
    --alert-warning-variant-color: #d87708;
    --alert-danger-variant-color: #dc2626;
    display: contents;
    box-sizing: border-box;
  }

  @media (prefers-color-scheme: dark) {
    :host {
      --alert-fg-color: #b6b6be;
      --alert-bg-color: #252528;
      --alert-border-color: #36363a;
      --alert-info-variant-color: #27bbfc;
      --alert-success-variant-color: #3ae075;
      --alert-neutral-variant-color: #8e8e9a;
      --alert-warning-variant-color: #ffbd11;
      --alert-danger-variant-color: #fe5c5c;
    }
  }

  :host([variant='info']) {
    --alert-base-variant-color: var(--alert-info-variant-color);
  }
  :host([variant='success']) {
    --alert-base-variant-color: var(--alert-success-variant-color);
  }
  :host([variant='neutral']) {
    --alert-base-variant-color: var(--alert-neutral-variant-color);
  }
  :host([variant='warning']) {
    --alert-base-variant-color: var(--alert-warning-variant-color);
  }
  :host([variant='danger']) {
    --alert-base-variant-color: var(--alert-danger-variant-color);
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  .alert {
    position: relative;
    display: flex;
    align-items: center;
    margin: inherit;
    border: 1px solid var(--alert-border-color);
    border-top-width: var(--alert-top-border-width);
    border-top-color: var(--alert-base-variant-color);
    border-radius: var(--alert-border-radius);
    overflow: hidden;
    background-color: var(--alert-bg-color);
  }

  :host([countdown]) .alert {
    padding-bottom: var(--alert-countdown-height);
  }

  .alert__icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--alert-base-variant-color);
    font-size: inherit;
    line-height: 0;
  }

  .alert__icon ::slotted(*) {
    margin-inline-start: 1rem;
  }

  .alert__message {
    flex: 1 1 auto;
    padding: 1.25rem;
    overflow: hidden;
    color: var(--alert-fg-color);
    line-height: 1.5;
  }

  .alert__close {
    display: flex;
    align-items: center;
    margin-inline-end: 1rem;
    padding: 0.5rem;
    border: none;
    line-height: 0;
    background: transparent;
    color: var(--alert-fg-color);
    font-size: inherit;
    cursor: pointer;
  }

  :host(:not([closable])) .alert__close {
    display: none !important;
  }

  .alert__countdown {
    position: absolute;
    bottom: 0;
    left: 0;
    overflow: hidden;
    width: 100%;
    height: var(--alert-countdown-height);
    background-color: var(--alert-border-color);
  }

  .alert__countdown-elapsed {
    width: 100%;
    height: 100%;
    background-color: var(--alert-base-variant-color);
    transform-origin: left center;
    will-change: transform;
  }

  .alert__countdown-elapsed:dir(rtl) {
    transform-origin: right center;
  }
`,Y=document.createElement("template");Y.innerHTML=U`
  <style>
    ${K}
  </style>

  <div class="alert" part="base" hidden>
    <div class="alert__icon" part="icon">
      <slot name="icon"></slot>
    </div>
    <div class="alert__message" part="message"><slot></slot></div>
    <button type="button" class="alert__close" part="close" aria-label="Close">
      <slot name="close">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1em"
          height="1em"
          fill="currentColor"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path
            d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"
          />
        </svg>
      </slot>
    </button>
    <div class="alert__countdown" part="countdown" hidden>
      <div class="alert__countdown-elapsed" part="countdown-elapsed"></div>
    </div>
  </div>
`;var W=class e extends HTMLElement{#a=!1;#p=null;#o=null;#i=null;#t=null;#r;static customAnimations;#l="api";#e=null;#u=null;#E=null;constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open"}).appendChild(Y.content.cloneNode(!0))}static get observedAttributes(){return["open","duration","announce","close-label","countdown","focusable"]}attributeChangedCallback(e,t,i){if(!(!this.#a||t===i))switch(e){case"open":this.open?(this.duration!==1/0&&this.#e?.start(),this.#p?.removeAttribute("hidden"),this.#E?.style.setProperty("transform","scaleX(1)"),this.#s("alert-show"),this.#C(this.#p)?.finished.finally(()=>{this.#s(j)})):(this.duration!==1/0&&this.#e?.reset(),this.#s("alert-hide",{reason:this.#l}),this.#L(this.#p)?.finished.finally(()=>{this.#p?.setAttribute("hidden",""),this.#s($,{reason:this.#l}),this.#l="api"}));break;case"duration":this.#e?.stop().off("tick",this.#y).off("finish",this.#k),this.#e=new P({duration:this.duration}).on("tick",this.#y).on("finish",this.#k),this.open&&this.duration!==1/0&&!this.#d()&&this.#e.start(),this.duration===1/0&&this.#E?.style.setProperty("transform","scaleX(1)");break;case"close-label":this.#w();break;case"announce":"none"!==this.announce?this.#p?.setAttribute("role",this.announce):this.#p?.removeAttribute("role");break;case"countdown":this.#u?.toggleAttribute("hidden",!this.countdown);break;case"focusable":this.focusable?this.#p?.setAttribute("tabindex","0"):this.#p?.removeAttribute("tabindex")}}get open(){return this.hasAttribute("open")}set open(e){this.toggleAttribute("open",!!e)}get variant(){let e=this.getAttribute("variant")??"";return this.#z(e)?e:"neutral"}set variant(e){this.setAttribute("variant",e)}get announce(){let e=this.getAttribute("announce")??"";return this.#S(e)?e:"none"}set announce(e){this.setAttribute("announce",null!=e?e.toString():e)}get closable(){return this.hasAttribute("closable")}set closable(e){this.toggleAttribute("closable",!!e)}get closeLabel(){return this.getAttribute("close-label")||"Close"}set closeLabel(e){this.setAttribute("close-label",null!=e?e.toString():e)}get duration(){let e=this.getAttribute("duration");if(null===e||""===e)return 1/0;let t=Number(e);return t<=0?10:Number.isNaN(t)?1/0:t}set duration(e){this.setAttribute("duration",null!=e?e.toString():e)}get countdown(){return this.hasAttribute("countdown")}set countdown(e){this.toggleAttribute("countdown",!!e)}get focusable(){return this.hasAttribute("focusable")}set focusable(e){this.toggleAttribute("focusable",!!e)}get noAnimations(){return this.hasAttribute("no-animations")}set noAnimations(e){this.toggleAttribute("no-animations",!!e)}get customAnimations(){return this.#r}set customAnimations(e){this.#r=e}connectedCallback(){this.#n("open"),this.#n("variant"),this.#n("announce"),this.#n("closable"),this.#n("closeLabel"),this.#n("duration"),this.#n("countdown"),this.#n("focusable"),this.#n("noAnimations"),this.#n("customAnimations"),this.#p=this.shadowRoot?.querySelector(".alert")??null,this.#o=this.shadowRoot?.querySelector(".alert__close")??null,this.#i=this.shadowRoot?.querySelector('slot[name="close"]')??null,this.#u=this.shadowRoot?.querySelector(".alert__countdown")??null,this.#E=this.shadowRoot?.querySelector(".alert__countdown-elapsed")??null,this.#o?.addEventListener("click",this.#h),this.#i?.addEventListener("slotchange",this.#c),this.addEventListener("mouseenter",this.#g),this.addEventListener("mouseleave",this.#A),this.addEventListener("focusin",this.#g),this.addEventListener("focusout",this.#A),this.addEventListener("command",this.#f),this.#e=new P({duration:this.duration}).on("tick",this.#y).on("finish",this.#k),this.open?(this.duration!==1/0&&this.#e?.start(),this.#p?.removeAttribute("hidden")):this.#p?.setAttribute("hidden",""),this.closeLabel&&this.#w(),"none"!==this.announce?this.#p?.setAttribute("role",this.announce):this.#p?.removeAttribute("role"),this.focusable?this.#p?.setAttribute("tabindex","0"):this.#p?.removeAttribute("tabindex"),this.#u?.toggleAttribute("hidden",!this.countdown),this.#a=!0}disconnectedCallback(){this.#a=!1,this.#e?.stop().off("tick",this.#y).off("finish",this.#k),this.#e=null,this.#o?.removeEventListener("click",this.#h),this.#i?.removeEventListener("slotchange",this.#c),this.removeEventListener("mouseenter",this.#g),this.removeEventListener("mouseleave",this.#A),this.removeEventListener("focusin",this.#g),this.removeEventListener("focusout",this.#A),this.removeEventListener("command",this.#f)}connectedMoveCallback(){}#z(e){return"info"===e||"success"===e||"neutral"===e||"warning"===e||"danger"===e}#S(e){return"none"===e||"status"===e||"alert"===e||"alertdialog"===e}#y=e=>{if(!this.countdown||!this.#E)return;let{remaining:t}=e.currentTarget,i=t/this.duration;this.#E.style.transform=`scaleX(${i})`};#k=()=>{this.#l="timeout",this.open=!1};#h=()=>{this.closable&&(this.#l="user",this.open=!1)};#g=()=>{this.open&&this.duration!==1/0&&this.#e?.stop()};#A=()=>{!this.open||this.duration===1/0||this.#d()||this.#e?.start()};#c=()=>{this.#w()};#f=e=>{switch(e.command){case"--alert-show":this.open=!0;break;case"--alert-hide":this.#l="api",this.open=!1}};#w(){this.#o&&((this.#i?.assignedElements()||[])?.some(e=>e.textContent?.replace(/\s/g,"")!=="")?this.#o.removeAttribute("aria-label"):this.#o.setAttribute("aria-label",this.closeLabel))}#b(){let t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i={show:{keyframes:[{opacity:0,transform:"scale(0.9)"},{opacity:1,transform:"scale(1)"}],options:{duration:250,easing:"ease"}},hide:{keyframes:[{opacity:1,transform:"scale(1)"},{opacity:0,transform:"scale(0.9)"}],options:{duration:250,easing:"ease"}}},o=this.customAnimations||e.customAnimations||{},r=t||this.noAnimations||null===this.customAnimations||null===e.customAnimations,a=e=>{let t=o[e]?.options??{},a=i[e].options;return{...a,...t,duration:r?0:t.duration??a.duration}};return{show:{keyframes:o.show?.keyframes??i.show.keyframes,options:a("show")},hide:{keyframes:o.hide?.keyframes??i.hide.keyframes,options:a("hide")}}}#C(e){let{keyframes:t,options:i}=this.#b().show;return e?.animate(t,i)}#L(e){let{keyframes:t,options:i}=this.#b().hide;return e?.animate(t,i)}#s(e,t=null){let i=new CustomEvent(e,{bubbles:!0,composed:!0,detail:t});this.dispatchEvent(i)}#m(e,t){return new Promise(i=>{e.addEventListener(t,t=>{t.target===e&&i()},{once:!0})})}#d(){return this.matches(":focus-within")}show(){return this.open?Promise.resolve():(this.open=!0,this.#m(this,j))}hide(){return this.open?(this.open=!1,this.#m(this,$)):Promise.resolve()}toast(e={}){if(e={forceRestart:!1,...e},this.#t){if(!e.forceRestart)return this.#t.promise;this.#t.resolve(),this.#t.cleanup()}let t=()=>{},i=new Promise(e=>t=e),o=()=>{this.#t?.resolve(),this.#t?.cleanup()};this.#t={promise:i,resolve:t,cleanup:()=>{this.removeEventListener($,o),this.parentNode===Z&&Z.removeChild(this),0===Z.childElementCount&&Z.remove(),this.open=!1,this.#t=null}},Z.parentElement||document.body.append(Z),Z.appendChild(this),this.#p?.setAttribute("data-toast",""),this.open=!0;let r=Z.shadowRoot?.querySelector(".stack");return r?.scrollTo({top:r.scrollHeight}),this.addEventListener($,o,{once:!0}),i}#n(e){if(Object.hasOwn(this,e)){let t=this[e];delete this[e],this[e]=t}}static define(t="alert-element"){let i=globalThis.customElements;!i||i.get(t)||i.define(t,e)}};let J=`
  :host { display: block; box-sizing: border-box; }
  :host *, :host *::before, :host *::after { box-sizing: border-box; }
  :host([hidden]), [hidden], ::slotted([hidden]) { display: none; }
  video { display: block; }
  #output:empty { display: none; }
`,Q=document.createElement("template");Q.innerHTML=`
  <style>${J}</style>
  <div part="actions-container"><slot name="actions"></slot></div>
  <slot></slot>
`;class X extends HTMLElement{#_={};#T=null;#R=null;constructor(){super(),this.#_=this.getSupportedConstraints(),this.shadowRoot||this.attachShadow({mode:"open"}).appendChild(Q.content.cloneNode(!0))}static get observedAttributes(){return["no-image","pan","tilt","zoom","torch"]}attributeChangedCallback(e,t,i){if(!this.isConnected)return;let o=this.getTrackCapabilities();if("zoom"===e&&t!==i&&"zoom"in this.#_){let e=!!("zoom"in o&&o.zoom?.min&&o.zoom?.max)&&this.zoom>=o.zoom.min&&this.zoom<=o.zoom.max;"number"==typeof this.zoom&&e&&this.#M("zoom",this.zoom)}"torch"===e&&t!==i&&"torch"in this.#_&&this.#M("torch",this.torch)}async connectedCallback(){if(this.#O("autoPlay"),this.#O("facingMode"),this.#O("zoom"),this.#O("torch"),this.#D(),this.#R?.addEventListener("loadedmetadata",this.#N),!X.isSupported())return this.#I("initialization","not-supported",Error("MediaDevices.getUserMedia() is not supported in this browser"));this.autoPlay&&this.startVideoStream()}disconnectedCallback(){this.stopVideoStream(),this.#R?.removeEventListener("loadedmetadata",this.#N)}get autoPlay(){return this.hasAttribute("auto-play")}set autoPlay(e){this.toggleAttribute("auto-play",!!e)}get facingMode(){let e=this.getAttribute("facing-mode");return"user"!==e?"environment":e}set facingMode(e){this.setAttribute("facing-mode",e)}get zoom(){return Number(this.getAttribute("zoom"))||1}set zoom(e){this.setAttribute("zoom",null!=e?e.toString():e)}get torch(){return this.hasAttribute("torch")}set torch(e){this.toggleAttribute("torch",!!e)}get loading(){return this.hasAttribute("loading")}#D(){if(this.#R)return;let e=document.createElement("video");e.setAttribute("part","video"),e.setAttribute("playsinline",""),e.setAttribute("muted",""),e.setAttribute("disablepictureinpicture",""),this.shadowRoot?.prepend(e),this.#R=e}#I(e,t,i){this.#F("video-capture-error",{source:e,reason:t,error:i})}#N=async e=>{let t=e.target;try{await t.play(),this.#F("video-capture-play",{video:t})}catch(t){let e=t instanceof DOMException&&"NotAllowedError"===t.name?"user-gesture-required":"playback-failed";this.#I("playback",e,t)}finally{this.removeAttribute("loading")}};#M(e,t){var i,o,r;if(!this.#T)return;let[a]=this.#T.getVideoTracks(),s=this.getTrackCapabilities(),n=this.getTrackSettings(),l="pan"===e||"tilt"===e||"zoom"===e?(i=Number(t),o=s[e]?.min||1,r=s[e]?.max||1,Number.isNaN(o)&&(o=0),Number.isNaN(r)&&(r=0),Math.min(Math.max(i,Math.min(o,r)),Math.max(o,r))):t;e in n&&a.applyConstraints({advanced:[{[e]:l}]}).catch(()=>{})}#F(e,t=null){let i=new CustomEvent(e,{bubbles:!0,composed:!0,detail:t});this.dispatchEvent(i)}#O(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}async startVideoStream(e){if(!X.isSupported()||this.#T)return!1;this.setAttribute("loading","");let t={video:{facingMode:{ideal:this.facingMode},pan:!0,tilt:!0,zoom:!0,torch:this.torch},audio:!1};if("string"==typeof e&&e.trim().length>0&&(t.video.deviceId={exact:e}),"string"==typeof this.cameraResolution&&this.cameraResolution.trim().length>0){let[e=0,i=0]=this.cameraResolution.split("x").map(e=>Number(e));e>0&&i>0&&(t.video.width=e,t.video.height=i)}try{return this.#T=await navigator.mediaDevices.getUserMedia(t),this.#R&&(this.#R.srcObject=this.#T),this.#M("pan",this.pan),this.#M("tilt",this.tilt),this.#M("zoom",this.zoom),!0}catch(t){let e=t instanceof DOMException&&"NotAllowedError"===t.name?"camera-access-denied":"camera-failed";return this.#I("camera",e,t),this.removeAttribute("loading"),!1}}restartVideoStream(e){this.#T&&this.#R&&this.stopVideoStream(),this.startVideoStream(e)}stopVideoStream(){if(!this.#R||!this.#T)return;let[e]=this.#T.getVideoTracks();e?.stop(),this.#R.srcObject=null,this.#T=null}async playVideo(e={}){let{emit:t=!1}=e;if(this.#R&&this.#T)try{await this.#R.play(),t&&this.#F("video-capture-play",{video:this.#R})}catch(t){let e=t instanceof DOMException&&"NotAllowedError"===t.name?"user-gesture-required":"playback-failed";this.#I("playback",e,t)}}stopVideo(){this.#R&&this.#T&&this.#R.pause()}getSupportedConstraints(){return X.isSupported()&&navigator.mediaDevices.getSupportedConstraints()||{}}getTrackCapabilities(){if(!this.#T)return{};let[e]=this.#T.getVideoTracks();return e&&"function"==typeof e.getCapabilities&&e.getCapabilities()||{}}getTrackSettings(){if(!this.#T)return{};let[e]=this.#T.getVideoTracks();return e&&"function"==typeof e.getSettings&&e.getSettings()||{}}static async getVideoInputDevices(){return navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices?(await navigator.mediaDevices.enumerateDevices()||[]).filter(e=>"videoinput"===e.kind&&!!e.deviceId):[]}static isSupported(){return!!navigator.mediaDevices?.getUserMedia}static define(e="video-capture"){"u">typeof window&&!window.customElements.get(e)&&window.customElements.define(e,X)}}function ee(e,t={}){var i;let o,r={duration:5e3,variant:"neutral",countdown:!1,announce:"status",icon:"",...t},a={info:`
      <svg xmlns="http://www.w3.org/2000/svg" width="1.25em" height="1.25em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
        <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
      </svg>
    `,success:`
      <svg xmlns="http://www.w3.org/2000/svg" width="1.25em" height="1.25em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
        <path d="m10.97 4.97-.02.022-3.473 4.425-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"/>
      </svg>
    `,warning:`
      <svg xmlns="http://www.w3.org/2000/svg" width="1.25em" height="1.25em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M7.938 2.016A.13.13 0 0 1 8.002 2a.13.13 0 0 1 .063.016.15.15 0 0 1 .054.057l6.857 11.667c.036.06.035.124.002.183a.2.2 0 0 1-.054.06.1.1 0 0 1-.066.017H1.146a.1.1 0 0 1-.066-.017.2.2 0 0 1-.054-.06.18.18 0 0 1 .002-.183L7.884 2.073a.15.15 0 0 1 .054-.057m1.044-.45a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767z"/>
        <path d="M7.002 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 5.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z"/>
      </svg>
    `,danger:`
      <svg xmlns="http://www.w3.org/2000/svg" width="1.25em" height="1.25em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4.54.146A.5.5 0 0 1 4.893 0h6.214a.5.5 0 0 1 .353.146l4.394 4.394a.5.5 0 0 1 .146.353v6.214a.5.5 0 0 1-.146.353l-4.394 4.394a.5.5 0 0 1-.353.146H4.893a.5.5 0 0 1-.353-.146L.146 11.46A.5.5 0 0 1 0 11.107V4.893a.5.5 0 0 1 .146-.353zM5.1 1 1 5.1v5.8L5.1 15h5.8l4.1-4.1V5.1L10.9 1z"/>
        <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
      </svg>
    `}[r.icon||r.variant]||"";return Object.assign(document.createElement("alert-element"),{closable:!0,duration:r.duration,variant:r.variant,countdown:r.countdown,announce:r.announce,innerHTML:`${a?`<span slot="icon">${a}</span>`:""}${r.trustDangerousInnerHTML?e:(i=e,(o=document.createElement("div")).textContent=i,o.innerHTML)}`}).toast()}function et(e={}){let{el:t,isTorchOn:i}={...{el:document.getElementById("torchButton"),isTorchOn:!1},...e},o=t.querySelectorAll("svg path");2===o.length&&(o[0].style.display=i?"none":"block",o[1].style.display=i?"block":"none",t.setAttribute("aria-label",`Turn ${i?"off":"on"} flash`))}let ei=(...e)=>{},eo=(...e)=>{};X.define();let er=`
  :host {
    --scan-frame-color: rgba(255 255 255 / 0.75);
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  button {
    color: var(--text-main);
    font-family: inherit;
    font-size: inherit;
    padding: 0.625rem;
    border: none;
    border-radius: var(--border-radius);
    outline-color: var(--accent);
  }

  button:not(:disabled) {
    cursor: pointer;
  }

  button,
  select {
    outline-color: var(--accent);
  }

  .camera-select {
    padding-block: 0.75rem;
    padding-inline: 0.75rem 2.25rem;
    border: 1px solid var(--border);
    border-radius: var(--border-radius);
    background: var(--background-input) var(--select-arrow) calc(100% - 0.75rem) 50% / 0.75rem no-repeat;
    color: var(--form-text);
    font-family: inherit;
    font-size: inherit;
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
  }

  :dir(rtl) .camera-select {
    background-position: calc(0.75rem) 50%;
  }

  .camera-select:disabled {
    cursor: not-allowed;
  }

  .scanner-container {
    position: relative;
    max-width: var(--container-max-width);
    margin: 0 auto;
  }

  .scanner-container:has(video-capture[loading]) .scan-frame {
    display: none;
  }

  .scanner-container:has(video-capture[loading]) .loading-spinner {
    display: block;
  }

  .scan-frame {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.95);
    pointer-events: none;
  }

  .scan-frame__svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .scan-frame__line {
    animation: animated-scan-frame-line 2s linear infinite alternate;
  }

  @keyframes animated-scan-frame-line {
    from { transform: translateY(0); }
    to   { transform: translateY(200px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .scan-frame__line {
      animation: none;
      display: none;
    }
  }

  .loading-spinner {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: none;
  }

  video-capture {
    position: relative;
    display: flex;
    justify-content: center;
    margin: 0 auto;
    overflow: hidden;
    border: var(--capture-border-width) solid var(--border);
    border-radius: var(--border-radius);
    background-color: #000000;
  }

  video-capture[loading]::part(video) {
    aspect-ratio: 16/9;
  }

  video-capture::part(video) {
    width: 100%;
    background-color: #000000;
  }

  video-capture [slot='actions'] {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    display: flex;
    justify-content: space-between;
    gap: 0.375rem;
    padding: 0.375rem;
  }

  video-capture[loading] [slot='actions'] {
    display: none;
  }

  .camera-select {
    width: 100%;
    padding-block: 0.5rem;
    border-radius: calc(var(--border-radius) / 2);
    background-color: var(--camera-actions-background);
    text-overflow: ellipsis;
    white-space: nowrap;
    text-transform: capitalize;
  }

  .zoom-controls {
    display: flex;
  }

  .torch-button,
  .zoom-controls button,
  .zoom-controls label {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    margin: 0;
    padding-block: 0.5rem;
    border: none;
    border-radius: 0;
    background-color: var(--camera-actions-background);
    backdrop-filter: blur(2px);
    backdrop-filter: blur(2px);
    color: var(--text-main);
  }

  .torch-button {
    border: 1px solid var(--border);
    border-radius: calc(var(--border-radius) / 2);
  }

  .zoom-controls button {
    border: 1px solid var(--border);
  }

  .zoom-controls button[data-action='zoom-in'] {
    border-start-end-radius: calc(var(--border-radius) / 2);
    border-end-end-radius: calc(var(--border-radius) / 2);
    border-inline-start: none;
  }

  .zoom-controls button[data-action='zoom-out'] {
    border-start-start-radius: calc(var(--border-radius) / 2);
    border-end-start-radius: calc(var(--border-radius) / 2);
    border-inline-end: none;
  }

  .zoom-controls label {
    min-width: 2rem;
    border-block: 1px solid var(--border);
    border-inline: none;
    overflow: hidden;
    font-size: 0.9rem;
  }

  .play-video-button {
    position: absolute;
    inset: var(--capture-border-width);
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.7);
    color: #ffffff;
  }

  .play-video-button svg {
    font-size: 3.5rem;
  }

  @media (min-width: 37.5rem) {
    video-capture {
      max-width: var(--container-max-width);
    }
  }
`,ea=document.createElement("template");ea.innerHTML=`
  <style>${er}</style>

  <div class="scanner-container">
    <resize-observer>
      <video-capture auto-play id="video-capture">
        <div slot="actions">
          <button type="button" class="torch-button" id="torchButton" aria-label="Turn on flash" hidden>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1.25em" height="1.25em" aria-hidden="true">
              <path d="M315.27 33L96 304h128l-31.51 173.23a2.36 2.36 0 002.33 2.77h0a2.36 2.36 0 001.89-.95L416 208H288l31.66-173.25a2.45 2.45 0 00-2.44-2.75h0a2.42 2.42 0 00-1.95 1z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/>
              <!-- torch disabled -->
              <path d="M432 448a15.92 15.92 0 01-11.31-4.69l-352-352a16 16 0 0122.62-22.62l352 352A16 16 0 01432 448zM294.34 84.28l-22.08 120.84a16 16 0 006.17 15.71 16.49 16.49 0 009.93 3.17h94.12l-38.37 47.42a4 4 0 00.28 5.34l17.07 17.07a4 4 0 005.94-.31l60.8-75.16a16.37 16.37 0 003.3-14.36 16 16 0 00-15.5-12H307.19L335.4 37.63c.05-.3.1-.59.13-.89A18.45 18.45 0 00302.73 23l-92.58 114.46a4 4 0 00.28 5.35l17.07 17.06a4 4 0 005.94-.31zM217.78 427.57l22-120.71a16 16 0 00-6.19-15.7 16.54 16.54 0 00-9.92-3.16h-94.1l38.36-47.42a4 4 0 00-.28-5.34l-17.07-17.07a4 4 0 00-5.93.31L83.8 293.64A16.37 16.37 0 0080.5 308 16 16 0 0096 320h108.83l-28.09 154.36v.11a18.37 18.37 0 0032.5 14.53l92.61-114.46a4 4 0 00-.28-5.35l-17.07-17.06a4 4 0 00-5.94.31z" fill="currentColor" style="display: none;"/>
              <!-- torch enabled -->
            </svg>
          </button>

          <select id="cameraSelect" class="camera-select" aria-label="Select camera" hidden>
            <option value="" disabled selected>--Select Camera--</option>
          </select>

          <div class="zoom-controls" id="zoomControls" hidden>
            <button type="button" aria-label="Zoom out" data-action="zoom-out">
              <svg xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path fill-rule="evenodd" d="M6.5 12a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM13 6.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z"/>
                <path d="M10.344 11.742c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1 6.538 6.538 0 0 1-1.398 1.4z"/>
                <path fill-rule="evenodd" d="M3 6.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5z"/>
              </svg>
            </button>

            <label id="zoomLevel"></label>

            <button type="button" aria-label="Zoom in" data-action="zoom-in">
              <svg xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path fill-rule="evenodd" d="M6.5 12a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM13 6.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z"/>
                <path d="M10.344 11.742c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1 6.538 6.538 0 0 1-1.398 1.4z"/>
                <path fill-rule="evenodd" d="M6.5 3a.5.5 0 0 1 .5.5V6h2.5a.5.5 0 0 1 0 1H7v2.5a.5.5 0 0 1-1 0V7H3.5a.5.5 0 0 1 0-1H6V3.5a.5.5 0 0 1 .5-.5z"/>
              </svg>
            </button>
          </div>
        </div>
      </video-capture>
    </resize-observer>

    <div class="loading-spinner">
      <svg version="1.1" id="loader-1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="50px" height="50px" viewBox="0 0 40 40" enable-background="new 0 0 40 40" xml:space="preserve">
        <path opacity="0.2" fill="white" d="M20.201,5.169c-8.254,0-14.946,6.692-14.946,14.946c0,8.255,6.692,14.946,14.946,14.946 s14.946-6.691,14.946-14.946C35.146,11.861,28.455,5.169,20.201,5.169z M20.201,31.749c-6.425,0-11.634-5.208-11.634-11.634 c0-6.425,5.209-11.634,11.634-11.634c6.425,0,11.633,5.209,11.633,11.634C31.834,26.541,26.626,31.749,20.201,31.749z"/>
        <path fill="white" d="M26.013,10.047l1.654-2.866c-2.198-1.272-4.743-2.012-7.466-2.012h0v3.312h0 C22.32,8.481,24.301,9.057,26.013,10.047z">
          <animateTransform attributeType="xml" attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="0.5s" repeatCount="indefinite"/>
        </path>
      </svg>
    </div>

    <button id="playVideoButton" class="play-video-button" aria-label="Start camera preview" hidden>
      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 16 16">
        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
        <path d="M6.271 5.055a.5.5 0 0 1 .52.038l3.5 2.5a.5.5 0 0 1 0 .814l-3.5 2.5A.5.5 0 0 1 6 10.5v-5a.5.5 0 0 1 .271-.445"/>
      </svg>
    </button>

    <div id="scanFrame" class="scan-frame" hidden>
      <svg class="scan-frame__svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" aria-hidden="true">
        <path
          d="M368 448h40a40 40 0 0 0 40-40v-40 M448 144v-40a40 40 0 0 0-40-40h-40 M144 448h-40a40 40 0 0 1-40-40v-40 M64 144v-40a40 40 0 0 1 40-40h40"
          fill="none"
          stroke="var(--scan-frame-color)"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="8"
        />
        <line
          class="scan-frame__line"
          x1="120"
          y1="156"
          x2="392"
          y2="156"
          stroke="var(--scan-frame-color)"
          stroke-linecap="round"
          stroke-width="6"
        />
      </svg>
    </div>
  </div>
`;class es extends HTMLElement{#B=null;#H=null;#V=null;#q=null;#P=null;#j=null;#$=null;#U=null;#G=!0;constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open"}).appendChild(ea.content.cloneNode(!0))}get barcodeReader(){return this.#$}set barcodeReader(e){this.#$=e}connectedCallback(){this.#O("barcodeReader"),this.#B=this.shadowRoot?.getElementById("video-capture"),this.#H=this.shadowRoot?.getElementById("playVideoButton"),this.#V=this.shadowRoot?.getElementById("torchButton"),this.resizeObserverEl=this.shadowRoot?.querySelector("resize-observer"),this.#q=this.shadowRoot?.getElementById("scanFrame"),this.#P=this.shadowRoot?.getElementById("cameraSelect"),this.#j=this.#B.shadowRoot?.querySelector("video"),this.addEventListener("camera-scanner-visibility-change",this.#Z),this.#H.addEventListener("click",this.#K),this.resizeObserverEl.addEventListener("resize-observer-change",this.#Y),this.#B.addEventListener("video-capture-play",this.#W,{once:!0}),this.#B.addEventListener("video-capture-error",this.#J,{once:!0})}disconnectedCallback(){this.removeEventListener("camera-scanner-visibility-change",this.#Z),this.#H.removeEventListener("click",this.#K),this.resizeObserverEl.removeEventListener("resize-observer-change",this.#Y),this.#B.removeEventListener("video-capture-play",this.#W,{once:!0}),this.#B.removeEventListener("video-capture-error",this.#J,{once:!0})}#Q(){this.#G=!0,null===this.#U&&this.#X()}#ee(){this.#G=!1,null!==this.#U&&(clearTimeout(this.#U),this.#U=null)}async #X(){if(this.#G&&null!=this.barcodeReader){ei("Scanning...");try{let e=await this.barcodeReader.detect(this.#j),t=e?.rawValue??"";if(!t)throw Error("No barcode detected");this.#F("barcode-detect-success",{barcodeValue:t,source:"camera-scanner"})}catch{}this.#G&&(this.#U=setTimeout(()=>{this.#U=null,this.#X()},1e3))}}#Y=()=>{en(this.#B.shadowRoot.querySelector("video"),this.#q)};#W=async e=>{this.#H.setAttribute("hidden",""),this.#q.removeAttribute("hidden"),en(e.detail.video,this.#q),this.#Q();let t=e.target.getTrackSettings(),i=e.target.getTrackCapabilities(),o=this.shadowRoot.getElementById("zoomLevel");if(i?.torch&&(this.#V.addEventListener("click",this.#et),this.#V.removeAttribute("hidden"),this.#B.hasAttribute("torch")&&et({el:this.#V,isTorchOn:!0})),t?.zoom&&i?.zoom){let e=this.shadowRoot?.getElementById("zoomControls"),r=i?.zoom?.min||0,a=i?.zoom?.max||10,s=t?.zoom||1,n=e=>{let t=e.target.closest('[data-action="zoom-in"]'),i=e.target.closest('[data-action="zoom-out"]');t&&s<a&&(s+=.5),i&&s>r&&(s-=.5),o.textContent=s.toFixed(1),this.#B.zoom=s};e.addEventListener("click",n),e.removeAttribute("hidden"),o.textContent=s.toFixed(1)}let r=await X.getVideoInputDevices();r.forEach((e,t)=>{let i=this.ownerDocument.createElement("option");i.value=e.deviceId,i.textContent=e.label||`Camera ${t+1}`,this.#P.appendChild(i)}),r.length>1&&(this.#P.addEventListener("change",this.#ei),this.#P.removeAttribute("hidden"))};#J=e=>{let{source:t,reason:i,error:o}=e.detail;if("playback"===t&&"user-gesture-required"===i)return void this.#H.removeAttribute("hidden");let r="<strong>Unable to start camera</strong><br>An unexpected error occurred while starting the video stream.";"NotFoundError"===o.name?r="<strong>No camera found</strong><br>No compatible camera is available.":"camera"===t&&"camera-access-denied"===i&&(r="<strong>Error accessing camera</strong><br>Permission to use the camera was denied. Please enable camera access in your browser settings."),ee(r,{duration:1/0,variant:"danger",announce:"alert",trustDangerousInnerHTML:!0})};#et=e=>{this.#B.torch=!this.#B.torch,et({el:e.currentTarget,isTorchOn:this.#B.hasAttribute("torch")})};#ei=e=>{let t=e.target.value||void 0;this.#B.restartVideoStream?.(t)};#K=()=>{!this.#B||this.#B.loading||(this.#B.playVideo?.({emit:!0}),this.#H.setAttribute("hidden",""))};#Z=async e=>{let{visibility:t}=e.detail;if("visible"===t){let e=this.#P.value||void 0;await this.#B.startVideoStream?.(e)&&this.#Q()}else this.#ee(),this.#B.stopVideoStream?.()};#F(e,t=null){let i=new CustomEvent(e,{bubbles:!0,composed:!0,detail:t});this.dispatchEvent(i)}#O(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}static define(e="camera-scanner"){"u"<typeof window||window.customElements.get(e)||window.customElements.define(e,es)}}function en(e,t){if(!e||!t)return;let i=e.getBoundingClientRect();t.style.cssText=`width: ${i.width}px; height: ${i.height}px`}let el=["image/jpg","image/jpeg","image/png","image/apng","image/gif","image/webp","image/avif"],ed=`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  .dropzone {
    --dropzone-focus-box-shadow: inset 0 0 0 2px var(--focus);
    --dropzone-transition-duration: var(--animation-duration);
    --dropzone-border-color: var(--border);
    --dropzone-border-color-dragover: var(--accent);
    --dropzone-border-color-hover: var(--accent);
    --dropzone-background-color: var(--dropzone-background);
    --dropzone-background-color-dragover: var(--dropzone-background-dragover);
    --dropzone-background-color-hover: var(--dropzone-background-hover);
    --dropzone-body-color: var(--text-main);
  }

  .dropzone::part(dropzone) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin: 0 auto;
    min-height: 17.625rem;
    border-radius: var(--border-radius);
  }

  .dropzone-preview {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .dropzone-preview__image-wrapper {
    max-width: 200px;
    margin: 0 auto;
  }

  .dropzone-preview__image-wrapper img {
    max-width: 100%;
    height: auto;
  }

  .dropzone-preview__file-name {
    font-size: 0.9rem;
    color: var(--text-main);
  }

  .dropzone-instructions {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.75rem;
  }
`,ec=document.createElement("template");ec.innerHTML=`
  <style>${ed}</style>

  <files-dropzone id="dropzone" class="dropzone">
    <span class="dropzone-instructions">
      <svg width="3.125em" height="3.125em" viewBox="0 0 21 21" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true">
        <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
          <g transform="translate(-850.000000, -2681.000000)">
            <g transform="translate(100.000000, 2626.000000)">
              <g transform="translate(748.000000, 54.000000)">
                <g>
                  <polygon id="Path" points="0 0 24 0 24 24 0 24"></polygon>
                  <path d="M10.21,16.83 L12.96,13.29 L16.5,18 L5.5,18 L8.25,14.47 L10.21,16.83 Z M20,4 L23,4 L23,6 L20,6 L20,8.99 L18,8.99 L18,6 L15,6 L15,4 L18,4 L18,1 L20,1 L20,4 Z M18,20 L18,10 L20,10 L20,20 C20,21.1 19.1,22 18,22 L4,22 C2.9,22 2,21.1 2,20 L2,6 C2,4.9 2.9,4 4,4 L14,4 L14,6 L4,6 L4,20 L18,20 Z" fill="currentColor"></path>
                  <path d="M16.5,18 L5.5,18 L8.25,14.47 L10.21,16.83 L12.96,13.29 L16.5,18 Z M17,7 L14,7 L14,6 L4,6 L4,20 L18,20 L18,10 L17,10 L17,7 Z"></path>
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>

      Click or drop an image to scan
    </span>
  </files-dropzone>
`;class eh extends HTMLElement{#eo=null;#$=null;constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open"}).appendChild(ec.content.cloneNode(!0))}get barcodeReader(){return this.#$}set barcodeReader(e){this.#$=e}connectedCallback(){this.#O("barcodeReader"),this.#eo=this.shadowRoot?.getElementById("dropzone"),this.#eo.accept=el.join(","),this.#eo.addEventListener("dropzone-drop",this.#er)}disconnectedCallback(){this.#eo.removeEventListener("dropzone-drop",this.#er)}#ea=async e=>{if(!e)return;let t=new Image,i=new FileReader;i.onload=i=>{let o=i.target.result;t.onload=async()=>{try{let e=await this.barcodeReader.detect(t),i=e?.rawValue??"";if(!i)throw Error("No barcode detected");this.#F("barcode-detect-success",{barcodeValue:i,source:"file-scanner"})}catch(e){this.#F("barcode-detect-error",{error:e,source:"file-scanner"})}},t.src=o,t.alt="Image preview",this.#eo.replaceChildren();let r=document.createElement("div");r.className="dropzone-preview";let a=document.createElement("div");a.className="dropzone-preview__image-wrapper";let s=document.createElement("div");s.className="dropzone-preview__file-name",s.textContent=e.name,a.appendChild(t),r.appendChild(a),r.appendChild(s),this.#eo.prepend(r)},i.readAsDataURL(e)};#er=e=>{let t=e.detail.acceptedFiles[0];this.#ea(t)};#F(e,t=null){let i=new CustomEvent(e,{bubbles:!0,composed:!0,detail:t});this.dispatchEvent(i)}#O(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}static define(e="file-scanner"){"u"<typeof window||window.customElements.get(e)||window.customElements.define(e,eh)}}function eu(e){return null!==e&&"object"==typeof e?"share"in navigator&&"canShare"in navigator&&navigator.canShare(e):"share"in navigator}let ep=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!0});function em(e){return new Promise(function(t,i){e.oncomplete=e.onsuccess=function(){return t(e.result)},e.onabort=e.onerror=function(){return i(e.error)}})}function eb(){var e,i,o;return t||(e="keyval",o=function(){if(i)return i;var t=indexedDB.open("keyval-store");return t.onupgradeneeded=function(){return t.result.createObjectStore(e)},(i=em(t)).then(function(e){e.onclose=function(){return i=void 0}},function(){}),i},t=function(t,i){return o().then(function(o){return i(o.transaction(e,t).objectStore(e))})}),t}let eg=async e=>{try{return[null,await function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:eb();return t("readonly",function(t){return em(t.get(e))})}(e)]}catch(e){return[e,void 0]}},ev=async(e,t)=>{try{return await function(e,t){var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:eb();return i("readwrite",function(i){return i.put(t,e),em(i.transaction)})}(e,t),[null]}catch(e){return[e]}},ef="barcode-scanner/settings",ey=async()=>eg(ef),ew=async e=>ev(ef,e),eE=`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  .result {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    position: relative;
    width: 100%;
    padding: 0.5rem;
  }

  .result__item {
    word-wrap: break-word;
    word-break: break-word;
    white-space: pre-line;
  }

  a.result__item {
    color: var(--links);
  }

  .result__datetime {
    font-size: 0.8rem;
    color: var(--text-muted);
    margin-block-start: 0.25rem;
  }

  .result__datetime:empty {
    display: none !important;
  }

  .result__actions {
    display: flex;
    align-items: center;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
  }

  .result web-share button,
  .result clipboard-copy::part(button) {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem;
    background-color: transparent;
    border: 0;
    border-radius: var(--border-radius);
    color: inherit;
    line-height: 1;
    font-family: inherit;
    font-size: 0.9rem;
    cursor: pointer;
  }

  .result clipboard-copy::part(button--success) {
    color: var(--success-color);
  }

  .result clipboard-copy::part(button--error) {
    color: var(--danger-color);
  }
`,ex=document.createElement("template");ex.innerHTML=`
  <style>${eE}</style>

  <div class="result" part="result">
    <div class="result__content">
      <div class="result__datetime"></div>
    </div>

    <div class="result__actions">
      <clipboard-copy only-icon></clipboard-copy>

      <web-share>
        <button slot="button" type="button">
          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.499 2.499 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5zm-8.5 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm11 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>
          </svg>
        </button>
      </web-share>
    </div>
  </div>
`;class eA extends HTMLElement{constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open"}).appendChild(ex.content.cloneNode(!0))}get value(){return this.getAttribute("value")}set value(e){this.setAttribute("value",e)}static get observedAttributes(){return["value"]}attributeChangedCallback(e,t,i){"value"===e&&t!==i&&this.#es(this.value)}connectedCallback(){if(this.#O("value"),this.#en(),!eu()){let e=this.shadowRoot.querySelector("web-share");e&&(e.hidden=!0)}}async #es(e){let t,i=this.shadowRoot.querySelector(".result"),o=i?.querySelector(".result__content"),r=i?.querySelector(".result__datetime"),a=i?.querySelector(".result__item");a&&a?.remove();try{let[,i]=await ey();new URL(e),(t=document.createElement("a")).href=e,i?.openWebPageSameTab||(t.setAttribute("target","_blank"),t.setAttribute("rel","noreferrer noopener")),i?.openWebPage?t.click():window.requestAnimationFrame(()=>t.focus())}catch{t=document.createElement("span")}t.className="result__item",t.part="result__item",t.textContent=e,r.textContent=ep.format(new Date),o?.insertBefore(t,r);let s=i?.querySelector("clipboard-copy"),n=i?.querySelector("web-share");if(s){let t=s.shadowRoot?.querySelector("button");s.setAttribute("value",e),t?.setAttribute("aria-label","Copy scan result to clipboard"),s.hidden=!1}if(n&&eu()){let t=n.querySelector("button");n.setAttribute("share-text",e),n.hidden=!1,t?.setAttribute("aria-label","Share scan result")}}#en(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=this.shadowRoot.querySelector(".result");e?.animate([{backgroundColor:"var(--highlight)"},{backgroundColor:"transparent"}],{duration:400,easing:"ease-out"})}#O(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}static define(e="scan-result"){"u"<typeof window||window.customElements.get(e)||window.customElements.define(e,eA)}}class ek extends HTMLElement{#el=null;#ed=null;#ec=null;#eh=[];#eu;constructor(){super()}get supportedFormats(){return this.#eh}set supportedFormats(e){this.#eh=e,this.#ep()}async connectedCallback(){this.#O("supportedFormats"),this.#el=this.querySelector("#formatsList"),this.#ed=this.querySelector("#formatItemTemplate"),this.#ec=this.querySelector("form");let[,e]=await ey();this.#eu=e??{},this.#ec?.querySelectorAll('[name="general-settings"]').forEach(e=>{e.checked=this.#eu[e.value]})}#ep(){if(!this.#el||!this.#ed)return;let e=this.#eu?.formats,t=this.ownerDocument.createDocumentFragment();this.supportedFormats.forEach(i=>{let o=this.#ed.content.firstElementChild.cloneNode(!0),r=o.querySelector("input");r.value=i,r.checked=null==e||e.includes(i),o.querySelector("[data-format-label]").textContent=i,t.appendChild(o)}),this.#el.replaceChildren(t)}#O(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}static define(e="scan-settings"){"u"<typeof window||window.customElements.get(e)||window.customElements.define(e,ek)}}let eL="barcode-scanner/history",eC=async()=>eg(eL),ez=async e=>ev(eL,e),eS=`
  :host {
    --empty-history-button-color: #ffffff;

    display: block;
    box-sizing: border-box;
  }

  @media (prefers-color-scheme: dark) {
    :host {
      --empty-history-button-color: #000000;
    }
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  ul {
    max-width: 36.25rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  ul li {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 0.5rem 0.75rem;
    border-bottom: 1px solid var(--border);
    color: var(--text-main);
  }

  ul li:last-of-type {
    border-bottom: none;
  }

  ul li a {
    color: var(--links);
  }

  ul li a,
  ul li span {
    word-break: break-all;
  }

  @supports (-webkit-line-clamp: 1) and (display: -webkit-box) and (-webkit-box-orient: vertical) {
    ul li a,
    ul li span {
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
    }
  }

  .actions {
    display: flex;
    gap: 0.25rem;
  }

  .actions button,
  .actions clipboard-copy::part(button) {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0.5rem;
    margin: 0;
    border: 0;
    border-radius: var(--border-radius);
    background-color: transparent !important;
    line-height: 1;
    font-size: 1rem;
    color: var(--text-main);
    cursor: pointer;
  }

  .actions clipboard-copy::part(button--success) {
    color: var(--success-color);
  }

  .actions clipboard-copy::part(button--error) {
    color: var(--danger-color);
  }

  .actions .delete-action {
    color: var(--danger-color);
    margin-right: -0.5rem;
  }

  footer {
    position: sticky;
    bottom: 0;
    padding: 0.75rem;
    background-color: var(--dialog-background);
  }

  footer > button {
    width: 100%;
    padding: 0.625rem;
    border: 0;
    border-radius: var(--border-radius);
    background-color: var(--danger-color);
    color: var(--empty-history-button-color);
    font-size: 1rem;
    cursor: pointer;
  }

  ul:empty + footer > button {
    display: none;
  }

  ul:not(:empty) + footer > div {
    display: none;
  }
`,e_=document.createElement("template");e_.innerHTML=`
  <style>${eS}</style>
  <ul id="historyList"></ul>
  <footer>
    <div>There are no saved items in history.</div>
    <button type="button" id="emptyHistoryButton">Empty history</button>
  </footer>
`;class eT extends HTMLElement{#em=null;#eb=null;constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open"}).appendChild(e_.content.cloneNode(!0))}async connectedCallback(){this.#em=this.shadowRoot?.getElementById("historyList"),this.#eb=this.shadowRoot?.getElementById("emptyHistoryButton"),this.#eg((await eC())[1]||[]),this.#em?.addEventListener("click",this.#ev),this.#eb?.addEventListener("click",this.#ef)}disconnectedCallback(){this.#em?.removeEventListener("click",this.#ev),this.#eb?.removeEventListener("click",this.#ef)}async add(e){if(!e)return;let t={type:"add",message:"Error adding barcode to history"},[i,o=[]]=await eC();if(i||!Array.isArray(o))return this.#F("scan-history-error",t),i;if(o.find(t=>t===e))return;let r=[...o,e],[a]=await ez(r);return a?(eo("Error setting history",a),this.#F("scan-history-error",t),a):(this.#em?.insertBefore(this.#ey(e),this.#em.firstElementChild),this.#F("scan-history-success",{type:"add",message:"Barcode added to history"}),null)}async remove(e){if(!e)return;let t={type:"remove",message:"Error removing barcode from history"},[i,o=[]]=await eC();if(i||!Array.isArray(o))return eo("Error getting history before removal",i),this.#F("scan-history-error",t),i;let r=o.filter(t=>t!==e),[a]=await ez(r);if(a)return eo("Error setting history after removal",a),this.#F("scan-history-error",t),a;let s=this.#em?.querySelector(`li[data-value="${e}"]`);return s?.remove(),this.#F("scan-history-success",{type:"remove",message:"Barcode removed from history"}),null}async empty(){let[e]=await ez([]);return e?(eo("Error setting history",e),this.#F("scan-history-error",{type:"empty",message:"Error emptying history"}),e):(this.#em?.replaceChildren(),this.#F("scan-history-success",{type:"empty",message:"History emptied successfully"}),null)}#eg(e){if(!this.#em)return;this.#em.replaceChildren();let t=document.createDocumentFragment();[...e].reverse().forEach(e=>t.appendChild(this.#ey(e))),this.#em.appendChild(t)}#ey(e){let t,i=document.createElement("li");i.setAttribute("data-value",e);try{new URL(e),(t=document.createElement("a")).href=e,t.setAttribute("target","_blank"),t.setAttribute("rel","noreferrer noopener")}catch{t=document.createElement("span")}t.textContent=e;let o=document.createElement("div");o.className="actions";let r=document.createElement("clipboard-copy"),a=r.shadowRoot?.querySelector("button");r.setAttribute("only-icon",""),r.setAttribute("value",e),a?.setAttribute("aria-label",`Copy to clipboard ${e}`),o.appendChild(r);let s=document.createElement("button");return s.type="button",s.className="delete-action",s.setAttribute("data-action","delete"),s.setAttribute("aria-label",`Remove from history ${e}`),s.innerHTML=`
      <svg xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" fill="currentColor" viewBox="0 0 16 16">
        <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5Zm-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5ZM4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06Zm6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528ZM8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5Z"/>
      </svg>
    `,o.appendChild(s),i.appendChild(t),i.appendChild(o),i}#ev=async e=>{let t=e.target;if(t.closest('[data-action="delete"]')){let e=t.closest("li").dataset.value;window.confirm(`Delete history item ${e}?`)&&this.remove(e)}};#ef=async()=>{window.confirm("Empty history? This action cannot be undone.")&&this.empty()};#F(e,t=null){let i=new CustomEvent(e,{bubbles:!0,composed:!0,detail:t});this.dispatchEvent(i)}static define(e="scan-history"){"u"<typeof window||window.customElements.get(e)||window.customElements.define(e,eT)}}var eR="clipboard-copy",eM="success",eO="error",eD=document.createElement("template"),eN=`
  :host([hidden]),
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }
`;eD.innerHTML=`
  <style>${eN}</style>
  <button type="button" part="button">
    <slot name="copy">Copy</slot>
    <slot name="success" hidden>Copied!</slot>
    <slot name="error" hidden>Error</slot>
  </button>
`;var eI=class e extends HTMLElement{#o=void 0;#p=null;#e=null;#a=null;#l=null;constructor(){super(),this.shadowRoot||this.attachShadow({mode:"open"}).appendChild(eD.content.cloneNode(!0)),this.shadowRoot&&(this.#p=this.shadowRoot.querySelector("button"),this.#e=this.shadowRoot.querySelector('slot[name="copy"]'),this.#a=this.shadowRoot.querySelector('slot[name="success"]'),this.#l=this.shadowRoot.querySelector('slot[name="error"]'))}static get observedAttributes(){return["disabled"]}attributeChangedCallback(e,t,i){"disabled"===e&&t!==i&&this.#p&&(this.#p.disabled=this.disabled,this.#p.setAttribute("aria-disabled",this.disabled.toString()),this.#p.part.contains("button")&&this.#p.part.toggle("button--disabled",this.disabled))}connectedCallback(){this.#t("value"),this.#t("from"),this.#t("disabled"),this.#t("feedbackDuration"),this.#p?.addEventListener("click",this.#n)}disconnectedCallback(){this.#p?.removeEventListener("click",this.#n),this.#i()}get value(){return this.getAttribute("value")||""}set value(e){this.setAttribute("value",null!=e?e.toString():e)}get from(){return this.getAttribute("from")||""}set from(e){this.setAttribute("from",null!=e?e.toString():e)}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",!!e)}get feedbackDuration(){return Number(this.getAttribute("feedback-duration"))||1e3}set feedbackDuration(e){this.setAttribute("feedback-duration",null!=e?e.toString():e)}async #k(){if(!(!this.value&&!this.from))try{let e="";if(this.value)e=this.value;else if(this.from){let t="getRootNode"in Element.prototype?this.#p?.getRootNode({composed:!0}):this.#p?.ownerDocument;if(!t||!(t instanceof Document||t instanceof ShadowRoot))return;let i=t.querySelector(this.from);if(!i)return;e=i instanceof HTMLInputElement||i instanceof HTMLTextAreaElement?i.value:i instanceof HTMLAnchorElement&&i.hasAttribute("href")?i.href:i.textContent||""}await navigator.clipboard.writeText(e),this.#E(eM),this.dispatchEvent(new CustomEvent(`${eR}-success`,{bubbles:!0,composed:!0,detail:{value:e}}))}catch(e){this.#E(eO),this.dispatchEvent(new CustomEvent(`${eR}-error`,{bubbles:!0,composed:!0,detail:{error:e}}))}}#n=e=>{e.preventDefault(),this.disabled||this.#o||this.#k()};#E(e){this.#e&&(this.#e.hidden=!0),this.#a&&(this.#a.hidden=e!==eM),this.#l&&(this.#l.hidden=e!==eO),this.#p?.part.remove("button--success"),this.#p?.part.remove("button--error"),this.#p?.part.add(`button--${e}`),this.#o&&clearTimeout(this.#o),this.#o=setTimeout(()=>{this.#e&&(this.#e.hidden=!1),this.#a&&(this.#a.hidden=!0),this.#l&&(this.#l.hidden=!0),this.#p?.part.remove(`button--${e}`),this.#o=void 0},this.feedbackDuration)}#i(){this.#o&&clearTimeout(this.#o),this.#o=void 0,this.#e&&(this.#e.hidden=!1),this.#a&&(this.#a.hidden=!0),this.#l&&(this.#l.hidden=!0),this.#p?.part.remove("button--success"),this.#p?.part.remove("button--error")}#t(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}static defineCustomElement(t=eR){"u">typeof window&&!window.customElements.get(t)&&window.customElements.define(t,e)}};class eF extends eI{constructor(){super();let e=this.shadowRoot.querySelector('slot[name="copy"]'),t=this.shadowRoot.querySelector('slot[name="success"]'),i=this.shadowRoot.querySelector('slot[name="error"]');e.innerHTML=`
      <svg xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/>
        <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z"/>
      </svg>
      <span class="text">Copy</span>
    `,t.innerHTML=`
      <svg xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
        <path fill-rule="evenodd" d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0z"/>
        <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/>
        <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z"/>
      </svg>
      <span class="text">Copied!</span>
    `,i.innerHTML=`
      <svg xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
        <path fill-rule="evenodd" d="M6.146 7.146a.5.5 0 0 1 .708 0L8 8.293l1.146-1.147a.5.5 0 1 1 .708.708L8.707 9l1.147 1.146a.5.5 0 0 1-.708.708L8 9.707l-1.146 1.147a.5.5 0 0 1-.708-.708L7.293 9 6.146 7.854a.5.5 0 0 1 0-.708"/>
        <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z"/>
        <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"/>
      </svg>
      <span class="text">Error</span>
    `}static get observedAttributes(){return[...super.observedAttributes,"only-icon"]}attributeChangedCallback(e,t,i){if(super.attributeChangedCallback(e,t,i),"only-icon"===e&&t!==i){let e=this.shadowRoot.querySelector('slot[name="copy"]'),t=this.shadowRoot.querySelector('slot[name="success"]'),i=this.shadowRoot.querySelector('slot[name="error"]'),o=e.querySelector(".text"),r=t.querySelector(".text"),a=i.querySelector(".text");o?.toggleAttribute("hidden",this.onlyIcon),r?.toggleAttribute("hidden",this.onlyIcon),a?.toggleAttribute("hidden",this.onlyIcon)}}get onlyIcon(){return this.hasAttribute("only-icon")}set onlyIcon(e){e?this.setAttribute("only-icon",""):this.removeAttribute("only-icon")}connectedCallback(){super.connectedCallback(),this.#O("onlyIcon"),this.hasAttribute("feedback-duration")||this.setAttribute("feedback-duration","1500")}disconnectedCallback(){super.disconnectedCallback()}#O(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}static define(e="clipboard-copy"){"u"<typeof window||window.customElements.get(e)||window.customElements.define(e,eF)}}let eB=["aztec","code_128","code_39","code_93","codabar","data_matrix","ean_13","ean_8","itf","pdf417","qr_code","upc_a","upc_e"];class eH{static async polyfill(){if("BarcodeDetector"in window)ei("Using the native BarcodeDetector API.");else try{await a("1EtxM"),ei("Using BarcodeDetector polyfill.")}catch(e){throw Error("BarcodeDetector API is not supported by your browser.",{cause:e})}}static async getSupportedFormats(){let e=await window.BarcodeDetector.getSupportedFormats()||[];return eB.filter(t=>e.includes(t))}static async create(e){let t=Array.isArray(e)&&e.length>0?e:await eH.getSupportedFormats();return new eH(t)}static async setup(){try{return await eH.polyfill(),{barcodeReaderError:null}}catch(e){return{barcodeReaderError:e}}}constructor(e){this.barcodeReader=new window.BarcodeDetector({formats:e})}async detect(e){if(!this.barcodeReader)throw Error("BarcodeReader is not initialized.");let t=await this.barcodeReader.detect(e);if(Array.isArray(t)&&t.length>0){let e=t[0];return ei({rawValue:e.rawValue,format:e.format}),e}throw Error("Could not detect barcode from provided source.")}}function eV(e,t=document){let i=t.querySelector(e);if(!i)throw Error(`Required element not found: ${e}`);return i}async function eq(e,t){if(!e||!t)return;let i=Array.from(e.querySelectorAll("scan-result")).find(e=>e.getAttribute("value")===t);i&&i.remove();let o=document.createElement("scan-result");o.setAttribute("value",t),o.setAttribute("role","alert"),e.insertBefore(o,e.firstElementChild),e.scrollTop=0}let eP=(()=>{let e=new(window.AudioContext||window.webkitAudioContext||window.audioContext);if(e)return t=>{let{duration:i,frequency:o,volume:r,type:a,onEnded:s}=t,n=e.createOscillator(),l=e.createGain();n.connect(l),l.connect(e.destination),r&&(l.gain.value=r),o&&(n.frequency.value=o),a&&(n.type=a),"function"==typeof s&&(n.onended=s),n.start(e.currentTime),n.stop(e.currentTime+(i||500)/1e3)}})();async function ej(e=0){if("function"==typeof window.navigator.vibrate)try{window.navigator.vibrate(e)}catch{}}let e$=0;async function eU(e={}){let{success:t=!0}=e,[,i]=await ey();if(!i)return;let o=Date.now();o-e$<1e3||(i.beep&&eP(t?{duration:200,frequency:860,volume:.03,type:"square"}:{duration:300,frequency:200,volume:.05,type:"sawtooth"}),i.vibrate&&ej(t?100:200),e$=o)}async function eG(){let{tabsEl:e,cameraScannerEl:t,cameraScannerResultsEl:i,fileScannerEl:o,fileScannerResultsEl:r,historyEl:a,historyButtonEl:s,historyDialogEl:n,scanSettingsEl:l,settingsButtonEl:d,settingsDialogEl:c,settingsFormEl:h,appActionsEl:u}={tabsEl:eV("tab-group"),cameraScannerEl:eV("camera-scanner"),cameraScannerResultsEl:eV("#cameraScannerResults"),fileScannerEl:eV("file-scanner"),fileScannerResultsEl:eV("#fileScannerResults"),historyEl:eV("scan-history"),historyButtonEl:eV("#historyButton"),historyDialogEl:eV("#historyDialog"),scanSettingsEl:eV("scan-settings"),settingsButtonEl:eV("#settingsButton"),settingsDialogEl:eV("#settingsDialog"),settingsFormEl:eV("#settingsForm"),appActionsEl:eV("#appActions")};"function"==typeof HTMLDialogElement&&(u.removeAttribute("hidden"),n.removeAttribute("hidden"),c.removeAttribute("hidden"));let{barcodeReaderError:p}=await eH.setup();if(p){u.setAttribute("hidden",""),e.setAttribute("hidden",""),ee(`
      <strong>Barcode Detector API not supported</strong>
      <br>
      Your browser does not support the Barcode Detector API, which is required for this application to work.
    `,{variant:"danger",announce:"alert",trustDangerousInnerHTML:!0,duration:1/0});return}let m=await eH.getSupportedFormats(),[,b]=await ey(),g=b?.formats||m,v=await eH.create(g);t.barcodeReader=v,o.barcodeReader=v,l.supportedFormats=m,function({tabsEl:e,cameraScannerEl:t}){function i(e,t){e.dispatchEvent(new CustomEvent("camera-scanner-visibility-change",{bubbles:!0,composed:!0,detail:t}))}e.addEventListener("tab-change",function(e){let o=e.detail.currentTab.id;"cameraTab"===o&&i(t,{reason:"tab-change",visibility:"visible"}),"fileTab"===o&&i(t,{reason:"tab-change",visibility:"hidden"})}),document.addEventListener("visibilitychange",function(){"cameraTab"===e.querySelector("[selected]").getAttribute("id")&&i(t,{reason:"page-visibility-change",visibility:"hidden"===document.visibilityState?"hidden":"visible"})})}({tabsEl:e,cameraScannerEl:t}),function({cameraScannerEl:e,cameraScannerResultsEl:t,fileScannerEl:i,fileScannerResultsEl:o,historyEl:r}){async function a(e){let{barcodeValue:i,source:a}=e.detail;eq("camera-scanner"===a?t:o,i);let[,s]=await ey();s?.addToHistory&&r.add(i),eU()}async function s(e){let{error:t}=e.detail;eo(t),ee("<strong>No barcode detected</strong><br><small>Please try again with a different image.</small>",{variant:"danger",announce:"alert",trustDangerousInnerHTML:!0}),eU({success:!1})}e.addEventListener("barcode-detect-success",a),i.addEventListener("barcode-detect-success",a),i.addEventListener("barcode-detect-error",s)}({cameraScannerEl:t,cameraScannerResultsEl:i,fileScannerEl:o,fileScannerResultsEl:r,historyEl:a}),function({historyButtonEl:e,historyDialogEl:t}){e.addEventListener("click",function(){t.open=!0}),document.addEventListener("scan-history-error",function(e){let{type:i,message:o}=e.detail;("remove"===i||"empty"===i)&&t.hide(),ee(o,{variant:"danger",announce:"alert"})})}({historyButtonEl:s,historyDialogEl:n}),function({settingsDialogEl:e,settingsButtonEl:t,settingsFormEl:i,onFormatsChange:o}){async function r(e){e.preventDefault();let t={},r=new FormData(i),a=r.getAll("general-settings"),s=r.getAll("formats-settings");a.forEach(e=>{t[e]=!0}),t.formats=s,await ew(t),"formats-settings"===e.target.name&&await o(s)}t.addEventListener("click",function(){e.open=!0}),i.addEventListener("change",function(e,t=0,i=!1){let o=null;if("function"!=typeof e)throw TypeError("Expected a function for first argument");return(...r)=>{clearTimeout(o),i&&!o&&e(...r),o=setTimeout(()=>{o=null,i||e(...r)},t)}}(r,500))}({settingsDialogEl:c,settingsButtonEl:d,settingsFormEl:h,onFormatsChange:async e=>{t.barcodeReader=v=await eH.create(e),o.barcodeReader=v}})}g.define(),y.defineCustomElement(),O.define(),I.define(),V.define(),W.define(),es.define(),eh.define(),eA.define(),ek.define(),eT.define(),eF.define(),eG();
//# sourceMappingURL=barcode-scanner.e73feb6d.js.map
