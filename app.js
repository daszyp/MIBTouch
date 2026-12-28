const $=q=>document.querySelector(q),all=q=>document.querySelectorAll(q)
let locale=navigator.language||'en'
try{locale=localStorage.getItem('mt-lang')||locale}catch{}
let pl=locale.startsWith('pl'), clip='carplay'
const t=(en,pol)=>pl?pol:en, hero=$('#zoom'), player=$('#player'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function caption(){
 $('#caption').textContent=({'carplay':t('CarPlay · Type a destination','CarPlay · Wpisywanie celu'),'android-auto':t('Android Auto · Spotify controls','Android Auto · Sterowanie Spotify'),mmi:t('Audi MMI · Rotary dial','Audi MMI · Pokrętło')})[clip]
}
function translate(){
 document.documentElement.lang=pl?'pl':'en'
 all('[data-pl]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=t(e.dataset.en,e.dataset.pl)})
 $('#lang').textContent=pl?'EN':'PL'
 $('#result').hidden=true
 caption()
}
translate()
$('#lang').onclick=()=>{pl=!pl;translate();try{localStorage.setItem('mt-lang',document.documentElement.lang)}catch{}}
function play(v){v.play().catch(()=>{if(v===hero)$('#pause').textContent='▶'})}
hero.onplay=()=>$('#pause').textContent='Ⅱ'
hero.onpause=()=>$('#pause').textContent='▶'
$('#pause').onclick=()=>hero.paused?play(hero):hero.pause()
if(!reduced)play(hero);else $('#pause').textContent='▶'
all('[data-src]').forEach(b=>b.onclick=()=>{
 all('[data-src]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)))
 clip=b.dataset.src;player.removeAttribute('poster');player.src='media/'+clip+'.mp4';caption();play(player)
})
$('#size').oninput=e=>{$('#sample').style.width=88*e.target.value/101+'%';e.target.setAttribute('aria-valuetext',e.target.value/10+'″')}
all('.fields label').forEach(l=>l.htmlFor=l.nextElementSibling.id)
$('form').oninput=()=>$('#result').hidden=true
$('form').onsubmit=e=>{
 e.preventDefault()
 const car=$('#car').value,year=$('#year').value,sw=$('#sw').value.trim().toUpperCase(),side=$('#side'),display=$('#display').value
 if(!sw){$('#sw').focus();return}
 const match=car==='A4 B9'&&year==='2017'&&!side.selectedIndex&&sw==='MHI2Q_ER_AUG22_P5092'&&display==='8.3″'
 $('#verdict').textContent=match?t('Close to my test car. Please confirm allroad, MU 1329, factory smartphone interface and previous modifications before buying parts.','Blisko mojego auta. Przed zakupem potwierdź wersję allroad, MU 1329, fabryczny Audi smartphone interface i wcześniejsze modyfikacje.'):t('Individual check needed. Wait for confirmation before ordering parts.','Potrzebna indywidualna weryfikacja. Z zakupem części poczekaj na potwierdzenie.')
 $('textarea').value=t('Hi! I’m interested in MIBTouch Founders Edition.','Cześć! Interesuje mnie MIBTouch Founders Edition.')+'\n'+[car,year,side.value,sw,display].join(' · ')
 $('#email').href='mailto:daszyp@icloud.com?subject='+encodeURIComponent('MIBTouch · Founders Edition')+'&body='+encodeURIComponent($('textarea').value)
 $('#hint').textContent=t('Send to daszyp@icloud.com from your email app. Nothing has been sent yet.','Wyślij na daszyp@icloud.com w swojej aplikacji pocztowej. Nic jeszcze nie wysłano.')
 $('#result').hidden=false;$('#result').scrollIntoView({block:'nearest'})
}
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('textarea').value);$('#hint').textContent=t('Copied. Send it to daszyp@icloud.com.','Skopiowano. Wyślij na daszyp@icloud.com.')}catch{$('textarea').select();$('#hint').textContent=t('Copy the selected text and send to daszyp@icloud.com.','Skopiuj zaznaczony tekst i wyślij na daszyp@icloud.com.')}}
if(!reduced&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}))
 all('section:not(.hero)').forEach(s=>{if(s.getBoundingClientRect().top>innerHeight)s.classList.add('wait');io.observe(s)})
}
