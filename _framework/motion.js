
/* Motion layer: scroll reveals, count-ups, parallax, header shadow. Page is complete without it. */
(function(){
  const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $$=(s,r=document)=>[...r.querySelectorAll(s)];
  // product cards get a "View specs" cue
  $$(".pcard .body").forEach(b=>b.insertAdjacentHTML("beforeend",'<span class="more">View specs</span>'));
  // dimension lines on the drawing
  $$(".drawing line[marker-start]").forEach(l=>l.classList.add("dim"));
  // header shadow
  const hdr=document.querySelector("header.site");
  const onScroll=()=>{hdr.classList.toggle("scrolled",scrollY>8); if(!reduce) parallax();};
  addEventListener("scroll",onScroll,{passive:true});
  // parallax on the plant band
  let ticking=false;
  function parallax(){ if(ticking) return; ticking=true; requestAnimationFrame(()=>{ticking=false;
    $$(".view.active .plant>img").forEach(img=>{const r=img.parentElement.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return;
      img.style.setProperty("--py",(((r.top+r.height/2)-innerHeight/2)*-0.09).toFixed(1)+"px");});
  });}
  if(reduce) return;
  // reveal targets, with sibling stagger
  const SEL=".sec-head,.pcard,.ind>div,.split>*,.steps,.certs,.grid-4>*,.table-wrap,.timeline,.drawing,.cta-band h2,.stats,.plant .wrap>*,.quote-layout>*";
  $$(SEL).forEach(el=>{el.classList.add("reveal");});
  $$(".grid-3,.ind,.grid-4").forEach(g=>[...g.children].forEach((c,i)=>{c.style.transitionDelay=(i*70)+"ms"}));
  // count-ups
  function countUp(root){
    $$("[data-count]",root).concat(root.matches&&root.matches("[data-count]")?[root]:[]).forEach(el=>{
      if(el.dataset.done) return; el.dataset.done=1;
      const m=el.dataset.count.match(/^([\d.,]+)(.*)$/); if(!m) return;
      const end=parseFloat(m[1].replace(/,/g,"")), dec=(m[1].split(".")[1]||"").length, suf=m[2], t0=performance.now(), D=1100;
      const step=t=>{const p=Math.min(1,(t-t0)/D), e=1-Math.pow(1-p,3), v=end*e;
        el.textContent=(dec?v.toFixed(dec):Math.round(v).toLocaleString("en-IN"))+suf; if(p<1) requestAnimationFrame(step); else el.textContent=el.dataset.count;};
      requestAnimationFrame(step);
    });
  }
  $$(".stats b,.plant .nums b,.mini .big").forEach(b=>{const t=b.textContent.trim(); if(/^[\d.,]+[^\d–-]*$/.test(t)&&!/–/.test(t)) b.dataset.count=t;});
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return;
    const el=e.target; el.classList.remove("below"); el.classList.add("in"); countUp(el); io.unobserve(el); }),{rootMargin:"0px 0px -8% 0px",threshold:0.05});
  function arm(){
    const v=document.querySelector(".view.active"); if(!v) return;
    $$(".reveal",v).forEach(el=>{ if(el.classList.contains("in")) return;
      if(el.getBoundingClientRect().top>innerHeight*0.9) el.classList.add("below"); io.observe(el); });
    parallax();
  }
  addEventListener("hashchange",()=>requestAnimationFrame(arm));
  requestAnimationFrame(arm);
})();
