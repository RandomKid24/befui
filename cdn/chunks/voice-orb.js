import{j as w}from"./jsx-runtime.js";import{r as x}from"./bundle.js";import{c as y}from"./utils.js";const z={aurora:["#5b4bff","#18c8ff","#ff5fc4","#ffd27a"],sunset:["#ff3d77","#ff8a3d","#ffd24d","#a23dff"],lagoon:["#0a5cff","#12c2f2","#5ff5c0","#7b6bff"],meadow:["#00a86b","#9be22d","#ffd633","#17c3d9"]},V="attribute vec2 p; varying vec2 v; void main() { v = p; gl_Position = vec4(p, 0.0, 1.0); }",W=`
precision highp float;
varying vec2 v;
uniform float flow, spin, height, loops, guided, done, pixel;
uniform vec3 a, b, c, d;

vec3 ink(vec2 q) {
  for (int i = 1; i < 5; i++) {
    float k = float(i);
    q.x += 0.62 / k * sin(k * 1.7 * q.y + flow * 0.9 + k * 1.3);
    q.y += 0.62 / k * cos(k * 1.5 * q.x + flow * 0.7 + k * 2.1);
  }
  vec3 col = mix(a, b, smoothstep(-0.7, 0.8, sin(q.x * 1.6 + q.y * 0.5)));
  col = mix(col, c, smoothstep(0.0, 0.95, sin(q.y * 1.9 - q.x * 0.6 + 1.0)));
  return mix(col, d, smoothstep(0.45, 1.0, sin(q.x * 1.3 - q.y * 1.5 + 2.6)) * 0.9);
}

void main() {
  float angle = atan(v.y, v.x), far = length(v);
  float ripple = 0.5 * sin(3.0 * angle + flow * 2.1) + 0.3 * sin(5.0 * angle - flow * 2.9) + 0.2 * sin(2.0 * angle + flow * 1.3);
  float radius = 0.68 + height * (0.05 + 0.085 * ripple) + loops * (1.0 - guided) * 0.012 * sin(flow * 2.0);
  vec2 p = v / radius;
  float r = length(p), inside = 1.0 - smoothstep(1.0 - pixel / radius, 1.0 + pixel / radius, r);
  float z = sqrt(max(0.0, 1.0 - r * r));

  // look through the glass: the middle is magnified, and thinking stirs it into a whirl
  vec2 q = p * (1.35 - 0.6 * z);
  float stir = spin + loops * (1.0 - guided) * 3.2 * (1.0 - min(r, 1.0));
  q = mat2(cos(stir), -sin(stir), sin(stir), cos(stir)) * q;
  vec3 col = ink(q);

  // a job fills it like a glass
  float surface = mix(-1.12, 1.12, done) + 0.045 * sin(p.x * 5.0 + flow * 2.4) + 0.025 * sin(p.x * 9.0 - flow * 3.1);
  float liquid = mix(1.0, 1.0 - smoothstep(-0.012, 0.012, p.y - surface), guided);
  float line = guided * exp(-pow((p.y - surface) / 0.035, 2.0)) * step(0.005, done) * step(done, 0.995);

  // light from the upper left, a bright rim, and depth at the bottom
  float light = dot(vec3(p, z), normalize(vec3(-0.45, 0.65, 0.6)));
  float rim = pow(1.0 - z, 3.0);
  col *= 0.86 + 0.26 * light;
  col = mix(col, vec3(1.0), 0.4 * rim * smoothstep(-0.2, 0.9, light + 0.3));
  col += 0.3 * line;
  float gloss = exp(-dot((p - vec2(-0.34, 0.5)) * vec2(1.5, 2.6), (p - vec2(-0.34, 0.5)) * vec2(1.5, 2.6)) * 5.0) * 0.55;
  vec3 glass = mix(a, b, 0.5 + 0.5 * p.x);
  float body = mix(0.10 + 0.45 * rim, 1.0, liquid);
  col = mix(glass, col, liquid);
  // the highlight lies on top of the glass, so it stays white where the glass is empty
  float solid = gloss + body * (1.0 - gloss);
  col = (col * body * (1.0 - gloss) + gloss) / solid;
  body = solid;

  // coloured light falls on the page around it
  float reach = max(0.0, far - radius);
  float halo = exp(-reach * (13.0 - 4.5 * height)) * (0.34 + 0.3 * height) * (1.0 - smoothstep(0.82, 1.0, far)) * mix(1.0, 0.35 + 0.65 * done, guided);
  vec3 around = mix(mix(a, c, 0.5 + 0.5 * sin(angle + flow * 0.6)), b, 0.5 + 0.5 * cos(angle * 2.0 - flow * 0.4));
  float alpha = mix(halo, body, inside);
  gl_FragColor = vec4(clamp(mix(around, col, inside), 0.0, 1.0) * alpha, alpha);
}`,G={height:11,loops:4,guided:5,done:3},Y={idle:"Idle",listening:"Listening",speaking:"Speaking",thinking:"Thinking",progress:"Working"},E=o=>Math.min(1,Math.max(0,o||0)),O=o=>[1,3,5].map(r=>parseInt(o.slice(r,r+2),16)/255);function X(o,r){const e=o.getContext("webgl",{premultipliedAlpha:!0,antialias:!1}),t=e?.createProgram();if(!e||!t)return null;for(const[s,p]of[[e.VERTEX_SHADER,V],[e.FRAGMENT_SHADER,r]]){const i=e.createShader(s);if(!i)return null;e.shaderSource(i,p),e.compileShader(i),e.attachShader(t,i)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const m=e.getAttribLocation(t,"p");e.enableVertexAttribArray(m),e.vertexAttribPointer(m,2,e.FLOAT,!1,0,0);const l=Object.fromEntries(["flow","spin","height","loops","guided","done","pixel","aspect","a","b","c","d"].map(s=>[s,e.getUniformLocation(t,s)]));return(s,p)=>{const i=Math.min(window.devicePixelRatio||1,2),n=Math.round(o.clientWidth*i),a=Math.round(o.clientHeight*i);if(!(!n||!a)){(o.width!==n||o.height!==a)&&(o.width=n,o.height=a),e.viewport(0,0,n,a);for(const[c,h]of Object.entries(s))e.uniform1f(l[c],h);e.uniform1f(l.pixel,2/a),e.uniform1f(l.aspect,n/a),["a","b","c","d"].forEach((c,h)=>e.uniform3fv(l[c],p[h])),e.drawArrays(e.TRIANGLES,0,3)}}}function _({fragment:o,fallback:r,state:e="idle",level:t=0,done:m=0,palette:l="aurora",label:s,className:p}){const i=x.useRef(null),[n,a]=x.useState(!1),c=e==="progress",h=c||e==="thinking",k=typeof l=="string"?z[l]:l,R={height:h||e==="idle"?0:.12+.88*E(t),loops:h?1:0,guided:c?1:0,done:c?E(m):0},A=x.useRef({goal:R,colors:k});x.useEffect(()=>{A.current={goal:R,colors:k}}),x.useEffect(()=>{const u=i.current;if(!u)return;const S=X(u,o);if(!S){a(!0);return}const D=window.matchMedia("(prefers-reduced-motion: reduce)"),f={height:0,loops:0,guided:0,done:0},q=A.current.colors.map(O);let F=5,M=0,j=0,b=0;const P=v=>{b=requestAnimationFrame(P);const d=Math.min(Math.max(0,v-j)/1e3,.1);j=v;const{goal:U,colors:C}=A.current;for(const g of["height","loops","guided","done"])f[g]+=(U[g]-f[g])*(1-Math.exp(-d*G[g]));C.map(O).forEach((g,I)=>g.forEach((H,N)=>{q[I][N]+=(H-q[I][N])*(1-Math.exp(-d*4))})),D.matches||(F+=d*(.55+1.5*f.height+.7*f.loops),M+=d*(.12+1.5*f.loops*(1-f.guided))),S({...f,flow:F,spin:M},q)},T=new IntersectionObserver(v=>{var d;cancelAnimationFrame(b),(d=v[v.length-1])!=null&&d.isIntersecting&&(b=requestAnimationFrame(P))});T.observe(u);const L=()=>a(!0);return u.addEventListener("webglcontextlost",L),()=>{T.disconnect(),cancelAnimationFrame(b),u.removeEventListener("webglcontextlost",L)}},[o]);const B=c?{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(E(m)*100)}:{role:"img"};return w.jsxs("div",{...B,"aria-label":s??Y[e],className:y("relative",p),children:[w.jsx("canvas",{ref:i,"aria-hidden":"true",className:y("block size-full",n&&"hidden")}),n&&r(k)]})}function K({className:o,...r}){return w.jsx(_,{...r,fragment:W,className:y("aspect-square w-56",o),fallback:e=>w.jsx("span",{"aria-hidden":"true",className:"absolute inset-[16%] rounded-full",style:{background:`conic-gradient(from 40deg, ${[...e,e[0]].join(", ")})`}})})}export{K as VoiceOrb,_ as VoiceShader,z as voiceOrbPalettes};
