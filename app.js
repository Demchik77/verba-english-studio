const courses = [
 {title:'База языка',en:'FOUNDATIONS',level:'A1–A2',desc:'Первые фразы, знакомства и повседневная речь.',icon:'<path d="M3 6q7-3 13 2 6-5 13-2v19q-7-2-13 2-6-4-13-2zM16 8v19"/>',lessons:[
 ['Знакомство','I’m Alex. Nice to meet you.','Я Алекс. Приятно познакомиться.','Для знакомства используйте I’m или My name is. В ответ можно добавить too — «тоже».',[
 ['Как представиться?','I’m Anna.','I have Anna.','I do Anna.','I’m — сокращение от I am.'],['Как ответить на Nice to meet you?','Nice to meet you, too.','See you yesterday.','I’m meeting now.','Слово too показывает, что чувство взаимно.']]],
 ['Обычный день','She starts work at nine.','Она начинает работу в девять.','Для привычек нужен Present Simple. После he, she и it к обычному глаголу добавляют -s.',[
 ['He ___ English every day.','studies','study','studying','После согласной y меняется на ies.'],['We ___ at seven.','get up','gets up','getting up','С we глагол в Present Simple сохраняет начальную форму.']]],
 ['В кафе','I’d like a coffee, please.','Мне кофе, пожалуйста.','I’d like помогает вежливо заказать еду или напиток. После can глагол ставят в начальной форме.',[
 ['Как вежливо попросить меню?','Can I see the menu, please?','I am a menu.','Do I menu?','Can I see…? — просьба показать что-либо.'],['Дополните заказ: I’d ___ a tea, please.','like','likes','liked','I’d like означает «я бы хотел(а)».']]]]},
 {title:'Для путешествий',en:'ON THE MOVE',level:'A2–B1',desc:'Аэропорт, отель и ориентирование в городе.',icon:'<circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M3 16h26M6 8q10 6 20 0M6 24q10-6 20 0"/>',lessons:[
 ['В аэропорту','Which gate does my flight leave from?','С какого выхода отправляется мой рейс?','Gate — выход на посадку. Boarding pass — посадочный талон. В вопросе с does основной глагол сохраняет начальную форму.',[
 ['Вас просят показать boarding pass. Что достать?','Посадочный талон','Багажную бирку','Паспорт отеля','Посадочный талон нужен для посадки на рейс.'],['Which gate does it ___ from?','leave','leaves','leaving','Форму третьего лица уже передаёт does.']]],
 ['На стойке отеля','I have a reservation under the name Kim.','У меня бронь на имя Ким.','Under the name указывает имя в бронировании. Check in означает зарегистрироваться при заезде.',[
 ['Как сказать, что вы хотите заселиться?','I’d like to check in.','I’d like to check out.','I’d like to take off.','Check in — заехать, check out — выехать.'],['I have a reservation ___ the name Lee.','under','below','inside','Устойчивое сочетание — under the name.']]],
 ['По городу','Is the station within walking distance?','До станции можно дойти пешком?','Within walking distance означает «в пешей доступности». Поворот обозначают turn, движение прямо — go straight.',[
 ['Вам сказали: Turn left at the lights. Куда идти?','Налево у светофора','Прямо до вокзала','Направо за мостом','The lights в описании маршрута — светофор.'],['Как уточнить, можно ли дойти пешком?','Is it within walking distance?','When is boarding?','Is breakfast included?','Walking distance говорит о расстоянии для пешей прогулки.']]]]},
 {title:'Глубокое изучение',en:'DEEP DIVE',level:'B2–C1',desc:'Нюансы грамматики, аргументация и живой язык.',icon:'<path d="m2 12 14-7 14 7-14 7zM7 15v7q9 7 18 0v-7M29 13v10"/>',lessons:[
 ['Условия в прошлом','If I had known, I would have called.','Если бы я знал, я бы позвонил.','Third Conditional описывает другое развитие уже завершившихся событий: if + Past Perfect, затем would have + причастие.',[
 ['If she ___ earlier, she would have caught the train.','had left','would leave','has left','Условие в прошлом выражает had left.'],['Какой смысл у фразы из примера?','Я тогда не знал и не позвонил.','Я знаю и скоро позвоню.','Я звоню каждый день.','Говорящий мысленно меняет прошлое.']]],
 ['Осторожный вывод','The results suggest a link.','Результаты указывают на возможную связь.','В аналитической речи suggest, may и appear to помогают передать степень уверенности.',[
 ['Как сформулировать осторожную гипотезу?','This may explain the trend.','This proves everything.','This is undoubtedly the cause.','May передаёт возможность.'],['The pattern appears ___ stable.','to be','being','be','После appears употребляют инфинитив с to.']]],
 ['Естественные сочетания','We need to strike a balance.','Нам нужно найти баланс.','Collocations — привычные сочетания слов. Strike a balance означает уравновесить интересы, raise a concern — высказать опасение.',[
 ['We must ___ a balance between speed and quality.','strike','hit','beat','В этом выражении употребляют strike.'],['Как сказать «высказать опасение»?','Raise a concern','Rise a concern','Lift a concern','Raise a concern — устойчивое сочетание.']]]]}
];
courses.forEach((course,i)=>{
 course.lessons.forEach((lesson,j)=>lesson.push(...originalTerms[i*3+j]));
 course.lessons.push(...additionalLessons[i]);
});
const moduleChapters=courses.map((course,i)=>chapters.slice(i*15,(i+1)*15));
expansion.forEach((units,i)=>units.forEach(({title,en,ru,rule,pairs,steps,glosses})=>{
 const examples=pairs.map(([word,meaning],k)=>[en.replace('~','['+word+']'),ru.replace('~',meaning),glosses?.[k]||meaning]);
 const [first,second,third]=pairs;
 const english=en.replace('~',first[0]),russian=ru.replace('~',first[1]);
 const note='Возьмём фразу целиком: «'+english+'» — «'+russian+'». Чтобы передать другую мысль, замените «'+first[0]+'» на «'+second[0]+'». Получится «'+en.replace('~',second[0])+'» — «'+ru.replace('~',second[1])+'». Произнесите обе версии и найдите часть, которая в них совпадает.';
 const questions=[
  ['Какое выражение подойдёт для смысла «'+russian+'»?',first[0],second[0],third[0],english+' — '+russian],
  ['Воспроизведите по образцу полную английскую фразу. · '+ru.replace('~',third[1]),en.replace('~',third[0]),null,null,rule]
 ];
 courseAppend(i,[title,english,russian,rule,questions,first[0],glosses?.[0]||first[1]],{note,examples,frame:en,translationFrame:ru,steps});
}));
function courseAppend(i,lesson,chapter){courses[i].lessons.push(lesson);moduleChapters[i].push(chapter);}
courses.forEach((course,i)=>course.lessons.forEach((lesson,j)=>{
 const {examples}=moduleChapters[i][j];
 examples.forEach(([marked,ru,gloss],k)=>{
  const word=marked.match(/\[(.+?)\]/)[1],plain=marked.replace(/[[\]]/g,'');
  const others=examples.filter((_,n)=>n!==k);
  lesson[4].push(['Как передать смысл: '+plain,ru,others[0][1],others[1][1],plain+' — '+ru]);
  lesson[4].push([marked.replace('['+word+']','_____')+' · '+ru,word,null,null,plain+' — '+ru]);
 });
}));
const totalLessons=courses.reduce((sum,c)=>sum+c.lessons.length,0);
const app=document.querySelector('#app');
const tg=window.Telegram?.WebApp;
const embedded=!!tg && (!!tg.initData || (tg.platform && tg.platform!=='unknown'));
const key='verba-lessons-v1';
let done=new Set();
try{const stored=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(stored))done=new Set(stored.filter(x=>typeof x==="string" && /^[0-2]-(?:0|[1-9]\d*)$/.test(x) && Number(x.split("-")[1])<courses[Number(x[0])].lessons.length))}catch{}
let session=null;
const link=(url,label,cls='')=>`<a class="${cls}" href="#${url}">${label}</a>`;
const back=(url,title)=>link(url,'<span aria-hidden="true">←</span> '+title,'back');
const action=(url,title)=>link(url,title,'action');
const level=(c)=>`<span class="level">${c.level}</span>`;
function cards(){
 return courses.map((course,index)=>{
  const topics=[0,5,course.lessons.length-1].map(n=>course.lessons[n][0]).join(' / ');
  const overview=link('course/'+index,'<span class="moduleLevel">'+course.level+'</span><strong>'+course.title+'</strong><span class="topics">'+topics+'</span>','moduleLine');
  return '<div class="moduleItem">'+overview+'<a class="moduleStart" href="#lesson/'+index+'/0" aria-label="Начать модуль «'+course.title+'»">Начать</a></div>';
 }).join('');
}
function home(){
 const next=courses.flatMap((c,i)=>c.lessons.map((_,j)=>[i,j])).find(([i,j])=>!done.has(i+'-'+j));
 return `<section class="hero"><div class="heroMeta"><span>EN / RU</span><span>LANGUAGE STUDIO</span></div><img src="hero.png" alt="VERBA — студийная фотография на обложке"><div class="heroFoot"><h1>Английский в своём ритме.</h1>${action(next?'lesson/'+next.join('/'):'progress',done.size?(next?'Продолжить обучение':'Мой прогресс'):'Начать обучение')}</div></section><section class="catalog" id="modules"><div class="sectionHead"><h2>Учебные модули</h2><span class="mono">${totalLessons} уроков</span></div><div class="cards">${cards()}</div></section><section class="word"><div><small>ИЗ СЛОВАРЯ VERBA</small><h2>Wander</h2></div><div><b>Бродить, странствовать</b><p lang="en">We wandered through the old town.</p><p>Мы бродили по старому городу.</p></div></section>`;
}
function course(i){const c=courses[i];return back('modules','Все модули')+`<div class="mono">${c.en} · ${c.level}</div><h1>${c.title}</h1><p class="intro">${c.desc}</p>`+(i===1?action('airport','Диалог «В аэропорту»'):'')+c.lessons.map((l,j)=>link('lesson/'+i+'/'+j,`<b>${l[0]}</b><small>${done.has(i+'-'+j)?'Пройдено ✓':'10 заданий'}</small>`,'row')).join('')}
function lesson(i,j){const l=courses[i].lessons[j];return back('course/'+i,courses[i].title)+`<div class="mono">УРОК ${j+1} / ${courses[i].lessons.length}</div><h1>${l[0]}</h1><div class="phrase"><strong lang="en">${l[1]}</strong><br>${l[2]}</div><h2 class="sub">Как это работает</h2><p class="intro">${l[3]}</p><div class="term"><small>В СЛОВАРЬ</small><p><b lang="en">${l[5]}</b> — ${l[6]}</p></div>` + chapterBody(i,j)+action('practice/'+i+'/'+j,'Практика · 10 заданий')}
function practice(i,j,k=null){
 const id=i+'-'+j+(k===null?'':'-'+k),qs=courses[i].lessons[j][4];
 if(!session||session.id!==id)session={id,n:k??0,i,j,score:0,answered:false};
 const s=session,q=qs[s.n];
 if(!q)return back('course/'+i,'К модулю')+`<h1>Урок пройден.</h1><p class="intro">Верных ответов: ${s.score} из ${qs.length}.</p>`+action(j+1<courses[i].lessons.length?'lesson/'+i+'/'+(j+1):'progress',j+1<courses[i].lessons.length?'Следующий урок':'Мой прогресс');
 if(q[2]===null)return writtenExercise(i,j,s,q,qs.length);
 const choices=q.slice(1,4),offset=(i+j+s.n+1)%3;
 return practiceBack(i,j)+`<div class="mono">ПРАКТИКА · ${s.n+1} / ${qs.length}</div><h2>${q[0]}</h2>`+choices.map((_,k)=>{let n=(k+offset)%3;return `<button class="choice ${s.answered?(n===0?'correct':n===s.pick?'wrong':''):''}" data-answer="${n}" ${s.answered?'disabled':''}>${choices[n]}</button>`}).join('')+(s.answered?`<div class="feedback" role="status"><b>${s.pick===0?'Верно!':'Верный ответ: '+q[1]}</b><br>${q[4]}</div><button class="action" data-next>${reviewing?'Дальше':s.n===qs.length-1?'Завершить урок':'Следующее задание'}</button>`:'')
}

