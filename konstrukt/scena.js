// 3D scéna: postava z čar, řady dveří a jedny dveře, které se otevřou. Texty jsou v texty.js, průběh v app.js.
const Scena = (() => {
  const cv = document.getElementById('scena'); let R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); } catch { return null; }
  R.outputColorSpace = THREE.LinearSRGBColorSpace; THREE.ColorManagement.enabled = false;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .05, 220), C = h => new THREE.Color(h);
  const U = { uT: { value: 0 }, uDark: { value: 1 }, uGl: { value: 0 }, uRev: { value: 0 }, uFly: { value: -1 }, uNeon: { value: 0 }, uUst: { value: 0 }, uJe: { value: 1 } };
  const HEAD = `uniform float uT,uDark,uGl,uRev,uFly,uNeon,uUst,uJe;
    float h1(float n){return fract(sin(n*127.1)*43758.5453);} float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    vec3 bg(){return mix(vec3(1.),vec3(.02,.028,.04),uDark);} vec3 ink(){return mix(vec3(.063,.07,.078),vec3(.55,.95,1.),uDark);}
    float skok(float y){float b=floor(y*13.),t=floor(uT*16.);float a=h2(vec2(b,t));return step(1.-uGl*.55,a)*(h2(vec2(t,b+3.))-.5)*.7*uGl;}`;

  /* ---------- postava: kyberpunkový kouzelník z vodorovných čar ---------- */
  const raw = (s, T) => new T(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer), KROK = POSTAVA.krok, ACC = { value: C('#00b9d6') };
  // každý řez je proužek; stejný proužek v plné výšce a v barvě pozadí zakrývá to, co je za postavou
  const prouzek = plny => new THREE.ShaderMaterial({ uniforms: { ...U, uAcc: ACC }, side: THREE.DoubleSide, vertexShader: HEAD + `
    attribute vec2 s,o; varying float vL,vN;
    void main(){ vec3 N=normalize(normal),n=normalMatrix*normal,T=vec3(0.,1.,0.)-N*N.y; T=normalize(T+vec3(0.,.001,0.)); T/=max(T.y,.16); float l=clamp(dot(n,normalize(vec3(-.55,.55,.62))),0.,1.); l=max(l,.55*pow(clamp(dot(n,normalize(vec3(.95,.25,.05))),0.,1.),2.5))*mix(.17+.4*o.x,.40+.60*o.x,smoothstep(.0,.35,o.x));
      float w=mix(.93,.10,pow(l,.7)); w=mix(w,mix(.10,.62,pow(l,1.1)),uDark); w=mix(w,.62,o.y); vL=l; vN=o.y; vec3 p=position+N*${plny ? '-.0035' : '.002'}; ${plny ? 'w=1.12;' : ''}
      float je=smoothstep(0.,.2,uJe*1.2-position.y/1.92); w=mix(.30,w,je); p+=N*(1.-je)*(.05+.16*s.y); vN=max(vN,1.-step(.75,je)); float r=s.y; float on=je*smoothstep(r,r+.06,uRev*1.08); on*=step(.04+.5*(1.-uRev),h2(vec2(r*91.,floor(uT*22.)))+uRev*uRev);
      p+=T*s.x*w*on*${(KROK / 2).toFixed(6)}*${plny ? '1.' : '1.55'};
      float y=position.y; p.x+=skok(y)+(1.-uRev)*(h2(vec2(r*77.,floor(uT*20.)))-.5)*.5*step(uRev,r+.2); p.x+=sin(uT*.9+y*3.)*.004*(1.2-y); p.z+=sin(uT*1.25)*.004*smoothstep(1.,1.35,y);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); if(on<.01) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: HEAD + `uniform vec3 uAcc; varying float vL,vN; void main(){ vec3 c=ink()*mix(1.,.40+.9*vL,uDark); c=mix(c,mix(uAcc,uAcc*1.5+.15,uDark),step(.5,vN)*(.82+.18*sin(uT*3.))); gl_FragColor=vec4(${plny ? 'bg()' : 'c'},1.); }` });
  const matCara = prouzek(false), matTelo = prouzek(true), postava = new THREE.Group(); scene.add(postava);
  const pozy = POSTAVA.pozy.map(d => {
    const P = raw(d.p, Int16Array), N = raw(d.n, Int8Array), T = raw(d.t, Uint8Array), n = P.length / 3, p = new Float32Array(n * 6), nn = new Float32Array(n * 6), s = new Float32Array(n * 4), q = new Float32Array(n * 4), ix = []; let o = 0;
    const rnd = y => { const v = Math.sin(Math.round(y / KROK) * 127.1) * 43758.5453; return v - Math.floor(v); };
    for (const l of d.l) { for (let i = 0; i < l; i++) { const k = o + i, r = rnd(P[3 * k + 1] / 16000); for (let e = 0; e < 2; e++) { const v = 2 * k + e; for (let a = 0; a < 3; a++) { p[3 * v + a] = P[3 * k + a] / 16000; nn[3 * v + a] = N[3 * k + a] / 127; } s[2 * v] = e ? 1 : -1; s[2 * v + 1] = r; q[2 * v] = T[2 * k] / 255; q[2 * v + 1] = T[2 * k + 1] / 255; } if (i < l - 1) ix.push(2 * k, 2 * k + 1, 2 * k + 2, 2 * k + 1, 2 * k + 3, 2 * k + 2); } o += l; }
    const g = new THREE.BufferGeometry(), A = (k, a, m) => g.setAttribute(k, new THREE.BufferAttribute(a, m)); A('position', p, 3); A('normal', nn, 3); A('s', s, 2); A('o', q, 2); g.setIndex(ix);
    const G = new THREE.Group(), a = new THREE.Mesh(g, matTelo), b = new THREE.Mesh(g, matCara); a.frustumCulled = b.frustumCulled = false; G.add(a, b); G.visible = false; postava.add(G); return G;
  });
  let ktera = 0; const poza = i => { ktera = i; pozy.forEach((g, k) => g.visible = k === i); }; poza(0);

  /* ---------- karty světla nad dlaní: mají tvar dveří a kouzelník je hodí do prostoru ---------- */
  const matKarta = new THREE.ShaderMaterial({ uniforms: { ...U, uAcc: ACC }, side: THREE.DoubleSide, vertexShader: `varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: HEAD + `uniform vec3 uAcc; varying vec2 v; void main(){ vec2 e=min(v,1.-v)*vec2(1.,2.1); float b=min(e.x,e.y); if(uRev<.98&&h2(vec2(floor(v.y*9.),floor(uT*20.)))>uRev) discard; vec3 dv=mix(uAcc*.16,uAcc*1.1,pow(1.-abs(v.x-.5)*2.,2.)*(1.-v.y)); vec3 c=b<.085?ink():dv; if(b>.13&&b<.17) c=uAcc*1.2; gl_FragColor=vec4(c,1.); }` });
  const DLAN = new THREE.Vector3(.585, 1.262, .30), karty = Array.from({ length: 7 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.078, .164), matKarta); m.frustumCulled = false; postava.add(m); return m; }), HOD = { v: 0 };
  function hrajKarty(t) {
    karty.forEach((m, i) => {
      const f = Math.min(1, Math.max(0, HOD.v * 1.5 - i * .07)); m.visible = f < 1 && U.uJe.value > .9 && (ktera === 0 || HOD.v > 0) && U.uRev.value > .3; if (!m.visible) return;
      const a = (i - 3) * .26, r = .27 + .012 * Math.sin(t * 1.7 + i * 1.3), e = f * f; m.position.set(DLAN.x + Math.sin(a) * r, DLAN.y + Math.cos(a) * r - .06 + .008 * Math.sin(t * 2.1 + i), DLAN.z + .02 - i * .012);
      m.rotation.set(0, .22 * Math.sin(t * .9 + i * .7) + f * 9, -a * (1 - f)); if (f) { m.position.x += e * (1.2 + (i % 3) * 1.1 - .6); m.position.y += e * (.35 + (i % 2) * .5); m.position.z -= e * (7 + i * 2.2); } m.scale.setScalar(1 + e * 7);
    });
  }
  const VY = { ry: 0, cry: 0, tp: 0 }; // kam se postava natáčí
  function vyraz(t) { const k = 1 - Math.exp(-Math.max(0, t - VY.tp) * 4.5); VY.tp = t; VY.cry += (VY.ry + mys.x * .16 - VY.cry) * k; postava.rotation.y = VY.cry + Math.sin(t * .4) * .03; hrajKarty(t); }
  // stín na podlaze, také z čar
  const matStin = new THREE.ShaderMaterial({ uniforms: { ...U, uA: { value: 1 } }, transparent: true, depthWrite: false, vertexShader: `varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: HEAD + `uniform float uA; varying vec2 v; void main(){ float d=1.-smoothstep(0.,1.,length(v)); float c=v.y*34.,f=fwidth(c),r=d*.62; float a=smoothstep(r+f,r-f,abs(fract(c)-.5)*2.); a=mix(a,r,clamp(f*1.6-.4,0.,1.)); a*=smoothstep(0.,.12,d); gl_FragColor=vec4(ink(),a*uA*(1.-uDark*.7)*step(.5,uRev)); }` });
  const stin = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .95), matStin); stin.rotation.x = -Math.PI / 2; stin.position.set(.16, .002, -.05); scene.add(stin);

  /* ---------- dveře ze kvádrů: každá plocha zná vzdálenost ke svým hranám, takže se hrany dají nakreslit ---------- */
  function kvadry(list) {
    const p = [], n = [], e = [], f = [], ix = [];
    for (const [cx, cy, cz, w, h, d, rz = 0, fl = 0] of list) {
      const c = Math.cos(rz), s = Math.sin(rz), put = (x, y, z) => [cx + x * c - y * s, cy + x * s + y * c, cz + z];
      for (const [a, b, m, A, B, M, sg] of [[0, 1, 2, w, h, d, 1], [0, 1, 2, w, h, d, -1], [2, 1, 0, d, h, w, 1], [2, 1, 0, d, h, w, -1], [0, 2, 1, w, d, h, 1], [0, 2, 1, w, d, h, -1]]) {
        const k = p.length / 3; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = [0, 0, 0], N = [0, 0, 0]; q[a] = u * A / 2; q[b] = v * B / 2; q[m] = sg * M / 2; N[m] = sg; p.push(...put(...q)); n.push(N[0] * c - N[1] * s, N[0] * s + N[1] * c, N[2]); e.push((u + 1) / 2 * A, (1 - u) / 2 * A, (v + 1) / 2 * B, (1 - v) / 2 * B); f.push(fl); }
        ix.push(k, k + 1, k + 2, k, k + 2, k + 3);
      }
    }
    return { p, n, e, f, ix };
  }
  function geo(list, inst) { // inst: [x, z, natočení, řada, r, g, b, náhoda]
    const K = kvadry(list), g = new THREE.InstancedBufferGeometry(), A = (k, a, s) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, s)); A('position', K.p, 3); A('normal', K.n, 3); A('e', K.e, 4); A('f', K.f, 1); g.setIndex(K.ix);
    g.setAttribute('i', new THREE.InstancedBufferAttribute(new Float32Array(inst.flatMap(q => q.slice(0, 4))), 4)); g.setAttribute('c', new THREE.InstancedBufferAttribute(new Float32Array(inst.flatMap(q => q.slice(4, 8))), 4)); g.instanceCount = inst.length; return g;
  }
  const D = 130, matDvere = (own = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, uSam: { value: 0 }, ...own }, side: THREE.DoubleSide, vertexShader: HEAD + `
    attribute vec4 e,i,c; attribute float f; uniform float uSam; varying vec4 vE; varying vec3 vN,vC,vW; varying float vF,vZ,vS;
    void main(){ float a=i.z,co=cos(a),si=sin(a); vec3 p=position; p=vec3(p.x*co+p.z*si,p.y,-p.x*si+p.z*co); vec3 n=vec3(normal.x*co+normal.z*si,normal.y,-normal.x*si+normal.z*co);
      float k=clamp((uFly-i.w)/2.7,0.,1.); p.x+=i.x; p.z+=i.y-(1.-uSam)*${D}.*pow(1.-k,3.); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*n); vE=e; vF=f; vC=c.rgb; vS=c.a; vec4 q=viewMatrix*w; vZ=-q.z; gl_Position=projectionMatrix*q; }`,
    fragmentShader: HEAD + `uniform float uSam; varying vec4 vE; varying vec3 vN,vC,vW; varying float vF,vZ,vS;
    void main(){ float fog=exp(-max(vZ-7.,0.)*.030)*(1.-uUst*(1.-uSam));
      if(vF>.5){ float on=step(vS*.8,uNeon); vec3 n=mix(vec3(.86),vC,on); gl_FragColor=vec4(mix(bg(),n,min(1.,fog*1.25)),1.); return; }
      vec3 N=normalize(vN); float l=clamp(dot(N,normalize(vec3(-.45,.62,.66))),0.,1.); float r=mix(.66,.045,pow(l,.8)); float m=abs(N.y)>.7?vW.z:vW.y; float c=m*62.,fw=fwidth(c); float d=abs(fract(c)-.5)*2.;
      float a=smoothstep(r+fw,r-fw,d); a=mix(a,r,clamp(fw*1.7-.45,0.,1.)); float b=min(min(vE.x,vE.y),min(vE.z,vE.w)),be=fwidth(b); a=max(a,(1.-smoothstep(.0035,.0035+be*1.4,b))*min(1.,.0075/be+.25));
      gl_FragColor=vec4(mix(bg(),ink(),a*fog),1.); }` });
  // typy dveří
  const ram = (w, h, t = .09, d = .22) => [[-(w + t) / 2, h / 2, 0, t, h, d], [(w + t) / 2, h / 2, 0, t, h, d], [0, h + t / 2, 0, w + 2 * t, t, d]], svetlo = (w, z = .06) => [[0, .012, z, w, .024, .05, 0, 1]];
  const kazety = (w, r, z = .045) => r.flatMap(([y, h]) => [-1, 1].map(s => [s * w * .235, y, z, w * .37, h, .03]));
  const TYPY = [
    [...ram(.92, 2.08), [0, 1.055, 0, .92, 2.05, .05], ...kazety(.92, [[.48, .66], [1.18, .52], [1.74, .42]]), [.37, 1.0, .07, .03, .16, .05], ...svetlo(.92)],
    [...ram(1.0, 1.78, .15, .3).slice(0, 2), ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (i + .5) / 9, k = i === 4; return [Math.cos(a) * .585, 1.78 + Math.sin(a) * (k ? .61 : .585), 0, k ? .24 : .17, .204, k ? .36 : .3, a]; }), [0, .9, 0, 1.0, 1.77, .05], [0, 1.97, 0, .82, .4, .04], ...kazety(1.0, [[.5, .74], [1.3, .7]]), ...svetlo(1.0)],
    [...ram(.98, 2.12, .06, .16), [0, 1.07, 0, .98, 2.1, .06], ...Array.from({ length: 11 }, (_, i) => [0, .22 + i * .165, .045, .86, .035, .03]), [-.24, 1.76, .075, .3, .14, .02, 0, 1], [.40, 1.05, .08, .05, .44, .05], ...svetlo(.98)],
    [...ram(1.24, 2.3, .11, .26), [-.313, 1.15, 0, .61, 2.28, .05], [.313, 1.15, 0, .61, 2.28, .05], ...[-1, 1].flatMap(s => [[s * .313, .6, .045, .42, .86, .03], [s * .313, 1.62, .045, .42, .98, .03], [s * .06, 1.08, .07, .025, .2, .05]]), [0, 2.5, .02, 1.56, .1, .36], ...svetlo(1.24)],
    [...ram(.9, 2.2, .035, .12), [0, 1.1, 0, .9, 2.2, .045], [-.3, 1.1, .03, .022, 1.9, .02, 0, 1], [.36, 1.1, .05, .022, .7, .04], ...svetlo(.9)]
  ];
  const NEON = ['#13e0d0', '#ff2f8e', '#3d7bff', '#ff7a2f', '#b04bff', '#ffd23d'].map(C), rady = new THREE.Group(); rady.visible = false; scene.add(rady);
  let sm = 7; const rand = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
  function postavRady(uzke) {
    for (const m of [...rady.children]) { rady.remove(m); m.geometry.dispose(); }
    const T = TYPY.map(() => []), X = uzke ? [[-1.75, 1], [-3.3, 1], [-5, 1], [3.35, -1], [4.9, -1], [6.6, -1]] : [[-3.1, 1], [-5, 1], [-7.1, 1], [4.7, -1], [6.6, -1], [8.7, -1]]; sm = 7;
    X.forEach(([x, s], r) => { for (let z = -58 + r * .4; z < 74; z += 1.62) { const n = NEON[rand() * 6 | 0]; T[rand() * 5 | 0].push([x, z, s * (uzke ? .95 : .82), (r % 3) * .22 + rand() * .02, n.r, n.g, n.b, rand()]); } });
    T.forEach((q, i) => { const m = new THREE.Mesh(geo(TYPY[i], q), matR); m.frustumCulled = false; rady.add(m); });
  }
  const matR = matDvere();

  /* ---------- dveře světů: až troje vedle sebe ---------- */
  const DW = 1.0, DH = 2.14, sam = { value: 1 }, one = () => [[0, 0, 0, 0, 1, 1, 1, 0]];
  const matPortal = () => new THREE.ShaderMaterial({ uniforms: { ...U, uM: { value: null }, uS: { value: new THREE.Vector2(.5, .5) }, uV: { value: new THREE.Vector2(7, 3.2) }, uC: { value: new THREE.Vector3() }, uN: { value: C('#13e0d0') }, uP: { value: 0 } }, vertexShader: `varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: HEAD + `uniform sampler2D uM; uniform vec2 uS,uV; uniform vec3 uC,uN; uniform float uP; varying vec3 v; void main(){ vec3 d=v-uC; vec2 h=v.xy+d.xy/max(-d.z,.02)*2.4; vec2 q=uS+(h-vec2(0.,.12))/uV*vec2(1.,1.); vec3 c=texture2D(uM,clamp(q,0.,1.)).rgb*uP; float b=min(${(DW / 2).toFixed(2)}-abs(v.x),${(DH / 2).toFixed(2)}-abs(v.y)); c+=uN*exp(-max(b,0.)*9.)*.55*uP*smoothstep(.0,1.2,-d.z); gl_FragColor=vec4(c,1.); }` });
  const DV = [0, 1, 2].map(() => {
    const g = new THREE.Group(), krid = new THREE.Group(), neonU = { value: 0 }, m = matDvere({ uSam: sam, uNeon: neonU }), mk = l => { const q = new THREE.Mesh(geo(l, one()), m); q.frustumCulled = false; return q; };
    const ramM = mk([...ram(DW + .06, DH + .03, .13, .34), [0, DH + .23, .02, DW + .42, .09, .46]]), listy = mk([[-(DW + .03) / 2, DH / 2, .16, .03, DH + .03, .03, 0, 1], [(DW + .03) / 2, DH / 2, .16, .03, DH + .03, .03, 0, 1], [0, DH + .015, .16, DW + .06, .03, .03, 0, 1]]);
    const kr = mk([[-DW / 2, DH / 2, 0, DW, DH - .02, .055], ...kazety(DW, [[.5, .68], [1.21, .54], [1.79, .42]]).map(q => [q[0] - DW / 2, ...q.slice(1)]), [.09 - DW, 1.02, .06, .03, .18, .06]]); krid.position.set(DW / 2, .01, .05); krid.add(kr);
    const matP = matPortal(), portal = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), matP); portal.position.set(0, DH / 2, -.03); portal.frustumCulled = false; const s = new THREE.Mesh(new THREE.PlaneGeometry(2, .9), matStin); s.rotation.x = -Math.PI / 2; s.position.set(.12, .002, 0);
    g.add(ramM, listy, krid, portal, s); g.visible = false; scene.add(g); return { g, krid, kr, listy, portal, matP, neon: neonU, svet: null, nacteno: Promise.resolve() };
  });
  let pocet = 1, vybrane = 0;
  function svety(ws) { pocet = ws.length; vybrane = 0; DV.forEach((d, i) => { d.g.visible = false; d.krid.rotation.y = 0; d.neon.value = 0; d.matP.uniforms.uP.value = 0; d.svet = null; if (i < pocet) svet(d, ws[i]); }); rozmisti(); }
  function svet(d, w) {
    const s = SVETY[w] && SVETY[w].neon ? SVETY[w] : null, v = vw / vh < .95 ? 'p' : 'l'; d.svet = s; d.listy.visible = d.portal.visible = !!s; d.nacteno = Promise.resolve(); if (!s) return;
    const col = C(s.neon); d.listy.geometry.attributes.c.array.set([col.r, col.g, col.b, 0]); d.listy.geometry.attributes.c.needsUpdate = true; const u = d.matP.uniforms; u.uN.value = col;
    const set = (t, a) => { t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; const H = v === 'p' ? 4.1 : 3.5; u.uV.value.set(H * a, H); if (u.uM.value) u.uM.value.dispose(); u.uM.value = t; }, q = s.stred ? s.stred[v] : [.5, .56], mesto = () => set(new THREE.CanvasTexture(Svet.mesto(w, s.neon)), 16 / 9); u.uS.value.set(q[0], 1 - q[1]);
    if (s.obraz) d.nacteno = new Promise(r => new THREE.TextureLoader().load(`img/${w}-${v}.webp`, t => { set(t, t.image.width / t.image.height); r(); }, undefined, () => { mesto(); r(); })); else mesto();
  }

  /* ---------- poslední průchod: poruchy signálu ---------- */
  let RT; const post = new THREE.Scene(), oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), PU = { ...U, m: { value: null }, uR: { value: new THREE.Vector2() }, uTear: { value: 0 }, uFlash: { value: 0 }, uNoise: { value: 0 } };
  post.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: PU, depthTest: false, vertexShader: `varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`, fragmentShader: HEAD + `uniform sampler2D m; uniform vec2 uR; uniform float uTear,uFlash,uNoise; varying vec2 v;
    void main(){ vec2 p=v; float t=floor(uT*24.); float b=floor(p.y*(18.+30.*h1(t))); float k=step(1.-uTear*.7,h2(vec2(b,t))); p.x+=k*(h2(vec2(t,b))-.5)*.35*uTear; p.y+=uTear*.02*(h1(t+9.)-.5);
      float s=(1.1/uR.x)*(1.+uDark)+.012*uTear*(.4+k)+.004*uGl; vec3 c=vec3(texture2D(m,p+vec2(s,0.)).r,texture2D(m,p).g,texture2D(m,p-vec2(s,0.)).b);
      float n=h2(floor(v*uR/2.5)+fract(uT)*61.); float line=.5+.5*sin(v.y*uR.y*1.6); c=mix(c,vec3(n)*vec3(.55,.8,.9),uNoise*(.25+.6*step(.55,h2(vec2(floor(v.y*90.),t))))); c*=1.-uDark*.28*line; c=mix(c,vec3(1.),uFlash); gl_FragColor=vec4(c,1.); }` })));

  /* ---------- kamera ---------- */
  let vw = 1, vh = 1, uzke = false; const K = { x: 0, y: 1.1, z: 6, tx: 0, ty: 1, tz: 0, sx: 0, sy: 0, hx: 0, hz: 0 };
  const MISTO = i => { const r = uzke ? 1.62 : 1.6, k = i - (pocet - 1) / 2; return { x: (uzke ? .8 : 1.6) + k * r, z: .3 - Math.abs(k) * .12, a: -k * .13 }; };
  // záběry: x, y, z = kde kamera stojí, t = kam míří, s = posun obrazu (kvůli textu), h = kde stojí postava
  const TVAR0 = { hx: 0, hz: 0 }, U1 = () => vw / vh < 1.5 ? 1.18 : 1, U2 = () => pocet > 2 ? Math.min(1.45, Math.max(1, 1.96 * vh / vw)) : Math.min(1.18, Math.max(1, 1.1 - (vw / vh - 1.78) * .31)); // U2: troje dveře se vejdou na šířku celé
  const LIST = () => pocet > 2 ? Math.min(.62, Math.max(vw > 599 ? .58 : .54, (vw < 600 && vh > 740 ? 480 : 424) / vh)) : .54; // jakou část výšky telefonu zabírá seznam světů
  const ZABER = {
    uvod: () => uzke ? { x: -.2, y: 1.15, z: vw > 599 ? 9.4 : 10, tx: .1, ty: 1, sx: 0, sy: .46 } : { x: -.6, y: 1.2, z: 5.7 * U1(), tx: .08, ty: .98, sx: .46, sy: -.05 },
    druha: () => uzke ? { x: -.15, y: 1.2, z: 8.6, tx: .1, ty: 1.28, sx: 0, sy: .5 } : { x: -.4, y: 1.25, z: 5 * U1(), tx: .08, ty: 1.08, sx: .46, sy: -.03 },
    dvere: () => uzke ? { x: .3, y: 1.45, z: 12, tx: .4, ty: 1.3, sx: 0, sy: .34, hx: -.3, hz: .9 } : { x: .5, y: 1.5, z: 8.6, tx: .95, ty: 1.2, sx: .12, sy: -.04, hx: 0, hz: .5 },
    rada: () => { const m = MISTO(vybrane), h = { hx: m.x - (uzke ? 1.12 : 1.22), hz: m.z + .62 }; return uzke ? { x: m.x - .6, y: 1.5, z: 14.6 * (1 + (LIST() - .54) * 2), tx: m.x - .42, ty: 1.3, sx: 0, sy: Math.min(.475 + (LIST() - .54) * .85, .54), ...h } : { x: 1.0 + (m.x - 1.6) * .3 - .5, y: 1.5, z: (pocet > 2 ? 12 : 8.9) * U2(), tx: 1.05 + (m.x - 1.6) * .2, ty: 1.3, sx: .425, sy: -.02, ...h }; },
    dovnitr: () => { const m = MISTO(vybrane), s = Math.sin(m.a), c = Math.cos(m.a); return { x: m.x + s * .1, y: 1.2, z: m.z + c * .1, tx: m.x - s * 5, ty: 1.2, tz: m.z - c * 5, sx: 0, sy: 0, hx: m.x - 1.22, hz: m.z + .55 }; }
  };
  const rozmisti = () => DV.forEach((d, i) => { const m = MISTO(i); d.g.position.set(m.x, 0, m.z); d.g.rotation.y = m.a; });
  const mys = { x: 0, y: 0, cx: 0, cy: 0 }; addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mys.x = e.clientX / innerWidth * 2 - 1; mys.y = e.clientY / innerHeight * 2 - 1; } });
  function velikost() {
    vw = innerWidth; vh = innerHeight; const u = UZKE(), d = Math.min(2, devicePixelRatio || 1); R.setPixelRatio(d); R.setSize(vw, vh, false); if (RT) RT.dispose(); RT = new THREE.WebGLRenderTarget(vw * d, vh * d, { samples: 4 }); PU.m.value = RT.texture; PU.uR.value.set(vw * d, vh * d); cam.aspect = vw / vh; if (u !== uzke || !rady.children.length) { uzke = u; postavRady(u); } rozmisti();
  }
  const v3 = new THREE.Vector3();
  function kresli(t) {
    U.uT.value = t; mys.cx += (mys.x - mys.cx) * .06; mys.cy += (mys.y - mys.cy) * .06; vyraz(t); postava.position.set(K.hx, 0, K.hz); stin.position.set(K.hx + .14, .002, K.hz - .05); stin.scale.setScalar(Math.max(.001, U.uJe.value));
    cam.position.set(K.x + mys.cx * .12, K.y - mys.cy * .05, K.z); cam.lookAt(K.tx, K.ty, K.tz); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = -K.sx; cam.projectionMatrix.elements[9] = -K.sy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.updateMatrixWorld(); for (const d of DV) if (d.g.visible) { d.portal.updateWorldMatrix(true, false); d.matP.uniforms.uC.value.copy(d.portal.worldToLocal(v3.copy(cam.position))); } R.setClearColor(new THREE.Color().setRGB(...[.02, .028, .04].map(c => 1 + (c - 1) * U.uDark.value)), 1);
    R.setRenderTarget(RT); R.clear(); R.render(scene, cam); R.setRenderTarget(null); R.render(post, oc);
  }
  function obrys(i) { // kde jsou dveře na obrazovce
    let a = [1e9, 1e9, -1e9, -1e9]; for (const x of [-DW / 2, DW / 2]) for (const y of [0, DH]) { v3.set(x, y, 0); DV[i].g.localToWorld(v3).project(cam); const X = (v3.x + 1) / 2 * vw, Y = (1 - v3.y) / 2 * vh; a = [Math.min(a[0], X), Math.min(a[1], Y), Math.max(a[2], X), Math.max(a[3], Y)]; } return a;
  }
  for (const k in ZABER) { const f = ZABER[k]; ZABER[k] = () => ({ tz: 0, ...TVAR0, ...f() }); }
  velikost(); Object.assign(K, ZABER.uvod());
  return { U, PU, VY, HOD, ACC, poza, K, ZABER, MISTO, DV, svety, velikost, kresli, obrys, rady, get pocet() { return pocet; }, get vybrane() { return vybrane; }, set vybrane(i) { vybrane = i; }, get uzke() { return uzke; } };
})();
