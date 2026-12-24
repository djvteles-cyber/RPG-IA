/* Original script id: alterion-mobile-menu-drawer */
(()=> {
 const game=document.getElementById("game");
 const side=game?.querySelector(".side");
 const hero=game?.querySelector(".hero");
 const nav=side?.querySelector(".nav");
 if(!game||!side||!hero||!nav||document.getElementById("alterionMenuToggle"))return;
 const toggle=document.createElement("button");
 toggle.type="button";toggle.id="alterionMenuToggle";toggle.className="alterion-menu-toggle";
 toggle.innerHTML="☰ <span>ABRIR MENU</span>";
 hero.insertBefore(toggle,hero.firstChild);
 const backdrop=document.createElement("div");backdrop.className="alterion-menu-backdrop";
 game.appendChild(backdrop);
 const close=document.createElement("button");close.type="button";close.className="alterion-menu-close";close.textContent="✕  FECHAR MENU";
 side.insertBefore(close,side.firstChild);
 const hide=()=>game.classList.remove("alterion-menu-open");
 toggle.addEventListener("click",()=>game.classList.toggle("alterion-menu-open"));
 close.addEventListener("click",hide);backdrop.addEventListener("click",hide);
 nav.addEventListener("click",e=>{if(e.target.closest("button"))hide()});
 side.querySelector("#saveNow")?.addEventListener("click",hide);
 side.querySelector("#reset")?.addEventListener("click",hide);
 document.addEventListener("keydown",e=>{if(e.key==="Escape")hide()});
})();
