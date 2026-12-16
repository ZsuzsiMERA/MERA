(() => {
  const preview = location.hash === '#feliratkozas';
  // Enable automatic prompts only after the subscription service is configured.
  const endpoint = null;
  if (!preview && (!endpoint || document.documentElement.lang !== 'hu')) return;
  const host = document.createElement('div');
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `
<style>
dialog{width:min(590px,93vw);max-width:none;max-height:92dvh;border:0;border-radius:22px;padding:0;box-shadow:0 20px 85px #39271642;background:#fffaf4;color:#695f5a;text-align:center;font:400 20px 'Crimson Text',Georgia,serif}
dialog::backdrop{background:rgba(48,38,32,.39);backdrop-filter:blur(6px)}
article{outline:none;isolation:isolate;position:relative;overflow:hidden;padding:44px 24px 32px;background:radial-gradient(ellipse at center,#fffdf9 12%,#fffaf3ba 54%,transparent 80%),linear-gradient(130deg,#e9d4b8,#fffdf7 30%,#f8eee3 60%,#ebd4b3)}
article:before,article:after{content:'';position:absolute;inset:10px;border:1px solid #c5a06a80;border-radius:15px;pointer-events:none;z-index:-1}
article:after{inset:14px;border:1px solid #d5b88855;border-radius:12px}
.sky{position:absolute;inset:0;pointer-events:none;z-index:-1}
i{position:absolute;background:#cda05e;width:var(--s);height:var(--s);clip-path:polygon(50% 0,58% 36%,67% 44%,100% 50%,66% 56%,57% 65%,50% 100%,42% 65%,34% 56%,0 50%,34% 44%,43% 36%);animation:shine 4s ease-in-out infinite alternate}
@keyframes shine{from{opacity:.28}to{opacity:.95}}
@media(prefers-reduced-motion:reduce){i{animation:none}}
button,input{font:inherit;color:inherit;box-sizing:border-box}
button{cursor:pointer;background:none;border:0;padding:0}
button:focus-visible,input:focus-visible{outline:2px solid #946f42;outline-offset:3px}
.close{position:absolute;right:17px;top:17px;font:26px Georgia;width:44px;height:44px;color:#87796a}
.logo{font:500 27px 'Cormorant Garamond',Georgia,serif;letter-spacing:.21em;padding-left:.21em}
.gold{margin:8px auto 16px;display:flex;align-items:center;justify-content:center;gap:10px;color:#bb9359;font-size:17px}
.gold:before,.gold:after{content:'';height:1px;width:62px;background:linear-gradient(90deg,transparent,#bf9b63)}
.gold:after{transform:rotate(180deg)}
h2{font:500 clamp(23px,6.3vw,39px)/1.15 'Cormorant Garamond',Georgia,serif;letter-spacing:.065em;margin:0}
p{font-size:clamp(15px,4.6vw,22px);line-height:1.28;margin:14px auto 26px}
form{width:min(100%,364px);margin:auto}
label{position:relative;display:block}
svg{position:absolute;left:20px;top:16px;color:#af8d62}
input,.send{border-radius:40px;height:52px;width:100%}
input{padding:0 20px 0 54px;border:1px solid #ccb89b;background:#fffdfac9;font-size:18px}
.send{margin-top:13px;font:500 clamp(11px,3vw,14px) Georgia;letter-spacing:.09em;background:linear-gradient(105deg,#886337,#a47e50,#886337);color:white;box-shadow:0 5px 14px #b58f6030}
.send:hover{filter:brightness(.93)}
.skip{font-size:14px;color:#80766e;min-height:44px;margin-top:8px}
.skip:hover{text-decoration:underline}
output{display:block;font:15px/1.35 Georgia}
output:not(:empty){margin-top:15px}
@media(max-width:480px){article{padding:42px 28px 21px}.logo{font-size:22px}.close{right:13px;top:13px}p{margin:14px auto 22px}}
</style>
<dialog aria-labelledby="heading" aria-describedby="intro">
<article tabindex="-1" autofocus>
<div class="sky" aria-hidden="true"></div>
<button class="close" aria-label="Bezárás">×</button>
<div class="logo">MERA</div>
<div class="gold" aria-hidden="true">✦</div>
<h2 id="heading">NE MENJ MÉG!</h2>
<p id="intro">Annyi szép dologgal készülünk még<br>neked és a kisbabádnak.</p>
<form>
<label><svg width="21" height="19" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><rect x="1" y="2" width="22" height="16" rx="3"/><path d="M2 4l10 8L22 4"/></svg>
<input type="email" aria-label="E-mail-címed" placeholder="E-mail-címed" autocomplete="email" maxlength="254" required></label>
<button class="send">MARADJUNK KAPCSOLATBAN</button>
<output role="status"></output>
</form>
<button class="skip">Most inkább nem.</button>
</article></dialog>`;
  const $ = s => root.querySelector(s);
  for(let n=0;n<68;n++){
    const star=document.createElement('i');
    const x=(n*37.31)%100, y=(n*61.18)%100;
    if(x<3||x>96||y<4||y>95||(x>9 && x<91 && y>8 && y<90))continue;
    star.style.cssText='left:'+x+'%;top:'+y+'%;--s:'+(4+n%5*3)+'px;animation-delay:-'+n%7+'s';
    $('.sky').append(star);
  }
  document.body.append(host);
  const dialog=$('dialog'), form=$('form'), status=$('output');
  const key='mera.newsletter.until';
  function show(){
    if(dialog.open || document.querySelector('dialog[open]'))return;
    if(!preview)try{if(Number(localStorage.getItem(key))>Date.now())return}catch{}
    dialog.showModal();
  }
  dialog.onclick=e=>{if(e.target===dialog || e.target.closest('.close,.skip'))dialog.close()};
  dialog.onclose=()=>{
    form.reset();status.textContent='';
    if(!preview)try{localStorage.setItem(key,String(Date.now()+7*86400000))}catch{}
  };
  form.onsubmit=async e=>{
    e.preventDefault();
    if(preview || !endpoint){status.textContent='Előnézet – az e-mail-címet nem küldtük el.';return}
    const send=$('.send');
    send.disabled=true;
    try{
      const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:$('input').value.trim()})});
      if(!res.ok || (await res.json()).ok!==true)throw Error();
      form.reset();status.textContent='Köszönjük! Nézd meg a beérkező leveleidet.';
    }catch{status.textContent='Most nem sikerült. Kérjük, próbáld újra később.'}
    finally{send.disabled=false}
  };
  if(preview){show();return}
  setTimeout(()=>{
    if(matchMedia('(hover:hover) and (pointer:fine)').matches){
      document.addEventListener('mouseout',e=>{if(!e.relatedTarget && e.clientY<=0)show()});
    }else{
      let max=0;
      addEventListener('scroll',()=>{
        max=Math.max(max,scrollY);
        if(max>innerHeight && max-scrollY>innerHeight*.6)show();
      },{passive:true});
    }
  },15000);
})();