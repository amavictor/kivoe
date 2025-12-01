import{c as h,j as e,R as d}from"./index-BM6h8klB.js";import{a as u,u as g,f as p,g as j}from"./settingsReducer-B5_B372K.js";/**
 * @license lucide-react v0.548.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"M10.1 2.182a10 10 0 0 1 3.8 0",key:"5ilxe3"}],["path",{d:"M13.9 21.818a10 10 0 0 1-3.8 0",key:"11zvb9"}],["path",{d:"M17.609 3.721a10 10 0 0 1 2.69 2.7",key:"1iw5b2"}],["path",{d:"M2.182 13.9a10 10 0 0 1 0-3.8",key:"c0bmvh"}],["path",{d:"M20.279 17.609a10 10 0 0 1-2.7 2.69",key:"1ruxm7"}],["path",{d:"M21.818 10.1a10 10 0 0 1 0 3.8",key:"qkgqxc"}],["path",{d:"M3.721 6.391a10 10 0 0 1 2.7-2.69",key:"1mcia2"}],["path",{d:"M6.391 20.279a10 10 0 0 1-2.69-2.7",key:"1fvljs"}]],b=h("circle-dashed",f);/**
 * @license lucide-react v0.548.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],N=h("circle",y),x=({checked:r=!1,onChange:a,disabled:t=!1,className:n=""})=>e.jsxs("div",{className:`relative w-5 h-5 cursor-pointer ${t?"opacity-50 cursor-not-allowed":""} ${n}`,onClick:()=>!t&&a&&a(!r),children:[e.jsx("input",{type:"checkbox",checked:r,onChange:c=>!t&&a&&a(c.target.checked),disabled:t,className:"sr-only"}),e.jsx("div",{className:`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${r?"bg-primary border-primary":"bg-transparent border-native-gray"}`,children:r&&e.jsx("svg",{className:"w-3 h-3 text-white",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",viewBox:"0 0 24 24",stroke:"currentColor",children:e.jsx("path",{d:"M5 13l4 4L19 7"})})})]}),k=({value:r=50,onChange:a,min:t=0,max:n=100,step:c=1,disabled:l=!1,className:i=""})=>{const o=(r-t)/(n-t)*100;return e.jsxs("div",{className:`relative w-full ${i}`,children:[e.jsx("input",{type:"range",min:t,max:n,step:c,value:r,onChange:s=>a&&a(Number(s.target.value)),disabled:l,className:"slider-input",style:{background:`linear-gradient(to right, var(--primary-color) 0%, var(--primary-color) ${o}%, var(--color-main-gray) ${o}%, var(--color-main-gray) 100%)`}}),e.jsx("style",{jsx:!0,children:`
                .slider-input {
                    width: 100%;
                    height: 6px;
                    border-radius: 10px;
                    outline: none;
                    -webkit-appearance: none;
                    appearance: none;
                    cursor: pointer;
                }

                .slider-input:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .slider-input::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: var(--primary-color);
                    cursor: pointer;
                    border: 2px solid white;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                    transition: transform 0.15s ease;
                }

                .slider-input::-webkit-slider-thumb:hover {
                    transform: scale(1.1);
                }

                .slider-input::-webkit-slider-thumb:active {
                    transform: scale(0.95);
                }

                .slider-input::-moz-range-thumb {
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: var(--primary-color);
                    cursor: pointer;
                    border: 2px solid white;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                    transition: transform 0.15s ease;
                }

                .slider-input::-moz-range-thumb:hover {
                    transform: scale(1.1);
                }

                .slider-input::-moz-range-thumb:active {
                    transform: scale(0.95);
                }
            `})]})},C=()=>{var l,i,o;const r=u(),a=g(s=>s.settings.visibility),t=s=>{r(p({transitionSpeed:s}))},n=(s,m)=>{r(j({[s]:m}))},c=s=>{r(p({opacity:s}))};return e.jsxs("div",{className:"w-full h-full flex flex-col gap-4 !pb-10",children:[e.jsxs("div",{className:"w-full bg-main-gray rounded-xl !p-4 !mb-4",children:[e.jsx("h6",{className:"text-sm font-bold !mb-4",children:"Opacity"}),e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx(b,{size:20,className:"text-native-gray flex-shrink-0"}),e.jsx(k,{value:a==null?void 0:a.opacity,onChange:c,min:0,max:100,className:"flex-1"}),e.jsx(N,{size:20,className:"text-native-gray flex-shrink-0"}),e.jsxs("span",{className:"text-xs font-bold w-12 text-right",children:[a==null?void 0:a.opacity,"%"]})]})]}),e.jsxs("div",{className:"w-full bg-main-gray rounded-xl !p-4 !mb-4",children:[e.jsx("h6",{className:"text-sm font-bold !mb-4",children:"Transition Speed"}),e.jsxs("div",{className:"w-full flex flex-col gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(d,{checked:(a==null?void 0:a.transitionSpeed)==="instant",onChange:()=>t("instant")}),e.jsx("span",{className:"text-xs",children:"Instant change"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(d,{checked:(a==null?void 0:a.transitionSpeed)==="smooth",onChange:()=>t("smooth")}),e.jsx("span",{className:"text-xs",children:"Smooth transition (0.3s)"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(d,{checked:(a==null?void 0:a.transitionSpeed)==="slow",onChange:()=>t("slow")}),e.jsx("span",{className:"text-xs",children:"Slow fade (1s)"})]})]})]}),e.jsxs("div",{className:"w-full bg-main-gray rounded-xl !p-4 !mb-4",children:[e.jsx("h6",{className:"text-sm font-bold !mb-4",children:"Auto-Adjust Settings"}),e.jsxs("div",{className:"w-full flex flex-col gap-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs",children:"Decrease opacity on inactivity"}),e.jsx(x,{checked:(l=a==null?void 0:a.autoAdjust)==null?void 0:l.decreaseOnInactivity,onChange:s=>n("decreaseOnInactivity",s)})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs",children:"Full opacity on hover"}),e.jsx(x,{checked:(i=a==null?void 0:a.autoAdjust)==null?void 0:i.fullOpacityOnHover,onChange:s=>n("fullOpacityOnHover",s)})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-xs",children:"Adapt to background"}),e.jsx(x,{checked:(o=a==null?void 0:a.autoAdjust)==null?void 0:o.adaptToBackground,onChange:s=>n("adaptToBackground",s)})]})]})]})]})};export{C as default};
