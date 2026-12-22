"use strict";(()=>{function W(t){return new Promise((e,n)=>{let o=new FileReader;o.onloadend=()=>{let i=typeof o.result=="string"?o.result:"",a=i.indexOf(",");e(a>=0?i.slice(a+1):i)},o.onerror=()=>n(new Error("Failed to encode binary data")),o.readAsDataURL(t)})}function At(t){let e=atob(t),n=e.length,o=new Uint8Array(n);for(let i=0;i<n;i++)o[i]=e.charCodeAt(i);return o}function re(t,e,n="application/octet-stream"){let o=At(t),i=e&&(e.startsWith("video/")||e.startsWith("image/"))?e:n;return new Blob([o],{type:i})}function qe(t){let e=t.replace(/^#/,"");if(!/^[0-9a-f]{6}$/i.test(e))return"";let n=parseInt(e.slice(0,2),16),o=parseInt(e.slice(2,4),16),i=parseInt(e.slice(4,6),16);return`rgb(${n}, ${o}, ${i})`}var Qe="extools-drop-video";function Ze(t,e,n){return t.id!==e||t.tab!==void 0?!1:t.url===void 0||t.url.startsWith(n)}function et(t,e){if(!t||!e)return!1;try{let n=new URL(t),o=new URL(e);return n.origin!=="null"&&n.origin===o.origin}catch{return!1}}function tt(t){if(!t)return!0;let e=t.split(";")[0].trim().toLowerCase();return!!(!e||e.startsWith("video/")||e==="application/octet-stream"||e==="binary/octet-stream"||e==="application/mp4"||e==="application/ogg")}var nt="extools_settings_v1";var Ft=/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;var F={enabledActions:{"video-save-gif":!0,"video-save-gif-capped":!0,"video-save-gif-custom":!0,"video-grab-frame":!0,"image-copy-png":!0,"image-save-png":!0,"image-save-jpg":!0,"utility-clean-link":!0,"utility-pick-color":!0,"utility-qr-generator":!0},gifDefaults:{fps:15,maxWidth:640,maxColors:256,dither:!0,maxDurationSec:30,sizeCapMb:50},imageShelf:{enabled:!0,compressCapMb:10},detectOverlayVideos:!0,enableVideoDropZone:!0,enableCtrlRightClick:!0};function ae(t,e,n,o){let i=Number(t);return Number.isFinite(i)?Math.max(e,Math.min(n,Math.round(i))):o}function Ht(t){if(!t||typeof t!="object")return structuredClone(F);let e=t.enabledActions,n={...F.enabledActions};if(e&&typeof e=="object")for(let[a,s]of Object.entries(e))typeof s=="boolean"&&/^[a-z0-9_-]{1,64}$/i.test(a)&&(n[a]=s);let o=t.gifDefaults,i=t.imageShelf;return{enabledActions:n,gifDefaults:{fps:ae(o?.fps,5,24,F.gifDefaults.fps),maxWidth:ae(o?.maxWidth,0,1920,F.gifDefaults.maxWidth),maxColors:ae(o?.maxColors,16,256,F.gifDefaults.maxColors),dither:typeof o?.dither=="boolean"?o.dither:F.gifDefaults.dither,maxDurationSec:ae(o?.maxDurationSec,0,300,F.gifDefaults.maxDurationSec),sizeCapMb:ae(o?.sizeCapMb,1,500,F.gifDefaults.sizeCapMb)},imageShelf:{enabled:typeof i?.enabled=="boolean"?i.enabled:F.imageShelf.enabled,compressCapMb:ae(i?.compressCapMb,1,50,F.imageShelf.compressCapMb)},detectOverlayVideos:typeof t.detectOverlayVideos=="boolean"?t.detectOverlayVideos:F.detectOverlayVideos,enableVideoDropZone:typeof t.enableVideoDropZone=="boolean"?t.enableVideoDropZone:F.enableVideoDropZone,enableCtrlRightClick:typeof t.enableCtrlRightClick=="boolean"?t.enableCtrlRightClick:F.enableCtrlRightClick}}function it(t){let e=(n,o)=>{if(o==="sync"&&n[nt]){let i=Ht(n[nt].newValue);t(i)}};return chrome.storage.onChanged.addListener(e),()=>chrome.storage.onChanged.removeListener(e)}function Q(t){if(!Number.isFinite(t)||t<0)return"0 b";if(t<1024)return`${Math.round(t)} b`;let e=t/1024;return e<1024?`${e.toFixed(1)} kb`:`${(e/1024).toFixed(2)} mb`}function ot(t,e="file"){let n=String(t||"").replace(/[<>:"/\\|?*\u0000-\u001F\u007F]/g,"_").replace(/\.\.+/g,"_").replace(/\s+/g,"_").replace(/_+/g,"_").replace(/^[_.-]+|[_.-]+$/g,"").slice(0,80);return(!n||Ft.test(n))&&(n=e),n}function rt(t,e,n="clip"){let o=[t,e].filter(Boolean);for(let i of o)try{let a=new URL(i);if(a.protocol==="blob:"||a.protocol==="data:")continue;let s=a.pathname.split("/").filter(Boolean),l=s[s.length-1];if(l){let r=decodeURIComponent(l).replace(/\.[a-z0-9]{1,6}$/i,""),m=ot(r,"");if(m&&m.length>=2&&!/^(index|watch|embed|video|media|image|img)$/i.test(m))return m}let c=a.hostname.replace(/^www\./,"").split(".")[0];if(c)return`${ot(c,n)}_${Date.now().toString(36)}`}catch{}return`${n}_${Date.now().toString(36)}`}function He(t,e){return`${rt(t,e,"clip")}.gif`}function se(t,e){return`${rt(t,e,"image")}.png`}var U='system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';var at="extools-eyedropper-host";function Vt(){let t=window.EyeDropper;return typeof t=="function"?t:null}var Gt=`
  :host {
    all: initial;
    position: fixed;
    top: 18px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2147483647;
    font-family: ${U};
    -webkit-font-smoothing: antialiased;
  }

  * {
    box-sizing: border-box;
    font-family: inherit;
    box-shadow: none !important;
  }

  .pill {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px 9px 14px;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 999px;
    color: #ffffff;
    animation: cc-pick-in 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes cc-pick-in {
    from { opacity: 0; transform: translateY(-8px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .pick-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    border: none;
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    color: #080a0c;
    font-size: 12px;
    font-weight: 650;
    padding: 5px 12px;
    border-radius: 999px;
    cursor: pointer;
    transition: filter 0.14s ease, transform 0.1s ease;
  }

  .pick-btn:hover {
    filter: brightness(1.06);
  }

  .pick-btn:active {
    transform: scale(0.97);
  }

  .hint {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.85);
    white-space: nowrap;
  }

  .close-btn {
    width: 22px;
    height: 22px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.05);
    color: rgba(255, 255, 255, 0.72);
    font-size: 14px;
    line-height: 1;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .close-btn:hover {
    background: rgba(255, 255, 255, 0.14);
    color: #ffffff;
  }
`,Me=class{constructor(e,n){this.onPicked=e;this.onError=n}host=null;onKeyBound=null;async start(){this.closePrompt();let e=Vt();if(!e){this.onError("Color picker is not supported in this browser.");return}try{let o=await new e().open();this.handleResult(o.sRGBHex)}catch(n){if((n instanceof DOMException?n.name:"")==="AbortError")return;this.showGesturePill(e)}}handleResult(e){let n=e.trim().toLowerCase(),o=qe(n);this.onPicked(n,o)}showGesturePill(e){this.closePrompt();let n=document.createElement("div");n.id=at;let o=n.attachShadow({mode:"closed"}),i=document.createElement("style");i.textContent=Gt,o.appendChild(i);let a=document.createElement("div");a.className="pill";let s=document.createElement("span");s.className="hint",s.textContent="Ready to sample a color";let l=document.createElement("button");l.type="button",l.className="pick-btn",l.textContent="Open eyedropper",l.addEventListener("click",()=>{this.closePrompt(),new e().open().then(m=>this.handleResult(m.sRGBHex)).catch(m=>{m instanceof DOMException&&m.name==="AbortError"||this.onError("Could not open eyedropper on this page.")})});let c=document.createElement("button");c.type="button",c.className="close-btn",c.textContent="\xD7",c.title="Cancel",c.addEventListener("click",()=>this.closePrompt()),a.appendChild(s),a.appendChild(l),a.appendChild(c),o.appendChild(a),(document.documentElement||document.body).appendChild(n),this.host=n,this.onKeyBound=r=>{r.key==="Escape"&&this.closePrompt()},window.addEventListener("keydown",this.onKeyBound,!0)}closePrompt(){this.onKeyBound&&(window.removeEventListener("keydown",this.onKeyBound,!0),this.onKeyBound=null),this.host&&(this.host.remove(),this.host=null);let e=document.getElementById(at);e&&e.remove()}};function lt(t,e=1,n="normal"){let o=Math.max(.1,t),i=Math.max(.25,Math.min(4,Number.isFinite(e)?e:1)),a=Math.max(.1,o/i);return n==="boomerang"?a*2:a}function Ut(t){return t<=32?.2:t<=64?.28:t<=128?.36:.45}function ct(t,e,n,o,i){let a=Math.max(1,Math.round(Math.max(.1,n)*o));return Math.round(t*e*a*Ut(i))}function st(t){let e=Math.round(t);return e%2===0?e:Math.max(2,e-1)}function dt(t,e,n){let o=Math.max(2,t),a=Math.max(2,e)/o,s=Math.max(96,Math.min(o,n)),l=st(s),c=Math.max(54,st(l*a));return{width:l,height:c}}var zt="http://www.w3.org/2000/svg";function T(t,e){let n=document.createElementNS(zt,t);for(let[o,i]of Object.entries(e))n.setAttribute(o,i);return n}function j(t,e="#a3e635",n="#2dd4bf",o="0 0 20 20"){let i=T("svg",{viewBox:o,fill:"none"}),a=T("defs",{}),s=T("linearGradient",{id:t,x1:"0%",y1:"0%",x2:"100%",y2:"100%"});return s.appendChild(T("stop",{offset:"0%","stop-color":e})),s.appendChild(T("stop",{offset:"100%","stop-color":n})),a.appendChild(s),i.appendChild(a),{svg:i,strokeUrl:`url(#${t})`}}var pt="extools-custom-modal-host",$t=`
  :host {
    all: initial;
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    font-family: ${U};
    -webkit-font-smoothing: antialiased;
  }

  * {
    box-sizing: border-box;
    font-family: inherit;
    box-shadow: none !important;
  }

  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.58);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    animation: cc-fade-in 0.16s ease-out;
  }

  @keyframes cc-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .modal {
    width: 100%;
    max-width: 448px;
    max-height: 92vh;
    overflow-y: auto;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.13);
    border-radius: 18px;
    padding: 18px 20px 20px;
    animation: cc-modal-in 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .modal::-webkit-scrollbar {
    width: 6px;
  }

  .modal::-webkit-scrollbar-track {
    background: transparent;
    margin: 8px 0;
  }

  .modal::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.18);
    border-radius: 999px;
  }

  .modal::-webkit-scrollbar-thumb:hover {
    background: rgba(45, 212, 191, 0.55);
  }

  @keyframes cc-modal-in {
    from {
      opacity: 0;
      transform: translateY(8px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }

  .title-group {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .logo-badge {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(163, 230, 53, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .logo-badge svg {
    width: 15px;
    height: 15px;
    display: block;
  }

  h2 {
    margin: 0;
    font-size: 15px;
    font-weight: 650;
    letter-spacing: -0.015em;
    color: #ffffff;
  }

  .subtitle {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.58);
    margin-top: 1px;
  }

  .close-btn {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.72);
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
  }

  .close-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(163, 230, 53, 0.45);
    color: #ffffff;
  }

  .preview-card {
    display: flex;
    gap: 12px;
    align-items: center;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 11px;
    padding: 9px 10px;
    margin-bottom: 14px;
  }

  .thumb {
    width: 84px;
    height: 50px;
    border-radius: 7px;
    object-fit: cover;
    background: rgba(255, 255, 255, 0.05);
    flex-shrink: 0;
  }

  .thumb-placeholder {
    width: 84px;
    height: 50px;
    border-radius: 7px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11.5px;
    font-weight: 550;
    flex-shrink: 0;
  }

  .meta-info {
    flex: 1;
    min-width: 0;
  }

  .meta-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 5px;
  }

  .pill {
    font-size: 11px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(45, 212, 191, 0.1);
    border: 1px solid rgba(45, 212, 191, 0.25);
    color: #2dd4bf;
  }

  .section {
    margin-bottom: 13px;
  }

  .section-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
  }

  label {
    font-size: 12px;
    font-weight: 550;
    color: rgba(255, 255, 255, 0.85);
  }

  .hint {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.56);
  }

  .trim-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .input-box {
    width: 100%;
    background: rgba(0, 0, 0, 0.55);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 8px;
    padding: 7px 10px;
    color: #ffffff;
    font-size: 12.5px;
    font-variant-numeric: tabular-nums;
    outline: none;
    transition: border-color 0.15s ease;
  }

  .input-box:focus {
    border-color: #2dd4bf;
  }

  .chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .chip {
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.82);
    border-radius: 8px;
    padding: 5px 10px;
    font-size: 12px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease, transform 0.1s ease;
  }

  .chip:hover {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(255, 255, 255, 0.28);
    color: #ffffff;
  }

  .chip:active {
    transform: scale(0.97);
  }

  .chip.active {
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    border-color: transparent;
    color: #080a0c;
    font-weight: 650;
  }

  .toggle-label {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.8);
  }

  .toggle-label input[type="checkbox"] {
    appearance: none;
    -webkit-appearance: none;
    width: 28px;
    height: 16px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.18);
    position: relative;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.18s ease, border-color 0.18s ease;
  }

  .toggle-label input[type="checkbox"]::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #ffffff;
    transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), background 0.18s ease;
  }

  .toggle-label input[type="checkbox"]:checked {
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    border-color: transparent;
  }

  .toggle-label input[type="checkbox"]:checked::after {
    transform: translateX(12px);
    background: #080a0c;
  }

  .estimate-bar {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    padding: 9px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 14px 0 15px;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }

  .estimate-value {
    font-weight: 650;
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .estimate-value.capped {
    background: linear-gradient(90deg, #a3e635 0%, #2dd4bf 50%, #a855f7 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .footer {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }

  .btn-secondary {
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.88);
    padding: 8px 14px;
    border-radius: 9px;
    font-size: 12.5px;
    font-weight: 550;
    cursor: pointer;
    transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
  }

  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.28);
  }

  .btn-secondary:active {
    transform: scale(0.97);
  }

  .btn-primary {
    border: none;
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    color: #080a0c;
    padding: 8px 16px;
    border-radius: 9px;
    font-size: 12.5px;
    font-weight: 650;
    cursor: pointer;
    transition: filter 0.15s ease, transform 0.1s ease;
  }

  .btn-primary:hover {
    filter: brightness(1.06);
  }

  .btn-primary:active {
    transform: scale(0.97);
  }

  .quick-link {
    background: none;
    border: none;
    font-size: 11.5px;
    font-weight: 550;
    cursor: pointer;
    padding: 0;
    color: #2dd4bf;
  }

  .quick-link:hover {
    text-decoration: underline;
  }

  .custom-mb-wrap {
    margin-top: 8px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
`;function Wt(){let{svg:t,strokeUrl:e}=j("cc-modal-grad");return t.appendChild(T("path",{d:"M6.5 4.8L15.2 10L6.5 15.2V4.8Z",fill:e})),t}var Se=class{host=null;onKeyDownBound=null;open(e,n,o){this.close();let i=document.createElement("div");i.id=pt;let a=i.attachShadow({mode:"closed"}),s=document.createElement("style");s.textContent=$t,a.appendChild(s);let l=e.duration>0?e.duration:15,c=n.gifDefaults.maxDurationSec>0?Math.min(l,n.gifDefaults.maxDurationSec):l,r={startSec:0,endSec:Number(c.toFixed(1)),speed:1,playbackMode:"normal",fps:n.gifDefaults.fps,maxWidth:n.gifDefaults.maxWidth,maxColors:n.gifDefaults.maxColors,dither:n.gifDefaults.dither,sizeCapMode:"50",customMb:n.gifDefaults.sizeCapMb||50,filename:e.suggestedFilename||"clip.gif"},m=document.createElement("div");m.className="backdrop",m.addEventListener("click",u=>{u.target===m&&this.close()});let h=document.createElement("div");h.className="modal",h.setAttribute("role","dialog"),h.setAttribute("aria-label","Save as gif (custom)");let d=document.createElement("div");d.className="top-bar";let f=document.createElement("div");f.className="title-group";let x=document.createElement("div");x.className="logo-badge",x.appendChild(Wt());let M=document.createElement("div"),b=document.createElement("h2");b.textContent="Save as gif (custom)";let p=document.createElement("div");p.className="subtitle",p.textContent="Trim, adjust speed or loop mode, and set a file-size cap",M.appendChild(b),M.appendChild(p),f.appendChild(x),f.appendChild(M),d.appendChild(f);let v=document.createElement("button");v.type="button",v.className="close-btn",v.textContent="\xD7",v.addEventListener("click",()=>this.close()),d.appendChild(v),h.appendChild(d);let D=document.createElement("div");if(D.className="preview-card",e.previewDataUrl){let u=document.createElement("img");u.className="thumb",u.src=e.previewDataUrl,u.alt="Video preview",D.appendChild(u)}else{let u=document.createElement("div");u.className="thumb-placeholder",u.textContent="video",D.appendChild(u)}let w=document.createElement("div");w.className="meta-info";let y=document.createElement("div");y.style.fontSize="12.5px",y.style.fontWeight="550",y.style.whiteSpace="nowrap",y.style.overflow="hidden",y.style.textOverflow="ellipsis",y.textContent=e.suggestedFilename,w.appendChild(y);let O=document.createElement("div");O.className="meta-pills";let P=document.createElement("span");P.className="pill",P.textContent=`${e.width}\xD7${e.height}`,O.appendChild(P);let N=document.createElement("span");if(N.className="pill",N.textContent=e.duration>0?`${e.duration.toFixed(1)}s`:"Live stream",O.appendChild(N),e.isBlob){let u=document.createElement("span");u.className="pill",u.textContent="Stream capture",O.appendChild(u)}w.appendChild(O),D.appendChild(w),h.appendChild(D);let L=document.createElement("div");L.className="estimate-bar";let C=document.createElement("span");C.style.color="rgba(255, 255, 255, 0.62)";let I=document.createElement("span");I.className="estimate-value",L.appendChild(C),L.appendChild(I);let B=()=>{if(r.sizeCapMode==="none")return;let u=r.sizeCapMode==="custom"?Math.max(.5,r.customMb):Number(r.sizeCapMode);return Math.round(u*1024*1024)},S=()=>{let u=Math.max(.1,r.endSec-r.startSec),ke=lt(u,r.speed,r.playbackMode),Ae=r.maxWidth>0?r.maxWidth:Math.min(e.width,1280),ie=dt(e.width,e.height,Ae),X=ct(ie.width,ie.height,ke,r.fps,r.maxColors),J=B(),Te=r.playbackMode!=="normal"?` \xB7 ${r.playbackMode}`:"",ue=r.speed!==1?` \xB7 ${r.speed}\xD7`:"";C.textContent=`${ke.toFixed(1)}s \xB7 ${ie.width}\xD7${ie.height} \xB7 ${r.fps} fps${ue}${Te}`,J&&X>J?(I.className="estimate-value capped",I.textContent=`Auto-fit < ${Q(J)}`):(I.className="estimate-value",I.textContent=`~${Q(X)}`)},k=document.createElement("div");k.className="section";let R=document.createElement("div");R.className="section-head";let g=document.createElement("label");g.textContent="Trim range (seconds)",R.appendChild(g);let E=document.createElement("div");if(E.style.display="flex",E.style.gap="10px",e.currentTime>.2){let u=document.createElement("button");u.type="button",u.className="quick-link",u.textContent=`Start @ ${e.currentTime.toFixed(1)}s`,u.addEventListener("click",()=>{r.startSec=Number(e.currentTime.toFixed(1)),r.endSec<=r.startSec+.5&&(r.endSec=Number(Math.min(l,r.startSec+10).toFixed(1))),V.value=String(r.startSec),G.value=String(r.endSec),S()}),E.appendChild(u)}let _=document.createElement("button");_.type="button",_.className="quick-link",_.textContent="Full video",_.addEventListener("click",()=>{r.startSec=0,r.endSec=Number(l.toFixed(1)),V.value="0",G.value=String(r.endSec),S()}),E.appendChild(_),R.appendChild(E),k.appendChild(R);let z=document.createElement("div");z.className="trim-grid";let V=document.createElement("input");V.type="number",V.className="input-box",V.min="0",V.max=String(Math.max(.1,l-.1)),V.step="0.1",V.value=String(r.startSec),V.placeholder="Start (s)",V.addEventListener("input",()=>{r.startSec=Math.max(0,Number(V.value)||0),S()});let G=document.createElement("input");G.type="number",G.className="input-box",G.min="0.2",G.max=String(Math.max(1,l)),G.step="0.1",G.value=String(r.endSec),G.placeholder="End (s)",G.addEventListener("input",()=>{r.endSec=Math.max(r.startSec+.2,Number(G.value)||l),S()}),z.appendChild(V),z.appendChild(G),k.appendChild(z),h.appendChild(k);function ee(u,ke,Ae,ie){let X=document.createElement("div");X.className="section";let J=document.createElement("div");J.className="section-head";let Te=document.createElement("label");Te.textContent=u,J.appendChild(Te),X.appendChild(J);let ue=document.createElement("div");ue.className="chip-row";let Je=[];for(let Fe of ke){let q=document.createElement("button");q.type="button",q.className=`chip ${Fe.value===Ae?"active":""}`,q.textContent=Fe.label,q.addEventListener("click",()=>{for(let Bt of Je)Bt.classList.remove("active");q.classList.add("active"),ie(Fe.value),S()}),Je.push(q),ue.appendChild(q)}return X.appendChild(ue),h.appendChild(X),X}ee("Speed",[{label:"0.5\xD7",value:.5},{label:"1\xD7",value:1},{label:"1.5\xD7",value:1.5},{label:"2\xD7",value:2}],r.speed,u=>{r.speed=u}),ee("Playback",[{label:"Normal",value:"normal"},{label:"Reverse",value:"reverse"},{label:"Boomerang",value:"boomerang"}],r.playbackMode,u=>{r.playbackMode=u}),ee("Frame rate",[8,10,12,15,20,24].map(u=>({label:`${u} fps`,value:u})),r.fps,u=>{r.fps=u}),ee("Max width",[{label:"Original",value:0},{label:"720px",value:720},{label:"640px",value:640},{label:"480px",value:480},{label:"360px",value:360}],r.maxWidth,u=>{r.maxWidth=u});let Ot=ee("Color palette",[{label:"High (256)",value:256},{label:"Balanced (128)",value:128},{label:"Compact (64)",value:64}],r.maxColors,u=>{r.maxColors=u}),Ne=document.createElement("div");Ne.style.marginTop="8px";let Ee=document.createElement("label");Ee.className="toggle-label";let pe=document.createElement("input");pe.type="checkbox",pe.checked=r.dither,pe.addEventListener("change",()=>{r.dither=pe.checked}),Ee.appendChild(pe),Ee.appendChild(document.createTextNode("Ordered dithering (smoother gradients)")),Ne.appendChild(Ee),Ot.appendChild(Ne);let te=document.createElement("div");te.className="custom-mb-wrap",te.style.display="none";let $=document.createElement("input");$.type="number",$.className="input-box",$.min="0.5",$.max="500",$.step="0.5",$.value=String(r.customMb),$.style.width="110px",$.addEventListener("input",()=>{r.customMb=Math.max(.5,Number($.value)||50),S()});let Oe=document.createElement("span");Oe.className="hint",Oe.textContent="mb maximum file size",te.appendChild($),te.appendChild(Oe),ee("File size limit",[{label:"No limit",value:"none"},{label:"< 8 mb",value:"8"},{label:"< 10 mb",value:"10"},{label:"< 25 mb",value:"25"},{label:"< 50 mb",value:"50"},{label:"Custom",value:"custom"}],r.sizeCapMode,u=>{r.sizeCapMode=u,te.style.display=u==="custom"?"flex":"none"}).appendChild(te);let we=document.createElement("div");we.className="section";let Be=document.createElement("div");Be.className="section-head";let Xe=document.createElement("label");Xe.textContent="Output filename",Be.appendChild(Xe),we.appendChild(Be);let ne=document.createElement("input");ne.type="text",ne.className="input-box",ne.value=r.filename,ne.addEventListener("input",()=>{r.filename=ne.value.trim()||"clip.gif"}),we.appendChild(ne),h.appendChild(we),h.appendChild(L),S();let Ce=document.createElement("div");Ce.className="footer";let me=document.createElement("button");me.type="button",me.className="btn-secondary",me.textContent="Cancel",me.addEventListener("click",()=>this.close());let oe=document.createElement("button");oe.type="button",oe.className="btn-primary",oe.textContent="Convert & save gif",oe.addEventListener("click",()=>{let u={fps:r.fps,maxWidth:r.maxWidth,maxColors:r.maxColors,dither:r.dither,startTimeSec:Math.max(0,r.startSec),endTimeSec:Math.max(r.startSec+.2,r.endSec),speed:r.speed,playbackMode:r.playbackMode,maxBytes:B(),filename:r.filename.endsWith(".gif")?r.filename:`${r.filename}.gif`};this.close(),o(u)}),Ce.appendChild(me),Ce.appendChild(oe),h.appendChild(Ce),m.appendChild(h),a.appendChild(m),(document.documentElement||document.body).appendChild(i),this.host=i,oe.focus(),this.onKeyDownBound=u=>{u.key==="Escape"&&this.close()},window.addEventListener("keydown",this.onKeyDownBound,!0)}close(){this.onKeyDownBound&&(window.removeEventListener("keydown",this.onKeyDownBound,!0),this.onKeyDownBound=null),this.host&&(this.host.remove(),this.host=null);let e=document.getElementById(pt);e&&e.remove()}};var Ve="extools-image-dock-host",jt=`
  :host {
    all: initial;
    position: fixed;
    top: 18px;
    right: 18px;
    z-index: 2147483647;
    font-family: ${U};
    -webkit-font-smoothing: antialiased;
    pointer-events: none;
  }

  * {
    box-sizing: border-box;
    font-family: inherit;
    box-shadow: none !important;
  }

  .card {
    pointer-events: auto;
    width: 236px;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.13);
    border-radius: 15px;
    overflow: hidden;
    touch-action: none;
    animation: cc-dock-in 0.24s cubic-bezier(0.16, 1, 0.3, 1);
    transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.18s ease;
  }

  .card:hover {
    border-color: rgba(163, 230, 53, 0.38);
  }

  .card.swiping {
    transition: border-color 0.18s ease;
    cursor: grabbing;
    user-select: none;
  }

  .card.dragging {
    border-color: rgba(45, 212, 191, 0.72);
    transform: scale(0.97);
    opacity: 0.78;
  }

  .card.closing {
    opacity: 0;
    transform: translateX(36px) scale(0.97);
    pointer-events: none;
  }

  .card.closing-up {
    opacity: 0;
    transform: translateY(-44px) scale(0.96);
    pointer-events: none;
  }

  @keyframes cc-dock-in {
    from {
      opacity: 0;
      transform: translateY(-10px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 10px 6px;
    gap: 6px;
    cursor: grab;
    user-select: none;
  }

  .top-row:active {
    cursor: grabbing;
  }

  .title-wrap {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .title-wrap svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    display: block;
  }

  .title-text {
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: #ffffff;
    white-space: nowrap;
  }

  .count-pill {
    font-size: 10px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    padding: 1px 6px;
    border-radius: 999px;
    background: rgba(45, 212, 191, 0.12);
    border: 1px solid rgba(45, 212, 191, 0.28);
    color: #2dd4bf;
  }

  .top-actions {
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .clear-btn {
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.68);
    font-size: 10.5px;
    font-weight: 500;
    padding: 2px 7px;
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
  }

  .clear-btn:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.25);
    color: #ffffff;
  }

  .close-btn {
    width: 22px;
    height: 22px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.72);
    font-size: 14px;
    line-height: 1;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
  }

  .close-btn:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(163, 230, 53, 0.4);
    color: #ffffff;
  }

  .thumb-stage {
    position: relative;
    margin: 0 10px;
    height: 124px;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.09);
    background-color: rgba(255, 255, 255, 0.03);
    background-image:
      linear-gradient(45deg, rgba(255, 255, 255, 0.04) 25%, transparent 25%),
      linear-gradient(-45deg, rgba(255, 255, 255, 0.04) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.04) 75%),
      linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.04) 75%);
    background-size: 14px 14px;
    background-position: 0 0, 0 7px, 7px -7px, -7px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    cursor: grab;
  }

  .thumb-stage:active {
    cursor: grabbing;
  }

  .thumb-img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    display: block;
    user-select: none;
    -webkit-user-drag: element;
    transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .thumb-stage:hover .thumb-img {
    transform: scale(1.03);
  }

  .drag-hint {
    position: absolute;
    bottom: 6px;
    left: 50%;
    transform: translateX(-50%);
    padding: 2px 8px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.9);
    border: 1px solid rgba(255, 255, 255, 0.14);
    font-size: 10.5px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.9);
    pointer-events: none;
    white-space: nowrap;
    transition: opacity 0.16s ease;
  }

  .card.dragging .drag-hint {
    opacity: 0;
  }

  .meta-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 10px 8px;
    gap: 8px;
    cursor: grab;
    user-select: none;
  }

  .meta-text {
    min-width: 0;
    flex: 1;
  }

  .file-name {
    font-size: 11.5px;
    font-weight: 550;
    color: #ffffff;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .file-stats {
    font-size: 10.5px;
    color: rgba(255, 255, 255, 0.58);
    font-variant-numeric: tabular-nums;
    margin-top: 1px;
  }

  .btn-group {
    display: flex;
    gap: 5px;
    flex-shrink: 0;
  }

  .mini-btn {
    border: 1px solid rgba(255, 255, 255, 0.13);
    background: rgba(255, 255, 255, 0.05);
    color: #ffffff;
    font-size: 11px;
    font-weight: 500;
    padding: 4px 8px;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.14s ease, border-color 0.14s ease, transform 0.1s ease;
  }

  .mini-btn:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(45, 212, 191, 0.5);
  }

  .mini-btn:active {
    transform: scale(0.95);
  }

  .stack-strip {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 10px 9px;
  }

  .stack-item {
    position: relative;
    width: 38px;
    height: 32px;
    border-radius: 7px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.04);
    overflow: hidden;
    padding: 0;
    cursor: pointer;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: border-color 0.14s ease, transform 0.12s ease;
  }

  .stack-item:hover {
    border-color: rgba(255, 255, 255, 0.32);
    transform: translateY(-1px);
  }

  .stack-item.active {
    border-color: #2dd4bf;
  }

  .stack-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    user-select: none;
    -webkit-user-drag: element;
  }

  .accent-line {
    height: 2px;
    width: 100%;
    background: linear-gradient(90deg, #a3e635 0%, #2dd4bf 52%, #a855f7 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    .card,
    .thumb-img {
      animation: none !important;
      transition: none !important;
    }
  }
`;function Yt(){let{svg:t,strokeUrl:e}=j("cc-dock-grad");return t.appendChild(T("rect",{x:"2.5",y:"3.5",width:"15",height:"13",rx:"2.5",stroke:e,"stroke-width":"1.7"})),t.appendChild(T("circle",{cx:"7",cy:"7.8",r:"1.3",fill:e})),t.appendChild(T("path",{d:"M4.5 14L8.2 10.4L10.8 12.8L13.2 10.6L16 14",stroke:e,"stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round"})),t}var _e=class{constructor(e,n,o,i){this.onDownloadPng=e;this.onDismissShelf=n;this.onSelectItem=o;this.onClearAll=i;this.onPageHideBound=()=>this.cleanupLocalDom()}host=null;cardEl=null;blobUrls=[];currentSignature=null;activeShelfToken=null;itemCount=0;dismissing=!1;wheelResetTimer=null;closeTimer=null;copyBtnTimer=null;onPageHideBound;dispose(){this.cleanupLocalDom()}show(e,n){let o=e.items??[];if(o.length===0){this.cleanupLocalDom();return}let i=o.find(g=>g.shelfToken===e.activeToken)??o[0],a=`${i.shelfToken}|${o.map(g=>g.shelfToken).join(",")}`;if(this.currentSignature===a&&this.host&&document.getElementById(Ve)&&!this.dismissing){n&&this.tryCopyBlobToClipboard(re(i.pngBase64,"image/png","image/png"));return}this.cleanupLocalDom();let s=o.map(g=>{let E=re(g.pngBase64,"image/png","image/png"),_=new File([E],g.filename,{type:"image/png"}),z=URL.createObjectURL(E);return this.blobUrls.push(z),{payload:g,blob:E,file:_,blobUrl:z}}),l=Math.max(0,s.findIndex(g=>g.payload.shelfToken===i.shelfToken)),c=s[l];this.currentSignature=a,this.activeShelfToken=c.payload.shelfToken,this.itemCount=s.length,this.dismissing=!1,n&&this.tryCopyBlobToClipboard(c.blob);let r=document.createElement("div");r.id=Ve;let m=r.attachShadow({mode:"closed"}),h=document.createElement("style");h.textContent=jt,m.appendChild(h);let d=document.createElement("div");d.className="card",this.cardEl=d;let f=document.createElement("div");f.className="top-row";let x=document.createElement("div");x.className="title-wrap",x.appendChild(Yt());let M=document.createElement("span");if(M.className="title-text",M.textContent="Ready as png",x.appendChild(M),s.length>1){let g=document.createElement("span");g.className="count-pill",g.textContent=`${l+1}/${s.length}`,x.appendChild(g)}f.appendChild(x);let b=document.createElement("div");if(b.className="top-actions",s.length>1){let g=document.createElement("button");g.type="button",g.className="clear-btn",g.textContent="Clear",g.title="Dismiss all images in stack",g.addEventListener("click",()=>this.dismissAllUser()),b.appendChild(g)}let p=document.createElement("button");p.type="button",p.className="close-btn",p.textContent="\xD7",p.title=s.length>1?"Dismiss this image":"Dismiss",p.addEventListener("click",()=>this.dismissUser("right")),b.appendChild(p),f.appendChild(b),d.appendChild(f);let v=(g,E)=>{d.classList.add("dragging");let _=g.dataTransfer;if(_){_.effectAllowed="copy";try{_.items.clear(),_.items.add(E.file)}catch{}try{_.setData("DownloadURL",`image/png:${E.payload.filename}:${E.blobUrl}`)}catch{}try{_.setData("text/uri-list",E.blobUrl),_.setData("text/plain",E.payload.filename)}catch{}}},D=()=>{d.classList.remove("dragging")},w=document.createElement("div");w.className="thumb-stage",w.draggable=!0;let y=document.createElement("img");y.className="thumb-img",y.src=c.blobUrl,y.alt=c.payload.filename,y.decoding="async",y.draggable=!0,w.appendChild(y);let O=document.createElement("div");O.className="drag-hint",O.textContent="Drag out as png",w.appendChild(O),w.addEventListener("dragstart",g=>v(g,c)),w.addEventListener("dragend",D),d.appendChild(w);let P=document.createElement("div");P.className="meta-row";let N=document.createElement("div");N.className="meta-text";let L=document.createElement("div");L.className="file-name",L.textContent=c.payload.filename,L.title=c.payload.filename;let C=document.createElement("div");C.className="file-stats",C.textContent=`${c.payload.width}\xD7${c.payload.height} \xB7 ${Q(c.payload.bytes)}`,N.appendChild(L),N.appendChild(C),P.appendChild(N);let I=document.createElement("div");I.className="btn-group";let B=document.createElement("button");B.type="button",B.className="mini-btn",B.textContent="Copy",B.addEventListener("click",()=>{this.tryCopyBlobToClipboard(c.blob).then(g=>{B.isConnected&&(B.textContent=g?"Copied":"Copy",this.copyBtnTimer!==null&&window.clearTimeout(this.copyBtnTimer),this.copyBtnTimer=window.setTimeout(()=>{this.copyBtnTimer=null,B.isConnected&&(B.textContent="Copy")},1400))})});let S=document.createElement("button");S.type="button",S.className="mini-btn",S.textContent="Save",S.addEventListener("click",()=>{this.onDownloadPng(c.payload.shelfToken)}),I.appendChild(B),I.appendChild(S),P.appendChild(I),d.appendChild(P);let k=null;if(s.length>1){k=document.createElement("div"),k.className="stack-strip";for(let g of s){let E=document.createElement("button");E.type="button",E.className=`stack-item ${g.payload.shelfToken===c.payload.shelfToken?"active":""}`,E.title=`${g.payload.filename} \xB7 click to preview or drag out`,E.draggable=!0;let _=document.createElement("img");_.src=g.blobUrl,_.alt=g.payload.filename,_.draggable=!0,E.appendChild(_),E.addEventListener("click",()=>{g.payload.shelfToken!==this.activeShelfToken&&this.onSelectItem(g.payload.shelfToken)}),E.addEventListener("dragstart",z=>{z.stopPropagation(),v(z,g)}),E.addEventListener("dragend",D),k.appendChild(E)}d.appendChild(k)}let R=document.createElement("div");R.className="accent-line",d.appendChild(R),this.attachSwipeToDismiss(d,w,k),m.appendChild(d),(document.documentElement||document.body).appendChild(r),this.host=r,window.addEventListener("pagehide",this.onPageHideBound,{once:!0})}attachSwipeToDismiss(e,n,o){let i=null,a=0,s=0,l=0,c=0,r=0;e.addEventListener("pointerdown",d=>{if(d.button!==0||this.dismissing)return;let f=d.target;f&&(n.contains(f)||o&&o.contains(f)||f instanceof Element&&f.closest("button")||(i=d.pointerId,a=d.clientX,s=d.clientY,l=performance.now(),c=0,r=0,e.setPointerCapture(i),e.classList.add("swiping")))}),e.addEventListener("pointermove",d=>{if(i===null||d.pointerId!==i||this.dismissing)return;let f=d.clientX-a,x=d.clientY-s;c=f,r=x;let M=f>=0?f:f*.2,b=x<=0?x:x*.2,p=Math.min(1,Math.max(M/120,-b/90));e.style.transform=`translate3d(${M}px, ${b}px, 0)`,e.style.opacity=String(Math.max(.25,1-p*.65))});let m=d=>{if(i===null||d.pointerId!==i)return;try{e.releasePointerCapture(i)}catch{}i=null,e.classList.remove("swiping");let f=Math.max(16,performance.now()-l),x=c/f,M=r/f;c>60||c>24&&x>.42?this.dismissUser("right"):r<-50||r<-20&&M<-.42?this.dismissUser("up"):(e.style.transform="",e.style.opacity="")};e.addEventListener("pointerup",m),e.addEventListener("pointercancel",m);let h=0;e.addEventListener("wheel",d=>{if(this.dismissing||Math.abs(d.deltaX)<=Math.abs(d.deltaY)||Math.abs(d.deltaX)<2)return;d.preventDefault(),h+=Math.abs(d.deltaX);let f=Math.min(140,h*.9);if(e.style.transform=`translate3d(${f}px, 0, 0)`,e.style.opacity=String(Math.max(.25,1-f/130*.65)),this.wheelResetTimer!==null&&window.clearTimeout(this.wheelResetTimer),h>=72){h=0,this.dismissUser("right");return}this.wheelResetTimer=window.setTimeout(()=>{h=0,this.dismissing||(e.style.transform="",e.style.opacity="")},160)},{passive:!1})}hideFromRemote(e){e&&this.activeShelfToken&&e!==this.activeShelfToken||this.animateAndCleanup("right",!1)}dismissUser(e){if(this.dismissing)return;let n=this.activeShelfToken;if(this.itemCount>1&&n){this.onDismissShelf(n);return}this.animateAndCleanup(e,!0)}dismissAllUser(){if(this.dismissing)return;this.dismissing=!0,this.onClearAll();let e=this.cardEl;e?(e.style.transform="",e.style.opacity="",e.classList.add("closing"),this.closeTimer=window.setTimeout(()=>this.cleanupLocalDom(),210)):this.cleanupLocalDom()}animateAndCleanup(e,n){if(this.dismissing)return;this.dismissing=!0;let o=this.activeShelfToken;n&&o&&this.onDismissShelf(o);let i=this.cardEl;i?(i.style.transform="",i.style.opacity="",i.classList.add(e==="up"?"closing-up":"closing"),this.closeTimer=window.setTimeout(()=>{this.cleanupLocalDom()},210)):this.cleanupLocalDom()}cleanupLocalDom(){window.removeEventListener("pagehide",this.onPageHideBound),this.closeTimer!==null&&(window.clearTimeout(this.closeTimer),this.closeTimer=null),this.wheelResetTimer!==null&&(window.clearTimeout(this.wheelResetTimer),this.wheelResetTimer=null),this.copyBtnTimer!==null&&(window.clearTimeout(this.copyBtnTimer),this.copyBtnTimer=null);for(let n of this.blobUrls)try{URL.revokeObjectURL(n)}catch{}this.blobUrls=[],this.currentSignature=null,this.activeShelfToken=null,this.itemCount=0,this.cardEl=null,this.dismissing=!1,this.host&&(this.host.remove(),this.host=null);let e=document.getElementById(Ve);e&&e.remove()}async tryCopyBlobToClipboard(e){try{if(typeof navigator<"u"&&navigator.clipboard&&typeof ClipboardItem<"u")return await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),!0}catch{}return!1}};var mt="extools-quick-video-prompt-host",Kt=`
  :host {
    all: initial;
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    font-family: ${U};
    -webkit-font-smoothing: antialiased;
    pointer-events: none;
  }

  * {
    box-sizing: border-box;
    font-family: inherit;
    box-shadow: none !important;
  }

  .card {
    pointer-events: auto;
    position: fixed;
    width: 288px;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 14px;
    overflow: hidden;
    animation: extools-qv-in 0.16s cubic-bezier(0.16, 1, 0.3, 1);
    transition: opacity 0.14s ease, transform 0.14s ease;
  }

  .card.closing {
    opacity: 0;
    transform: translateY(4px) scale(0.97);
    pointer-events: none;
  }

  @keyframes extools-qv-in {
    from {
      opacity: 0;
      transform: translateY(-4px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 10px 8px 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .title-wrap {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
  }

  .title-wrap svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    display: block;
  }

  .title-text {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: #ffffff;
    white-space: nowrap;
  }

  .meta-pill {
    font-size: 10.5px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    padding: 1px 6px;
    border-radius: 999px;
    background: rgba(45, 212, 191, 0.1);
    border: 1px solid rgba(45, 212, 191, 0.25);
    color: #2dd4bf;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .close-btn {
    width: 22px;
    height: 22px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.72);
    font-size: 14px;
    line-height: 1;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
  }

  .close-btn:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(163, 230, 53, 0.4);
    color: #ffffff;
  }

  .actions {
    padding: 7px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .option-btn {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 10px;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.09);
    background: rgba(255, 255, 255, 0.04);
    color: #ffffff;
    text-align: left;
    cursor: pointer;
    transition: background 0.14s ease, border-color 0.14s ease, transform 0.1s ease;
  }

  .option-btn:hover,
  .option-btn:focus-visible {
    outline: none;
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(45, 212, 191, 0.5);
  }

  .option-btn:active {
    transform: scale(0.985);
  }

  .option-icon {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .option-icon svg {
    width: 15px;
    height: 15px;
    display: block;
  }

  .option-text {
    min-width: 0;
    flex: 1;
  }

  .option-title {
    font-size: 12.5px;
    font-weight: 600;
    color: #ffffff;
    line-height: 1.25;
  }

  .option-sub {
    margin-top: 2px;
    font-size: 11px;
    color: rgba(255, 255, 255, 0.58);
    line-height: 1.25;
  }

  .accent-line {
    height: 2px;
    width: 100%;
    background: linear-gradient(90deg, #a3e635 0%, #2dd4bf 52%, #a855f7 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
`;function ut(t){let{svg:e,strokeUrl:n}=j(`extools-qv-grad-${t}`,"#a3e635",t==="compress"?"#a855f7":"#2dd4bf");return t==="play"?e.appendChild(T("path",{d:"M6.2 4.6L15.4 10L6.2 15.4V4.6Z",fill:n})):t==="download"?(e.appendChild(T("path",{d:"M10 3.5V12.2M10 12.2L6.6 8.8M10 12.2L13.4 8.8",stroke:n,"stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"})),e.appendChild(T("path",{d:"M4 13.8V15.2C4 16 4.6 16.5 5.4 16.5H14.6C15.4 16.5 16 16 16 15.2V13.8",stroke:n,"stroke-width":"1.8","stroke-linecap":"round"}))):(e.appendChild(T("path",{d:"M4.5 5.5L8.5 9.5M8.5 9.5H5.5M8.5 9.5V6.5",stroke:n,"stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"})),e.appendChild(T("path",{d:"M15.5 14.5L11.5 10.5M11.5 10.5H14.5M11.5 10.5V13.5",stroke:n,"stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"}))),e}var De=class{host=null;cardEl=null;closeTimer=null;onOutsidePointerBound=null;onKeyDownBound=null;onDismissEventBound=null;open(e,n,o,i){this.removeImmediate();let a=Math.max(1,Math.min(500,Math.round(o.sizeCapMb||50))),s=document.createElement("div");s.id=mt;let l=s.attachShadow({mode:"closed"}),c=document.createElement("style");c.textContent=Kt,l.appendChild(c);let r=document.createElement("div");r.className="card",r.setAttribute("role","dialog"),r.setAttribute("aria-label","Download video as gif");let m=288,h=178,d=12,f=Math.max(d,Math.min(window.innerWidth-m-d,e+6)),x=Math.max(d,Math.min(window.innerHeight-h-d,n+6));r.style.left=`${Math.round(f)}px`,r.style.top=`${Math.round(x)}px`;let M=document.createElement("div");M.className="header";let b=document.createElement("div");b.className="title-wrap",b.appendChild(ut("play"));let p=document.createElement("span");if(p.className="title-text",p.textContent="Video to gif",b.appendChild(p),o.width>0&&o.height>0){let C=document.createElement("span");C.className="meta-pill";let I=o.duration>0?` \xB7 ${o.duration.toFixed(1)}s`:"";C.textContent=`${o.width}\xD7${o.height}${I}`,b.appendChild(C)}let v=document.createElement("button");v.type="button",v.className="close-btn",v.title="Close",v.setAttribute("aria-label","Close"),v.textContent="\xD7",v.addEventListener("click",()=>this.close()),M.appendChild(b),M.appendChild(v),r.appendChild(M);let D=document.createElement("div");D.className="actions";let w=C=>{this.removeImmediate(),i(C)},y=(C,I,B,S)=>{let k=document.createElement("button");k.type="button",k.className="option-btn",k.dataset.mode=C;let R=document.createElement("div");R.className="option-icon",R.appendChild(ut(I));let g=document.createElement("div");g.className="option-text";let E=document.createElement("div");E.className="option-title",E.textContent=B;let _=document.createElement("div");return _.className="option-sub",_.textContent=S,g.appendChild(E),g.appendChild(_),k.appendChild(R),k.appendChild(g),k.addEventListener("click",()=>w(C)),k},O=y("standard","download","Download as gif","Instant conversion with your default settings"),P=y("capped","compress",`Download as gif (compressed to ${a}mb)`,`Auto-optimizes size to stay under ${a}mb`);D.appendChild(O),D.appendChild(P),r.appendChild(D);let N=document.createElement("div");N.className="accent-line",r.appendChild(N),l.appendChild(r),(document.documentElement||document.body).appendChild(s),this.host=s,this.cardEl=r;let L=r.getBoundingClientRect();L.bottom>window.innerHeight-d&&(r.style.top=`${Math.max(d,Math.round(window.innerHeight-L.height-d))}px`),L.right>window.innerWidth-d&&(r.style.left=`${Math.max(d,Math.round(window.innerWidth-L.width-d))}px`),this.onOutsidePointerBound=C=>{(typeof C.composedPath=="function"?C.composedPath():[]).includes(s)||this.close()},this.onKeyDownBound=C=>{C.key==="Escape"?(C.preventDefault(),this.close()):C.key==="1"?(C.preventDefault(),w("standard")):C.key==="2"&&(C.preventDefault(),w("capped"))},this.onDismissEventBound=()=>this.close(),window.addEventListener("pointerdown",this.onOutsidePointerBound,!0),window.addEventListener("keydown",this.onKeyDownBound,!0),window.addEventListener("blur",this.onDismissEventBound),window.addEventListener("resize",this.onDismissEventBound,{passive:!0}),window.addEventListener("scroll",this.onDismissEventBound,{capture:!0,passive:!0})}close(){if(this.detachListeners(),!this.host)return;this.closeTimer!==null&&(window.clearTimeout(this.closeTimer),this.closeTimer=null);let e=this.cardEl;e?(e.classList.add("closing"),this.closeTimer=window.setTimeout(()=>this.removeImmediate(),150)):this.removeImmediate()}dispose(){this.removeImmediate()}detachListeners(){this.onOutsidePointerBound&&(window.removeEventListener("pointerdown",this.onOutsidePointerBound,!0),this.onOutsidePointerBound=null),this.onKeyDownBound&&(window.removeEventListener("keydown",this.onKeyDownBound,!0),this.onKeyDownBound=null),this.onDismissEventBound&&(window.removeEventListener("blur",this.onDismissEventBound),window.removeEventListener("resize",this.onDismissEventBound),window.removeEventListener("scroll",this.onDismissEventBound,!0),this.onDismissEventBound=null)}removeImmediate(){this.detachListeners(),this.closeTimer!==null&&(window.clearTimeout(this.closeTimer),this.closeTimer=null),this.host&&(this.host.remove(),this.host=null),this.cardEl=null;let e=document.getElementById(mt);e&&e.remove()}};var fe="extools-toast-host",Xt=`
  :host {
    all: initial;
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 2147483647;
    font-family: ${U};
    pointer-events: none;
    -webkit-font-smoothing: antialiased;
  }

  * {
    box-sizing: border-box;
    font-family: inherit;
    box-shadow: none !important;
  }

  .stack {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: flex-end;
  }

  .toast {
    pointer-events: auto;
    width: 328px;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 13px;
    padding: 12px 14px;
    animation: cc-toast-in 0.24s cubic-bezier(0.16, 1, 0.3, 1);
    transition: opacity 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
  }

  .toast.closing {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }

  @keyframes cc-toast-in {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .header {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .icon-wrap {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .icon-wrap svg {
    width: 15px;
    height: 15px;
    display: block;
  }

  .spinner-svg {
    animation: cc-spin 0.9s linear infinite;
  }

  @keyframes cc-spin {
    to { transform: rotate(360deg); }
  }

  .check-path {
    stroke-dasharray: 24;
    stroke-dashoffset: 24;
    animation: cc-draw-check 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  @keyframes cc-draw-check {
    to { stroke-dashoffset: 0; }
  }

  .title-wrap {
    flex: 1;
    min-width: 0;
  }

  .brand {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: rgba(255, 255, 255, 0.72);
    margin-bottom: 1px;
  }

  .label {
    font-size: 13px;
    font-weight: 550;
    color: #ffffff;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .action-btn {
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.05);
    color: rgba(255, 255, 255, 0.85);
    font-size: 11.5px;
    font-weight: 500;
    padding: 4px 9px;
    border-radius: 7px;
    cursor: pointer;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.12s ease;
    flex-shrink: 0;
  }

  .action-btn:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(163, 230, 53, 0.45);
    color: #ffffff;
  }

  .action-btn:active {
    transform: scale(0.96);
  }

  .detail {
    margin-top: 7px;
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.62);
    line-height: 1.35;
    word-break: break-word;
    font-variant-numeric: tabular-nums;
  }

  .detail.error-text {
    color: #fca5a5;
  }

  .progress-row {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 9px;
  }

  .track {
    flex: 1;
    height: 5px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.12);
    overflow: hidden;
  }

  .fill {
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, #a3e635 0%, #2dd4bf 50%, #a855f7 100%);
    background-size: 180% 100%;
    transition: width 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    animation: cc-bar-flow 2.2s linear infinite;
  }

  .fill.done {
    animation: none;
    background-size: 100% 100%;
  }

  @keyframes cc-bar-flow {
    0% { background-position: 0% 50%; }
    100% { background-position: 180% 50%; }
  }

  .pct {
    font-size: 11.5px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    min-width: 32px;
    text-align: right;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
`;function Jt(t){let{svg:e,strokeUrl:n}=j(`cc-tg-${t}`,t==="error"?"#f87171":"#a3e635",t==="error"?"#fb7185":"#2dd4bf");return t==="spinner"?(e.setAttribute("class","spinner-svg"),e.appendChild(T("circle",{cx:"10",cy:"10",r:"7",stroke:"rgba(255,255,255,0.16)","stroke-width":"2"})),e.appendChild(T("path",{d:"M10 3a7 7 0 0 1 7 7",stroke:n,"stroke-width":"2.2","stroke-linecap":"round"}))):t==="done"?e.appendChild(T("path",{class:"check-path",d:"M4.5 10.5L8.2 14.2L15.5 6.5",stroke:n,"stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round"})):t==="error"?e.appendChild(T("path",{d:"M10 5.5v5.5M10 14.2v.4",stroke:n,"stroke-width":"2.2","stroke-linecap":"round"})):e.appendChild(T("path",{d:"M6.5 6.5l7 7M13.5 6.5l-7 7",stroke:"rgba(255,255,255,0.65)","stroke-width":"2","stroke-linecap":"round"})),e}var Ie=class{constructor(e){this.onCancelJob=e}shadowRoot=null;stackEl=null;toastEls=new Map;dismissTimers=new Map;removeTimers=new Map;ensureHost(){if(this.stackEl&&document.getElementById(fe))return this.stackEl;let e=document.getElementById(fe);e&&e.remove();let n=document.createElement("div");n.id=fe;let o=n.attachShadow({mode:"closed"}),i=document.createElement("style");i.textContent=Xt,o.appendChild(i);let a=document.createElement("div");return a.className="stack",o.appendChild(a),(document.documentElement||document.body).appendChild(n),this.shadowRoot=o,this.stackEl=a,a}update(e){let n=this.ensureHost(),o=this.toastEls.get(e.jobId);o||(o=document.createElement("div"),o.className="toast",o.dataset.jobId=e.jobId,n.appendChild(o),this.toastEls.set(e.jobId,o));let i=this.dismissTimers.get(e.jobId);i!==void 0&&(window.clearTimeout(i),this.dismissTimers.delete(e.jobId));let a=e.phase==="done",s=e.phase==="error",l=e.phase==="cancelled",c=a||s||l;o.classList.remove("closing"),o.textContent="";let r=document.createElement("div");r.className="header";let m=document.createElement("div");if(m.className="icon-wrap",e.accentColor&&/^#[0-9a-f]{6}$/i.test(e.accentColor)){let p=document.createElement("div");p.style.width="14px",p.style.height="14px",p.style.borderRadius="4px",p.style.background=e.accentColor,p.style.border="1px solid rgba(255,255,255,0.35)",m.appendChild(p)}else m.appendChild(Jt(a?"done":s?"error":l?"cancelled":"spinner"));r.appendChild(m);let h=document.createElement("div");h.className="title-wrap";let d=document.createElement("div");d.className="brand",d.textContent=`exTools \xB7 ${e.category||"gif"}`,h.appendChild(d);let f=document.createElement("div");f.className="label",f.textContent=e.label,f.title=e.label,h.appendChild(f),r.appendChild(h);let x=document.createElement("button");x.type="button",x.className="action-btn",c?(x.textContent="Close",x.addEventListener("click",()=>this.dismiss(e.jobId))):(x.textContent="Cancel",x.addEventListener("click",()=>this.onCancelJob(e.jobId))),r.appendChild(x),o.appendChild(r);let M=e.error||e.detail;if(M){let p=document.createElement("div");p.className=`detail ${s?"error-text":""}`,p.textContent=M,o.appendChild(p)}let b=a&&e.category&&(e.category==="link"||e.category==="color"||e.category==="frame");if(!s&&!l&&!b){let p=document.createElement("div");p.className="progress-row";let v=document.createElement("div");v.className="track";let D=document.createElement("div");D.className=`fill ${a?"done":""}`;let w=Math.max(0,Math.min(100,Math.round(e.percent)));D.style.width=`${w}%`,v.appendChild(D);let y=document.createElement("div");y.className="pct",y.textContent=`${w}%`,p.appendChild(v),p.appendChild(y),o.appendChild(p)}if(c){let p=s?8500:a?5e3:2200,v=window.setTimeout(()=>this.dismiss(e.jobId),p);this.dismissTimers.set(e.jobId,v)}}dismiss(e){let n=this.dismissTimers.get(e);n!==void 0&&(window.clearTimeout(n),this.dismissTimers.delete(e));let o=this.removeTimers.get(e);o!==void 0&&(window.clearTimeout(o),this.removeTimers.delete(e));let i=this.toastEls.get(e);if(i){i.classList.add("closing");let a=window.setTimeout(()=>{if(this.removeTimers.delete(e),i.remove(),this.toastEls.delete(e),this.toastEls.size===0&&this.shadowRoot){let s=document.getElementById(fe);s&&s.remove(),this.shadowRoot=null,this.stackEl=null}},190);this.removeTimers.set(e,a)}}dismissAll(){for(let n of this.dismissTimers.values())window.clearTimeout(n);this.dismissTimers.clear();for(let n of this.removeTimers.values())window.clearTimeout(n);this.removeTimers.clear(),this.toastEls.clear();let e=document.getElementById(fe);e&&e.remove(),this.shadowRoot=null,this.stackEl=null}};var Ge="extools-video-drop-host",Zt=/\.(mp4|webm|mov|m4v|ogv|ogg|mkv|avi)$/i,en=/\.(png|jpe?g|webp|avif|gif|bmp|svg)$/i,tn=`
  :host {
    all: initial;
    position: fixed;
    left: 50%;
    bottom: 26px;
    transform: translateX(-50%);
    z-index: 2147483647;
    font-family: ${U};
    -webkit-font-smoothing: antialiased;
    pointer-events: none;
  }

  * {
    box-sizing: border-box;
    font-family: inherit;
    box-shadow: none !important;
  }

  .tray {
    pointer-events: auto;
    display: flex;
    align-items: stretch;
    gap: 10px;
    animation: cc-drop-in 0.22s cubic-bezier(0.16, 1, 0.3, 1);
    transition: opacity 0.18s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .tray.closing {
    opacity: 0;
    transform: translateY(10px) scale(0.97);
    pointer-events: none;
  }

  .zone {
    pointer-events: auto;
    min-width: 240px;
    max-width: 316px;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    color: #ffffff;
    border: 1.5px dashed rgba(255, 255, 255, 0.24);
    border-radius: 15px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s ease;
  }

  .zone.single {
    width: 320px;
  }

  .zone.over {
    border-style: solid;
    border-color: #2dd4bf;
    transform: scale(1.03);
  }

  .zone.over.compress {
    border-color: #a855f7;
  }

  @keyframes cc-drop-in {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .inner {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 13px 15px;
  }

  .icon-box {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: border-color 0.16s ease, transform 0.18s ease;
  }

  .zone.over .icon-box {
    border-color: rgba(163, 230, 53, 0.55);
    transform: scale(1.06);
  }

  .icon-box svg {
    width: 17px;
    height: 17px;
    display: block;
  }

  .text-col {
    flex: 1;
    min-width: 0;
  }

  .title {
    font-size: 12.5px;
    font-weight: 600;
    color: #ffffff;
    letter-spacing: -0.01em;
    white-space: nowrap;
  }

  .subtitle {
    margin-top: 2px;
    font-size: 11px;
    color: rgba(255, 255, 255, 0.62);
    white-space: nowrap;
  }

  .accent-line {
    height: 2px;
    width: 100%;
    background: linear-gradient(90deg, #a3e635 0%, #2dd4bf 52%, #a855f7 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    .tray,
    .zone,
    .icon-box {
      animation: none !important;
      transition: none !important;
    }
  }
`;function nn(t){let{svg:e,strokeUrl:n}=j(`cc-drop-grad-${t}`,"#a3e635",t==="compress"?"#a855f7":"#2dd4bf");return t==="compress"?(e.appendChild(T("path",{d:"M4.5 5.5L8.5 9.5M8.5 9.5H5.5M8.5 9.5V6.5",stroke:n,"stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"})),e.appendChild(T("path",{d:"M15.5 14.5L11.5 10.5M11.5 10.5H14.5M11.5 10.5V13.5",stroke:n,"stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"}))):(e.appendChild(T("path",{d:"M10 3.5V12.2M10 12.2L6.6 8.8M10 12.2L13.4 8.8",stroke:n,"stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"})),e.appendChild(T("path",{d:"M4 13.8V15.2C4 16 4.6 16.5 5.4 16.5H14.6C15.4 16.5 16 16 16 15.2V13.8",stroke:n,"stroke-width":"1.8","stroke-linecap":"round"}))),e}function Ue(t,e=!1){if(e)return null;let n=t.dataTransfer;if(!n||!(n.types&&Array.from(n.types).includes("Files")))return null;let i=n.items;if(i&&i.length>0){let a=!1,s=!1,l=!1,c=!1;for(let r=0;r<i.length;r++){let m=i[r];m.kind==="file"&&(a=!0,m.type.startsWith("video/")?s=!0:m.type.startsWith("image/")?l=!0:m.type||(c=!0))}if(a)return s&&!l?"video":l&&!s?"image":s||l||c?"unknown":null}return"unknown"}function on(t){let e=t.dataTransfer?.files;if(!e||e.length===0)return null;for(let n=0;n<e.length;n++){let o=e[n];if(o.size>0&&o.size<=314572800&&(o.type.startsWith("video/")||Zt.test(o.name)))return o}return null}function rn(t){let e=t.dataTransfer?.files;if(!e||e.length===0)return null;for(let n=0;n<e.length;n++){let o=e[n];if(o.size>0&&o.size<=52428800&&(o.type.startsWith("image/")||en.test(o.name)))return o}return null}var Le=class{constructor(e,n,o){this.onVideoDropped=e;this.onImageDropped=n;this.onUnsupportedFile=o}host=null;trayEl=null;activeKind=null;imageCompressCapMb=10;watchdogTimer=null;hideAnimTimer=null;closing=!1;setImageCompressCapMb(e){Number.isFinite(e)&&e>=1&&e<=50&&(this.imageCompressCapMb=Math.round(e))}show(e="video"){if(this.resetWatchdog(),this.host&&document.getElementById(Ge)&&!this.closing&&this.activeKind===e)return;this.removeImmediate();let n=document.createElement("div");n.id=Ge;let o=n.attachShadow({mode:"closed"}),i=document.createElement("style");i.textContent=tn,o.appendChild(i);let a=document.createElement("div");a.className="tray";let s=c=>{let r=document.createElement("div");r.className=`zone${c.single?" single":""}${c.compressStyle?" compress":""}`;let m=document.createElement("div");m.className="inner";let h=document.createElement("div");h.className="icon-box",h.appendChild(nn(c.icon)),m.appendChild(h);let d=document.createElement("div");d.className="text-col";let f=document.createElement("div");f.className="title",f.textContent=c.idleTitle;let x=document.createElement("div");x.className="subtitle",x.textContent=c.subtitle,d.appendChild(f),d.appendChild(x),m.appendChild(d),r.appendChild(m);let M=document.createElement("div");M.className="accent-line",r.appendChild(M);let b=0;return r.addEventListener("dragenter",p=>{p.preventDefault(),p.stopPropagation(),b++,r.classList.add("over"),f.textContent=c.hoverTitle,this.resetWatchdog()}),r.addEventListener("dragover",p=>{p.preventDefault(),p.stopPropagation(),p.dataTransfer&&(p.dataTransfer.dropEffect="copy"),r.classList.add("over"),this.resetWatchdog()}),r.addEventListener("dragleave",p=>{p.stopPropagation(),b=Math.max(0,b-1),b===0&&(r.classList.remove("over"),f.textContent=c.idleTitle)}),r.addEventListener("drop",p=>{p.preventDefault(),p.stopPropagation(),b=0;let v=on(p),D=v?null:rn(p),w=p.dataTransfer?.files?.[0];this.hide(),v?this.onVideoDropped(v):D?this.onImageDropped(D,c.imageMode):w&&this.onUnsupportedFile&&this.onUnsupportedFile(w.name||"file")}),r},l=this.imageCompressCapMb;e==="video"?a.appendChild(s({icon:"arrow",idleTitle:"Drop video to convert to gif",hoverTitle:"Release to convert to gif",subtitle:"mp4, mov, webm \xB7 original size \xB7 under 50mb",single:!0,imageMode:"png"})):e==="image"?(a.appendChild(s({icon:"arrow",idleTitle:"Convert to png",hoverTitle:"Release for lossless png",subtitle:"Save png & add to top-right dock",imageMode:"png"})),a.appendChild(s({icon:"compress",idleTitle:`Compress under ${l}mb`,hoverTitle:`Release to fit under ${l}mb`,subtitle:"Auto-shrink & download locally",compressStyle:!0,imageMode:"compress"}))):(a.appendChild(s({icon:"arrow",idleTitle:"Drop video or image",hoverTitle:"Release to convert",subtitle:"Video \u2192 gif (<50mb) \xB7 Image \u2192 png",imageMode:"png"})),a.appendChild(s({icon:"compress",idleTitle:`Compress image (<${l}mb)`,hoverTitle:`Release to fit under ${l}mb`,subtitle:"Auto-shrink large images locally",compressStyle:!0,imageMode:"compress"}))),o.appendChild(a),(document.documentElement||document.body).appendChild(n),this.host=n,this.trayEl=a,this.activeKind=e,this.closing=!1}hide(){if(this.clearWatchdog(),!this.host||this.closing)return;this.closing=!0;let e=this.trayEl;e?(e.classList.add("closing"),this.hideAnimTimer=window.setTimeout(()=>this.removeImmediate(),190)):this.removeImmediate()}resetWatchdog(){this.clearWatchdog(),this.watchdogTimer=window.setTimeout(()=>{this.hide()},450)}clearWatchdog(){this.watchdogTimer!==null&&(window.clearTimeout(this.watchdogTimer),this.watchdogTimer=null)}removeImmediate(){this.clearWatchdog(),this.hideAnimTimer!==null&&(window.clearTimeout(this.hideAnimTimer),this.hideAnimTimer=null),this.closing=!1,this.trayEl=null,this.activeKind=null,this.host&&(this.host.remove(),this.host=null);let e=document.getElementById(Ge);e&&e.remove()}};var ge=new Map;function $e(t,e,n){if(n instanceof HTMLVideoElement)return{video:n,isOverlayHit:!1};if(n instanceof Element){let l=n.closest("video");if(l instanceof HTMLVideoElement)return{video:l,isOverlayHit:!1}}let o=document.elementsFromPoint(t,e);for(let l of o)if(l instanceof HTMLVideoElement)return{video:l,isOverlayHit:!0};let i=Array.from(document.querySelectorAll("video")),a=null,s=1/0;for(let l of i){let c=l.getBoundingClientRect();if(!(c.width<20||c.height<20)&&t>=c.left&&t<=c.right&&e>=c.top&&e<=c.bottom){let r=c.width*c.height;r<s&&(s=r,a=l)}}return{video:a,isOverlayHit:a!==null}}function ze(t){if(!(t instanceof HTMLImageElement)||!(t.currentSrc||t.src))return!1;let n=t.getBoundingClientRect();return n.width>=16&&n.height>=16}function We(t,e,n){if(ze(n))return n;if(n instanceof Element){let i=n.closest("picture")?.querySelector("img")??null;if(ze(i))return i}let o=document.elementsFromPoint(t,e);for(let i of o)if(ze(i))return i;return null}function je(t,e){if(t){if(t.currentSrc)return t.currentSrc;if(t.src)return t.src;let n=t.querySelector("source[src]");if(n){let o=n.getAttribute("src");if(o)try{return new URL(o,document.baseURI).href}catch{return o}}}return e}function sn(t){if(t.readyState<2||t.videoWidth===0||t.videoHeight===0)return;let e=document.createElement("canvas");try{let o=Math.min(1,320/t.videoWidth),i=Math.max(2,Math.round(t.videoWidth*o)),a=Math.max(2,Math.round(t.videoHeight*o));e.width=i,e.height=a;let s=e.getContext("2d");return s?(s.drawImage(t,0,0,i,a),e.toDataURL("image/jpeg",.78)):void 0}catch{return}finally{e.width=0,e.height=0}}function ft(t,e){let n=je(t,e),o=window.location.href;if(!t)return{found:!!n,srcUrl:n,pageUrl:o,duration:0,width:640,height:360,currentTime:0,isBlob:!!n?.startsWith("blob:"),suggestedFilename:He(n,o)};let i=Number.isFinite(t.duration)&&t.duration>0?t.duration:0;return{found:!0,srcUrl:n,pageUrl:o,duration:i,width:t.videoWidth||Math.round(t.clientWidth)||640,height:t.videoHeight||Math.round(t.clientHeight)||360,currentTime:Number.isFinite(t.currentTime)?t.currentTime:0,isBlob:!!n?.startsWith("blob:"),posterUrl:t.poster||void 0,suggestedFilename:He(n,o),previewDataUrl:sn(t)}}async function gt(t,e){let n=je(t,e),o=window.location.href,i=t&&Number.isFinite(t.currentTime)?Math.max(0,t.currentTime):0,a=se(n,o).replace(/\.png$/i,`_frame_${Math.round(i*10)}ds.png`);if(!t||t.readyState<2||t.videoWidth===0||t.videoHeight===0)return{ok:!1,srcUrl:n,currentTime:i,suggestedFilename:a,tainted:!!n,error:"Video frame is not ready yet."};let s=document.createElement("canvas");try{let c=t.videoWidth,r=t.videoHeight,m=Math.min(1,4096/Math.max(c,r)),h=Math.max(1,Math.round(c*m)),d=Math.max(1,Math.round(r*m));s.width=h,s.height=d;let f=s.getContext("2d");if(!f)return{ok:!1,srcUrl:n,currentTime:i,suggestedFilename:a,error:"Canvas unavailable"};f.drawImage(t,0,0,h,d);let x=await new Promise(b=>s.toBlob(p=>b(p),"image/png"));return x?{ok:!0,pngBase64:await W(x),width:h,height:d,srcUrl:n,currentTime:i,suggestedFilename:a}:{ok:!1,srcUrl:n,currentTime:i,suggestedFilename:a,tainted:!0,error:"Could not read frame pixels."}}catch{return{ok:!1,srcUrl:n,currentTime:i,suggestedFilename:a,tainted:!0,error:"Video canvas is cross-origin protected."}}finally{s.width=0,s.height=0}}function ln(){let t=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];for(let e of t)if(typeof MediaRecorder<"u"&&MediaRecorder.isTypeSupported(e))return e;return""}function ht(t){let e=ge.get(t);e&&(e(),ge.delete(t))}async function bt(t,e,n,o){let i=je(e,o);if(!!i&&(i.startsWith("blob:")||et(i,window.location.href))&&i)try{let y=await fetch(i,{credentials:i.startsWith("blob:")?"omit":"same-origin"}),O=y.headers.get("content-type");if(y.ok&&tt(O)){let P=await y.blob(),N=Math.floor(73400320*3/4);if(P.size>0&&P.size<=N){let L=await W(P);return{ok:!0,mimeType:P.type||"video/mp4",base64Data:L}}}}catch{}if(!e)return{ok:!1,error:"Could not locate the video element on this page."};let s=e.captureStream||e.mozCaptureStream;if(typeof s!="function"||typeof MediaRecorder>"u")return{ok:!1,error:"This browser or video stream does not allow in-page stream capture."};let l=e.currentTime,c=e.paused,r=e.muted,m=e.loop,h=Number.isFinite(e.duration)&&e.duration>0?e.duration:10,d=Math.max(0,Math.min(h-.1,n.startTimeSec||0)),f=n.endTimeSec&&n.endTimeSec>d?Math.min(h,n.endTimeSec):Math.min(h,d+30),x=Math.max(300,Math.round((f-d)*1e3)),M=!1,b=null,p=null,v=null,D=()=>{if(v){for(let y of v.getTracks())try{y.stop()}catch{}v=null}},w=()=>{if(p!==null&&(window.clearTimeout(p),p=null),b&&b.state!=="inactive")try{b.stop()}catch{}D(),e.loop=m,e.muted=r;try{e.currentTime=l}catch{}c?e.pause():e.play().catch(()=>{})};try{e.loop=!1,e.muted=!0,e.currentTime=d,await new Promise(S=>{let k=!1,R=()=>{k||(k=!0,window.clearTimeout(g),e.removeEventListener("seeked",R),S())},g=window.setTimeout(R,800);e.addEventListener("seeked",R,{once:!0})});let y=s.call(e);v=y;let O=y.getVideoTracks();if(O.length===0)return w(),{ok:!1,error:"Video stream has no capturable video track (possibly protected)."};let P=new MediaStream(O),N=ln();b=N?new MediaRecorder(P,{mimeType:N,videoBitsPerSecond:4e6}):new MediaRecorder(P);let L=[];b.ondataavailable=S=>{S.data&&S.data.size>0&&L.push(S.data)};let C=new Promise((S,k)=>{if(!b){k(new Error("Recorder unavailable"));return}b.onstop=()=>{if(M){k(new Error("Capture cancelled"));return}S(new Blob(L,{type:N||"video/webm"}))},b.onerror=()=>k(new Error("MediaRecorder failed while capturing video"))});ge.set(t,()=>{M=!0,w()}),b.start(250),await e.play(),await new Promise(S=>{let k=!1,R=()=>{k||(k=!0,p!==null&&(window.clearTimeout(p),p=null),e.removeEventListener("ended",R),b&&b.state!=="inactive"&&b.stop(),S())};e.addEventListener("ended",R,{once:!0}),p=window.setTimeout(R,x+120)});let I=await C;if(ge.delete(t),w(),I.size===0)return{ok:!1,error:"Captured video stream was empty (possibly protected)."};let B=await W(I);return{ok:!0,mimeType:I.type||"video/webm",base64Data:B}}catch(y){return ge.delete(t),w(),{ok:!1,error:y instanceof Error?y.message:"Unable to capture video from this page (may be protected)."}}}var be=null,xt=null,A=!1,ce=!0,xe=!0,Ke=50,Pe=!1,Re=null;function Ye(){let t=be?.deref()??null;return t&&!t.isConnected?(be=null,null):t}var yt=3*1024*1024;function de(){if(A)return!1;try{return!!(typeof chrome<"u"&&chrome.runtime&&chrome.runtime.id)}catch{return!1}}function Z(){A||(A=!0,be=null,document.removeEventListener("mousedown",It,!0),document.removeEventListener("contextmenu",Lt,!0),document.removeEventListener("copy",Rt,!0),document.removeEventListener("visibilitychange",Nt),window.removeEventListener("dragstart",Tt,!0),window.removeEventListener("dragenter",Mt,!0),window.removeEventListener("dragover",St,!0),window.removeEventListener("dragleave",_t,!0),window.removeEventListener("drop",le,!1),window.removeEventListener("dragend",le,!0),window.removeEventListener("blur",le),Re&&(Re(),Re=null),Y.hide(),ye.dispose(),kt.closePrompt(),Ct.close(),K.dismissAll(),ve.dispose())}function he(t){if(!de())return Z(),Promise.resolve(null);try{return chrome.runtime.sendMessage(t).then(e=>e,()=>(de()||Z(),null))}catch{return Z(),Promise.resolve(null)}}function H(t){he(t)}async function wt(t){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}try{let e=document.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",(document.body||document.documentElement).appendChild(e),e.select();let n=document.execCommand("copy");return e.remove(),n}catch{return!1}}async function vt(t){try{if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof ClipboardItem<"u")return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),!0}catch{}return!1}var K=new Ie(t=>{H({type:"CANCEL_JOB",jobId:t})}),Ct=new Se,ye=new De,kt=new Me((t,e)=>{wt(t),H({type:"COLOR_PICKED",hex:t,rgb:e}),K.update({jobId:`color_${Date.now().toString(36)}`,category:"color",accentColor:t,phase:"done",percent:100,label:`Copied ${t}`,detail:e||"Copied hex color to clipboard"})},t=>{K.update({jobId:`color_err_${Date.now().toString(36)}`,category:"color",phase:"error",percent:0,label:"Color picker unavailable",error:t})}),ve=new _e(t=>{H({type:"DOWNLOAD_SHELF_PNG",shelfToken:t})},t=>{H({type:"DISMISS_IMAGE_SHELF",shelfToken:t})},t=>{H({type:"SELECT_SHELF_ITEM",shelfToken:t})},()=>{H({type:"CLEAR_ALL_IMAGE_SHELF"})});async function cn(t){if(!de()){Z();return}let e;try{e=chrome.runtime.connect({name:Qe})}catch{Z();return}let n=!1;e.onDisconnect.addListener(()=>{n=!0});let o=i=>{n||e.postMessage(i)};try{o({type:"DROP_VIDEO_START",filename:t.name||"dropped_video.mp4",mimeType:t.type||"video/mp4",totalBytes:t.size});for(let i=0;i<t.size;i+=yt){if(n||A)return;let a=t.slice(i,Math.min(t.size,i+yt)),s=await W(a);o({type:"DROP_VIDEO_CHUNK",base64Chunk:s})}!n&&!A&&o({type:"DROP_VIDEO_END"})}catch{try{e.disconnect()}catch{}}}async function dn(t,e){if(!de()){Z();return}try{let n=await W(t);H({type:"DROP_IMAGE_BASE64",mode:e,mimeType:t.type||"image/png",base64Data:n,filename:t.name||"dropped_image.png"})}catch{K.update({jobId:`drop_img_err_${Date.now().toString(36)}`,category:"image",phase:"error",percent:0,label:"Could not read image",error:`Failed to read ${t.name||"dropped image"}.`})}}var Y=new Le(t=>{cn(t)},(t,e)=>{dn(t,e)},t=>{K.update({jobId:`drop_err_${Date.now().toString(36)}`,category:"media",phase:"error",percent:0,label:"Unsupported file dropped",error:`${t} is not a supported video or image.`})});function Tt(){Pe=!0,Y.hide()}function Mt(t){if(!t.isTrusted||A||!ce)return;let e=Ue(t,Pe);e&&Y.show(e)}function St(t){if(!t.isTrusted||A||!ce)return;let e=Ue(t,Pe);e&&Y.show(e)}function _t(t){A||t.relatedTarget===null&&t.clientX<=0&&t.clientY<=0&&Y.hide()}function le(){Pe=!1,Y.hide()}function Dt(t){let{video:e,isOverlayHit:n}=$e(t.clientX,t.clientY,t.target);be=e?new WeakRef(e):null,xt!==n&&(xt=n,H({type:"CONTEXT_TARGET_HINT",hasOverlayVideo:n}))}function It(t){!t.isTrusted||A||t.button===2&&Dt(t)}async function Et(t,e){if(e.startsWith("data:image/")){let o=e.indexOf(",");if(o>0)return{mimeType:e.slice(5,o).split(";")[0]||"image/png",base64Data:e.slice(o+1)}}if(e.startsWith("blob:"))try{let o=await fetch(e);if(o.ok){let i=await o.blob();if(i.size>0){let a=await W(i);return{mimeType:i.type||"image/png",base64Data:a}}}}catch{}let n=document.createElement("canvas");try{let o=t.naturalWidth||Math.round(t.clientWidth),i=t.naturalHeight||Math.round(t.clientHeight);if(o>0&&i>0){let a=Math.min(1,4096/Math.max(o,i)),s=Math.max(1,Math.round(o*a)),l=Math.max(1,Math.round(i*a));n.width=s,n.height=l;let c=n.getContext("2d");if(c){c.drawImage(t,0,0,s,l);let r=await new Promise(m=>n.toBlob(m,"image/png"));if(r&&r.size>0)return{mimeType:"image/png",base64Data:await W(r)}}}}catch{}finally{n.width=0,n.height=0}return null}function pn(t){let e=t.currentSrc||t.src;if(!e)return;let n=se(e,window.location.href),o=`qcopy_${Date.now().toString(36)}`,i=(async()=>{if(e.startsWith("data:image/")||e.startsWith("blob:")){let c=await Et(t,e);return c?await he({type:"QUICK_COPY_IMAGE",mimeType:c.mimeType,base64Data:c.base64Data,suggestedFilename:n}):{ok:!1,error:"Could not read image data."}}if(/^https?:\/\//i.test(e))return await he({type:"QUICK_COPY_IMAGE",imageUrl:e,suggestedFilename:n});let l=await Et(t,e);return l?await he({type:"QUICK_COPY_IMAGE",mimeType:l.mimeType,base64Data:l.base64Data,suggestedFilename:n}):{ok:!1,error:"Unsupported image source."}})(),a=i.then(l=>{if(!l||!l.ok||!l.pngBase64)throw new Error(l?.error||"Could not decode image.");return re(l.pngBase64,"image/png","image/png")});a.catch(()=>{});let s=vt(a);Promise.all([i,s]).then(async([l,c])=>{if(A)return;if(!l||!l.ok||!l.pngBase64){K.update({jobId:o,category:"image",phase:"error",percent:0,label:"Could not copy image",error:l?.error||"Image could not be copied."});return}let r=c;r||(r=await vt(re(l.pngBase64,"image/png","image/png")));let m=l.width&&l.height?`${l.width}\xD7${l.height}`:"",h=l.bytes?Q(l.bytes):"",d=[l.filename||n,m,h].filter(Boolean);K.update({jobId:o,category:"image",phase:r?"done":"error",percent:r?100:0,label:r?"Copied image to clipboard":"Clipboard write blocked",detail:r?d.join(" \xB7 "):void 0,error:r?void 0:"Click Copy on the top-right dock to copy this png."})})}function Lt(t){if(!t.isTrusted||A||(Dt(t),!xe||!t.ctrlKey||t.altKey||t.metaKey||t.button!==2))return;ye.close();let e=null,n=null;if(t.target instanceof HTMLVideoElement?e=t.target:t.target instanceof HTMLImageElement&&(n=We(t.clientX,t.clientY,t.target)),!e&&!n){let o=$e(t.clientX,t.clientY,t.target);o.video?e=o.video:n=We(t.clientX,t.clientY,t.target)}if(e){t.preventDefault(),t.stopPropagation(),be=new WeakRef(e);let o=Number.isFinite(e.duration)&&e.duration>0?e.duration:0;ye.open(t.clientX,t.clientY,{width:e.videoWidth||Math.round(e.clientWidth)||0,height:e.videoHeight||Math.round(e.clientHeight)||0,duration:o,sizeCapMb:Ke},i=>{H({type:"QUICK_VIDEO_ACTION",mode:i})});return}n&&(t.preventDefault(),t.stopPropagation(),pn(n))}function mn(){if(document.contentType?.startsWith("image/")&&document.body?.children.length===1&&document.body.firstElementChild instanceof HTMLImageElement)return document.body.firstElementChild;let t=window.getSelection();if(!t||t.rangeCount===0||t.isCollapsed||t.toString().trim().length>0)return null;try{let e=t.getRangeAt(0).cloneContents();if((e.textContent||"").trim().length>0)return null;let n=e.querySelectorAll("img");if(n.length!==1)return null;let o=n[0];if(o instanceof HTMLImageElement&&(o.currentSrc||o.src))return o}catch{}return null}function Rt(t){if(!t.isTrusted||A)return;let e=t.clipboardData?.items;if(e)for(let i=0;i<e.length;i++){let a=e[i];if(a.type.startsWith("image/")){let s=a.getAsFile();if(s&&s.size>0){W(s).then(l=>{H({type:"IMAGE_COPIED_BASE64",mimeType:s.type||"image/png",base64Data:l,suggestedFilename:s.name||void 0})}).catch(()=>{});return}}}let n=document.activeElement;if(n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement)return;let o=(n instanceof HTMLImageElement?n:null)||mn();if(o){let i=o.currentSrc||o.src;if(i)if(i.startsWith("data:image/")){let a=i.indexOf(",");if(a>0){let s=i.slice(5,a).split(";")[0]||"image/png";H({type:"IMAGE_COPIED_BASE64",mimeType:s,base64Data:i.slice(a+1),suggestedFilename:se(void 0,window.location.href)})}}else/^https?:\/\//i.test(i)&&H({type:"IMAGE_COPIED_BY_URL",imageUrl:i,suggestedFilename:se(i,window.location.href)})}}function Pt(){A||he({type:"GET_CONTENT_BOOTSTRAP"}).then(t=>{t&&(window===window.top&&t.state&&(t.state.items.length>0?ve.show(t.state,!1):ve.hideFromRemote()),typeof t.dropZoneEnabled=="boolean"&&(ce=t.dropZoneEnabled,ce||Y.hide()),typeof t.imageCompressCapMb=="number"&&Y.setImageCompressCapMb(t.imageCompressCapMb),typeof t.ctrlRightClickEnabled=="boolean"&&(xe=t.ctrlRightClickEnabled,xe||ye.close()),typeof t.gifSizeCapMb=="number"&&Number.isFinite(t.gifSizeCapMb)&&(Ke=Math.max(1,Math.min(500,Math.round(t.gifSizeCapMb)))))})}function Nt(){document.visibilityState==="visible"&&Pt()}document.addEventListener("mousedown",It,{capture:!0,passive:!0});document.addEventListener("contextmenu",Lt,{capture:!0,passive:!1});document.addEventListener("copy",Rt,{capture:!0,passive:!0});if(de()){try{Re=it(t=>{A||(xe=t.enableCtrlRightClick,xe||ye.close(),Ke=Math.max(1,Math.min(500,Math.round(t.gifDefaults.sizeCapMb||50))),window===window.top&&(ce=t.enableVideoDropZone,ce||Y.hide(),Y.setImageCompressCapMb(t.imageShelf.compressCapMb)))})}catch{}chrome.runtime.onMessage.addListener((t,e,n)=>{if(!t||typeof t!="object"||!de())return!1;try{if(!Ze(e,chrome.runtime.id,chrome.runtime.getURL("")))return!1}catch{return Z(),!1}switch(t.type){case"INSPECT_RIGHT_CLICKED_VIDEO":{let o=ft(Ye(),t.fallbackSrcUrl);return n(o),!1}case"CAPTURE_VIDEO_FRAME_IN_PAGE":return gt(Ye(),t.fallbackSrcUrl).then(o=>{try{n(o)}catch{}}),!0;case"OPEN_CUSTOM_GIF_MODAL":{let o=t.modalToken;return Ct.open(t.metadata,t.settings,i=>{H({type:"START_CUSTOM_GIF_JOB",modalToken:o,options:i})}),n({ok:!0}),!1}case"JOB_PROGRESS_UPDATE":return K.update(t.update),!1;case"SHOW_IMAGE_SHELF":return ve.show(t.state,t.writeToClipboard),n({ok:!0}),!1;case"HIDE_IMAGE_SHELF":return ve.hideFromRemote(t.shelfToken),n({ok:!0}),!1;case"COPY_TEXT_TO_CLIPBOARD":return wt(t.text).then(o=>{K.update({jobId:`copy_${Date.now().toString(36)}`,category:t.category??"link",accentColor:t.accentColor,phase:o?"done":"error",percent:o?100:0,label:o?t.label:"Could not copy to clipboard",detail:o?t.detail:void 0,error:o?void 0:"Clipboard write was blocked on this page."})}),n({ok:!0}),!1;case"OPEN_EYE_DROPPER":return kt.start(),n({ok:!0}),!1;case"CAPTURE_VIDEO_IN_PAGE":return bt(t.jobId,Ye(),t.options,t.fallbackSrcUrl).then(o=>{try{n(o)}catch{}}),!0;case"CANCEL_IN_PAGE_CAPTURE":return ht(t.jobId),!1;default:return!1}})}Pt();window===window.top&&(document.addEventListener("visibilitychange",Nt),window.addEventListener("dragstart",Tt,{capture:!0,passive:!0}),window.addEventListener("dragenter",Mt,{capture:!0,passive:!0}),window.addEventListener("dragover",St,{capture:!0,passive:!0}),window.addEventListener("dragleave",_t,{capture:!0,passive:!0}),window.addEventListener("drop",le,{capture:!1,passive:!0}),window.addEventListener("dragend",le,{capture:!0,passive:!0}),window.addEventListener("blur",le,{passive:!0}));})();
