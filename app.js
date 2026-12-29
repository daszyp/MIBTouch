const $=q=>document.querySelector(q),all=q=>document.querySelectorAll(q)
let pl=new URLSearchParams(location.search).get('lang')==='pl', clip='carplay'
const t=(en,pol)=>pl?pol:en, hero=$('#zoom'), player=$('#player'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function caption(){
 $('#caption').textContent=({'carplay':t('CarPlay · Type a destination','CarPlay · Wpisywanie celu'),'android-auto':t('Android Auto · Spotify controls','Android Auto · Sterowanie Spotify'),mmi:t('Audi MMI · Rotary dial','Audi MMI · Pokrętło')})[clip]
}
function translate(){
 document.documentElement.lang=pl?'pl':'en'
 all('[data-pl]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=t(e.dataset.en,e.dataset.pl)})
 $('#lang').textContent=pl?'English':'Polski'
 caption()
}
translate()
$('#lang').onclick=()=>{pl=!pl;translate();$('#result').hidden=true}
function play(v){v.play().catch(()=>{if(v===hero)$('#pause').textContent='▶'})}
hero.onplay=()=>$('#pause').textContent='Ⅱ'
hero.onpause=()=>$('#pause').textContent='▶'
$('#pause').onclick=()=>hero.paused?play(hero):hero.pause()
if(!reduced)play(hero);else $('#pause').textContent='▶'
all('[data-src]').forEach(b=>b.onclick=()=>{
 all('[data-src]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)))
 clip=b.dataset.src;player.poster='./media/'+clip+'.jpg';player.src='./media/'+clip+'.mp4';caption();play(player)
})
$('#size').oninput=e=>{$('#sample').style.width=88*e.target.value/101+'%';e.target.setAttribute('aria-valuetext',e.target.value/10+'″')}
if(!reduced&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}))
 all('section:not(.hero)').forEach(s=>{if(s.getBoundingClientRect().top>innerHeight)s.classList.add('wait');io.observe(s)})
}

const form=$('#check'),result=$('#result'),draft=$('textarea')
form.oninput=()=>{result.hidden=true}
$('#channel').onchange=()=>{$('#handle').type=$('#channel').value==='Email'?'email':'text';$('#handle').value='';result.hidden=true}
form.onsubmit=e=>{
 e.preventDefault()
 draft.value=[t('Hi Dawid, can you check my Audi?','Cześć Dawid, sprawdzisz moje Audi?'),...Array.from(form.querySelectorAll('input,select'),el=>el.labels[0].textContent+': '+(el.selectedOptions?el.selectedOptions[0].textContent:el.value.trim()))].join('\n')
 $('#email').href='mailto:daszyp@icloud.com?subject=MIBTouch%20%7C%20Audi&body='+encodeURIComponent(draft.value)
 $('#hint').textContent=''
 result.hidden=false
 draft.focus({preventScroll:true})
 result.scrollIntoView({block:'nearest'})
}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(draft.value);$('#hint').textContent=t('Copied.','Skopiowano.')}
 catch{draft.select();$('#hint').textContent=t('Copy the selected text.','Skopiuj zaznaczony tekst.')}
}
