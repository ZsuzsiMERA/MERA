(() => {
  const thanks=location.hash==='#hirlevel-koszonjuk';
  if(!thanks && location.hash!=='#feliratkozas')return;
  const host = document.createElement('div');
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `
<style>
dialog{--u:min(1vw,1.5dvh);width:100%;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;margin:0;padding:0;border:0;background:transparent;color:#f6e8d9;text-align:center;font-weight:400;font-family:'Cormorant Garamond','Times New Roman',serif;overscroll-behavior:contain}
dialog::backdrop{background:rgba(60,46,36,.81);backdrop-filter:blur(24px)}
article{outline:none;display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:100%;box-sizing:border-box;padding:32px 16px;position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(112deg,#483a31d9,#55463cba 50%,#7863549e)}
article:before{content:'';position:absolute;inset:-12%;z-index:-1;background:radial-gradient(ellipse 42% 10% at 81% 37%,#ead4c134,transparent 90%),radial-gradient(ellipse 40% 6% at 80% 56%,#f8dfc92b,transparent 90%),radial-gradient(ellipse 31% 15% at 69% 77%,#ecdac431,transparent),linear-gradient(180deg,transparent 25%,#edd5c11f 29%,transparent 34%,transparent 65%,#e0c3ab18 73%,transparent 85%);transform:rotate(-28deg);filter:blur(22px)}
button,input{font:inherit;color:inherit;box-sizing:border-box}
button{cursor:pointer;background:none;border:0;padding:0}
button:focus-visible,input:focus-visible{outline:2px solid #fff3e5;outline-offset:4px}
.close{position:absolute;right:9%;top:11.5%;font:300 calc(3.65 * var(--u))/1 'Times New Roman';min-width:44px;min-height:44px}
.logo{font-size:calc(3.1 * var(--u));letter-spacing:.39em;padding-left:.39em;line-height:1.15}
.gold{margin:calc(1.25 * var(--u)) auto calc(1.8 * var(--u));display:flex;align-items:center;justify-content:center;gap:.45em;font:calc(1.7 * var(--u))/1 Georgia}
.gold:before,.gold:after{content:'';height:1.5px;width:3.4em;background:linear-gradient(90deg,transparent,currentColor)}
.gold:after{transform:rotate(180deg)}
h2{font-size:calc(5.7 * var(--u));line-height:1.1;font-weight:500;letter-spacing:.045em;margin:0;padding-left:.045em}
p{font-size:calc(2.62 * var(--u));line-height:1.16;letter-spacing:.014em;margin:calc(2 * var(--u)) auto calc(3.15 * var(--u))}
p span{display:block;margin-top:.34em}
form{width:calc(52 * var(--u));max-width:100%;font-size:calc(2.08 * var(--u))}
label{position:relative;display:block;margin:0 .12em}
svg{position:absolute;left:1.65em;top:50%;transform:translateY(-50%);width:1.56em;height:1.28em}
input,.send{border-radius:100px;height:2.76em;width:100%}
input{padding:0 1em 0 4.12em;border:max(1.5px,.08em) solid currentColor;background:transparent}
input::placeholder{color:inherit;opacity:1}
.send{margin-top:.84em;font-weight:500;letter-spacing:.22em;padding-left:.22em;background:#f2e3d1;color:#291f18;box-shadow:0 .58em 1em #21130942}
.send:hover{background:#fff2e4}
.skip{font-size:calc(2.08 * var(--u));font-style:italic;text-decoration:underline;text-underline-offset:.2em;text-decoration-thickness:1px;line-height:1.4;margin-top:.86em;min-height:44px}
output{display:block;font:16px/1.35 Georgia}
output:not(:empty){margin-top:15px}
@media(max-aspect-ratio:6/5),(max-height:620px),(max-width:920px){
.close{right:4%;top:4%;font-size:36px}
.logo{font-size:clamp(23px,4vw,36px)}
.gold{font-size:17px;margin:12px auto 22px}
h2{font-size:clamp(28px,8.6vw,64px)}
p{font-size:clamp(17px,4.85vw,27px);margin:22px auto 32px}
p span{margin:.65em auto 0;text-wrap:balance}
form{width:min(94%,535px);font-size:clamp(17px,3vw,21px)}
input,.send{height:clamp(50px,9vw,62px)}
input{padding-left:3.4em}
svg{left:1.2em;width:1.35em}
.send{font-size:clamp(12px,3.55vw,20px);letter-spacing:.14em;margin-top:16px}
.skip{font-size:18px}
}
@media(max-height:550px){.close{top:5px;right:6px}article{padding:16px}h2{font-size:30px}.gold{margin:4px auto}p{margin:8px auto;font-size:17px}.skip{margin:0}.send{margin-top:8px;font-size:13px}input,.send{height:44px}}
.consent{display:flex;align-items:flex-start;text-align:left;gap:9px;font:clamp(14px,1.08vw,17px)/1.35 Georgia;margin:15px 6px 0}
.consent input{width:17px;height:17px;flex:none;margin:1px 0;accent-color:#674a34;padding:0}
.consent a{color:inherit}
article{padding-block:20px}
p{margin-bottom:1em}
</style>
<dialog aria-labelledby="heading" aria-describedby="intro">
<article tabindex="-1" autofocus>

<button class="close" aria-label="Bezárás">×</button>
<div class="logo">MERA</div>
<div class="gold" aria-hidden="true">✦</div>
<h2 id="heading">NE MENJ MÉG!</h2>
<p id="intro">Annyi szép dologgal készülünk még<br>neked és a kisbabádnak.<span>Szeretnénk, ha ezekről elsőként értesülnél.</span></p>
<form action="https://zcv2-zcmp.maillist-manage.eu/weboptin.zc" method="post" target="_self">
<input type="hidden" name="submitType" value="optinCustomView">
<input type="hidden" name="emailReportId" value="">
<input type="hidden" name="formType" value="QuickForm">
<input type="hidden" name="zx" value="14af64582f">
<input type="hidden" name="zcvers" value="2.0">
<input type="hidden" name="oldListIds" value="">
<input type="hidden" name="mode" value="OptinCreateView">
<input type="hidden" name="zcld" value="14462dd0f481811a">
<input type="hidden" name="zctd" value="14462dd0f4817921">
<input type="hidden" name="zc_trackCode" value="ZCFORMVIEW">
<input type="hidden" name="zc_formIx" value="3zc2b4c4fb960feaf64e56967474965cc9225668d488648ef7023baa195663b5d6">
<input type="hidden" name="scriptless" value="yes">
<label><svg width="21" height="19" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width=".85" aria-hidden="true"><rect x="1" y="2" width="22" height="16" rx="3"/><path d="M2 4l10 8L22 4"/></svg>
<input name="CONTACT_EMAIL" type="email" aria-label="E-mail-címed" placeholder="E-mail-címed" autocomplete="email" maxlength="254" required></label>
<label class="consent"><input type="checkbox" required><span>Kérem a MERA hírlevelét az újdonságokról és ajánlatokról. Bármikor leiratkozhatok. <a href="/tudnivalok.html#adatvedelem" target="_blank" rel="noopener">Adatvédelem</a></span></label>
<button type="submit" class="send">MARADJUNK KAPCSOLATBAN</button>
<output role="status"></output>
</form>
<button class="skip">Most inkább nem.</button>
</article></dialog>`;
  const $ = s => root.querySelector(s);
  document.body.append(host);
  const dialog=$('dialog'), form=$('form'), status=$('output');
  if(thanks){
    form.remove();
    $('#heading').textContent='KÖSZÖNJÜK!';
    $('#intro').innerHTML='Nézd meg a postafiókodat!<span>A feliratkozáshoz kattints a levélben kapott<br>megerősítő linkre.</span>';
    $('.skip').textContent='Vissza a főoldalra';
  }
  dialog.onclick=e=>{if(e.target===dialog || e.target.closest('.close,.skip'))dialog.close()};
  dialog.onclose=()=>{
    form.reset();
    history.replaceState(history.state,'',location.pathname+location.search);
    host.remove();
  };
  form.onsubmit=()=>{
    $('.send').disabled=true;
    status.textContent='Átirányítás…';
  };
  window.addEventListener('pageshow',()=>{
    if(!thanks){$('.send').disabled=false;status.textContent=''}
  });
  dialog.showModal();
})();