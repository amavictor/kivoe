import{o as v,i as w,k as N,l as me,n as A,A as ns,p as Ee,q as M,s as ne,t as ee,u as pe,v as be,w as Ve,B as is,x as os,D as us,y as ps,L as ms,z as E,C as le,F as ls,M as cs,T as Se,G as ue,H as nt,I as ds,J as de,K as hs,N as fs,O as ys,P as Ae,Q as gs,U as At,V as It,W as kt,X as he,Y as it,Z as Ie,$ as ke,a0 as $e,a1 as $t,a2 as Ns,a3 as bs,a4 as Dt,a5 as Lt,a6 as Ct,a7 as Ts,a8 as U,a9 as Te,aa as zt,ab as Pt,ac as ws,ad as Ss,ae as vs,af as Os,ag as ie,ah as _s,ai as Vt,aj as Es,ak as As,al as Is,am as ks,an as $s,ao as Ds,ap as ot,aq as ut,ar as Ls,as as Cs,at as zs,au as Ps,av as Vs,aw as Fs,ax as js,ay as Xe,az as pt,aA as Ze,aB as Y,aC as De,aD as Ft,aE as Qe,aF as Rs,aG as jt,aH as Fe,aI as xs,aJ as Bs,aK as Rt,aL as qs,aM as Ws,aN as Hs,aO as Us,aP as Gs,aQ as Ks,aR as Js,aS as Ys,aT as Xs,aU as Zs,aV as mt,aW as Qs,aX as xt,aY as R,aZ as Ms,a_ as ea,a$ as ta,b0 as sa,b1 as aa,b2 as ra,b3 as na,b4 as ia,b5 as oa,b6 as ua,b7 as pa,b8 as ma,b9 as la,ba as ca,bb as da,bc as ha,bd as fa,be as ya,bf as ga,bg as Na,bh as ba,bi as Ta,bj as wa,bk as Sa,bl as va,bm as Oa,bn as _a,bo as Ea,bp as Aa,bq as Ia,br as ka,bs as $a,bt as Da,bu as La,bv as Ca,bw as za,bx as Pa,by as Va,bz as Fa,bA as ja,bB as Ra,bC as xa,bD as Ba,bE as qa,bF as Wa,bG as Ha,bH as Ua,bI as Ga,bJ as Ka,bK as Ja,bL as Ya,bM as Xa,bN as Za,bO as Qa,bP as Ma,bQ as er,bR as tr,bS as sr,bT as ar,bU as rr,bV as nr,bW as ir,bX as or,bY as ur,bZ as Bt,b_ as pr,b$ as mr,c0 as lr,c1 as cr,c2 as dr,c3 as hr,c4 as fr,c5 as yr,c6 as gr,c7 as Nr,c8 as br,c9 as Tr,ca as wr,cb as Sr,cc as vr,cd as Or,ce as _r,cf as Er,cg as Ar,ch as Ir,ci as kr,cj as $r,ck as Dr,cl as Lr,cm as Cr,cn as zr,co as Pr,cp as Vr,cq as Fr,cr as jr,cs as Rr,ct as xr,cu as Br,cv as qr,cw as Wr,cx as Hr,cy as Ur,cz as Gr,cA as Kr,cB as Jr,cC as Yr,cD as Xr,cE as Zr,cF as Qr,cG as Mr,cH as en,cI as tn,cJ as sn,cK as an,cL as rn,cM as nn,cN as on,cO as un,cP as pn,cQ as mn,cR as ln,cS as cn,cT as dn,cU as hn,cV as fn,cW as yn,cX as gn,cY as Nn,cZ as bn,c_ as Tn,c$ as ce,d0 as wn,d1 as Sn,d2 as vn,d3 as On,d4 as _n,d5 as En,d6 as An,d7 as In,d8 as kn,d9 as $n,da as Dn,db as Ln,dc as Cn,dd as fe,de as zn,df as Pn,dg as Vn,dh as Fn,di as H,dj as B,dk as ve,dl as qt,r as z,j as V,S as jn,dm as Rn}from"./index-BM6h8klB.js";import{u as xn,a as Bn,l as lt,m as qn}from"./settingsReducer-B5_B372K.js";import{L as Wn,G as Hn,V as Un}from"./videoAccessibility-epkUxBKu.js";import"./button-CPcnUfxu.js";import"./message-square-more-C1RHrveo.js";/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Gn(s){w(Array.isArray(s),()=>"The argument passed to tf.addN() must be a list of tensors"),w(s.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${s.length}`);const e=s.map((r,n)=>N(r,`tensors${n}`,"addN")),t=e[0];e.forEach(r=>{if(r.dtype!==t.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),e.forEach(r=>{if(!me(r.shape,t.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});const a=e;return A.runKernel(ns,a)}const Kn=v({addN_:Gn});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Jn(s,e,t,a,r,n){const o=N(s,"forgetBias","basicLSTMCell"),u=N(e,"lstmKernel","basicLSTMCell"),p=N(t,"lstmBias","basicLSTMCell"),m=N(a,"data","basicLSTMCell"),l=N(r,"c","basicLSTMCell"),c=N(n,"h","basicLSTMCell"),d=Ee([m,c],1),f=M(d,u),g=ne(f,p),y=g.shape[0],h=g.shape[1]/4,b=[y,h],O=ee(g,[0,0],b),_=ee(g,[0,h],b),T=ee(g,[0,h*2],b),S=ee(g,[0,h*3],b),k=ne(pe(be(O),Ve(_)),pe(l,be(ne(o,T)))),I=pe(Ve(k),be(S));return[k,I]}const Yn=v({basicLSTMCell_:Jn});/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Xn(s,e){const t=N(s,"x","bitwiseAnd"),a=N(e,"y","bitwiseAnd");if(!me(t.shape,a.shape))throw new Error(`BitwiseAnd: Tensors must have the same shape. x: ${t.shape}, y: ${a.shape}`);if(t.dtype!=="int32"||a.dtype!=="int32")throw new Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${t.dtype} and type of y: ${a.dtype}`);const r={a:t,b:a};return A.runKernel(is,r)}const Zn=v({bitwiseAnd_:Xn});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Qn(s,e){const t=N(s,"s0","broadcastArgs","int32"),a=N(e,"s1","broadcastArgs","int32");if(t.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${t.rank}`);if(a.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${a.rank}`);const r={s0:t,s1:a};return A.runKernel(os,r)}const Mn=v({broadcastArgs_:Qn});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ei(s){const t={x:N(s,"x","diag")};return A.runKernel(us,t)}const ti=v({diag_:ei});/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function si(s,e){const t=N(s,"x","ensureShape","string_or_numeric");if(!ps(t.shape,e))throw new Error(`EnsureShape: Shape of tensor ${t.shape} is not compatible with expected shape ${e}`);return s}const ai=v({ensureShape_:si});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ri(s,e,t){if(t<=0)throw new Error("The number of values should be positive.");const a={start:s,stop:e,num:t};return A.runKernel(ms,{},a)}/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ge=2147483648;function ni(s,e,t="left"){const a=N(s,"sortedSequence","searchSorted"),r=N(e,"values","searchSorted"),n=a.shape[a.shape.length-1],o=r.shape[r.shape.length-1],u=E(a,[-1,n]),p=E(r,[-1,o]);if(u.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(u.shape[0]!==p.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(le(p.shape)>=ge)throw new Error(`values tensor size must less than ${ge}`);if(u.shape[1]>=ge)throw new Error(`trailing dim_size must less than ${ge} for int32 output type, was ${u.shape[1]}`);const m={sortedSequence:u,values:p},l={side:t};return A.runKernel(ls,m,l)}const Me=v({searchSorted_:ni});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ii(s,e){return Me(s,e,"left")}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function oi(s,e,t,a,r=!1){const o={x:N(s,"x","maxPoolWithArgmax")},u={filterSize:e,strides:t,pad:a,includeBatchInIndex:r},p=A.runKernel(cs,o,u);return{result:p[0],indexes:p[1]}}const ui=v({maxPoolWithArgmax_:oi});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function pi(s,e,{indexing:t="xy"}={}){if(t!=="xy"&&t!=="ij")throw new TypeError(`${t} is not a valid third argument to meshgrid`);if(s===void 0)return[];let a=N(s,"x","meshgrid",s instanceof Se?s.dtype:"float32");if(e===void 0)return[a];let r=N(e,"y","meshgrid",e instanceof Se?e.dtype:"float32");const n=le(a.shape),o=le(r.shape);return t==="xy"?(a=E(a,[1,-1]),r=E(r,[-1,1]),[M(ue([o,1],a.dtype),a),M(r,ue([1,n],r.dtype))]):(a=E(a,[-1,1]),r=E(r,[1,-1]),[M(a,ue([1,o],a.dtype)),M(ue([n,1],r.dtype),r)])}function mi(s,e,t,a){const r=N(e,"data","multiRNNCell"),n=nt(t,"c","multiRNNCell"),o=nt(a,"h","multiRNNCell");let u=r;const p=[];for(let c=0;c<s.length;c++){const d=s[c](u,n[c],o[c]);p.push(d[0]),p.push(d[1]),u=d[1]}const m=[],l=[];for(let c=0;c<p.length;c+=2)m.push(p[c]),l.push(p[c+1]);return[m,l]}const li=v({multiRNNCell_:mi});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ci(s,e,t,a=!1){const r=N(s,"logits","multinomial"),n=r.size,o=r.rank;if(n<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${n}.`);if(o>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${o}`);t=t||Math.random();const p={logits:o===1?E(r,[1,-1]):r},m={numSamples:e,seed:t,normalized:a},l=A.runKernel(ds,p,m);return o===1?E(l,[l.size]):l}const di=v({multinomial_:ci});function hi(s,e){const t=N(s,"v1","outerProduct"),a=N(e,"v2","outerProduct");w(t.rank===1&&a.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${t.rank} and ${a.rank}.`);const r=E(t,[-1,1]),n=E(a,[1,-1]);return M(r,n)}const fi=v({outerProduct_:hi});function yi(s,e,t=0){return w(e.length===2,()=>"Invalid number of paddings. Must be length of 2."),de(s,[e],t)}const gi=v({pad1d_:yi});function Ni(s,e,t=0){return w(e.length===2&&e[0].length===2&&e[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),de(s,e,t)}const bi=v({pad2d_:Ni});function Ti(s,e,t=0){return w(e.length===3&&e[0].length===2&&e[1].length===2&&e[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),de(s,e,t)}const wi=v({pad3d_:Ti});function Si(s,e,t=0){return w(e.length===4&&e[0].length===2&&e[1].length===2&&e[2].length===2&&e[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),de(s,e,t)}const vi=v({pad4d_:Si});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Oi(s,e,t,a){const r=s.map((l,c)=>N(l,`tensors${c}`,"raggedGather","int32")),n=N(e,"paramsDenseValues","raggedGather"),o=N(t,"indices","raggedGather","int32"),u={paramsNestedSplits:r,paramsDenseValues:n,indices:o},p={outputRaggedRank:a},m=A.runKernel(hs,u,p);return{outputNestedSplits:m.slice(0,m.length-1),outputDenseValues:m[m.length-1]}}const _i=v({raggedGather_:Oi});/**
 * @license
 * Copyright 2022 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ei(s,e,t){const a=N(s,"starts","raggedRange"),r=N(e,"limits","raggedRange",a.dtype),n=N(t,"deltas","raggedRange",a.dtype),o={starts:a,limits:r,deltas:n},u=A.runKernel(fs,o);return{rtNestedSplits:u[0],rtDenseValues:u[1]}}const Ai=v({raggedRange_:Ei});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ii(s,e,t,a,r){const n=N(s,"shape","raggedTensorToTensor","int32"),o=N(e,"values","raggedTensorToTensor"),u=N(t,"defaultValue","raggedTensorToTensor",o.dtype),p=a.map((c,d)=>N(c,`tensors${d}`,"raggedTensorToTensor","int32")),m={shape:n,values:o,defaultValue:u,rowPartitionTensors:p},l={rowPartitionTypes:r};return A.runKernel(ys,m,l)}const ki=v({raggedTensorToTensor_:Ii});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function $i(s,e,t){Ae(s);const a=le(s);let r=null;if(t==null||t==="float32")r=new Float32Array(a);else if(t==="int32")r=new Int32Array(a);else if(t==="bool")r=new Uint8Array(a);else throw new Error(`Unknown data type ${t}`);for(let n=0;n<a;n++)r[n]=e();return A.makeTensor(r,s,t)}const Di=v({rand_:$i});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Li(s,e,t=1,a="float32",r){if(Ae(s),t==null&&(t=1),a==null&&(a="float32"),a!=="float32"&&a!=="int32")throw new Error(`Unsupported data type ${a}`);const n=new gs(e,t,a,r),o=At(s,a);for(let u=0;u<o.values.length;u++)o.values[u]=n.nextValue();return o.toTensor()}const Ci=v({randomGamma_:Li});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function zi(s,e,t){if(e!=null&&e==="bool")throw new Error(`Unsupported data type ${e}`);return It(s,0,1,e,t)}const Pi=v({randomStandardNormal_:zi});/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Vi(s,e,t,a){return kt(s,e,t,"int32",a)}const Fi=v({randomUniformInt_:Vi});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ji(s){const e=N(s,"x","reverse");return w(e.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${e.rank}.`),he(e,0)}const Ri=v({reverse1d_:ji});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function xi(s,e){const t=N(s,"x","reverse");return w(t.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${t.rank}.`),he(t,e)}const Bi=v({reverse2d_:xi});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function qi(s,e){const t=N(s,"x","reverse");return w(t.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${t.rank}.`),he(t,e)}const Wi=v({reverse3d_:qi});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Hi(s,e){const t=N(s,"x","reverse");return w(t.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${t.rank}.`),he(t,e)}const Ui=v({reverse4d_:Hi});/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function Gi(s,e){const t=N(s,"x","setdiff1d"),a=N(e,"y","setdiff1d");w(t.dtype===a.dtype,()=>`x and y should have the same dtype, but got x (${t.dtype}) and y (${a.dtype}).`),w(t.rank===1,()=>`x should be 1D tensor, but got x (${t.shape}).`),w(a.rank===1,()=>`y should be 1D tensor, but got y (${a.shape}).`);const r=await t.data(),n=await a.data(),o=new Set(n);let u=0;for(let l=0;l<r.length;l++)o.has(r[l])||u++;const p=new it([u],t.dtype),m=new it([u],"int32");for(let l=0,c=0;l<r.length;l++)o.has(r[l])||(p.values[c]=r[l],m.values[c]=l,c++);return[p.toTensor(),m.toTensor()]}const Ki=Gi;/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Wt(s,e,t){if(Ie(s),e!=null&&e.length!==3)throw new Error("tensor3d() requires shape to have three numbers");const a=ke(s,t);if(a.length!==3&&a.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(a.length===1&&e==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return $e(s,e,a,t)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Ji(s,e,t){if(Ie(s),e!=null&&e.length!==4)throw new Error("tensor4d() requires shape to have four numbers");const a=ke(s,t);if(a.length!==4&&a.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(a.length===1&&e==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return $e(s,e,a,t)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Yi(s,e,t){if(Ie(s),e!=null&&e.length!==5)throw new Error("tensor5d() requires shape to have five numbers");const a=ke(s,t);if(a.length!==5&&a.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(a.length===1&&e==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return $e(s,e,a,t)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Xi(s,e,t){if(Ie(s),e!=null&&e.length!==6)throw new Error("tensor6d() requires shape to have six numbers");const a=ke(s,t);if(a.length!==6&&a.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(a.length===1&&e==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return e=e||a,$e(s,e,a,t)}/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Zi(s,e,t){const a=N(s,"tensor","tensorScatterupdate"),r=N(e,"indices","tensorScatterupdate","int32"),n=N(t,"updates","tensorScatterupdate");if($t(n,r,a.shape),a.dtype!==n.dtype)throw new Error(`tensor and updates must have the same dtype, instead they are ${a.dtype} and ${n.dtype}.`);const o={tensor:a,indices:r,updates:n},u={};return A.runKernel(Ns,o,u)}const Qi=v({tensorScatterUpdate_:Zi});/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Mi(s,e){return Me(s,e,"right")}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function eo(s){const e=N(s,"condition","whereAsync","bool"),t=await e.data(),a=bs(e.shape,t);return s!==e&&e.dispose(),a}const Ht=eo;/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function to(s,e,t){const a=N(s,"tensor","boolMask"),r=N(e,"mask","boolMask","bool"),n=t??0,o=r.rank,u=a.shape;w(o>0,()=>"mask cannot be scalar"),Dt(u.slice(n,n+o),r.shape,"mask's shape must match the first K dimensions of tensor's shape,");let p=1;for(let y=n;y<n+o;y++)p*=u[y];const m=u.slice(0,n).concat([p],u.slice(n+o)),l=E(a,m),c=E(r,[-1]),d=await Ht(c),f=Lt(d,[1]),g=Ct(l,f,n);return s!==a&&a.dispose(),e!==r&&r.dispose(),f.dispose(),l.dispose(),c.dispose(),d.dispose(),g}const so=to;/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ao(s,e,t,a,r=!0){const n=N(s,"v","movingAverage"),o=N(e,"x","movingAverage"),u=N(t,"decay","movingAverage");Ts(n,o),w(me(n.shape,o.shape),()=>"Shape mismatch in v and x");const p=U(1),m=Te(p,u);let l=pe(Te(o,n),m);if(r){w(a!=null,()=>"When using zeroDebias: true, step is required.");const c=N(a,"step","movingAverage");l=zt(l,Te(p,Pt(u,c)))}return ne(n,l)}const ro=v({movingAverage_:ao});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function no(s,e,t){Ae(t);const a=N(s,"indices","scatterND","int32"),r=N(e,"updates","scatterND");$t(r,a,t);const n={indices:a,updates:r},o={shape:t};return A.runKernel(ws,n,o)}const io=v({scatterND_:no});function oo(s,e,t,a){if(s.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${s.dtype}.`);if(s.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${s.shape}.`);const r=s.rank>0?s.shape[0]:1,n=s.rank>1?s.shape[1]:1;if(t.length!==n)throw new Error(`outputShape has incorrect number of elements:, ${t.length}, should be: ${n}.`);const o=e.size;if(!(e.rank===0||e.rank===1&&o===r))throw new Error(`sparseValues has incorrect shape ${e.shape}, should be [] or [${r}]`);if(e.dtype!==a.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function uo(s,e,t,a=0){Ae(t);const r=N(s,"sparseIndices","sparseToDense","int32"),n=N(e,"sparseValues","sparseToDense","string_or_numeric"),o=N(a,"defaultValue","sparseToDense",n.dtype);oo(r,n,t,o);const u={sparseIndices:r,sparseValues:n,defaultValue:o},p={outputShape:t};return A.runKernel(Ss,u,p)}const po=v({sparseToDense_:uo});/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function mo(s,e){const t=N(e,"indices","gatherND","int32"),r={params:N(s,"x","gatherND","string_or_numeric"),indices:t};return A.runKernel(vs,r)}const lo=v({gatherND_:mo});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function co(s,e,t=1){const a=N(s,"predictions","inTopK"),r=N(e,"targets","inTopK");w(a.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${a.rank}`),w(a.rank-1===r.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${a.rank} and targets rank ${r.rank}`),Dt(a.shape.slice(0,a.shape.length-1),r.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");const n=a.shape[a.shape.length-1];w(t>0&&t<=n,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${n}), but got ${t}`);const o=await a.data(),u=await r.data(),[p,m]=[o.length/n,n],l=Os("bool",p);for(let c=0;c<p;c++){const d=c*m,f=o.subarray(d,d+m),g=[];for(let y=0;y<f.length;y++)g.push({value:f[y],index:y});g.sort((y,h)=>h.value-y.value),l[c]=0;for(let y=0;y<t;y++)if(g[y].index===u[c]){l[c]=1;break}}return s!==a&&a.dispose(),e!==r&&r.dispose(),ie(l,r.shape,"bool")}const ho=co;/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function fo({x:s,filter:e,strides:t,pad:a,dataFormat:r="NHWC",dilations:n=[1,1],dimRoundingMode:o,bias:u,activation:p="linear",preluActivationWeights:m,leakyreluAlpha:l}){if(_s(A.state.gradientDepth,p)===!1){let S=Vt(s,e,t,a,r,n,o);return u!=null&&(S=ne(S,u)),Es(S,p,m,l)}const c=N(s,"x","depthwiseConv2d","float32"),d=N(e,"filter","depthwiseConv2d","float32");let f=c,g=!1;c.rank===3&&(g=!0,f=E(c,[1,c.shape[0],c.shape[1],c.shape[2]])),w(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),w(d.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${d.rank}.`),w(f.shape[3]===d.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${d.shape[2]}.`),n==null&&(n=[1,1]),w(As(t,n),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${t} and dilations '${n}'`),Is("fused depthwiseConv2d",a,o);const y=ks(f.shape,d.shape,t,n,a,o,!0);let h;u!=null&&(h=N(u,"bias","fused conv2d"),[h]=$s(h,c),Ds(y.outShape,h.shape));let b;m!=null&&(b=N(m,"prelu weights","fused depthwiseConv2d"));const O=(S,k)=>{w(Ls(n),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${n}'`);const[I,P,C,L]=k,j=Cs(S,C,p),G=zs(P.shape,j,I,t,a,n,o),K=Ps(P,j,I.shape,t,a,n,o);if(L!=null){const ae=Vs(h,j);return[G,K,ae]}return[G,K]},_={x:f,filter:d,bias:h,preluActivationWeights:b},T={strides:t,pad:a,dataFormat:r,dilations:n,dimRoundingMode:o,activation:p,leakyreluAlpha:l};return u==null?ot((k,I,P)=>{let C=A.runKernel(ut,_,T);return P([I,k,C]),g&&(C=E(C,[C.shape[1],C.shape[2],C.shape[3]])),{value:C,gradFunc:O}})(f,d):ot((k,I,P,C)=>{let L=A.runKernel(ut,_,T);return C([I,k,L,P]),g&&(L=E(L,[L.shape[1],L.shape[2],L.shape[3]])),{value:L,gradFunc:O}})(f,d,h)}const yo=v({fusedDepthwiseConv2d_:fo});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const go=Object.freeze(Object.defineProperty({__proto__:null,conv2d:Fs,depthwiseConv2d:yo,matMul:js},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const No="model",bo=".json",To=".weights.bin";function ct(s){return new Promise(e=>setTimeout(e)).then(s)}class te{constructor(e){if(!Y().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");e.startsWith(te.URL_SCHEME)&&(e=e.slice(te.URL_SCHEME.length)),(e==null||e.length===0)&&(e=No),this.modelJsonFileName=e+bo,this.weightDataFileName=e+To}async save(e){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");const t=De.join(e.weightData),a=window.URL.createObjectURL(new Blob([t],{type:"application/octet-stream"}));if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{const r=[{paths:["./"+this.weightDataFileName],weights:e.weightSpecs}],n=Ft(e,r),o=window.URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),u=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(u.download=this.modelJsonFileName,u.href=o,await ct(()=>u.dispatchEvent(new MouseEvent("click"))),e.weightData!=null){const p=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;p.download=this.weightDataFileName,p.href=a,await ct(()=>p.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Qe(e)}}}}te.URL_SCHEME="downloads://";class wo{constructor(e){if(e==null||e.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${e}`);this.jsonFile=e[0],this.weightsFiles=e.slice(1)}async load(){return new Promise((e,t)=>{const a=new FileReader;a.onload=r=>{const n=JSON.parse(r.target.result),o=n.modelTopology;if(o==null){t(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(n.weightsManifest==null){t(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){e({modelTopology:o});return}const p=Xe(n,m=>this.loadWeights(m));e(p)},a.onerror=r=>t(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),a.readAsText(this.jsonFile)})}loadWeights(e){const t=[],a=[];for(const o of e)t.push(...o.weights),a.push(...o.paths);const r=this.checkManifestAndWeightFiles(e),n=a.map(o=>this.loadWeightsFile(o,r[o]));return Promise.all(n).then(o=>[t,o])}loadWeightsFile(e,t){return new Promise((a,r)=>{const n=new FileReader;n.onload=o=>{const u=o.target.result;a(u)},n.onerror=o=>r(`Failed to weights data from file of path '${e}'.`),n.readAsArrayBuffer(t)})}checkManifestAndWeightFiles(e){const t=[],a=this.weightsFiles.map(n=>pt(n.name)),r={};for(const n of e)n.paths.forEach(o=>{const u=pt(o);if(t.indexOf(u)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${u}'`);if(t.push(u),a.indexOf(u)===-1)throw new Error(`Weight file with basename '${u}' is not provided.`);r[o]=this.weightsFiles[a.indexOf(u)]});if(t.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${t.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return r}}const So=s=>Y().getBool("IS_BROWSER")&&!Array.isArray(s)&&s.startsWith(te.URL_SCHEME)?vo(s.slice(te.URL_SCHEME.length)):null;Ze.registerSaveRouter(So);function vo(s="model"){return new te(s)}function Oo(s){return new wo(s)}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function dt(s,e,t,a){o(s),t=t??0,a=a??1,u(t,a);let r=0;const n=p=>(p.then(m=>{const l=t+ ++r/s.length*(a-t);return e(l),m}),p);function o(p){w(p!=null&&Array.isArray(p)&&p.length>0,()=>"promises must be a none empty array")}function u(p,m){w(p>=0&&p<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${p}`),w(m>=0&&m<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${m}`),w(m>=p,()=>`startFraction must be no more than endFraction, but got startFraction ${p} and endFraction ${m}`)}return Promise.all(s.map(n))}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */async function Ut(s,e){e==null&&(e={});const t=e.fetchFunc==null?Y().platform.fetch:e.fetchFunc,a=s.map(c=>t(c,e.requestInit,{isBinary:!0})),u=(e.onProgress==null?await Promise.all(a):await dt(a,e.onProgress,0,.5)).map(c=>c.arrayBuffer());return e.onProgress==null?await Promise.all(u):await dt(u,e.onProgress,.5,1)}function _o(s,e){var t;const a=e.fetchFunc==null?Y().platform.fetch:e.fetchFunc;let r=0,n;return(t=e.onProgress)===null||t===void 0||t.call(e,0),new ReadableStream({pull:async o=>{for(var u;r<s.length;){n||(n=(await a(s[r],e.requestInit,{isBinary:!0})).body.getReader());const{done:p,value:m}=await n.read();if(p){r++,n=void 0,(u=e.onProgress)===null||u===void 0||u.call(e,r/s.length);continue}o.enqueue(m);return}o.close()}})}async function Eo(s,e="",t,a){return Gt(o=>Ut(o,{requestInit:a}))(s,e,t)}function Gt(s){return async(e,t="",a)=>{const r=e.map(()=>!1),n={},o=a!=null?a.map(()=>!1):[],u=[];if(e.forEach((f,g)=>{let y=0;f.weights.forEach(h=>{const b="quantization"in h?h.quantization.dtype:h.dtype,O=Rs[b]*le(h.shape),_=()=>{r[g]=!0,n[g]==null&&(n[g]=[]),n[g].push({manifestEntry:h,groupOffset:y,sizeBytes:O})};a!=null?a.forEach((T,S)=>{T===h.name&&(_(),o[S]=!0)}):_(),u.push(h.name),y+=O})}),!o.every(f=>f)){const f=a.filter((g,y)=>!o[y]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${u.join(", ")}.`)}const p=r.reduce((f,g,y)=>(g&&f.push(y),f),[]),m=[];p.forEach(f=>{e[f].paths.forEach(g=>{const y=t+(t.endsWith("/")?"":"/")+g;m.push(y)})});const l=await s(m),c={};let d=0;return p.forEach(f=>{const g=e[f].paths.length,y=new De(l.slice(d,d+g));n[f].forEach(b=>{const O=y.slice(b.groupOffset,b.groupOffset+b.sizeBytes),_=jt(O,[b.manifestEntry]);for(const T in _)c[T]=_[T]}),d+=g}),c}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ao="application/octet-stream",Io="application/json";class et{constructor(e,t){if(this.DEFAULT_METHOD="POST",t==null&&(t={}),this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,t.fetchFunc!=null?(w(typeof t.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc):this.fetch=Y().platform.fetch,w(e!=null&&e.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(e)&&w(e.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,t.requestInit!=null&&t.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");const t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;const a=[{paths:["./model.weights.bin"],weights:e.weightSpecs}],r=Ft(e,a);if(t.body.append("model.json",new Blob([JSON.stringify(r)],{type:Io}),"model.json"),e.weightData!=null){const o=De.join(e.weightData);t.body.append("model.weights.bin",new Blob([o],{type:Ao}),"model.weights.bin")}const n=await this.fetch(this.path,t);if(n.ok)return{modelArtifactsInfo:Qe(e),responses:[n]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${n.status}.`)}async loadModelJSON(){const e=await this.fetch(this.path,this.requestInit);if(!e.ok)throw new Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);let t;try{t=await e.json()}catch{let o=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?o+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":o+=" Please make sure the server is serving valid JSON for this request.",new Error(o)}const a=t.modelTopology,r=t.weightsManifest;if(a==null&&r==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();const e=await this.loadModelJSON();return Xe(e,t=>this.loadWeights(t))}async loadStream(){const e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),a=Fe(e.weightsManifest),r=()=>_o(t,this.loadOptions);return Object.assign(Object.assign({},e),{weightSpecs:a,getWeightStream:r})}async getWeightUrls(e){const t=Array.isArray(this.path)?this.path[1]:this.path,[a,r]=ko(t),n=this.weightPathPrefix||a,o=[],u=[];for(const p of e)for(const m of p.paths)this.weightUrlConverter!=null?u.push(this.weightUrlConverter(m)):o.push(n+m+r);return this.weightUrlConverter&&o.push(...await Promise.all(u)),o}async loadWeights(e){const t=await this.getWeightUrls(e),a=Fe(e),r=await Ut(t,this.loadOptions);return[a,r]}}et.URL_SCHEME_REGEX=/^https?:\/\//;function ko(s){const e=s.lastIndexOf("/"),t=s.lastIndexOf("?"),a=s.substring(0,e),r=t>e?s.substring(t):"";return[a+"/",r]}function je(s){return s.match(et.URL_SCHEME_REGEX)!=null}const Kt=(s,e)=>{if(typeof fetch>"u"&&(e==null||e.fetchFunc==null))return null;{let t=!0;if(Array.isArray(s)?t=s.every(a=>je(a)):t=je(s),t)return tt(s,e)}return null};Ze.registerSaveRouter(Kt);Ze.registerLoadRouter(Kt);function tt(s,e){return new et(s,e)}function $o(s,e){return tt(s,e)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class ze{constructor(e){this.modelArtifacts=e}load(){return this.modelArtifacts}}class Jt{constructor(e){this.saveHandler=e}save(e){return this.saveHandler(e)}}class Do{constructor(e){e.load&&(this.load=()=>Promise.resolve(e.load())),e.save&&(this.save=t=>Promise.resolve(e.save(t)))}}function Lo(s,e,t,a){const r=arguments;return new Do(Yt(...r))}function Yt(s,e,t,a){return arguments.length===1?s.modelTopology!=null||s.weightSpecs!=null?new ze(s):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new ze({modelTopology:s})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new ze({modelTopology:s,weightSpecs:e,weightData:t,trainingConfig:a}))}function Co(s){return new Jt(s)}function zo(s){return new Jt(s)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Xt=Object.freeze(Object.defineProperty({__proto__:null,CompositeArrayBuffer:De,browserFiles:Oo,browserHTTPRequest:$o,concatenateArrayBuffers:xs,copyModel:Bs,decodeWeights:jt,decodeWeightsStream:Rt,encodeWeights:qs,fromMemory:Lo,fromMemorySync:Yt,getLoadHandlers:Ws,getModelArtifactsForJSON:Xe,getModelArtifactsForJSONSync:Hs,getModelArtifactsInfoForJSON:Qe,getSaveHandlers:Us,getWeightSpecs:Fe,http:tt,isHTTPScheme:je,listModels:Gs,loadWeights:Eo,moveModel:Ks,registerLoadRouter:Js,registerSaveRouter:Ys,removeModel:Xs,weightsLoaderFactory:Gt,withSaveHandler:Co,withSaveHandlerSync:zo},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Z;function Po(s,e=3){if(e>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(s==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let t=!1,a=!1,r=!1,n=!1,o=!1,u=!1;if(s.data instanceof Uint8Array)t=!0;else if(typeof ImageData<"u"&&s instanceof ImageData)a=!0;else if(typeof HTMLVideoElement<"u"&&s instanceof HTMLVideoElement)r=!0;else if(typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement)n=!0;else if(s.getContext!=null)o=!0;else if(typeof ImageBitmap<"u"&&s instanceof ImageBitmap)u=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${s.constructor.name}`);if(Zs(mt,A.backendName)!=null){const g={pixels:s},y={numChannels:e};return A.runKernel(mt,g,y)}const[m,l]=r?[s.videoWidth,s.videoHeight]:[s.width,s.height];let c;if(o)c=s.getContext("2d").getImageData(0,0,m,l).data;else if(a||t)c=s.data;else if(n||r||u){if(Z==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")Z=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else Z=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Z.canvas.width=m,Z.canvas.height=l,Z.drawImage(s,0,0,m,l),c=Z.getImageData(0,0,m,l).data}let d;if(e===4)d=new Int32Array(c);else{const g=m*l;d=new Int32Array(g*e);for(let y=0;y<g;y++)for(let h=0;h<e;++h)d[y*e+h]=c[y*4+h]}return Wt(d,[l,m,e],"int32")}const Vo=v({fromPixels_:Po});/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Fo={};function Zt(s){return Fo[s]}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function i(s,e,t,a,r){const n=e.inputParams[s];if(n&&n.inputIndexStart!==void 0){const u=n.inputIndexStart,p=n.inputIndexEnd===0?void 0:n.inputIndexEnd===void 0?u+1:n.inputIndexEnd,m=u<0?e.inputNames.length+u:u;if(n.type==="tensor")return $(e.inputNames[m],t,a,r);if(n.type==="tensors"){const d=e.inputs.slice(u,p);return e.inputNames.slice(u,p).filter((g,y)=>{var h;return((h=d[y])===null||h===void 0?void 0:h.op)!=="NoOp"}).map(g=>$(g,t,a,r))}const l=$(e.inputNames[m],t,a,r),c=l.dataSync();return n.type==="number"?c[0]:Qs(l.shape,c)}const o=e.attrParams[s];return o&&o.value}function $(s,e,t,a){const[r,n]=F(s,t);if(a!=null){const u=a.getHashTableHandleByName(r);if(u!=null)return u}const o=t.currentContextIds.find(u=>!!e[Oe(r,u)]);return o!==void 0?e[Oe(r,o)][n]:void 0}function ht(s,e,t){return e[Oe(s,t.currentContextId)]}function q(s,e){const[t,a,r]=F(s,e);return[Oe(t,e&&e.currentContextId),a,r]}function Oe(s,e){return e?`${s}-${e}`:s}function F(s,e){if(s==="")return["",0,void 0];const t=e!=null&&e.parseNodeNameCache!=null;if(t){const n=e.parseNodeNameCache.get(s);if(n!=null)return n}const a=s.split(":");let r;if(a.length===1)r=[s,0,void 0];else{const n=a[0],o=a.length===3?a[1]:void 0,u=Number(a[a.length-1]);r=[n,u,o]}return t&&e.parseNodeNameCache.set(s,r),r}function we(s,e,t){let a=i("pad",s,e,t);if(a==="explicit"){a=i("explicitPaddings",s,e,t);const r=[[0,0],[0,0],[0,0],[0,0]];for(let n=0;n<4;n++)r[n][0]=a[n*2],r[n][1]=a[n*2+1];return r}return a}function W(s){return s.kept?s:xt(s)}/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const jo=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}],Ro=Object.freeze(Object.defineProperty({__proto__:null,json:jo},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const xo=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsFinite",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsInf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}],Bo=Object.freeze(Object.defineProperty({__proto__:null,json:xo},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const qo=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}],Wo=Object.freeze(Object.defineProperty({__proto__:null,json:qo},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ho=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}],Uo=Object.freeze(Object.defineProperty({__proto__:null,json:Ho},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Go=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniformInt",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number"},{tfName:"maxval",name:"maxval",type:"number"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}],Ko=Object.freeze(Object.defineProperty({__proto__:null,json:Go},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Jo=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}],Yo=Object.freeze(Object.defineProperty({__proto__:null,json:Jo},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Xo=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}],Zo=Object.freeze(Object.defineProperty({__proto__:null,json:Xo},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Qo=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}],Mo=Object.freeze(Object.defineProperty({__proto__:null,json:Qo},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const eu=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"InitializeTable",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]},{tfOpName:"InitializeTableV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]}],tu=Object.freeze(Object.defineProperty({__proto__:null,json:eu},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const su=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}],au=Object.freeze(Object.defineProperty({__proto__:null,json:su},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ru=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BitwiseAnd",category:"logical",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}]}],nu=Object.freeze(Object.defineProperty({__proto__:null,json:ru},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const iu=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"MatrixBandPart",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"numLower",type:"tensor"},{start:1,name:"numUpper",type:"tensor"}]}],ou=Object.freeze(Object.defineProperty({__proto__:null,json:iu},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const uu=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]}],pu=Object.freeze(Object.defineProperty({__proto__:null,json:uu},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const mu=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}],lu=Object.freeze(Object.defineProperty({__proto__:null,json:mu},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const cu=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]},{tfOpName:"TensorScatterUpdate",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"values",type:"tensor"}]}],du=Object.freeze(Object.defineProperty({__proto__:null,json:cu},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const hu=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}],fu=Object.freeze(Object.defineProperty({__proto__:null,json:hu},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const yu=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}],gu=Object.freeze(Object.defineProperty({__proto__:null,json:yu},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Nu=[{tfOpName:"StaticRegexReplace",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"pattern",name:"pattern",type:"string"},{tfName:"rewrite",name:"rewrite",type:"string"},{tfName:"replace_global",name:"replaceGlobal",type:"bool"}]},{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}],bu=Object.freeze(Object.defineProperty({__proto__:null,json:Nu},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2023 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Tu=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"EnsureShape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}],wu=Object.freeze(Object.defineProperty({__proto__:null,json:Tu},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class ft{static get Instance(){return this._instance||(this._instance=new this)}constructor(){const e=[Ro,Bo,Wo,Uo,Ko,Yo,Zo,Mo,tu,au,nu,ou,pu,lu,du,fu,gu,bu,wu],t=[].concat(...e.map(a=>a.json));this.opMappers=t.reduce((a,r)=>(a[r.tfOpName]=r,a),{})}transformGraph(e,t={}){const a=e.node,r=[],n=[],o=[],u=a.reduce((y,h)=>(y[h.name]=this.mapNode(h),h.op.startsWith("Placeholder")?r.push(y[h.name]):h.op==="Const"?n.push(y[h.name]):(h.input==null||h.input.length===0)&&o.push(y[h.name]),y),{});let p=[];const m=[];let l={},c={};t!=null&&(l=this.mapSignatureEntries(t.inputs),c=this.mapSignatureEntries(t.outputs));const d=Object.keys(u);d.forEach(y=>{const h=u[y];h.inputNames.forEach((b,O)=>{const[_,,T]=q(b),S=u[_];if(S.outputs!=null){const k=S.outputs.indexOf(T);if(k!==-1){const I=`${_}:${k}`;h.inputNames[O]=I}}h.inputs.push(S),S.children.push(h)})}),Object.keys(c).length===0?d.forEach(y=>{const h=u[y];h.children.length===0&&m.push(h)}):Object.keys(c).forEach(y=>{const[h]=q(y),b=u[h];b!=null&&(b.signatureKey=c[y],m.push(b))}),Object.keys(l).length>0?Object.keys(l).forEach(y=>{const[h]=q(y),b=u[h];b&&(b.signatureKey=l[y],p.push(b))}):p=r;let f={};e.library!=null&&e.library.function!=null&&(f=e.library.function.reduce((y,h)=>(y[h.signature.name]=this.mapFunction(h),y),{}));const g={nodes:u,inputs:p,outputs:m,weights:n,placeholders:r,signature:t,functions:f};return o.length>0&&(g.initNodes=o),g}mapSignatureEntries(e){return Object.keys(e||{}).reduce((t,a)=>(t[e[a].name]=a,t),{})}mapNode(e){const t=Zt(e.op)||this.opMappers[e.op]||{};e.attr==null&&(e.attr={});const a={name:e.name,op:e.op,category:t.category,inputNames:(e.input||[]).map(r=>r.startsWith("^")?r.slice(1):r),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:e.attr,outputs:t.outputs};return t.inputs!=null&&(a.inputParams=t.inputs.reduce((r,n)=>(r[n.name]={type:n.type,inputIndexStart:n.start,inputIndexEnd:n.end},r),{})),t.attrs!=null&&(a.attrParams=t.attrs.reduce((r,n)=>{const o=n.type;let u;switch(n.type){case"string":u=Re(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=Re(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"string[]":u=Ge(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=Ge(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"number":u=Be(e.attr,n.tfName,n.defaultValue||0),u===void 0&&n.tfDeprecatedName&&(u=Be(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"number[]":u=Ue(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=Ue(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"bool":u=xe(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=xe(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"bool[]":u=Je(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=Je(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"shape":u=He(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=He(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"shape[]":u=Ke(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=Ke(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"dtype":u=qe(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=qe(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"dtype[]":u=We(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=We(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"func":u=yt(e.attr,n.tfName,n.defaultValue),u===void 0&&n.tfDeprecatedName&&(u=yt(e.attr,n.tfDeprecatedName,n.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${n.type} for op: ${e.op}`)}return r[n.name]={value:u,type:o},r},{})),a}mapFunction(e){const t=e.nodeDef,a=[],r=[];let n={};t!=null&&(n=t.reduce((c,d)=>(c[d.name]=this.mapNode(d),d.op==="Const"&&r.push(c[d.name]),c),{}));const o=[],u=[];e.signature.inputArg.forEach(c=>{const[d]=q(c.name),f={name:d,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:st(c.type),type:"dtype"}},children:[]};f.signatureKey=c.name,o.push(f),n[d]=f}),Object.keys(n).forEach(c=>{const d=n[c];d.inputNames.forEach((f,g)=>{const[y,,h]=q(f),b=n[y];if(b.outputs!=null){const O=b.outputs.indexOf(h);if(O!==-1){const _=`${y}:${O}`;d.inputNames[g]=_}}d.inputs.push(b),b.children.push(d)})});const m=e.ret;e.signature.outputArg.forEach(c=>{const[d,f]=q(m[c.name]),g=n[d];g!=null&&(g.defaultOutput=f,u.push(g))});const l=this.mapArgsToSignature(e);return{nodes:n,inputs:o,outputs:u,weights:r,placeholders:a,signature:l}}mapArgsToSignature(e){return{methodName:e.signature.name,inputs:e.signature.inputArg.reduce((t,a)=>(t[a.name]=this.mapArgToTensorInfo(a),t),{}),outputs:e.signature.outputArg.reduce((t,a)=>(t[a.name]=this.mapArgToTensorInfo(a,e.ret),t),{})}}mapArgToTensorInfo(e,t){let a=e.name;return t!=null&&(a=t[a]),{name:a,dtype:e.type}}}function Su(s){const e=Y().global;if(typeof e.atob<"u")return e.atob(s);if(typeof Buffer<"u")return new Buffer(s,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function Qt(s,e){const t=Array.isArray(s)?String.fromCharCode.apply(null,s):Su(s);return e?t:t.toLowerCase()}function Re(s,e,t,a=!1){const r=s[e];return r!=null?Qt(r.s,a):t}function xe(s,e,t){const a=s[e];return a?a.b:t}function Be(s,e,t){const a=s[e]||{},r=a.i!=null?a.i:a.f!=null?a.f:t;return typeof r=="number"?r:parseInt(r,10)}function st(s){switch(typeof s=="string"&&(s=R[s]),s){case R.DT_FLOAT:case R.DT_HALF:return"float32";case R.DT_INT32:case R.DT_INT64:case R.DT_INT8:case R.DT_UINT8:return"int32";case R.DT_BOOL:return"bool";case R.DT_DOUBLE:return"float32";case R.DT_STRING:return"string";case R.DT_COMPLEX64:case R.DT_COMPLEX128:return"complex64";default:return null}}function yt(s,e,t){const a=s[e];return a&&a.func?a.func.name:t}function qe(s,e,t){const a=s[e];return a&&a.type?st(a.type):t}function We(s,e,t){const a=s[e];return a&&a.list&&a.list.type?a.list.type.map(r=>st(r)):t}function Mt(s){if(!s.unknownRank)return s.dim!=null?s.dim.map(e=>typeof e.size=="number"?e.size:parseInt(e.size,10)):[]}function He(s,e,t){const a=s[e];return a&&a.shape?Mt(a.shape):t}function Ue(s,e,t){const a=s[e];return a?((a.list.f&&a.list.f.length?a.list.f:a.list.i)||[]).map(r=>typeof r=="number"?r:parseInt(r,10)):t}function Ge(s,e,t,a=!1){const r=s[e];return r&&r.list&&r.list.s?r.list.s.map(n=>Qt(n,a)):t}function Ke(s,e,t){const a=s[e];return a&&a.list&&a.list.shape?a.list.shape.map(r=>Mt(r)):t}function Je(s,e,t){const a=s[e];return a&&a.list&&a.list.b?a.list.b:t}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class vu{constructor(e,t,a){this.node=e,this.tensorMap=t,this.context=a,this.inputs=[],this.attrs={},this.inputs=e.inputNames.map(r=>this.getInput(r)),e.rawAttrs!=null&&(this.attrs=Object.keys(e.rawAttrs).reduce((r,n)=>(r[n]=this.getAttr(n),r),{}))}getInput(e){return $(e,this.tensorMap,this.context)}getAttr(e,t){const a=this.node.rawAttrs[e];if(a.tensor!=null)return $(e,this.tensorMap,this.context);if(a.i!=null||a.f!=null)return Be(this.node.rawAttrs,e,t);if(a.s!=null)return Re(this.node.rawAttrs,e,t);if(a.b!=null)return xe(this.node.rawAttrs,e,t);if(a.shape!=null)return He(this.node.rawAttrs,e,t);if(a.type!=null)return qe(this.node.rawAttrs,e,t);if(a.list!=null){if(a.list.i!=null||a.list.f!=null)return Ue(this.node.rawAttrs,e,t);if(a.list.s!=null)return Ge(this.node.rawAttrs,e,t);if(a.list.shape!=null)return Ke(this.node.rawAttrs,e,t);if(a.list.b!=null)return Je(this.node.rawAttrs,e,t);if(a.list.type!=null)return We(this.node.rawAttrs,e,t)}return t}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const D=Object.freeze(Object.defineProperty({__proto__:null,OP_SCOPE_SUFFIX:Ms,abs:ea,acos:ta,acosh:sa,add:ne,addN:Kn,all:aa,any:ra,argMax:na,argMin:ia,asin:oa,asinh:ua,atan:pa,atan2:ma,atanh:la,avgPool:ca,avgPool3d:da,basicLSTMCell:Yn,batchNorm:ha,batchNorm2d:fa,batchNorm3d:ya,batchNorm4d:ga,batchToSpaceND:Na,bincount:ba,bitwiseAnd:Zn,booleanMaskAsync:so,broadcastArgs:Mn,broadcastTo:Ta,buffer:At,cast:wa,ceil:Sa,clipByValue:va,clone:xt,complex:Oa,concat:Ee,concat1d:_a,concat2d:Ea,concat3d:Aa,concat4d:Ia,conv1d:ka,conv2d:$a,conv2dTranspose:Da,conv3d:La,conv3dTranspose:Ca,cos:za,cosh:Pa,cosineWindow:Va,cumprod:Fa,cumsum:ja,denseBincount:Ra,depthToSpace:xa,depthwiseConv2d:Vt,diag:ti,dilation2d:Ba,div:zt,divNoNan:qa,dot:Wa,dropout:Ha,einsum:Ua,elu:Ga,enclosingPowerOfTwo:Ka,ensureShape:ai,equal:Ja,erf:Ya,euclideanNorm:Xa,exp:Za,expandDims:Qa,expm1:Ma,eye:er,fft:tr,fill:sr,floor:ar,floorDiv:rr,fused:go,gather:Ct,gatherND:lo,greater:nr,greaterEqual:ir,ifft:or,imag:ur,image:Bt,inTopKAsync:ho,irfft:pr,isFinite:mr,isInf:lr,isNaN:cr,leakyRelu:dr,less:hr,lessEqual:fr,linalg:yr,linspace:ri,localResponseNormalization:gr,log:Nr,log1p:br,logSigmoid:Tr,logSoftmax:wr,logSumExp:Sr,logicalAnd:vr,logicalNot:Or,logicalOr:_r,logicalXor:Er,losses:Ar,lowerBound:ii,matMul:M,max:Ir,maxPool:kr,maxPool3d:$r,maxPoolWithArgmax:ui,maximum:Dr,mean:Lr,meshgrid:pi,min:Cr,minimum:zr,mirrorPad:Pr,mod:Vr,moments:Fr,movingAverage:ro,mul:pe,multiRNNCell:li,multinomial:di,neg:jr,norm:Rr,notEqual:xr,oneHot:Br,ones:ue,onesLike:qr,op:v,outerProduct:fi,pad:de,pad1d:gi,pad2d:bi,pad3d:wi,pad4d:vi,pool:Wr,pow:Pt,prelu:Hr,print:Ur,prod:Gr,raggedGather:_i,raggedRange:Ai,raggedTensorToTensor:ki,rand:Di,randomGamma:Ci,randomNormal:It,randomStandardNormal:Pi,randomUniform:kt,randomUniformInt:Fi,range:Kr,real:Jr,reciprocal:Yr,relu:Xr,relu6:Zr,reshape:E,reverse:he,reverse1d:Ri,reverse2d:Bi,reverse3d:Wi,reverse4d:Ui,rfft:Qr,round:Mr,rsqrt:en,scalar:U,scatterND:io,searchSorted:Me,selu:tn,separableConv2d:sn,setdiff1dAsync:Ki,sigmoid:be,sign:an,signal:rn,sin:nn,sinh:on,slice:ee,slice1d:un,slice2d:pn,slice3d:mn,slice4d:ln,softmax:cn,softplus:dn,spaceToBatchND:hn,sparse:fn,sparseToDense:po,spectral:yn,split:gn,sqrt:Nn,square:bn,squaredDifference:Tn,squeeze:Lt,stack:ce,step:wn,stridedSlice:Sn,string:vn,sub:Te,sum:On,tan:_n,tanh:Ve,tensor:ie,tensor1d:En,tensor2d:An,tensor3d:Wt,tensor4d:Ji,tensor5d:Yi,tensor6d:Xi,tensorScatterUpdate:Qi,tile:In,topk:kn,transpose:$n,truncatedNormal:Dn,unique:Ln,unsortedSegmentSum:Cn,unstack:fe,upperBound:Mi,variable:zn,where:Pn,whereAsync:Ht,zeros:Vn,zerosLike:Fn},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ou=(s,e,t,a=D)=>{switch(s.op){case"BiasAdd":case"AddV2":case"Add":return[a.add(i("a",s,e,t),i("b",s,e,t))];case"AddN":return[a.addN(i("tensors",s,e,t))];case"FloorMod":case"Mod":return[a.mod(i("a",s,e,t),i("b",s,e,t))];case"Mul":return[a.mul(i("a",s,e,t),i("b",s,e,t))];case"RealDiv":case"Div":return[a.div(i("a",s,e,t),i("b",s,e,t))];case"DivNoNan":return[a.divNoNan(i("a",s,e,t),i("b",s,e,t))];case"FloorDiv":return[a.floorDiv(i("a",s,e,t),i("b",s,e,t))];case"Sub":return[a.sub(i("a",s,e,t),i("b",s,e,t))];case"Minimum":return[a.minimum(i("a",s,e,t),i("b",s,e,t))];case"Maximum":return[a.maximum(i("a",s,e,t),i("b",s,e,t))];case"Pow":return[a.pow(i("a",s,e,t),i("b",s,e,t))];case"SquaredDifference":return[a.squaredDifference(i("a",s,e,t),i("b",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const _u=(s,e,t,a=D)=>{switch(s.op){case"Abs":case"ComplexAbs":return[a.abs(i("x",s,e,t))];case"Acos":return[a.acos(i("x",s,e,t))];case"Acosh":return[a.acosh(i("x",s,e,t))];case"Asin":return[a.asin(i("x",s,e,t))];case"Asinh":return[a.asinh(i("x",s,e,t))];case"Atan":return[a.atan(i("x",s,e,t))];case"Atan2":return[a.atan2(i("x",s,e,t),i("y",s,e,t))];case"Atanh":return[a.atanh(i("x",s,e,t))];case"Ceil":return[a.ceil(i("x",s,e,t))];case"Complex":return[a.complex(i("real",s,e,t),i("imag",s,e,t))];case"Cos":return[a.cos(i("x",s,e,t))];case"Cosh":return[a.cosh(i("x",s,e,t))];case"Elu":return[a.elu(i("x",s,e,t))];case"Erf":return[a.erf(i("x",s,e,t))];case"Exp":return[a.exp(i("x",s,e,t))];case"Expm1":return[a.expm1(i("x",s,e,t))];case"Floor":return[a.floor(i("x",s,e,t))];case"Log":return[a.log(i("x",s,e,t))];case"Log1p":return[a.log1p(i("x",s,e,t))];case"Imag":return[a.imag(i("x",s,e,t))];case"Neg":return[a.neg(i("x",s,e,t))];case"Reciprocal":return[a.reciprocal(i("x",s,e,t))];case"Real":return[a.real(i("x",s,e,t))];case"Relu":return[a.relu(i("x",s,e,t))];case"Round":return[a.round(i("x",s,e,t))];case"Selu":return[a.selu(i("x",s,e,t))];case"Sigmoid":return[a.sigmoid(i("x",s,e,t))];case"Sin":return[a.sin(i("x",s,e,t))];case"Sign":return[a.sign(i("x",s,e,t))];case"Sinh":return[a.sinh(i("x",s,e,t))];case"Softplus":return[a.softplus(i("x",s,e,t))];case"Sqrt":return[a.sqrt(i("x",s,e,t))];case"Square":return[a.square(i("x",s,e,t))];case"Tanh":return[a.tanh(i("x",s,e,t))];case"Tan":return[a.tan(i("x",s,e,t))];case"ClipByValue":return[a.clipByValue(i("x",s,e,t),i("clipValueMin",s,e,t),i("clipValueMax",s,e,t))];case"Relu6":return[a.relu6(i("x",s,e,t))];case"Rsqrt":return[a.rsqrt($(s.inputNames[0],e,t))];case"LeakyRelu":return[a.leakyRelu(i("x",s,e,t),i("alpha",s,e,t))];case"Prelu":return[a.prelu(i("x",s,e,t),i("alpha",s,e,t))];case"IsNan":return[a.isNaN($(s.inputNames[0],e,t))];case"IsInf":return[a.isInf($(s.inputNames[0],e,t))];case"IsFinite":return[a.isFinite($(s.inputNames[0],e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function x(s,e,t=""){if(!(typeof s=="number"||typeof e=="number")){w(s.length===e.length,()=>t+` Shapes ${s} and ${e} must match`);for(let a=0;a<s.length;a++){const r=s[a],n=e[a];w(r<0||n<0||r===n,()=>t+` Shapes ${s} and ${e} must match`)}}}function gt(s){return!(typeof s=="number"||s.some(e=>e<0))}function oe(s,e,t){let a=Ye(s,t);const r=!gt(a);if(r&&e.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${a}`);if(r&&e.forEach(n=>{a=Ye(n.shape,a)}),!gt(a))throw new Error(`Non-fully-defined elementShape: ${a}`);return a}function Ye(s,e){if(typeof s=="number")return e;if(typeof e=="number")return s;if(s.length!==e.length)throw new Error(`Incompatible ranks during merge: ${s} vs. ${e}`);const t=[];for(let a=0;a<s.length;++a){const r=s[a],n=e[a];if(r>=0&&n>=0&&r!==n)throw new Error(`Incompatible shape during merge: ${s} vs. ${e}`);t[a]=r>=0?r:n}return t}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class Eu{constructor(e,t,a,r,n,o,u){this.name=e,this.dtype=t,this.maxSize=a,this.elementShape=r,this.identicalElementShapes=n,this.dynamicSize=o,this.clearAfterRead=u,this.tensors=[],this.closed_=!1,this.idTensor=U(0),H(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(e){this.tensors.forEach(t=>{(e==null||!e.has(t.tensor.id))&&t.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(e<0||e>=this.size())throw new Error(`Tried to read from index ${e}, but array size is: ${this.size()}`);const t=this.tensors[e];if(t.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${e} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(t.cleared=!0),t.read=!0,t.tensor}readMany(e){return e.map(t=>this.read(t))}write(e,t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(e<0||!this.dynamicSize&&e>=this.maxSize)throw new Error(`Tried to write to index ${e}, but array is not resizeable and size is: ${this.maxSize}`);const a=this.tensors[e]||{};if(t.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e},
          because the value dtype is ${t.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=t.shape),x(this.elementShape,t.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${e}.`),a.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been read.`);if(a.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been written.`);a.tensor=t,H(t),a.written=!0,this.tensors[e]=a}writeMany(e,t){if(e.length!==t.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${e.length} is not the same as tensors size: ${t.length}.`);e.forEach((a,r)=>this.write(a,t[r]))}gather(e,t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${t}`);if(e)e=e.slice(0,this.size());else{e=[];for(let r=0;r<this.size();r++)e.push(r)}if(e.length===0)return ie([],[0].concat(this.elementShape));const a=this.readMany(e);return x(this.elementShape,a[0].shape,"TensorArray shape mismatch: "),ce(a,0)}concat(e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${e}`);if(this.size()===0)return ie([],[0].concat(this.elementShape));const t=[];for(let r=0;r<this.size();r++)t.push(r);const a=this.readMany(t);return x(this.elementShape,a[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${a[0].shape})`),Ee(a,0)}scatter(e,t){if(t.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);if(e.length!==t.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${e.length} vs. ${t.shape[0]}`);const a=Math.max(...e);if(!this.dynamicSize&&a>=this.maxSize)throw new Error(`Max index must be < array size (${a}  vs. ${this.maxSize})`);this.writeMany(e,fe(t,0))}split(e,t){if(t.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);let a=0;const r=e.map(p=>(a+=p,a));if(a!==t.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${a}, and tensor's shape is: ${t.shape}`);if(!this.dynamicSize&&e.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${e.length}), and the TensorArray is not marked as dynamically resizeable`);const n=a===0?0:t.size/a,o=[];B(()=>{t=E(t,[1,a,n]);for(let p=0;p<e.length;++p){const l=[0,p===0?0:r[p-1],0],c=[1,e[p],n];o[p]=E(ee(t,l,c),this.elementShape)}return o});const u=[];for(let p=0;p<e.length;p++)u[p]=p;this.writeMany(u,o)}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class se{get id(){return this.idTensor.id}constructor(e,t,a,r=-1){this.tensors=e,this.elementShape=t,this.elementDtype=a,e!=null&&e.forEach(n=>{if(a!==n.dtype)throw new Error(`Invalid data types; op elements ${a}, but list elements ${n.dtype}`);x(t,n.shape,"TensorList shape mismatch: "),H(n)}),this.idTensor=U(0),this.maxNumElements=r,H(this.idTensor)}copy(){return new se([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(e){this.tensors.forEach(t=>{(e==null||!e.has(t.id))&&t.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(e,t,a=-1){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(a!==-1&&this.tensors.length!==a)throw new Error(`Operation expected a list with ${a} elements but got a list with ${this.tensors.length} elements.`);x(e,this.elementShape,"TensorList shape mismatch: ");const r=oe(this.elementShape,this.tensors,e);return B(()=>{const n=this.tensors.map(o=>E(o,r));return ce(n,0)})}popBack(e,t){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");const a=oe(this.elementShape,this.tensors,e),r=this.tensors.pop();return r.kept=!1,x(r.shape,e,"TensorList shape mismatch: "),E(r,a)}pushBack(e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(x(e.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");H(e),this.tensors.push(e)}resize(e){if(e<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${e}`);if(this.maxNumElements!==-1&&e>this.maxNumElements)throw new Error(`TensorListResize input size ${e} is greater maxNumElement ${this.maxNumElements}.`);const t=new se([],this.elementShape,this.elementDtype,this.maxNumElements);t.tensors.length=e;for(let a=0;a<Math.min(this.tensors.length,e);++a)t.tensors[a]=this.tensors[a];return t}getItem(e,t,a){if(a!==this.elementDtype)throw new Error(`Invalid data types; op elements ${a}, but list elements ${this.elementDtype}`);if(e<0||e>this.tensors.length)throw new Error(`Trying to access element ${e} in a list with ${this.tensors.length} elements.`);if(this.tensors[e]==null)throw new Error(`element at index ${e} is null.`);x(this.tensors[e].shape,t,"TensorList shape mismatch: ");const r=oe(this.elementShape,this.tensors,t);return E(this.tensors[e],r)}setItem(e,t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(e<0||this.maxNumElements!==-1&&e>=this.maxNumElements)throw new Error(`Trying to set element ${e} in a list with max ${this.maxNumElements} elements.`);x(this.elementShape,t.shape,"TensorList shape mismatch: "),H(t),this.tensors[e]!=null&&(this.tensors[e].kept=!1),this.tensors[e]=t}gather(e,t,a){if(t!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);x(this.elementShape,a,"TensorList shape mismatch: "),e=e.slice(0,this.size());const r=oe(this.elementShape,this.tensors,a);return e.length===0?ie([],[0].concat(r)):B(()=>{const n=e.map(o=>E(this.tensors[o],r));return ce(n,0)})}concat(e,t){if(e&&e!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${e}`);x(this.elementShape,t,"TensorList shape mismatch: ");const a=oe(this.elementShape,this.tensors,t);return this.size()===0?ie([],[0].concat(a)):B(()=>{const r=this.tensors.map(n=>E(n,a));return Ee(r,0)})}}function Au(s,e,t){const a=s.dtype;if(s.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${s.shape}`);if(s.dtype!==t)throw new Error(`Invalid data types; op elements ${s.dtype}, but list elements ${t}`);const r=s.shape.slice(1);x(r,e,"TensorList shape mismatch: ");const n=fe(s);return new se(n,e,a)}function Iu(s,e,t,a){return new se([],s,e,a)}function ku(s,e,t,a){if(e.length!==s.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${e.length} vs. ${s.shape[0]}`);const r=Math.max(...e);if(a!=null&&a!==-1&&r>=a)throw new Error(`Max index must be < array size (${r}  vs. ${a})`);const n=new se([],t,s.dtype,a),o=fe(s,0);return e.forEach((u,p)=>{n.setItem(u,o[p])}),n}function $u(s,e,t){let a=0;const r=e.map(l=>(a+=l,a));if(a!==s.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${a}, and tensor's shape is: ${s.shape}`);const n=s.shape.slice(1),o=Ye(n,t),u=a===0?0:s.size/a,p=B(()=>{const l=[];s=E(s,[1,a,u]);for(let c=0;c<e.length;++c){const f=[0,c===0?0:r[c-1],0],g=[1,e[c],u];l[c]=E(ee(s,f,g),o)}return s.dispose(),l}),m=new se([],t,s.dtype,e.length);for(let l=0;l<p.length;l++)m.setItem(l,p[l]);return m}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Du=async(s,e,t)=>{switch(s.op){case"If":case"StatelessIf":{const a=i("thenBranch",s,e,t),r=i("elseBranch",s,e,t),n=i("cond",s,e,t),o=i("args",s,e,t);return(await n.data())[0]?t.functionMap[a].executeFunctionAsync(o,t.tensorArrayMap,t.tensorListMap):t.functionMap[r].executeFunctionAsync(o,t.tensorArrayMap,t.tensorListMap)}case"While":case"StatelessWhile":{const a=i("body",s,e,t),r=i("cond",s,e,t),n=i("args",s,e,t),o=await t.functionMap[r].executeFunctionAsync(n,t.tensorArrayMap,t.tensorListMap),u=n.map(l=>l.id);let p=await o[0].data();o.forEach(l=>{!l.kept&&u.indexOf(l.id)===-1&&l.dispose()});let m=n;for(;p[0];){const l=m;m=await t.functionMap[a].executeFunctionAsync(m,t.tensorArrayMap,t.tensorListMap);const c=m.map(f=>f.id);l.forEach(f=>{!f.kept&&u.indexOf(f.id)===-1&&c.indexOf(f.id)===-1&&f.dispose()});const d=await t.functionMap[r].executeFunctionAsync(m,t.tensorArrayMap,t.tensorListMap);p=await d[0].data(),d.forEach(f=>{!f.kept&&u.indexOf(f.id)===-1&&c.indexOf(f.id)===-1&&f.dispose()})}return m}case"LoopCond":{const a=i("pred",s,e,t);return[W(a)]}case"Switch":{const a=i("pred",s,e,t);let r=i("data",s,e,t);return r.kept||(r=W(r)),(await a.data())[0]?[void 0,r]:[r,void 0]}case"Merge":{const a=s.inputNames.find(r=>$(r,e,t)!==void 0);if(a){const r=$(a,e,t);return[W(r)]}return}case"Enter":{const a=i("frameName",s,e,t),r=i("tensor",s,e,t);return t.enterFrame(a),[W(r)]}case"Exit":{const a=i("tensor",s,e,t);return t.exitFrame(),[W(a)]}case"NextIteration":{const a=i("tensor",s,e,t);return t.nextIteration(),[W(a)]}case"TensorArrayV3":{const a=i("size",s,e,t),r=i("dtype",s,e,t),n=i("elementShape",s,e,t),o=i("dynamicSize",s,e,t),u=i("clearAfterRead",s,e,t),p=i("identicalElementShapes",s,e,t),m=i("name",s,e,t),l=new Eu(m,r,a,n,p,o,u);return t.addTensorArray(l),[l.idTensor,U(1)]}case"TensorArrayWriteV3":{const a=i("tensorArrayId",s,e,t),r=i("index",s,e,t),n=i("tensor",s,e,t),o=t.getTensorArray(a.id);return o.write(r,n),[o.idTensor]}case"TensorArrayReadV3":{const a=i("tensorArrayId",s,e,t),r=i("index",s,e,t);return[t.getTensorArray(a.id).read(r)]}case"TensorArrayGatherV3":{const a=i("tensorArrayId",s,e,t),r=i("indices",s,e,t),n=i("dtype",s,e,t);return[t.getTensorArray(a.id).gather(r,n)]}case"TensorArrayScatterV3":{const a=i("tensorArrayId",s,e,t),r=i("indices",s,e,t),n=i("tensor",s,e,t),o=t.getTensorArray(a.id);return o.scatter(r,n),[o.idTensor]}case"TensorArrayConcatV3":{const a=i("tensorArrayId",s,e,t),r=t.getTensorArray(a.id),n=i("dtype",s,e,t);return[r.concat(n)]}case"TensorArraySplitV3":{const a=i("tensorArrayId",s,e,t),r=i("tensor",s,e,t),n=i("lengths",s,e,t),o=t.getTensorArray(a.id);return o.split(n,r),[o.idTensor]}case"TensorArraySizeV3":{const a=i("tensorArrayId",s,e,t),r=t.getTensorArray(a.id);return[U(r.size(),"int32")]}case"TensorArrayCloseV3":{const a=i("tensorArrayId",s,e,t),r=t.getTensorArray(a.id);return r.clearAndClose(),[r.idTensor]}case"TensorListSetItem":{const a=i("tensorListId",s,e,t),r=i("index",s,e,t),n=i("tensor",s,e,t),o=t.getTensorList(a.id);return o.setItem(r,n),[o.idTensor]}case"TensorListGetItem":{const a=i("tensorListId",s,e,t),r=i("index",s,e,t),n=i("elementShape",s,e,t),o=i("elementDType",s,e,t);return[t.getTensorList(a.id).getItem(r,n,o)]}case"TensorListScatterV2":case"TensorListScatter":{const a=i("indices",s,e,t),r=i("tensor",s,e,t),n=i("elementShape",s,e,t),o=i("numElements",s,e,t),u=ku(r,a,n,o);return t.addTensorList(u),[u.idTensor]}case"TensorListReserve":case"EmptyTensorList":{const a=i("elementShape",s,e,t),r=i("elementDType",s,e,t);let n;s.op==="TensorListReserve"?n="numElements":n="maxNumElements";const o=i(n,s,e,t),u=s.op==="TensorListReserve"?-1:o,p=Iu(a,r,o,u);return t.addTensorList(p),[p.idTensor]}case"TensorListGather":{const a=i("tensorListId",s,e,t),r=i("indices",s,e,t),n=i("elementShape",s,e,t),o=i("elementDType",s,e,t);return[t.getTensorList(a.id).gather(r,o,n)]}case"TensorListStack":{const a=i("tensorListId",s,e,t),r=i("elementShape",s,e,t),n=i("elementDType",s,e,t),o=i("numElements",s,e,t);return[t.getTensorList(a.id).stack(r,n,o)]}case"TensorListFromTensor":{const a=i("tensor",s,e,t),r=i("elementShape",s,e,t),n=i("elementDType",s,e,t),o=Au(a,r,n);return t.addTensorList(o),[o.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{const a=i("tensorListId",s,e,t),r=t.getTensorList(a.id),n=i("dtype",s,e,t),o=i("elementShape",s,e,t);return[r.concat(n,o)]}case"TensorListPushBack":{const a=i("tensorListId",s,e,t),r=i("tensor",s,e,t),n=t.getTensorList(a.id);return n.pushBack(r),[n.idTensor]}case"TensorListPopBack":{const a=i("tensorListId",s,e,t),r=i("elementShape",s,e,t),n=i("elementDType",s,e,t);return[t.getTensorList(a.id).popBack(r,n)]}case"TensorListSplit":{const a=i("tensor",s,e,t),r=i("elementShape",s,e,t),n=i("lengths",s,e,t),o=$u(a,n,r);return t.addTensorList(o),[o.idTensor]}case"TensorListLength":{const a=i("tensorListId",s,e,t),r=t.getTensorList(a.id);return[U(r.size(),"int32")]}case"TensorListResize":{const a=i("tensorListId",s,e,t),r=i("size",s,e,t),o=t.getTensorList(a.id).resize(r);return t.addTensorList(o),[o.idTensor]}default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Nt(s,e,t){const[a,r]=i("fusedOps",s,e,t),n=a==="biasadd",o=!n,u=r==="prelu",p=a==="fusedbatchnorm",m=i("numArgs",s,e,t);if(n){if(u&&m!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&n&&m!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(p)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");const l=i("strides",s,e,t),c=we(s,e,t),d=i("dataFormat",s,e,t).toUpperCase(),f=i("dilations",s,e,t);let[g,y]=i("args",s,e,t);o&&(y=g,g=void 0);const h=i("leakyreluAlpha",s,e,t);return{stride:l,pad:c,dataFormat:d,dilations:f,biasArg:g,preluArg:y,activationFunc:r,leakyreluAlpha:h}}const Lu=(s,e,t,a=D)=>{switch(s.op){case"Conv1D":{const r=i("stride",s,e,t),n=i("pad",s,e,t),o=i("dataFormat",s,e,t).toUpperCase(),u=i("dilation",s,e,t);return[a.conv1d(i("x",s,e,t),i("filter",s,e,t),r,n,o,u)]}case"Conv2D":{const r=i("strides",s,e,t),n=we(s,e,t),o=i("dataFormat",s,e,t).toUpperCase(),u=i("dilations",s,e,t);return[a.conv2d(i("x",s,e,t),i("filter",s,e,t),[r[1],r[2]],n,o,[u[1],u[2]])]}case"_FusedConv2D":{const{stride:r,pad:n,dataFormat:o,dilations:u,biasArg:p,preluArg:m,activationFunc:l,leakyreluAlpha:c}=Nt(s,e,t);return[a.fused.conv2d({x:i("x",s,e,t),filter:i("filter",s,e,t),strides:[r[1],r[2]],pad:n,dataFormat:o,dilations:[u[1],u[2]],bias:p,activation:l,preluActivationWeights:m,leakyreluAlpha:c})]}case"FusedDepthwiseConv2dNative":{const{stride:r,pad:n,dataFormat:o,dilations:u,biasArg:p,preluArg:m,activationFunc:l,leakyreluAlpha:c}=Nt(s,e,t);return[a.fused.depthwiseConv2d({x:i("x",s,e,t),filter:i("filter",s,e,t),strides:[r[1],r[2]],pad:n,dataFormat:o,dilations:[u[1],u[2]],bias:p,activation:l,preluActivationWeights:m,leakyreluAlpha:c})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{const r=i("outputShape",s,e,t),n=i("strides",s,e,t),o=we(s,e,t);return[a.conv2dTranspose(i("x",s,e,t),i("filter",s,e,t),r,[n[1],n[2]],o)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{const r=i("strides",s,e,t),n=we(s,e,t),o=i("dilations",s,e,t),u=i("dataFormat",s,e,t).toUpperCase();return[a.depthwiseConv2d(i("input",s,e,t),i("filter",s,e,t),[r[1],r[2]],n,u,[o[1],o[2]])]}case"Conv3D":{const r=i("strides",s,e,t),n=i("pad",s,e,t),o=i("dataFormat",s,e,t).toUpperCase(),u=i("dilations",s,e,t);return[a.conv3d(i("x",s,e,t),i("filter",s,e,t),[r[1],r[2],r[3]],n,o,[u[1],u[2],u[3]])]}case"AvgPool":{const r=i("strides",s,e,t),n=i("pad",s,e,t),o=i("kernelSize",s,e,t);return[a.avgPool(i("x",s,e,t),[o[1],o[2]],[r[1],r[2]],n)]}case"MaxPool":{const r=i("strides",s,e,t),n=i("pad",s,e,t),o=i("kernelSize",s,e,t);return[a.maxPool(i("x",s,e,t),[o[1],o[2]],[r[1],r[2]],n)]}case"MaxPoolWithArgmax":{const r=i("strides",s,e,t),n=i("pad",s,e,t),o=i("kernelSize",s,e,t),u=i("includeBatchInIndex",s,e,t),{result:p,indexes:m}=a.maxPoolWithArgmax(i("x",s,e,t),[o[1],o[2]],[r[1],r[2]],n,u);return[p,m]}case"AvgPool3D":{const r=i("strides",s,e,t),n=i("pad",s,e,t),o=i("kernelSize",s,e,t);return[a.avgPool3d(i("x",s,e,t),[o[1],o[2],o[3]],[r[1],r[2],r[3]],n)]}case"MaxPool3D":{const r=i("strides",s,e,t),n=i("pad",s,e,t),o=i("kernelSize",s,e,t);return[a.maxPool3d(i("x",s,e,t),[o[1],o[2],o[3]],[r[1],r[2],r[3]],n)]}case"Dilation2D":{const r=i("strides",s,e,t),n=i("pad",s,e,t),o=i("dilations",s,e,t),u=r[1],p=r[2],m=o[1],l=o[2];return[a.dilation2d(i("x",s,e,t),i("filter",s,e,t),[u,p],n,[m,l],"NHWC")]}default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Cu=(s,e,t,a=D)=>{switch(s.op){case"Fill":{const r=i("shape",s,e,t),n=i("dtype",s,e,t),o=i("value",s,e,t);return[a.fill(r,o,n)]}case"LinSpace":{const r=i("start",s,e,t),n=i("stop",s,e,t),o=i("num",s,e,t);return[a.linspace(r,n,o)]}case"Multinomial":{const r=i("logits",s,e,t),n=i("numSamples",s,e,t),o=i("seed",s,e,t);return[a.multinomial(r,n,o)]}case"OneHot":{const r=i("indices",s,e,t),n=i("depth",s,e,t),o=i("onValue",s,e,t),u=i("offValue",s,e,t),p=i("dtype",s,e,t);return[a.oneHot(r,n,o,u,p)]}case"Ones":return[a.ones(i("shape",s,e,t),i("dtype",s,e,t))];case"OnesLike":return[a.onesLike(i("x",s,e,t))];case"RandomStandardNormal":return[a.randomStandardNormal(i("shape",s,e,t),i("dtype",s,e,t),i("seed",s,e,t))];case"RandomUniform":return[a.randomUniform(i("shape",s,e,t),i("minval",s,e,t),i("maxval",s,e,t),i("dtype",s,e,t))];case"RandomUniformInt":return[a.randomUniformInt(i("shape",s,e,t),i("minval",s,e,t),i("maxval",s,e,t),i("seed",s,e,t))];case"Range":{const r=i("start",s,e,t),n=i("stop",s,e,t),o=i("step",s,e,t);return[a.range(r,n,o,i("dtype",s,e,t))]}case"TruncatedNormal":{const r=i("shape",s,e,t),n=i("mean",s,e,t),o=i("stdDev",s,e,t),u=i("seed",s,e,t);return[a.truncatedNormal(r,n,o,i("dtype",s,e,t),u)]}case"Zeros":return[a.zeros(i("shape",s,e,t),i("dtype",s,e,t))];case"ZerosLike":return[a.zerosLike(i("x",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Pe(s,e,t){const a=i("boxes",s,e,t),r=i("scores",s,e,t),n=i("maxOutputSize",s,e,t),o=i("iouThreshold",s,e,t),u=i("scoreThreshold",s,e,t),p=i("softNmsSigma",s,e,t);return{boxes:a,scores:r,maxOutputSize:n,iouThreshold:o,scoreThreshold:u,softNmsSigma:p}}const zu=async(s,e,t,a,r=D)=>{switch(s.op){case"NonMaxSuppressionV5":{const{boxes:n,scores:o,maxOutputSize:u,iouThreshold:p,scoreThreshold:m,softNmsSigma:l}=Pe(s,e,t),c=await r.image.nonMaxSuppressionWithScoreAsync(n,o,u,p,m,l);return[c.selectedIndices,c.selectedScores]}case"NonMaxSuppressionV4":{const{boxes:n,scores:o,maxOutputSize:u,iouThreshold:p,scoreThreshold:m}=Pe(s,e,t),l=i("padToMaxOutputSize",s,e,t),c=await r.image.nonMaxSuppressionPaddedAsync(n,o,u,p,m,l);return[c.selectedIndices,c.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{const{boxes:n,scores:o,maxOutputSize:u,iouThreshold:p,scoreThreshold:m}=Pe(s,e,t);return[await r.image.nonMaxSuppressionAsync(n,o,u,p,m)]}case"Where":{const n=r.cast(i("condition",s,e,t),"bool"),o=[await r.whereAsync(n)];return n.dispose(),o}case"ListDiff":return r.setdiff1dAsync(i("x",s,e,t),i("y",s,e,t));default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Pu=(s,e,t,a=D)=>{switch(s.op){case"LowerBound":{const r=i("sortedSequence",s,e,t),n=i("values",s,e,t);return[a.lowerBound(r,n)]}case"TopKV2":{const r=i("x",s,e,t),n=i("k",s,e,t),o=i("sorted",s,e,t),u=a.topk(r,n,o);return[u.values,u.indices]}case"UpperBound":{const r=i("sortedSequence",s,e,t),n=i("values",s,e,t);return[a.upperBound(r,n)]}case"Unique":{const r=i("x",s,e,t),n=a.unique(r);return[n.values,n.indices]}case"UniqueV2":{const r=i("x",s,e,t),n=i("axis",s,e,t),o=a.unique(r,n);return[o.values,o.indices]}default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Vu=(s,e,t,a=D)=>{switch(s.op){case"Const":return e[s.name];case"PlaceholderWithDefault":const r=i("default",s,e,t);return[$(s.name,e,t)||r];case"Placeholder":return[$(s.name,e,t)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{const l=i("x",s,e,t);return[W(l)]}case"IdentityN":return i("x",s,e,t).map(l=>W(l));case"Snapshot":const n=i("x",s,e,t);return[W(n)];case"Shape":return[a.tensor1d(i("x",s,e,t).shape,"int32")];case"ShapeN":return i("x",s,e,t).map(l=>a.tensor1d(l.shape));case"Size":return[a.scalar(i("x",s,e,t).size,"int32")];case"Rank":return[a.scalar(i("x",s,e,t).rank,"int32")];case"NoOp":return[a.scalar(1)];case"Print":const o=i("x",s,e,t),u=i("data",s,e,t),p=i("message",s,e,t),m=i("summarize",s,e,t);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(p);for(let l=0;l<u.length;l++)console.log(Array.prototype.slice.call(u[l].dataSync()).slice(0,m));return[o];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class Fu{get id(){return this.handle.id}constructor(e,t){this.keyDType=e,this.valueDType=t,this.handle=U(0),this.tensorMap=new Map,H(this.handle)}clearAndClose(){this.tensorMap.forEach(e=>e.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return U(this.size(),"int32")}async import(e,t){this.checkKeyAndValueTensor(e,t);const a=await e.data();return this.tensorMap.forEach(r=>r.dispose()),this.tensorMap.clear(),B(()=>{const r=fe(t),n=a.length,o=r.length;w(n===o,()=>`The number of elements doesn't match, keys has ${n} elements, the values has ${o} elements.`);for(let u=0;u<n;u++){const p=a[u],m=r[u];H(m),this.tensorMap.set(p,m)}return this.handle})}async find(e,t){this.checkKeyAndValueTensor(e,t);const a=await e.data();return B(()=>{const r=[];for(let n=0;n<a.length;n++){const o=a[n],u=this.findWithDefault(o,t);r.push(u)}return ce(r)})}findWithDefault(e,t){const a=this.tensorMap.get(e);return a??t}checkKeyAndValueTensor(e,t){if(e.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${e.dtype}`);if(t.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${t.dtype}`)}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ju=async(s,e,t,a)=>{switch(s.op){case"HashTable":case"HashTableV2":{const r=a.getHashTableHandleByName(s.name);if(r!=null)return[r];{const n=i("keyDType",s,e,t),o=i("valueDType",s,e,t),u=new Fu(n,o);return a.addHashTable(s.name,u),[u.handle]}}case"InitializeTable":case"InitializeTableV2":case"LookupTableImport":case"LookupTableImportV2":{const r=i("tableHandle",s,e,t,a),n=i("keys",s,e,t),o=i("values",s,e,t);return[await a.getHashTableById(r.id).import(n,o)]}case"LookupTableFind":case"LookupTableFindV2":{const r=i("tableHandle",s,e,t,a),n=i("keys",s,e,t),o=i("defaultValue",s,e,t);return[await a.getHashTableById(r.id).find(n,o)]}case"LookupTableSize":case"LookupTableSizeV2":{const r=i("tableHandle",s,e,t,a);return[a.getHashTableById(r.id).tensorSize()]}default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ru=(s,e,t,a=D)=>{switch(s.op){case"ResizeBilinear":{const r=i("images",s,e,t),n=i("size",s,e,t),o=i("alignCorners",s,e,t),u=i("halfPixelCenters",s,e,t);return[a.image.resizeBilinear(r,[n[0],n[1]],o,u)]}case"ResizeNearestNeighbor":{const r=i("images",s,e,t),n=i("size",s,e,t),o=i("alignCorners",s,e,t),u=i("halfPixelCenters",s,e,t);return[a.image.resizeNearestNeighbor(r,[n[0],n[1]],o,u)]}case"CropAndResize":{const r=i("image",s,e,t),n=i("boxes",s,e,t),o=i("boxInd",s,e,t),u=i("cropSize",s,e,t),p=i("method",s,e,t),m=i("extrapolationValue",s,e,t);return[a.image.cropAndResize(r,n,o,u,p,m)]}case"ImageProjectiveTransformV3":{const r=i("images",s,e,t),n=i("transforms",s,e,t),o=i("outputShape",s,e,t),u=i("fillValue",s,e,t),p=i("interpolation",s,e,t),m=i("fillMode",s,e,t);return[a.image.transform(r,n,p.toLowerCase(),m.toLowerCase(),u,o)]}default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const xu=(s,e,t,a=D)=>{switch(s.op){case"Equal":return[a.equal(i("a",s,e,t),i("b",s,e,t))];case"NotEqual":return[a.notEqual(i("a",s,e,t),i("b",s,e,t))];case"Greater":return[a.greater(i("a",s,e,t),i("b",s,e,t))];case"GreaterEqual":return[a.greaterEqual(i("a",s,e,t),i("b",s,e,t))];case"Less":return[a.less(i("a",s,e,t),i("b",s,e,t))];case"LessEqual":return[a.lessEqual(i("a",s,e,t),i("b",s,e,t))];case"LogicalAnd":return[a.logicalAnd(i("a",s,e,t),i("b",s,e,t))];case"LogicalNot":return[a.logicalNot(i("a",s,e,t))];case"LogicalOr":return[a.logicalOr(i("a",s,e,t),i("b",s,e,t))];case"Select":case"SelectV2":return[a.where(i("condition",s,e,t),i("a",s,e,t),i("b",s,e,t))];case"BitwiseAnd":return[a.bitwiseAnd(i("a",s,e,t),i("b",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Bu=(s,e,t,a=D)=>{switch(s.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[a.matMul(i("a",s,e,t),i("b",s,e,t),i("transposeA",s,e,t),i("transposeB",s,e,t))];case"Einsum":return[a.einsum(i("equation",s,e,t),...i("tensors",s,e,t))];case"Transpose":return[a.transpose(i("x",s,e,t),i("perm",s,e,t))];case"_FusedMatMul":const[r,n]=i("fusedOps",s,e,t),o=r==="biasadd",u=n==="prelu",p=i("numArgs",s,e,t),m=i("leakyreluAlpha",s,e,t);if(o){if(u&&p!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!u&&p!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}const[l,c]=i("args",s,e,t);return[a.fused.matMul({a:i("a",s,e,t),b:i("b",s,e,t),transposeA:i("transposeA",s,e,t),transposeB:i("transposeB",s,e,t),bias:l,activation:n,preluActivationWeights:c,leakyreluAlpha:m})];case"MatrixBandPart":return[a.linalg.bandPart(i("a",s,e,t),i("numLower",s,e,t),i("numUpper",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const qu=(s,e,t,a=D)=>{switch(s.op){case"EuclideanNorm":return[a.euclideanNorm(i("x",s,e,t),i("axis",s,e,t),i("keepDims",s,e,t))];case"FusedBatchNorm":case"FusedBatchNormV2":return[a.batchNorm(i("x",s,e,t),i("mean",s,e,t),i("variance",s,e,t),i("offset",s,e,t),i("scale",s,e,t),i("epsilon",s,e,t))];case"FusedBatchNormV3":return[a.batchNorm(i("x",s,e,t),i("mean",s,e,t),i("variance",s,e,t),i("offset",s,e,t),i("scale",s,e,t),i("epsilon",s,e,t))];case"LRN":return[a.localResponseNormalization(i("x",s,e,t),i("radius",s,e,t),i("bias",s,e,t),i("alpha",s,e,t),i("beta",s,e,t))];case"Softmax":return[a.softmax(i("x",s,e,t))];case"LogSoftmax":return[a.logSoftmax(i("x",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Wu=(s,e,t,a=D)=>{switch(s.op){case"RaggedGather":{const{outputNestedSplits:r,outputDenseValues:n}=a.raggedGather(i("paramsNestedSplits",s,e,t),i("paramsDenseValues",s,e,t),i("indices",s,e,t),i("outputRaggedRank",s,e,t));return r.concat(n)}case"RaggedRange":{const{rtNestedSplits:r,rtDenseValues:n}=a.raggedRange(i("starts",s,e,t),i("limits",s,e,t),i("splits",s,e,t));return[r,n]}case"RaggedTensorToTensor":return[a.raggedTensorToTensor(i("shape",s,e,t),i("values",s,e,t),i("defaultValue",s,e,t),i("rowPartitionTensors",s,e,t),i("rowPartitionTypes",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Hu=(s,e,t,a=D)=>{switch(s.op){case"Max":{const u=i("axis",s,e,t),p=i("keepDims",s,e,t);return[a.max(i("x",s,e,t),u,p)]}case"Mean":{const u=i("axis",s,e,t),p=i("keepDims",s,e,t);return[a.mean(i("x",s,e,t),u,p)]}case"Min":{const u=i("axis",s,e,t),p=i("keepDims",s,e,t);return[a.min(i("x",s,e,t),u,p)]}case"Sum":{const u=i("axis",s,e,t),p=i("keepDims",s,e,t);return[a.sum(i("x",s,e,t),u,p)]}case"All":{const u=i("axis",s,e,t),p=i("keepDims",s,e,t);return[a.all(i("x",s,e,t),u,p)]}case"Any":{const u=i("axis",s,e,t),p=i("keepDims",s,e,t);return[a.any(i("x",s,e,t),u,p)]}case"ArgMax":{const u=i("axis",s,e,t);return[a.argMax(i("x",s,e,t),u)]}case"ArgMin":{const u=i("axis",s,e,t);return[a.argMin(i("x",s,e,t),u)]}case"Prod":{const u=i("axis",s,e,t),p=i("keepDims",s,e,t);return[a.prod(i("x",s,e,t),u,p)]}case"Cumprod":{const u=i("axis",s,e,t),p=i("exclusive",s,e,t),m=i("reverse",s,e,t);return[a.cumprod(i("x",s,e,t),u,p,m)]}case"Cumsum":{const u=i("axis",s,e,t),p=i("exclusive",s,e,t),m=i("reverse",s,e,t);return[a.cumsum(i("x",s,e,t),u,p,m)]}case"Bincount":const r=i("x",s,e,t),n=i("weights",s,e,t),o=i("size",s,e,t);return[a.bincount(r,n,o)];case"DenseBincount":{const u=i("x",s,e,t),p=i("weights",s,e,t),m=i("size",s,e,t),l=i("binaryOutput",s,e,t);return[a.denseBincount(u,p,m,l)]}default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Uu=(s,e,t,a=D)=>{switch(s.op){case"ConcatV2":case"Concat":{const r=i("n",s,e,t),n=i("axis",s,e,t);let o=i("tensors",s,e,t);return o=o.slice(0,r),[a.concat(o,n)]}case"Gather":{const r=i("x",s,e,t),n=i("indices",s,e,t);return[a.gather(r,a.cast(n,"int32"),0)]}case"GatherV2":{const r=i("axis",s,e,t),n=i("batchDims",s,e,t),o=i("x",s,e,t),u=i("indices",s,e,t);return[a.gather(o,a.cast(u,"int32"),r,n)]}case"Reverse":{const r=i("dims",s,e,t),n=[];for(let u=0;u<r.length;u++)r[u]&&n.push(u);const o=i("x",s,e,t);return[a.reverse(o,n)]}case"ReverseV2":{const r=i("axis",s,e,t),n=i("x",s,e,t);return[a.reverse(n,r)]}case"Slice":{const r=i("begin",s,e,t),n=i("size",s,e,t);return[a.slice(i("x",s,e,t),r,n)]}case"StridedSlice":{const r=i("begin",s,e,t),n=i("end",s,e,t),o=i("strides",s,e,t),u=i("beginMask",s,e,t),p=i("endMask",s,e,t),m=i("ellipsisMask",s,e,t),l=i("newAxisMask",s,e,t),c=i("shrinkAxisMask",s,e,t),d=i("x",s,e,t);return[a.stridedSlice(d,r,n,o,u,p,m,l,c)]}case"Pack":return B(()=>{const r=i("axis",s,e,t),n=i("tensors",s,e,t),o=n[0].shape,u=a.squeeze(n[0]).shape,p=n.map(m=>{const l=me(m.shape,o);if(!l&&!me(a.squeeze(m).shape,u))throw new Error("the input tensors shape does not match");return l?m:a.reshape(m,o)});return[a.stack(p,r)]});case"Unpack":{const r=i("axis",s,e,t),n=i("tensor",s,e,t);return a.unstack(n,r)}case"Tile":{const r=i("reps",s,e,t);return[a.tile(i("x",s,e,t),r)]}case"Split":case"SplitV":{const r=i("axis",s,e,t),n=i("numOrSizeSplits",s,e,t),o=i("x",s,e,t);return a.split(o,n,r)}case"ScatterNd":{const r=i("indices",s,e,t),n=i("values",s,e,t),o=i("shape",s,e,t);return[a.scatterND(r,n,o)]}case"GatherNd":{const r=i("x",s,e,t),n=i("indices",s,e,t);return[a.gatherND(r,n)]}case"SparseToDense":{const r=i("sparseIndices",s,e,t),n=i("outputShape",s,e,t),o=i("sparseValues",s,e,t),u=i("defaultValue",s,e,t);return[a.sparseToDense(r,o,n,o.dtype===u.dtype?u:a.cast(u,o.dtype))]}case"TensorScatterUpdate":{const r=i("indices",s,e,t),n=i("values",s,e,t),o=i("tensor",s,e,t);return[a.tensorScatterUpdate(o,r,n)]}default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Gu=(s,e,t,a=D)=>{switch(s.op){case"SparseFillEmptyRows":{const{outputIndices:r,outputValues:n,emptyRowIndicator:o,reverseIndexMap:u}=a.sparse.sparseFillEmptyRows(i("indices",s,e,t),i("values",s,e,t),i("denseShape",s,e,t),i("defaultValue",s,e,t));return[r,n,o,u]}case"SparseReshape":{const{outputIndices:r,outputShape:n}=a.sparse.sparseReshape(i("inputIndices",s,e,t),i("inputShape",s,e,t),i("newShape",s,e,t));return[r,n]}case"SparseSegmentMean":return[a.sparse.sparseSegmentMean(i("data",s,e,t),i("indices",s,e,t),i("segmentIds",s,e,t))];case"SparseSegmentSum":return[a.sparse.sparseSegmentSum(i("data",s,e,t),i("indices",s,e,t),i("segmentIds",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ku=(s,e,t,a=D)=>{switch(s.op){case"FFT":return[a.fft(i("x",s,e,t))];case"IFFT":return[a.ifft(i("x",s,e,t))];case"RFFT":return[a.rfft(i("x",s,e,t))];case"IRFFT":return[a.irfft(i("x",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ju=(s,e,t,a=D)=>{switch(s.op){case"StaticRegexReplace":return[a.string.staticRegexReplace(i("input",s,e,t),i("pattern",s,e,t),i("rewrite",s,e,t),i("replaceGlobal",s,e,t))];case"StringNGrams":{const{nGrams:r,nGramsSplits:n}=a.string.stringNGrams(i("data",s,e,t),i("dataSplits",s,e,t),i("separator",s,e,t),i("nGramWidths",s,e,t),i("leftPad",s,e,t),i("rightPad",s,e,t),i("padWidth",s,e,t),i("preserveShortSequences",s,e,t));return[r,n]}case"StringSplit":{const{indices:r,values:n,shape:o}=a.string.stringSplit(i("input",s,e,t),i("delimiter",s,e,t),i("skipEmpty",s,e,t));return[r,n,o]}case"StringToHashBucketFast":return[a.string.stringToHashBucketFast(i("input",s,e,t),i("numBuckets",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Yu=(s,e,t,a=D)=>{switch(s.op){case"Cast":return[a.cast(i("x",s,e,t),i("dtype",s,e,t))];case"ExpandDims":{const r=i("axis",s,e,t);return[a.expandDims(i("x",s,e,t),r)]}case"Squeeze":{const r=i("axis",s,e,t);return[a.squeeze(i("x",s,e,t),r)]}case"Reshape":return[a.reshape(i("x",s,e,t),i("shape",s,e,t))];case"EnsureShape":return[a.ensureShape(i("x",s,e,t),i("shape",s,e,t))];case"MirrorPad":return[a.mirrorPad(i("x",s,e,t),i("padding",s,e,t),i("mode",s,e,t))];case"PadV2":case"Pad":return[a.pad(i("x",s,e,t),i("padding",s,e,t),i("constantValue",s,e,t))];case"SpaceToBatchND":{const r=i("blockShape",s,e,t),n=i("paddings",s,e,t);return[a.spaceToBatchND(i("x",s,e,t),r,n)]}case"BatchToSpaceND":{const r=i("blockShape",s,e,t),n=i("crops",s,e,t);return[a.batchToSpaceND(i("x",s,e,t),r,n)]}case"DepthToSpace":{const r=i("blockSize",s,e,t),n=i("dataFormat",s,e,t).toUpperCase();return[a.depthToSpace(i("x",s,e,t),r,n)]}case"BroadcastTo":return[a.broadcastTo(i("x",s,e,t),i("shape",s,e,t))];case"BroadcastArgs":return[a.broadcastArgs(i("s0",s,e,t),i("s1",s,e,t))];default:throw TypeError(`Node type ${s.op} is not implemented`)}};/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function bt(s,e,t,a,r=B){const n=((o,u,p)=>{switch(o.category){case"arithmetic":return r(()=>Ou(o,u,p));case"basic_math":return r(()=>_u(o,u,p));case"control":return Du(o,u,p);case"convolution":return r(()=>Lu(o,u,p));case"creation":return r(()=>Cu(o,u,p));case"dynamic":return zu(o,u,p);case"evaluation":return r(()=>Pu(o,u,p));case"image":return r(()=>Ru(o,u,p));case"graph":return r(()=>Vu(o,u,p));case"logical":return r(()=>xu(o,u,p));case"matrices":return r(()=>Bu(o,u,p));case"normalization":return r(()=>qu(o,u,p));case"ragged":return r(()=>Wu(o,u,p));case"reduction":return r(()=>Hu(o,u,p));case"slice_join":return r(()=>Uu(o,u,p));case"sparse":return r(()=>Gu(o,u,p));case"spectral":return r(()=>Ku(o,u,p));case"string":return r(()=>Ju(o,u,p));case"transformation":return r(()=>Yu(o,u,p));case"hash_table":return ju(o,u,p,a);case"custom":const m=Zt(o.op);if(m&&m.customExecutor)return m.customExecutor(new vu(o,u,p));throw TypeError(`Custom op ${o.op} is not registered.`);default:throw TypeError(`Unknown op '${o.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(s,e,t);return ve(n)?n.then(o=>[].concat(o)):[].concat(n)}class Tt{constructor(e={},t={},a={},r={},n){this.weightMap=e,this.tensorArrayMap=t,this.tensorListMap=a,this.functionMap=r,this.parseNodeNameCache=n,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(e,t){return{id:e,frameName:t,iterationId:0}}set currentContext(e){this.contexts!==e&&(this.contexts=e,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){const e=[];for(let t=0;t<this.contexts.length-1;t++){const a=this.contexts.slice(0,this.contexts.length-t);e.push(this.contextIdforContexts(a))}e.push(""),this._currentContextIds=e}contextIdforContexts(e){return e?e.map(t=>t.id===0&&t.iterationId===0?"":`${t.frameName}-${t.iterationId}`).join("/"):""}enterFrame(e){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,e)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;const e=Object.assign({},this.contexts[this.contexts.length-1]);e.iterationId+=1,e.id=this.lastId,this.contexts.splice(-1,1,e),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(e){return this.weightMap[e]}addTensorArray(e){this.tensorArrayMap[e.id]=e}getTensorArray(e){return this.tensorArrayMap[e]}addTensorList(e){this.tensorListMap[e.id]=e}getTensorList(e){return this.tensorListMap[e]}dispose(e){for(const t in this.tensorArrayMap)this.tensorArrayMap[t].clearAndClose(e);for(const t in this.tensorListMap)this.tensorListMap[t].clearAndClose(e)}}/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function wt(s,e,t,a){const r=new Set,n=[];let o=null,u=null;const p=new Set,m=new Set(Object.keys(s).map(d=>F(d)[0]));a=a||[];const l=new Set(a.map(d=>F(d.name)[0])),c=[...e];for(;c.length>0;){const d=c.pop();if((Q(d)||ap(d)||rp(d))&&o==null&&(o=d,u=o.children.map(f=>f.name).filter(f=>r.has(f))),r.add(d.name),t[d.name]==null&&!m.has(d.name)&&!l.has(d.name)){if(d.inputs.length===0){n.push(d.name);continue}d.inputs.forEach(f=>{p.has(f.name)||(p.add(f.name),c.push(f))})}}return{inputs:s,outputs:e,usedNodes:r,missingInputs:n,dynamicNode:o,syncInputs:u}}function Xu(s,e){const{usedNodes:t,inputs:a}=e,r=Object.keys(a).map(h=>F(h)[0]).map(h=>s.nodes[h]),n=s.initNodes||[],o=h=>t.has(typeof h=="string"?h:h.name);function u(h){return[...new Map(h.map(b=>[b.name,b])).values()]}const p=u([...r,...s.weights,...n]).filter(o),m=u([...p,...Object.values(s.nodes)]).filter(o),l=new Map(m.map(h=>[h.name,h])),c={};for(const h of m){c[h.name]=c[h.name]||0;for(const b of h.children)o(b)||(c[b.name]=Number.POSITIVE_INFINITY),c[b.name]=(c[b.name]||0)+1}const d=Object.entries(c).filter(([,h])=>h===0).map(([h])=>h),f=[...d];for(;d.length>0;){const h=d.pop(),b=l.get(h);for(const O of b.children.filter(o))--c[O.name]===0&&(f.push(O.name),d.push(O.name))}const g=f.map(h=>l.get(h)),y=Zu(g,p);return Qu(y,p),y}function Zu(s,e){const t=new Map(s.map(o=>[o.name,o])),a=e.map(o=>o.name),r=new Set(a);for(;a.length>0;){const o=a.pop(),u=t.get(o);for(const p of u.children)!t.has(p.name)||r.has(p.name)||(r.add(p.name),a.push(p.name))}return s.filter(o=>r.has(o.name))}class Ne extends Error{constructor(e){super(`NodesExecutionOrderError: ${e}`)}}function Qu(s,e){const t=new Map(s.map((u,p)=>[u.name,p])),a=new Set(e.map(u=>u.name)),r=u=>a.has(typeof u=="string"?u:u.name),n=new Set(s.map(u=>u.name)),o=u=>n.has(typeof u=="string"?u:u.name);for(const u of s){for(const p of u.children.filter(o)){if(!t.has(p.name))throw new Ne(`Child ${p.name} of node ${u.name} is unreachable.`);if(t.get(u.name)>t.get(p.name))throw new Ne(`Node ${u.name} is scheduled to run after its child ${p.name}.`)}if(!r(u))for(const p of u.inputs){if(!t.has(p.name))throw new Ne(`Input ${p.name} of node ${u.name} is unreachable.`);if(t.get(p.name)>t.get(u.name))throw new Ne(`Node ${u.name} is scheduled to run before its input ${p.name}.`)}}}function Mu(s){const e=new Map(s.map((u,p)=>[u.name,p])),t=Number.MAX_SAFE_INTEGER,a=s.map((u,p)=>Q(u)?t:p),r=u=>{const p=a[e.get(u.name)];return p??-1},n=s.map((u,p)=>u.children.map(r).reduce((m,l)=>Math.max(m,l),a[p])),o=new Map;for(let u=0;u<s.length;++u){const p=n[u];if(p===t)continue;const m=s[u],l=s[p];o.has(l.name)||o.set(l.name,[]),o.get(l.name).push(m)}return o}const ep=new Set(["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"]),tp=new Set(["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"]),sp=new Set(["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"]);function Q(s){return ep.has(s.op)}function ap(s){return tp.has(s.op)}function rp(s){return sp.has(s.op)}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class _e{get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(e){const t=Object.keys(e).map(a=>e[a].map(r=>r.id));this._weightIds=[].concat(...t),this._weightMap=e}set resourceManager(e){this._resourceManager=e}get inputs(){return this._inputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(e=>e.signatureKey||e.name)}get outputNodes(){return this._outputs.map(e=>{const t=e.signatureKey||e.name;return e.defaultOutput?`${t}:${e.defaultOutput}`:t})}get functions(){return Object.keys(this._functions).reduce((e,t)=>(e[t]=this._functions[t].signature,e),{})}constructor(e,t){this.graph=e,this.parent=t,this.compiledMap=new Map,this.parseNodeNameCache=new Map,this._weightMap={},this.SEPARATOR=",",this._functions={},this._functionExecutorMap={},this.keepIntermediateTensors=!1,this._outputs=e.outputs,this._inputs=e.inputs,this._initNodes=e.initNodes,this._signature=e.signature,this._functions=e.functions,e.functions!=null&&Object.keys(e.functions).forEach(a=>{this._functionExecutorMap[a]=new _e(e.functions[a],this)})}getCompilationKey(e,t){const a=e.map(n=>n.name).sort(),r=t.map(n=>n.name).sort();return a.join(this.SEPARATOR)+"--"+r.join(this.SEPARATOR)}compile(e,t){const a=wt(e,t,this.weightMap,this._initNodes),{missingInputs:r,dynamicNode:n,syncInputs:o}=a;if(n!=null)throw new Error(`This execution contains the node '${n.name}', which has the dynamic op '${n.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${o}]`);if(r.length>0){const m=t.map(c=>c.name),l=Object.keys(e);throw new Error(`Cannot compute the outputs [${m}] from the provided inputs [${l}]. Missing the following inputs: [${r}]`)}const u=Xu(this.graph,a),p=Mu(u);return{orderedNodes:u,nodeLiveUntilMap:p}}cloneAndKeepTensor(e){if(e==null)return null;const t=e.clone();return H(t),t}cloneTensorList(e){return e?e.map(a=>this.cloneAndKeepTensor(a)):null}cloneTensorMap(e){return Object.fromEntries(Object.entries(e).map(([t,a])=>[t,this.cloneTensorList(a)]))}execute(e,t){this.disposeIntermediateTensors(),e=this.mapInputs(e);const a=Object.keys(e).sort();this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t);const r=a.map(d=>this.graph.nodes[F(d)[0]]),n=t.map(d=>F(d)[0]),o=new Set(n);let u=n.map(d=>this.graph.nodes[d]);u.length===0&&(u=this._outputs);const p=this.getCompilationKey(r,u);let m=this.compiledMap.get(p);m==null&&(m=this.compile(e,u),this.compiledMap.set(p,m));try{this.keepIntermediateTensors=Y().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(d){this.keepIntermediateTensors=!1,console.warn(d.message)}const l={},c={};return B(()=>{const d=new Tt(this.weightMap,l,c,this.functionExecutorMap,this.parseNodeNameCache),f=Object.assign({},this.weightMap);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap)),Object.keys(e).forEach(b=>{const[O,_]=F(b,d),T=[];T[_]=e[b],f[O]=T,this.keepIntermediateTensors&&(this.clonedTensorsMap[O]=this.cloneTensorList(T))});const g=this.getFrozenTensorIds(f),{orderedNodes:y,nodeLiveUntilMap:h}=m;for(const b of y){if(f[b.name])continue;const O=bt(b,f,d,this._resourceManager);if(ve(O))throw new Error(`The execution of the op '${b.op}' returned a promise. Please use model.executeAsync() instead.`);f[b.name]=O,this.keepIntermediateTensors&&(this.clonedTensorsMap[b.name]=this.cloneTensorList(O)),this.checkTensorForDisposalWithNodeLiveUntilInfo(b,f,d,g,o,h.get(b.name))}return this.parent==null&&d.dispose(g),t.map(b=>$(b,f,d))})}getFrozenTensorIds(e){const t=[].concat.apply([],Object.keys(e).map(a=>e[a]).map(a=>a.map(r=>r.id)));return new Set(t)}checkTensorForDisposal(e,t,a,r,n,o,u){if(!(Q(t)||o.has(e))){for(const p of a[e])p!=null&&(u[p.id]=(u[p.id]||0)+t.children.length);for(const p of t.inputs){if(Q(p))continue;const m=ht(p.name,a,r);if(m!=null)for(const l of m){if(!l||l.kept||n.has(l.id))continue;const c=u[l.id];c===1?(l.dispose(),delete u[l.id]):c!=null&&u[l.id]--}}}}checkTensorForDisposalWithNodeLiveUntilInfo(e,t,a,r,n,o){function u(p){return Q(p)||n.has(p.name)}if(!(Q(e)||o==null))for(const p of o){if(u(p))continue;const m=ht(p.name,t,a);for(const l of m)!l||l.kept||r.has(l.id)||l.dispose()}}async executeAsync(e,t){return this._executeAsync(e,t)}disposeIntermediateTensors(){this.clonedTensorsMap&&(Object.values(this.clonedTensorsMap).forEach(e=>{for(const t of e)t&&!t.isDisposed&&t.dispose()}),this.clonedTensorsMap=null)}getIntermediateTensors(){return this.clonedTensorsMap}async _executeAsync(e,t,a=!1,r={},n={}){this.disposeIntermediateTensors(),a||(e=this.mapInputs(e),this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t));try{this.keepIntermediateTensors=Y().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(d){this.keepIntermediateTensors=!1,console.warn(d.message)}const o=new Tt(this.weightMap,r,n,this.functionExecutorMap,this.parseNodeNameCache);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap));const u=await this.executeWithControlFlow(e,o,t,a),p=t.map(d=>$(d,u,o)),m=p.map(d=>d.id),l=Object.keys(e).map(d=>e[d].id),c=new Set([...m,...l,...this.weightIds]);return Object.values(u).forEach(d=>{d.forEach(f=>{f&&!f.isDisposed&&!c.has(f.id)&&f.dispose()})}),this.parent==null&&o.dispose(c),p}async executeFunctionAsync(e,t,a){const r=e.reduce((n,o,u)=>(n[this.inputs[u].name]=o,n),{});return this._executeAsync(r,this.outputNodes,!0,t,a)}async executeWithControlFlow(e,t,a,r){const n=Object.keys(e),o=n.map(T=>this.graph.nodes[F(T)[0]]),u=a.map(T=>F(T)[0]),p=new Set(u);let m=u.map(T=>this.graph.nodes[T]);m.length===0&&(m=this._outputs);const{usedNodes:l,missingInputs:c,dynamicNode:d,syncInputs:f}=wt(e,m,this.weightMap,this._initNodes),g=[...o,...this.graph.weights,...this._initNodes||[]].map(T=>({node:T,contexts:t.currentContext})),y=Object.assign({},this.weightMap);Object.keys(e).forEach(T=>{const[S,k]=F(T),I=[];I[k]=e[T],y[S]=I});const h={},b=this.getFrozenTensorIds(y),O={};for(;g.length>0;){const T=this.processStack(o,g,t,y,O,b,p,h,l);await Promise.all(T)}d==null&&!r&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");const _=m.filter(T=>!Q(T)&&!$(T.name,y,t)).map(T=>T.name);if(_.length>0){let T="";throw d!=null&&(T=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${f}]`),new Error(`Cannot compute the outputs [${_}] from the provided inputs [${n}]. Consider providing the following inputs: [${c}]. ${T}`)}return y}processStack(e,t,a,r,n,o,u,p,m){const l=[];for(;t.length>0;){const c=t.pop();a.currentContext=c.contexts;let d="";if(c.node.op==="Enter"&&i("isConstant",c.node,r,a)&&([d]=q(c.node.name,a)),r[c.node.name]==null){const f=bt(c.node,r,a,this._resourceManager);d||([d]=q(c.node.name,a));const g=a.currentContext;ve(f)?l.push(f.then(y=>(r[d]=y,this.keepIntermediateTensors&&(this.clonedTensorsMap[d]=this.cloneTensorList(y)),a.currentContext=g,this.checkTensorForDisposal(d,c.node,r,a,o,u,p),this.processChildNodes(c.node,t,a,r,n,m),y))):(r[d]=f,this.keepIntermediateTensors&&(this.clonedTensorsMap[d]=this.cloneTensorList(f)),this.checkTensorForDisposal(d,c.node,r,a,o,u,p),this.processChildNodes(c.node,t,a,r,n,m))}else this.processChildNodes(c.node,t,a,r,n,m)}return l}processChildNodes(e,t,a,r,n,o){e.children.forEach(u=>{const[p]=q(u.name,a);n[p]||!o.has(u.name)||(u.op==="Merge"?u.inputNames.some(m=>!!$(m,r,a))&&(n[p]=!0,t.push({contexts:a.currentContext,node:u})):u.inputNames.every(m=>!!$(m,r,a))&&(n[p]=!0,t.push({contexts:a.currentContext,node:u})))})}dispose(){Object.keys(this.weightMap).forEach(e=>this.weightMap[e].forEach(t=>t.dispose()))}checkInputShapeAndType(e){Object.keys(e).forEach(t=>{const a=e[t],[r]=F(t),n=this.graph.nodes[r];if(n.attrParams.shape&&n.attrParams.shape.value){const o=n.attrParams.shape.value,u=o.length===a.shape.length&&a.shape.every((p,m)=>o[m]===-1||o[m]===p);w(u,()=>`The shape of dict['${n.name}'] provided in model.execute(dict) must be [${o}], but was [${a.shape}]`)}n.attrParams.dtype&&n.attrParams.dtype.value&&w(a.dtype===n.attrParams.dtype.value,()=>`The dtype of dict['${n.name}'] provided in model.execute(dict) must be ${n.attrParams.dtype.value}, but was ${a.dtype}`)})}mapInputs(e){var t,a;const r={};for(const n in e){const o=(a=(t=this._signature)===null||t===void 0?void 0:t.inputs)===null||a===void 0?void 0:a[n];o!=null?r[o.name]=e[n]:r[n]=e[n]}return r}checkInputs(e){const t=Object.keys(e).filter(a=>{const[r]=F(a);return this.graph.nodes[r]==null});if(t.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${t}] that are not part of graph`)}mapOutputs(e){return e.map(t=>{var a,r;const n=(r=(a=this._signature)===null||a===void 0?void 0:a.outputs)===null||r===void 0?void 0:r[t];return n!=null?n.name:t},{})}checkOutputs(e){e.forEach(t=>{const[a]=F(t);if(!this.graph.nodes[a])throw new Error(`The output '${t}' is not found in the graph`)})}}class np{constructor(e={},t={}){this.hashTableNameToHandle=e,this.hashTableMap=t}addHashTable(e,t){this.hashTableNameToHandle[e]=t.handle,this.hashTableMap[t.id]=t}getHashTableHandleByName(e){return this.hashTableNameToHandle[e]}getHashTableById(e){return this.hashTableMap[e]}dispose(){for(const e in this.hashTableMap)this.hashTableMap[e].clearAndClose(),delete this.hashTableMap[e];for(const e in this.hashTableNameToHandle)this.hashTableNameToHandle[e].dispose(),delete this.hashTableNameToHandle[e]}}/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ip="?tfjs-format=file",op="model.json";class up{get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}constructor(e,t={},a=Xt){this.modelUrl=e,this.loadOptions=t,this.version="n/a",this.io=a,t==null&&(this.loadOptions={}),this.resourceManager=new np}findIOHandler(){const e=this.modelUrl;if(e.load!=null)this.handler=e;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(e,this.loadOptions);else{const t=this.io.getLoadHandlers(e,this.loadOptions);if(t.length===0)t.push(this.io.browserHTTPRequest(e,this.loadOptions));else if(t.length>1)throw new Error(`Found more than one (${t.length}) load handlers for URL '${[e]}'`);this.handler=t[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");const e=this.handler.load();return ve(e)?e.then(t=>t.getWeightStream==null?this.loadSync(t):this.loadStreaming(t)):this.loadSync(e)}loadSync(e){const t=this.io.decodeWeights(e.weightData,e.weightSpecs);return this.loadWithWeightMap(e,t)}async loadStreaming(e){if(e.getWeightStream==null)throw new Error("Model artifacts missing streamWeights function");const t=await Rt(e.getWeightStream(),e.weightSpecs);return this.loadWithWeightMap(e,t)}loadWithWeightMap(e,t){this.artifacts=e;const a=this.artifacts.modelTopology;let r=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){const n=this.artifacts.userDefinedMetadata;n.signature!=null&&(r=n.signature),n.structuredOutputKeys!=null&&(this.structuredOutputKeys=n.structuredOutputKeys)}if(this.signature=r,this.version=`${a.versions.producer}.${a.versions.minConsumer}`,this.executor=new _e(ft.Instance.transformGraph(a,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(t),this.executor.resourceManager=this.resourceManager,e.modelInitializer!=null&&e.modelInitializer.node!=null){const n=ft.Instance.transformGraph(e.modelInitializer);this.initializer=new _e(n),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializerSignature=e.initializerSignature}return!0}async save(e,t){if(typeof e=="string"){const a=this.io.getSaveHandlers(e);if(a.length===0)throw new Error(`Cannot find any save handlers for URL '${e}'`);if(a.length>1)throw new Error(`Found more than one (${a.length}) save handlers for URL '${e}'`);e=a[0]}if(e.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return e.save(this.artifacts)}addStructuredOutputNames(e){if(this.structuredOutputKeys){const t=e instanceof Se?[e]:e,a={};return t.forEach((r,n)=>a[this.structuredOutputKeys[n]]=r),a}return e}predict(e,t){const a=this.execute(e,this.outputNodes);return this.addStructuredOutputNames(a)}async predictAsync(e,t){const a=await this.executeAsync(e,this.outputNodes);return this.addStructuredOutputNames(a)}normalizeInputs(e){var t;if(!(e instanceof Se)&&!Array.isArray(e)){const n=(t=this.signature)===null||t===void 0?void 0:t.inputs;if(n!=null)for(const o in n){const u=n[o];u.resourceId!=null&&(e[o]=this.resourceIdToCapturedInput[u.resourceId])}return e}e=Array.isArray(e)?e:[e];const a=Object.keys(this.resourceIdToCapturedInput).length;if(e.length+a!==this.inputNodes.length)throw new Error(`Input tensor count mismatch, the graph model has ${this.inputNodes.length-a} non-resource placeholders, while there are ${e.length} input tensors provided.`);let r=0;return this.inputNodes.reduce((n,o)=>{var u,p,m;const l=(m=(p=(u=this.signature)===null||u===void 0?void 0:u.inputs)===null||p===void 0?void 0:p[o])===null||m===void 0?void 0:m.resourceId;return l!=null?n[o]=this.resourceIdToCapturedInput[l]:n[o]=e[r++],n},{})}normalizeOutputs(e){return e=e||this.outputNodes,Array.isArray(e)?e:[e]}executeInitializerGraph(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.execute({},[]):this.initializer.execute({},Object.keys(this.initializerSignature.outputs))}async executeInitializerGraphAsync(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.executeAsync({},[]):this.initializer.executeAsync({},Object.keys(this.initializerSignature.outputs))}setResourceIdToCapturedInput(e){if(this.resourceIdToCapturedInput={},this.initializerSignature){const t=this.initializerSignature.outputs,a=Object.keys(t);for(let r=0;r<a.length;r++){const n=a[r],o=t[n];this.resourceIdToCapturedInput[o.resourceId]=e[r]}}}execute(e,t){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(this.executeInitializerGraph()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);const a=this.executor.execute(e,t);return a.length>1?a:a[0]}async executeAsync(e,t){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(await this.executeInitializerGraphAsync()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);const a=await this.executor.executeAsync(e,t);return a.length>1?a:a[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(e){return Object.keys(e).reduce((t,a)=>(t[a]=[e[a]],t),{})}dispose(){this.executor.dispose(),this.initializer&&(this.initializer.dispose(),this.resourceIdToCapturedInput&&qt(this.resourceIdToCapturedInput)),this.resourceManager.dispose()}}async function pp(s,e={},t=Xt){if(s==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");e==null&&(e={}),e.fromTFHub&&typeof s=="string"&&(s=mp(s));const a=new up(s,e,t);return await a.load(),a}function mp(s){return s.endsWith("/")||(s=s+"/"),`${s}${op}${ip}`}const St={1:{name:"Hello",color:"red"},2:{name:"Thank You",color:"yellow"},3:{name:"I Love You",color:"lime"},4:{name:"Yes",color:"blue"},5:{name:"No",color:"purple"}};class lp{constructor(e=.5){this.positions=new Map,this.smoothing=e}smooth(e,t,a,r,n){const o=`${e}`,u=this.positions.get(o);if(!u){const m={x:t,y:a,width:r,height:n};return this.positions.set(o,m),m}const p={x:u.x+(t-u.x)*(1-this.smoothing),y:u.y+(a-u.y)*(1-this.smoothing),width:u.width+(r-u.width)*(1-this.smoothing),height:u.height+(n-u.height)*(1-this.smoothing)};return this.positions.set(o,p),p}clear(){this.positions.clear()}}const cp=new lp(.3),dp=(s,e,t,a,r,n,o)=>{var u,p;o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high";for(let m=0;m<s.length;m++)if(s[m]&&e[m]&&t[m]>a){const[l,c,d,f]=s[m],g=e[m],y=((u=St[g])==null?void 0:u.name)||`Class ${g}`,h=((p=St[g])==null?void 0:p.color)||"white",b=c*r,O=l*n,_=f*r/2,T=d*n/1.5,S=cp.smooth(m,b,O,_,T);o.strokeStyle=h,o.lineWidth=4,o.shadowColor=h,o.shadowBlur=8,o.beginPath(),vt(o,S.x,S.y,S.width,S.height,8),o.stroke(),o.shadowBlur=0;const k=Math.round(t[m]*100),I=`${y} ${k}%`;o.font="bold 18px system-ui, -apple-system, sans-serif",o.textBaseline="top";const C=o.measureText(I).width,L=24,j=8,G=S.x,K=S.y-L-j-4;o.fillStyle=h,o.globalAlpha=.9,o.beginPath(),vt(o,G,K,C+j*2,L+j,6),o.fill(),o.globalAlpha=1,o.fillStyle="white",o.shadowColor="rgba(0, 0, 0, 0.8)",o.shadowBlur=4,o.fillText(I,G+j,K+j),o.shadowBlur=0}};function vt(s,e,t,a,r,n){s.beginPath(),s.moveTo(e+n,t),s.lineTo(e+a-n,t),s.quadraticCurveTo(e+a,t,e+a,t+n),s.lineTo(e+a,t+r-n),s.quadraticCurveTo(e+a,t+r,e+a-n,t+r),s.lineTo(e+n,t+r),s.quadraticCurveTo(e,t+r,e,t+r-n),s.lineTo(e,t+n),s.quadraticCurveTo(e,t,e+n,t),s.closePath()}const Ot={1:{name:"Hello",color:"red"},2:{name:"Thank You",color:"yellow"},3:{name:"I Love You",color:"lime"},4:{name:"Yes",color:"blue"},5:{name:"No",color:"purple"}},_t="https://kivoe-sign-model.s3.eu-gb.cloud-object-storage.appdomain.cloud/model.json",Et=.75,hp=()=>{const{videoCommunication:s}=xn(T=>T.settings),e=Bn(),t=z.useRef(null),a=z.useRef(null),r=z.useRef(null),[n,o]=z.useState(""),[u,p]=z.useState(0),[m,l]=z.useState(0),[c,d]=z.useState(0),[f,g]=z.useState(!1),y=z.useCallback(T=>{e(lt(T))},[e]),h=z.useCallback(()=>{o("")},[]),b=z.useCallback((T,S)=>{e(qn({[T]:S}))},[e]),O=z.useCallback(T=>{e(lt({isActive:T}))},[e]),_=z.useCallback(async()=>{var C;if(!((C=t.current)!=null&&C.video)||t.current.video.readyState!==4||!a.current){r.current=requestAnimationFrame(_);return}const T=performance.now(),S=t.current.video,k=S.videoWidth,I=S.videoHeight;S.width=k,S.height=I;const P=t.current.canvas;if(!P){r.current=requestAnimationFrame(_);return}P.width=k,P.height=I;try{const L=Vo(S),j=Bt.resizeBilinear(L,[640,480]),G=j.cast("int32"),K=G.expandDims(0),ae=await a.current.executeAsync(K),es=await ae[1].array(),at=await ae[2].array(),re=await ae[4].array(),ts=performance.now(),Le=Math.round(ts-T),ss=re[0]?Math.max(...re[0]):0,as=Le>0?Math.round(1e3/Le):0;l(Le),p(Math.round(ss*100)),d(as);const Ce=[];if(re[0]){for(let J=0;J<re[0].length;J++)if(re[0][J]>Et){const X=at[0][J];Ot[X]&&Ce.push(Ot[X].name)}}if(Ce.length>0){const J=Ce[0];o(X=>{const rt=X.trim().split(" ").filter(rs=>rs);return rt[rt.length-1]===J?X:X?`${X} ${J}`:J})}const ye=P.getContext("2d");ye.save(),ye.clearRect(0,0,P.width,P.height),dp(es[0],at[0],re[0],Et,k,I,ye),ye.restore(),qt([L,j,G,K,ae])}catch(L){console.error("[Detection] Error during detection:",L)}r.current=requestAnimationFrame(_)},[]);return z.useEffect(()=>{if(!(s!=null&&s.isActive)){r.current&&cancelAnimationFrame(r.current);return}return(async()=>{if(!a.current){g(!0);try{console.log("[Detection] Loading model from:",_t),a.current=await pp(_t),console.log("[Detection] ✅ Model loaded successfully"),g(!1)}catch(S){console.error("[Detection] ❌ Error loading model:",S),g(!1);return}}r.current=requestAnimationFrame(_)})(),()=>{r.current&&cancelAnimationFrame(r.current)}},[s==null?void 0:s.isActive,_]),V.jsxs("div",{className:"w-full h-full flex flex-col gap-4 pb-10",children:[V.jsxs("div",{className:"flex flex-col gap-4",children:[V.jsxs("div",{className:"flex items-center justify-between px-2",children:[V.jsx("p",{className:"!text-sm font-medium text-text",children:"Camera"}),V.jsxs("div",{className:"flex items-center gap-3",children:[f&&V.jsx("span",{className:"text-xs text-text/70",children:"Loading model..."}),V.jsx(jn,{checked:(s==null?void 0:s.isActive)??!1,onChange:O})]})]}),V.jsx("div",{className:"h-[80vh]",children:V.jsx(Rn,{ref:t,isActive:(s==null?void 0:s.isActive)??!1,onStatusChange:y})})]}),V.jsxs("div",{className:"flex flex-col h-full gap-4",children:[V.jsxs("div",{className:"flex items-center justify-between w-full gap-4",children:[V.jsx(Wn,{translationText:n,onClear:h}),V.jsx(Hn,{accuracy:u,latency:m,frameRate:c,isActive:(s==null?void 0:s.isActive)??!1})]}),V.jsx(Un,{settings:s==null?void 0:s.accessibility,onToggle:b})]})]})},wp=z.memo(hp);export{wp as default};
