import{c as s,r as i,j as e}from"./index-DyG5fSEW.js";import{M as d}from"./Matrix2DTransformLab-CB03rB-3.js";import{D as c}from"./DotProductLinker-Cq3XG9Ln.js";import{R as x,E as h}from"./EliminationSandbox-tfchu68-.js";import"./rref-aoJXwMYy.js";import"./pause-CnwHkFXb.js";import"./circle-alert-B83EYn5u.js";import"./undo-2-CCGj_o-y.js";/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],m=s("box",p);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]],b=s("calculator",y);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],u=s("grid-2x2",k);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],g=s("layers",j),f=[{id:"2d",label:"2D 变换与复合",icon:e.jsx(u,{className:"h-4 w-4"})},{id:"dot",label:"矩阵乘法点积",icon:e.jsx(b,{className:"h-4 w-4"})},{id:"3d-rank",label:"3D 秩与坍缩",icon:e.jsx(m,{className:"h-4 w-4"})},{id:"rref",label:"初等行变换沙盒",icon:e.jsx(g,{className:"h-4 w-4"})}],$=()=>{const[t,l]=i.useState("2d"),[o,n]=i.useState("compose");return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsx("h1",{className:"text-2xl font-bold tracking-tight text-white",children:"自由实验室"}),t==="2d"&&e.jsxs("div",{className:"inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1 text-xs",children:[e.jsx("button",{type:"button",onClick:()=>n("single"),className:`rounded-lg px-3 py-1 font-medium transition ${o==="single"?"bg-cyan-500 text-slate-950":"text-slate-300 hover:text-white"}`,children:"单矩阵 A"}),e.jsx("button",{type:"button",onClick:()=>n("compose"),className:`rounded-lg px-3 py-1 font-medium transition ${o==="compose"?"bg-cyan-500 text-slate-950":"text-slate-300 hover:text-white"}`,children:"复合 AB vs BA"})]})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:f.map(a=>{const r=a.id===t;return e.jsxs("button",{type:"button",onClick:()=>l(a.id),className:`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${r?"border-cyan-400/60 bg-cyan-500/15 text-cyan-100":"border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white"}`,children:[a.icon,e.jsx("span",{children:a.label})]},a.id)})}),e.jsxs("div",{children:[t==="2d"&&e.jsx(d,{mode:o}),t==="dot"&&e.jsx(c,{}),t==="3d-rank"&&e.jsx(x,{}),t==="rref"&&e.jsx(h,{})]})]})};export{$ as default};
