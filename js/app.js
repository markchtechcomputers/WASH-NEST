const toggle=document.getElementById("menuToggle");const nav=document.getElementById("mainNav");toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");}));
document.querySelectorAll(".hero-panel").forEach((panel)=>{
  panel.addEventListener("click",(event)=>{
    if(!window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    if(!panel.classList.contains("is-open")){
      event.preventDefault();
      document.querySelectorAll(".hero-panel.is-open").forEach(item=>item.classList.remove("is-open"));
      panel.classList.add("is-open");
    }
  });
});
