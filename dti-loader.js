(function(){
  var loader=document.getElementById('dti-loader'),
      fill=document.getElementById('dti-fill'),
      pct=document.getElementById('dti-pct'),
      MIN_MS=1500,
      start=Date.now(),
      p=0, loaded=false, closed=false;

  if(!loader || !fill || !pct) return;
  try{ if(sessionStorage.getItem('dti-seen')){ loader.remove(); return; } }catch(e){}

  function render(v){
    p=Math.max(0,Math.min(100,v));
    fill.style.setProperty('--p',p+'%');
    pct.textContent=Math.round(p)+' %';
  }

  var timer=setInterval(function(){
    var cap=loaded?100:90;
    if(p<cap){render(p+(cap-p)*0.08+0.4);}
    if(loaded && p>=99.5){finish();}
  },50);

  function finish(){
    if(closed)return;
    var wait=Math.max(0,MIN_MS-(Date.now()-start));
    closed=true;
    try{ sessionStorage.setItem('dti-seen','1'); }catch(e){}
    clearInterval(timer);
    setTimeout(function(){
      render(100);
      setTimeout(function(){
        loader.classList.add('dti-done');
        setTimeout(function(){loader.remove();},700);
      },350);
    },wait);
  }

  setTimeout(function(){loaded=true;},2500); /* sécurité : ne jamais bloquer l'écran si une ressource externe tarde */
  if(document.readyState==='complete'){loaded=true;}
  else{window.addEventListener('load',function(){loaded=true;},{once:true});}
})();