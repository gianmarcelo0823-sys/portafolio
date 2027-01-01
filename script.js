const nav=document.querySelector('.topbar nav');document.querySelector('.hamb').addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');let dots=[];function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);dots=Array.from({length:Math.min(95,Math.floor(innerWidth/14))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.2+.25,a:Math.random()*.55+.12,s:Math.random()*.18+.04}));}function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);dots.forEach(p=>{p.a+=Math.sin(Date.now()/1100+p.x)*.001;ctx.fillStyle=`rgba(229,65,86,${Math.max(.08,Math.min(.6,p.a))})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();});requestAnimationFrame(draw)}addEventListener('resize',resize);resize();draw();

// Modelo 3D interactivo de la skin (skinview3d)
(function loadSkinViewer(){
  const canvas=document.getElementById('skin3d');
  if(!canvas)return;
  const start=()=>{
    if(!window.skinview3d)return;
    try{
      const viewer=new skinview3d.SkinViewer({
        canvas,
        width:canvas.clientWidth||180,
        height:canvas.clientHeight||190,
        skin:'https://mc-heads.net/skin/SoyMarcelV6'
      });
      viewer.controls.enableRotate=true;
      viewer.controls.enableZoom=false;
      viewer.controls.enablePan=false;
      viewer.controls.autoRotate=true;
      viewer.controls.autoRotateSpeed=0.8;
      viewer.animation=new skinview3d.WalkingAnimation();
      viewer.animation.speed=0.65;
      const resizeViewer=()=>{
        const w=canvas.clientWidth||180, h=canvas.clientHeight||190;
        viewer.setSize(w,h);
      };
      if('ResizeObserver' in window){new ResizeObserver(resizeViewer).observe(canvas)}
      else{window.addEventListener('resize',resizeViewer)}
    }catch(e){console.warn('No se pudo cargar el modelo 3D de la skin:',e)}
  };
  const script=document.createElement('script');
  script.src='https://cdn.jsdelivr.net/npm/skinview3d@3.2.0/bundles/skinview3d.bundle.js';
  script.onload=start;
  script.onerror=()=>console.warn('No se pudo cargar skinview3d desde el CDN.');
  document.head.appendChild(script);
})();

// Reproductor fijo: al ocultarlo la música sigue sonando
(function(){
  const player=document.getElementById('player'),toggle=document.querySelector('.player-toggle');
  const set=open=>{player.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);toggle.textContent=open?'✕ Ocultar':'♫ Música';};
  toggle.addEventListener('click',()=>set(!player.classList.contains('open')));
  set(innerWidth>=1680);
})();

// Cursor: punto rojo (solo con mouse)
(function(){
  if(!matchMedia('(pointer: fine)').matches)return;
  const dot=document.querySelector('.cursor-dot'),root=document.documentElement;
  const hide=()=>{dot.style.opacity=0;root.classList.remove('custom-cursor');};
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    root.classList.add('custom-cursor');
    dot.style.opacity=1;
    dot.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
  });
  root.addEventListener('mouseleave',hide);
  document.querySelectorAll('iframe').forEach(f=>f.addEventListener('mouseenter',hide));
})();

// Limpia parámetros de seguimiento (utm_...) de la dirección
(function(){
  const url=new URL(location.href);
  const extra=[...url.searchParams.keys()].filter(k=>k.startsWith('utm_'));
  if(!extra.length)return;
  extra.forEach(k=>url.searchParams.delete(k));
  history.replaceState(null,'',url);
})();
