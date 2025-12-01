import{c as n,j as e}from"./index-BM6h8klB.js";/**
 * @license lucide-react v0.548.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],m=n("calendar",r);/**
 * @license lucide-react v0.548.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],h=n("clock",d);/**
 * @license lucide-react v0.548.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],x=n("copy",p),a=({content:t,className:i=""})=>{const o=l=>{if(!l)return"";let s=l;return s=s.replace(/^### (.*$)/gim,'<h3 class="text-base font-semibold mt-4 mb-2">$1</h3>'),s=s.replace(/^## (.*$)/gim,'<h2 class="text-lg font-semibold mt-5 mb-3">$1</h2>'),s=s.replace(/^# (.*$)/gim,'<h1 class="text-xl font-bold mt-6 mb-4">$1</h1>'),s=s.replace(/\*\*(.*?)\*\*/gim,'<strong class="font-semibold">$1</strong>'),s=s.replace(/\*(.*?)\*/gim,'<em class="italic">$1</em>'),s=s.replace(/^\* (.*$)/gim,'<li class="ml-4">$1</li>'),s=s.replace(/^- (.*$)/gim,'<li class="ml-4">$1</li>'),s=s.replace(/(<li class="ml-4">.*<\/li>\n?)+/g,c=>`<ul class="list-disc ml-4 space-y-1 mb-3">${c}</ul>`),s=s.replace(/\n\n/g,"<br/><br/>"),s=s.replace(/\n/g,"<br/>"),s};return e.jsx("div",{className:`markdown-viewer text-sm leading-relaxed ${i}`,dangerouslySetInnerHTML:{__html:o(t)}})},u=()=>{const t={title:"Client Presentation Review with Sarah on Zoom",platform:"Zoom",date:"15th July, 2025",time:"10:00am - 12:43pm",summary:`Victor and Sarah explored the functionality of Kivoe, a revolutionary desktop application focused on inclusive communication:

• Kivoe monitors and analyses all on-screen activity during meetings
• If distracted, users can request "Give me helpful information" for a concise summary of the meeting's content
• Kivoe operates independently and is compatible with most platforms
• Real-time ASL translation with 96% accuracy achieved.`,actionItems:"Victor will demonstrate or further explain how to request meeting information from Kivoe if needed",kivoeOverview:`• Described as a translational desktop application
• Monitors and analyzes everything happening on the user's screen
• Compatible with almost all platforms due to its independent nature`,tips1:`• During a meeting, if the user is distracted, they can ask Kivoe for helpful information
• The command "Give me helpful information" prompts Kivoe to provide a brief summary of the meeting's content
• Kivoe analyzes the meeting and delivers a concise recap of what occurred`,tips2:`• Intended to help users quickly catch up if they miss part of a meeting
• Designed to be accessible and functional across different systems
• Works seamlessly across various meeting platforms`},i=()=>{navigator.clipboard.writeText(t.title)};return e.jsxs("div",{className:"w-full h-full flex flex-col gap-4 !pb-10",children:[e.jsxs("div",{className:"flex items-start justify-between",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"!text-2xl font-semibold !mb-3",children:t.title}),e.jsxs("div",{className:"flex items-center gap-4 text-text",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"bg-primary w-6 h-6 rounded flex items-center justify-center",children:e.jsx("span",{className:"text-white text-xs font-bold",children:"Z"})}),e.jsx("span",{className:"!text-xs",children:t.platform})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(m,{size:16}),e.jsx("span",{className:"!text-xs",children:t.date})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(h,{size:16}),e.jsx("span",{className:"!text-xs",children:t.time})]})]})]}),e.jsx(x,{size:20,className:"cursor-pointer hover:opacity-70 transition-opacity text-native-gray flex-shrink-0",onClick:i})]}),e.jsxs("section",{className:"bg-main-gray w-full rounded-xl !p-6",children:[e.jsx("h6",{className:"text-base font-semibold !mb-4",children:"Summary"}),e.jsx(a,{content:t.summary})]}),e.jsxs("section",{className:"bg-main-gray w-full rounded-xl !p-6",children:[e.jsx("h6",{className:"text-base font-semibold !mb-4",children:"Action Items"}),e.jsx(a,{content:t.actionItems})]}),e.jsxs("section",{className:"bg-main-gray w-full rounded-xl !p-6",children:[e.jsx("h6",{className:"text-base font-semibold !mb-4",children:"kivoe Overview"}),e.jsx(a,{content:t.kivoeOverview})]}),e.jsxs("section",{className:"bg-main-gray w-full rounded-xl !p-6",children:[e.jsx("h6",{className:"text-base font-semibold !mb-4",children:"Tips"}),e.jsx(a,{content:t.tips1})]}),e.jsxs("section",{className:"bg-main-gray w-full rounded-xl !p-6 !mb-10",children:[e.jsx("h6",{className:"text-base font-semibold !mb-4",children:"Tips"}),e.jsx(a,{content:t.tips2})]})]})};export{u as default};
