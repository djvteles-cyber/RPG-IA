/* Original script id: alterion-mobile-immersive */
(()=> {
  const mobile=()=>window.matchMedia("(max-width: 800px), (pointer: coarse)").matches;
  let requested=false;
  function enterImmersive(){
    if(!mobile()||requested)return;
    requested=true;
    const root=document.documentElement;
    const request=root.requestFullscreen||root.webkitRequestFullscreen;
    if(request){
      try{
        const result=request.call(root);
        if(result&&typeof result.catch==="function")result.catch(()=>{requested=false;});
      }catch(_){requested=false;}
    }
  }
  document.addEventListener("click",event=>{
    const button=event.target&&event.target.closest?event.target.closest("#newGame,#loadGame"):null;
    if(button&&!button.disabled)enterImmersive();
  },true);
  document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)requested=false;});
  document.addEventListener("webkitfullscreenchange",()=>{if(!document.webkitFullscreenElement)requested=false;});
})();
