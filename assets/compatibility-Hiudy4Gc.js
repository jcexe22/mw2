const p=""+new URL("hall-CryNeoa5.webp",import.meta.url).href,u=""+new URL("dock-CsJAETSc.webp",import.meta.url).href,d=""+new URL("entry-DmBdH3Xg.webp",import.meta.url).href;function b(i){const n=[[p,"Crane aisle"],[u,"Loading bay"],[d,"Dispatch lane"]];i.remove();const t=document.createElement("main");t.className="compat",t.innerHTML=`
    <img alt="" class="photo">
    <section>
      <div class="place">South Quay &nbsp; / &nbsp; 2004</div>
      <h1>SHIFT<span>LINE</span></h1>
      <h2>WebGL 2 is unavailable</h2>
      <p>This browser can show screenshots of Transfer Hall 08. To play, open the game in a desktop browser with WebGL 2 and graphics acceleration enabled.</p>
      <div class="actions"><button class="show">View screenshots</button><button class="retry">Retry</button></div>
    </section>
    <nav hidden aria-label="Transfer Hall screenshots">
      <button class="close">Back</button>
      <span aria-live="polite"></span>
      <div><button class="prev" aria-label="Previous screenshot">←</button><button class="next" aria-label="Next screenshot">→</button></div>
    </nav>`,document.body.append(t);const r=t.querySelector("nav"),h=t.querySelector("section"),c=t.querySelector(".photo"),o=e=>t.querySelector("."+e);let a=0;function s(e){a=(a+e+n.length)%n.length,c.src=n[a][0],c.alt="Transfer Hall 08 · "+n[a][1],r.querySelector("span").textContent=n[a][1]+"   /   "+(a+1)+" of "+n.length}function l(e){t.classList.toggle("gallery",e),r.hidden=!e,h.hidden=e,o(e?"close":"show").focus()}o("show").onclick=()=>l(!0),o("close").onclick=()=>l(!1),o("next").onclick=()=>s(1),o("prev").onclick=()=>s(-1),o("retry").onclick=()=>location.reload(),addEventListener("keydown",e=>{r.hidden||(e.key==="Escape"&&l(!1),e.key==="ArrowLeft"&&s(-1),e.key==="ArrowRight"&&s(1))}),s(0)}export{b as compatibility};
