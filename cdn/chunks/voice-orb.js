import{j as w}from"./jsx-runtime.js";import{r as p}from"./bundle.js";import{c as I}from"./utils.js";const N={aurora:["#5b4bff","#18c8ff","#ff5fc4","#ffd27a"],sunset:["#ff3d77","#ff8a3d","#ffd24d","#a23dff"],lagoon:["#0a5cff","#12c2f2","#5ff5c0","#7b6bff"],meadow:["#00a86b","#9be22d","#ffd633","#17c3d9"]},B="attribute vec2 p; varying vec2 v; void main() { v = p; gl_Position = vec4(p, 0.0, 1.0); }",C=`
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
}`,V={height:11,loops:4,guided:5,done:3},W={idle:"Idle",listening:"Listening",speaking:"Speaking",thinking:"Thinking",progress:"Working"},A=o=>Math.min(1,Math.max(0,o||0)),T=o=>[1,3,5].map(e=>parseInt(o.slice(e,e+2),16)/255);function G(o){const e=o.getContext("webgl",{premultipliedAlpha:!0,antialias:!1}),t=e?.createProgram();if(!e||!t)return null;for(const[a,c]of[[e.VERTEX_SHADER,B],[e.FRAGMENT_SHADER,C]]){const i=e.createShader(a);if(!i)return null;e.shaderSource(i,c),e.compileShader(i),e.attachShader(t,i)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const n=e.getAttribLocation(t,"p");e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0);const h=Object.fromEntries(["flow","spin","height","loops","guided","done","pixel","a","b","c","d"].map(a=>[a,e.getUniformLocation(t,a)]));return(a,c)=>{const i=Math.round(o.clientWidth*Math.min(window.devicePixelRatio||1,2));if(i){o.width!==i&&(o.width=o.height=i),e.viewport(0,0,i,i);for(const[d,r]of Object.entries(a))e.uniform1f(h[d],r);e.uniform1f(h.pixel,2/i),["a","b","c","d"].forEach((d,r)=>e.uniform3fv(h[d],c[r])),e.drawArrays(e.TRIANGLES,0,3)}}}function H({state:o="idle",level:e=0,done:t=0,palette:n="aurora",label:h,className:a}){const c=p.useRef(null),[i,d]=p.useState(!1),r=o==="progress",q=r||o==="thinking",u=typeof n=="string"?N[n]:n,y={height:q||o==="idle"?0:.12+.88*A(e),loops:q?1:0,guided:r?1:0,done:r?A(t):0},x=p.useRef({goal:y,colors:u});p.useEffect(()=>{x.current={goal:y,colors:u}}),p.useEffect(()=>{const g=c.current;if(!g)return;const k=G(g);if(!k){d(!0);return}const L=window.matchMedia("(prefers-reduced-motion: reduce)"),s={height:0,loops:0,guided:0,done:0},b=x.current.colors.map(T);let E=5,R=0,F=0,v=0;const S=m=>{v=requestAnimationFrame(S);const l=Math.min(Math.max(0,m-F)/1e3,.1);F=m;const{goal:O,colors:D}=x.current;for(const f of["height","loops","guided","done"])s[f]+=(O[f]-s[f])*(1-Math.exp(-l*V[f]));D.map(T).forEach((f,j)=>f.forEach((U,_)=>{b[j][_]+=(U-b[j][_])*(1-Math.exp(-l*4))})),L.matches||(E+=l*(.55+1.5*s.height+.7*s.loops),R+=l*(.12+1.5*s.loops*(1-s.guided))),k({...s,flow:E,spin:R},b)},M=new IntersectionObserver(m=>{var l;cancelAnimationFrame(v),(l=m[m.length-1])!=null&&l.isIntersecting&&(v=requestAnimationFrame(S))});M.observe(g);const P=()=>d(!0);return g.addEventListener("webglcontextlost",P),()=>{M.disconnect(),cancelAnimationFrame(v),g.removeEventListener("webglcontextlost",P)}},[]);const z=r?{role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(A(t)*100)}:{role:"img"};return w.jsxs("div",{...z,"aria-label":h??W[o],className:I("relative aspect-square w-56",a),children:[w.jsx("canvas",{ref:c,"aria-hidden":"true",className:I("block size-full",i&&"hidden")}),i&&w.jsx("span",{"aria-hidden":"true",className:"absolute inset-[16%] rounded-full",style:{background:`conic-gradient(from 40deg, ${[...u,u[0]].join(", ")})`}})]})}export{H as VoiceOrb,N as voiceOrbPalettes};