function engraving(i){
 const shapes=[
 '<path d="M7 23v47q21-7 41 2 20-9 41-2V23M48 26v46"/>'+[0,1].map(k=>'<g transform="'+(k?'translate(96 0) scale(-1 1)':'')+'"><path d="M48 26Q33 13 12 18v46q21-4 36 8M3 29v46q24-6 45-1"/>'+Array.from({length:10},(_,n)=>'<path stroke-width=".95" d="M17 '+(24+n*3.8)+'q14-1 25 5"/>').join('')+'</g>').join(''),
 '<g transform="rotate(-37 48 48)"><path fill="currentColor" stroke="none" d="M4 45h15L9 29h6l19 16h17L32 8h8l31 37h10q11 0 13 4-2 4-13 4H71L40 90h-8l19-37H34L15 69H9l10-16H4z"/><path stroke="var(--paper)" stroke-width="1" d="M17 49h66M39 14l20 30M39 84l20-30"/></g><path stroke-dasharray="3 4" d="M5 84l25-19M17 90l20-15"/>',
 '<g transform="rotate(23 48 48)"><circle cx="48" cy="48" r="39"/>'+[10,20,30,36].map(r=>'<ellipse cx="48" cy="48" rx="'+r+'" ry="39"/>').join('')+[-32,-24,-16,-8,0,8,16,24,32].map(y=>{const x=Math.sqrt(1521-y*y);return '<path d="M'+(48-x)+' '+(48+y)+'q'+x+' '+(10-y*y/115)+' '+2*x+' 0"/>'}).join('')+'</g>'
 ];
 return '<svg class="etch" viewBox="0 0 96 96" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">'+shapes[i]+'</svg>';
}
function progress(){
 const rows=courses.map((c,i)=>{
  const n=c.lessons.length,passed=j=>done.has(i+'-'+j),completed=c.lessons.filter((_,j)=>passed(j)).length;
  const next=c.lessons.findIndex((_,j)=>!passed(j));
  const list=c.lessons.map((l,j)=>link('lesson/'+i+'/'+j,'<span>'+String(j+1).padStart(2,'0')+'</span>'+escapeText(l[0])+(passed(j)?'<b aria-label="Пройдено">✓</b>':''),'lessonIndex'+(passed(j)?' finished':''))).join('');
  const resume=next<0?link('lesson/'+i+'/0','Повторить модуль'):link('lesson/'+i+'/'+next,'<span>Следующий урок</span> '+escapeText(c.lessons[next][0]));
  return '<section class="folio">'+engraving(i)+'<div class="track"><div class="measure">'+c.level+'<span>'+completed+' / '+n+'</span></div><h2>'+link('course/'+i,c.title)+'</h2><div class="rule"><div style="width:'+100*completed/n+'%"></div></div></div><div class="continueLine">'+resume+'</div><details><summary>Все уроки</summary><div class="lessonList">'+list+'</div></details></section>';
 }).join('');
 return back('home','На главную')+'<div class="ledger"><div class="mast"><h1>Учебный <i>журнал</i></h1><div class="score">Пройдено <b>'+done.size+' из '+totalLessons+'</b></div></div>'+link('review','Работа над ошибками <span>'+mistakes.size+'</span>','reviewLink')+rows+'<p class="journalNote">Прогресс хранится на этом устройстве.</p></div>';
}
function route(){return location.hash.slice(1).split('/')}
function render(scrolling=true){
 const [view,a,b]=route(),i=Number(a),j=Number(b),valid=/^[0-2]$/.test(a),both=valid&&/^(?:0|[1-9]\d*)$/.test(b)&&j<courses[i].lessons.length;
 if(!['practice','review'].includes(view))session=null;
 if(view!=='review'){reviewing=false;reviewFinished=false;}
 if(view!=='airport'){sceneIndex=0;scenePick=null;}
 let html=null;
 if(view==='course'&&valid)html=course(i);
 if(view==='lesson'&&both)html=lesson(i,j);
 if(view==='practice'&&both)html=practice(i,j);
 if(view==='progress')html=progress();
 if(view==='review')html=reviewPage();
 if(view==='airport')html=airportPage();
 if(view==='materials')html=materials();
 app.innerHTML=html===null?home():'<section class="page">'+html+'</section>';
 updateNav(view);
 if(view==='materials')bindMaterials();
 if(embedded)syncNative(view);
 if(scrolling){if(view==='modules')document.querySelector('#modules').scrollIntoView();else window.scrollTo(0,0)}
}
app.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn)return;
 if(route()[0]==='airport'){airportClick(btn);return;}
 if(btn.hasAttribute('data-review-restart')){reviewFinished=false;render();return;}
 if(!session)return;
 if(btn.hasAttribute('data-answer')&&!session.answered){session.pick=Number(btn.dataset.answer);session.answered=true;if(session.pick===0)session.score++;markAnswer(session.pick===0);render(false)}
 if(btn.hasAttribute('data-next')&&session.answered){if(reviewing){advanceReview();return;}session.n++;session.answered=false;if(session.n===courses[route()[1]].lessons[route()[2]][4].length){done.add(session.id);try{localStorage.setItem(key,JSON.stringify([...done]))}catch{}}render()}
});
let primary=null;
function tapFeedback(){
 if(tg.isVersionAtLeast('6.1'))tg.HapticFeedback?.impactOccurred('light');
}
function syncNative(view){
 primary=app.querySelector('.action');
 if((view==='course'&&!primary)||view==='progress'){
  const links=[...app.querySelectorAll(view==='course'?'.row':'.continueLine a')];
  primary=links.find(a=>!done.has(a.hash.slice(1).split('/').slice(1).join('-'))) || links[0];
 }
 if(view==='modules')primary=null;
 if(primary){
  const label=!primary.classList.contains('action')?'Открыть урок':primary.textContent.trim();
  tg.MainButton.setParams({text:label,is_visible:true,is_active:true});
  if(primary.classList.contains('action'))primary.classList.add('nativeAction');
 }else tg.MainButton.hide();
 if(tg.isVersionAtLeast('6.1')){
  if(app.querySelector('.back')||view==='modules')tg.BackButton.show();else tg.BackButton.hide();
 }
}
if(embedded){
 document.documentElement.classList.add('inTelegram');
 function applyTheme(){
  document.documentElement.style.colorScheme=tg.colorScheme;
  const color=tg.themeParams.bg_color;
  if(color)document.querySelector('meta[name="theme-color"]').content=color;
 }
 applyTheme();tg.onEvent('themeChanged',applyTheme);
 tg.MainButton.onClick(()=>{if(primary?.isConnected){tapFeedback();primary.click()}});
 if(tg.isVersionAtLeast('6.1'))tg.BackButton.onClick(()=>{
  tapFeedback();location.hash=app.querySelector('.back')?.hash||'#home';
 });
 document.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest('a,button:not(:disabled)'))tapFeedback()},true);
 tg.expand();
}
window.addEventListener('hashchange',()=>render());render();
if(embedded)tg.ready();
