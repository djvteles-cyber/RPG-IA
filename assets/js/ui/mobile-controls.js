/* Original script id: alterion-mobile-controls */
(()=> {
  const isMobile=()=>window.matchMedia("(max-width: 800px), (pointer: coarse)").matches;
  let requested=false;
  function enterImmersive(){
    if(!isMobile()||requested)return;
    requested=true;
    const root=document.documentElement;
    const request=root.requestFullscreen||root.webkitRequestFullscreen;
    if(request){
      try{
        const result=request.call(root);
        if(result&&typeof result.catch==="function")result.catch(()=>{requested=false;});
      }catch(_){requested=false;}
    }
    try{
      if(screen.orientation&&screen.orientation.lock){
        const lock=screen.orientation.lock("landscape");
        if(lock&&typeof lock.catch==="function")lock.catch(()=>{});
      }
    }catch(_){}
  }
  document.addEventListener("click",event=>{
    const target=event.target&&event.target.closest?event.target.closest("#newGame,#loadGame"):null;
    if(target&&!target.disabled)enterImmersive();
  },true);
  document.addEventListener("fullscreenchange",()=>{
    if(!document.fullscreenElement)requested=false;
  });
  document.addEventListener("webkitfullscreenchange",()=>{
    if(!document.webkitFullscreenElement)requested=false;
  });
})();
