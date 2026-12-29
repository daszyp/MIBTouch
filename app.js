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
 $('#lang').lang=pl?'en':'pl'
 $('#form-lang').textContent=pl?'Switch to English':'Przejdź na polski'
 $('#form-lang').lang=pl?'en':'pl'
 all('[data-placeholder-pl]').forEach(e=>{e.dataset.placeholderEn??=e.placeholder;e.placeholder=t(e.dataset.placeholderEn,e.dataset.placeholderPl)})
 caption()
}
function switchLanguage(){
 pl=!pl;translate();updateFirmware();if(!$('#result').hidden)prepareDraft(false)
}
$('#lang').onclick=$('#form-lang').onclick=switchLanguage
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

const form=$('#check'),result=$('#result'),draft=$('#draft')
const train=$('#software'),mu=$('#mu'),firmwareStatus=$('#firmware-status'),prepare=$('#prepare')
const requiredTrain='MHI2Q_ER_AUG22_P5092',requiredMu='1329'
function updateFirmware(){
 const s=train.value.trim().toUpperCase(),m=mu.value.trim().replace(/^MU\s*:?\s*/i,'')
 // Do not infer compatibility from an unverified or partial software version.
 const complete=Boolean(s&&m),matches=s===requiredTrain&&m===requiredMu
 const unsupported=Boolean((s&&s!==requiredTrain)||(m&&m!==requiredMu))
 const show=complete||unsupported
 prepare.disabled=unsupported
 firmwareStatus.hidden=!show
 firmwareStatus.dataset.state=matches?'match':'unsupported'
 const message=matches?t('Software version matches. Full compatibility still needs a personal check.','Wersja oprogramowania się zgadza. Pełną zgodność zestawu sprawdzę osobiście.'):t('This software version is not supported at present. MIBTouch currently supports only MHI2Q_ER_AUG22_P5092 (MU 1329). Other versions may be supported in the future.','Ta wersja nie jest obecnie obsługiwana. MIBTouch obsługuje wyłącznie MHI2Q_ER_AUG22_P5092 (MU 1329). Być może inne wersje pojawią się w przyszłości.')
 if(show&&firmwareStatus.textContent!==message)firmwareStatus.textContent=message
 if(!show)firmwareStatus.textContent=''
 return matches
}
function updateDisplay(){
 const has=$('#display').value==='yes'
 for(const id of ['screen-part','screen-part-label','screen-part-help'])$('#'+id).hidden=!has
 $('#screen-part').disabled=!has
}
form.oninput=()=>{result.hidden=true;updateDisplay();updateFirmware()}
form.onchange=form.oninput
translate();updateDisplay();updateFirmware()
function prepareDraft(focus){
 draft.value=[t('Hi Dawid, can you check my Audi?','Cześć Dawid, sprawdzisz moje Audi?'),...Array.from(form.querySelectorAll('input,select,textarea:not([readonly])')).filter(el=>!el.disabled).map(el=>el.labels[0].textContent+': '+(el.selectedOptions?el.selectedOptions[0].textContent:el.value.trim()||t('not specified','nie podano')))].join('\n')
 $('#email').href='mailto:daszyp@icloud.com?subject=MIBTouch%20%7C%20Audi&body='+encodeURIComponent(draft.value)
 $('#hint').textContent=''
 result.hidden=false
 if(focus){draft.focus({preventScroll:true});result.scrollIntoView({block:'nearest'})}
}
form.onsubmit=e=>{e.preventDefault();if(updateFirmware())prepareDraft(true);else result.hidden=true}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(draft.value);$('#hint').textContent=t('Copied.','Skopiowano.')}
 catch{draft.select();$('#hint').textContent=t('Copy the selected text.','Skopiuj zaznaczony tekst.')}
}
