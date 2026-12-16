function updateNav(view){
 const section=['materials','progress'].includes(view)?view:'modules';
 document.querySelectorAll('.dock a').forEach(a=>{if(a.hash==='#'+section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
const clean=s=>s.replace(/[\[\]]/g,'');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\u0301/g,'').normalize('NFC').replaceAll('ё','е').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function chapterBody(i,j){
 const c=moduleChapters[i][j];
 const parts=c.steps?'<h2>По частям</h2><ol class="lessonSteps">'+c.steps.map(s=>'<li>'+escapeText(s)+'</li>').join('')+'</ol>':'';
 const model=c.frame?parts+'<h2>Как собрать фразу</h2><p lang="en">'+c.frame.replace('~','<b>_____</b>')+'</p><p>'+c.translationFrame.replace('~','_____')+'</p><p>На место пропуска поставьте выделенное выражение из примеров ниже. Сначала прочитайте перевод, затем закройте английский текст и попробуйте сказать фразу вслух.</p>':'';
 return '<section class="study">'+model+'<h2>Разбор</h2><p>'+c.note+'</p><h2>Примеры в контексте</h2>'+c.examples.map(([en,ru,meaning])=>'<div class="example"><strong lang="en">'+en.replace('[','<u>').replace(']','</u>')+'</strong><p>'+ru+'</p><small>'+en.match(/\[(.+?)\]/)[1]+' — '+meaning+'</small></div>').join('')+'</section>';
}
function writtenExercise(i,j,s,q,length){
 return practiceBack(i,j)+'<div class="mono">ПРАКТИКА · '+(s.n+1)+' / '+length+'</div><p>Введите ответ по образцу из урока.</p><h2>'+q[0].split(' · ')[0]+'</h2><p>'+q[0].split(' · ')[1]+'</p>'+(s.answered?'<p class="feedback" role="status"><b>'+(s.pick===0?'Верно!':'Ответ из урока: '+q[1])+'</b><br>'+q[4]+'</p><button class="action" data-next>'+(s.n+1===length?'Завершить урок':'Следующее задание')+'</button>':'<form id="written"><input aria-label="Ответ на английском" required autocomplete="off" spellcheck="false" name="answer"><button class="action">Проверить</button></form>');
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='written'||!session||session.answered)return;
 e.preventDefault();const {i,j,n}=session,q=courses[i].lessons[j][4][n];
 const value=norm(e.target.elements.answer.value).replace(/[.!?]+$/,'');if(!value)return;
 session.pick=value===norm(q[1]).replace(/[.!?]+$/,'')?0:1;session.answered=true;if(!session.pick)session.score++;markAnswer(session.pick===0);render(false);
});
const catalogLabels={dictionaries:'Словарь',phrases:'Фразы',notes:'Памятки',words:'Словарь курса',general:'Общий словарь'};
function cover(id,caption,mark){
 return link('materials/'+id,'<span class="coverMark" aria-hidden="true">'+mark+'</span><strong>'+catalogLabels[id]+'</strong><span>'+caption+'</span>','cover '+id);
}
function materials(){
 const [,section,initial]=route(),name=catalogLabels[section];
 if(!name)return '<h1>Материалы курса</h1><div class="covers">'+cover('dictionaries','Лексика курса и общий словарь A–Z','Aa')+cover('phrases','Английские фразы с переводом','“ ”')+cover('notes','Правила и разборы по темам','§')+'</div>';
 if(section==='dictionaries')return back('materials','Все материалы')+'<h1>Словарь</h1><div class="covers">'+cover('words','Слова из '+totalLessons+' уроков','En')+cover('general','Перевод, транскрипция и формы слов','A–Z')+'</div>';
 const general=section==='general',letter=/^[A-Z]$/.test(initial)?initial:'A';
 return back(['general','words'].includes(section)?'materials/dictionaries':'materials',['general','words'].includes(section)?'Оба словаря':'Все материалы')+'<div class="lex '+section+'"><h1>'+name.replace(/ (.+)$/,' <i>$1</i>')+'</h1><div class="finder"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg><label for="lookup">'+(general?'Поиск по всему словарю':'Поиск по слову, переводу или теме')+'</label><input type="search" id="lookup" placeholder="'+(general?'Поиск по всему словарю':section==='notes'?'Тема или правило':section==='phrases'?'Фраза, перевод или тема':'Слово, перевод или тема')+'"></div>'+(general?'<div class="alphabet">'+[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l=>link('materials/general/'+l,l,l===letter?'active':'')).join('')+'</div>':'')+'<p id="status" role="status"></p><div id="entries"></div><div id="pager"></div>'+(general?'<p class="credit">База rever273 · 20 036 статей. Раздел X дополнен 20 словами и выражениями VERBA.</p>':'')+'</div>';
}
function courseEntries(section){
 return courses.flatMap((c,i)=>c.lessons.flatMap((l,j)=>{
 const chapter=moduleChapters[i][j],examples=chapter.examples;
 const rows=section==='notes'?[[l[0],l[3]+' '+chapter.note]]:section==='words'?[[l[5],l[6]],...examples.map(([en,ru,g])=>[en.match(/\[(.+?)\]/)[1],g])]:[[l[1],l[2]],...examples.map(([en,ru])=>[clean(en),ru])];
 return rows.filter(([key],n)=>rows.findIndex(([w])=>w===key)===n).map(([title,detail])=>[title,detail,l[0],i,j]);
 }));
}
let dictionaryLoad;
function loadDictionary(){
 if(!dictionaryLoad)dictionaryLoad=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='general.js?v=rever2';script.onload=()=>resolve(window.generalWords);script.onerror=()=>{dictionaryLoad=null;reject()};document.head.append(script)});
 return dictionaryLoad;
}
const partsOfSpeech={noun:'существительное',verb:'глагол',adjective:'прилагательное',adverb:'наречие',participle:'причастие',preposition:'предлог',interjection:'междометие',conjunction:'союз',pronoun:'местоимение',particle:'частица',parenthetic:'вводное слово',numeral:'числительное',predicative:'предикатив',invariable:'неизменяемое слово'};
let generalIndex;
function searchGeneral(records,letter,query){
 if(!query)return records.filter(([word])=>word[0].toUpperCase()===letter);
 if(!generalIndex)generalIndex=records.map(row=>({row,word:norm(row[0]),translations:norm(row[1]),forms:norm([row[4],row[5]].join(', ')).split(/,\s*/).filter(Boolean)}));
 const groups=[[],[],[]];
 for(const e of generalIndex){
  if(e.word===query||e.forms.includes(query)||e.translations===query)groups[0].push(e.row);
  else if(e.word.startsWith(query)||e.translations.startsWith(query))groups[1].push(e.row);
  else if(e.word.includes(query)||e.translations.includes(query))groups[2].push(e.row);
 }
 return groups.flat();
}
function generalEntry([word,ru,ipa,pos,past,participle]){
 const meta=[ipa,partsOfSpeech[pos]||pos].filter(Boolean).map(escapeText).join(' · ');
 const forms=[['Past Simple',past],['Past Participle',participle]].filter(([,value])=>value).map(([label,value])=>'<dt>'+label+'</dt><dd>'+escapeText(value)+'</dd>').join('');
 return '<article class="entry"><h2 lang="en">'+escapeText(word)+'</h2><p class="dictMeta">'+meta+'</p><p>'+escapeText(ru)+'</p>'+(forms?'<dl class="verbForms">'+forms+'</dl>':'')+'</article>';
}
async function bindMaterials(){
 const input=document.querySelector('#lookup');if(!input)return;
 const [,section,initial]=route(),letter=/^[A-Z]$/.test(initial)?initial:'A';
 const general=section==='general',status=document.querySelector('#status'),entries=document.querySelector('#entries'),pager=document.querySelector('#pager');
 let records,page=0;
 status.textContent='Загрузка…';
 try{records=general?await loadDictionary():courseEntries(section)}catch{status.textContent='Не удалось загрузить словарь.';pager.innerHTML='<button>Повторить</button>';pager.firstChild.onclick=bindMaterials;return}
 if(!input.isConnected)return;
 function refresh(){
  const query=norm(input.value),results=general?searchGeneral(records,letter,query):records.filter(([word,detail,topic])=>query?norm(word+' '+detail+' '+(topic||'')).includes(query):!general||word[0].toUpperCase()===letter);
  const size=24,pages=Math.ceil(results.length/size);
  status.innerHTML=results.length?'<span>'+(general&&!query?'Буква '+letter+' · ':'')+(query?'Найдено':'Записей')+' '+results.length+'</span><span>Стр. '+(page+1)+' / '+pages+'</span>':'Совпадений нет. Попробуйте другое слово.';
  entries.innerHTML=results.slice(page*size,(page+1)*size).map(general?generalEntry:([title,detail,topic,i,j])=>'<article class="entry"><h2>'+escapeText(title)+'</h2><p>'+escapeText(detail)+'</p>'+(topic?link('lesson/'+i+'/'+j,section==='notes'?'К уроку':escapeText(topic)):'')+'</article>').join('');
  pager.innerHTML=(page?'<button data-step="-1">Предыдущая</button>':'')+(page+1<pages?'<button data-step="1">Следующая</button>':'');
 }
 input.oninput=()=>{page=0;refresh()};
 pager.onclick=e=>{if(e.target.dataset.step){page+=Number(e.target.dataset.step);refresh();status.scrollIntoView()}};
 refresh();
}
