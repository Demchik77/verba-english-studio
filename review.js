const reviewKey='verba-mistakes-v1';
let mistakes=new Set();
try {
 const saved=JSON.parse(localStorage.getItem(reviewKey)||'[]');
 if(Array.isArray(saved))mistakes=new Set(saved.filter(id=>typeof id==='string'&&/^\d+-\d+-\d+$/.test(id)));
} catch {}
let reviewFinished=false,reviewing=false, reviewQueue=[], reviewSolved=0;
function markAnswer(correct){
 const {i,j}=session;
 const id=i+'-'+j+'-'+session.n;
 if(correct)mistakes.delete(id);else mistakes.add(id);
 try{localStorage.setItem(reviewKey,JSON.stringify([...mistakes]))}catch{}
}
function reviewPage(){
 if(!reviewing&&!reviewFinished){
  reviewQueue=[...mistakes].filter(id=>{const [i,j,k]=id.split('-');return courses[i]?.lessons[j]?.[4][k]}).slice(0,5);
  reviewSolved=0;
 }
 if(!reviewQueue.length)return back('progress','Мой прогресс')+'<h1>Работа над ошибками</h1><p class="intro">'+(reviewFinished?'Повторение закончено. Исправлено заданий: '+reviewSolved+'.':'Как только в практике появится ошибка, задание сохранится здесь.')+'</p>'+(mistakes.size?'<button class="action" data-review-restart>Повторить ещё</button>':action('modules','К модулям'));
 reviewing=true;
 const [i,j,k]=reviewQueue[0].split('-');
 return practice(Number(i),Number(j),Number(k));
}
const airport=[
 ['Good morning. May I see your passport?','Доброе утро. Могу я увидеть ваш паспорт?','Сотрудник просит показать паспорт.',['Here’s my passport.','Here’s my room key.','Where is the exit?'],'Here’s … — «вот …». Эта фраза подходит, когда вы передаёте документ.'],
 ['Are you checking in any bags?','Вы сдаёте багаж?','У вас один чемодан для сдачи.',['Yes, one suitcase.','No, I only have hand luggage.','I need another boarding pass.'],'Check in a bag значит «сдать сумку в багаж». Suitcase — чемодан.'],
 ['Would you like a window seat or an aisle seat?','Хотите место у окна или у прохода?','Попросите место у прохода.',['An aisle seat, please.','A window seat, please.','Could I have a blanket?'],'Aisle — проход. Буква s в этом слове не произносится.'],
 ['Here is your boarding pass.','Вот ваш посадочный талон.','Уточните, с какого выхода начинается посадка.',['Which gate should I go to?','How much does this bag weigh?','Is breakfast included?'],'Gate — выход на посадку. Which помогает уточнить, какой именно выход вам нужен.'],
 ['Gate twelve. Boarding starts at half past eight.','Выход 12. Посадка начинается в половине девятого.','Проверьте, что правильно услышали время.',['So boarding starts at eight thirty?','So boarding starts at nine thirty?','So the plane lands at eight thirty?'],'Half past eight — 8:30. Boarding starts относится к началу посадки.']
];
let sceneIndex=0, scenePick=null;
function airportPage(){
 const intro=back('course/1','Для путешествий');
 if(sceneIndex===airport.length)return intro+'<h1>Вы готовы к посадке</h1><p class="intro">Вы прошли регистрацию, сдали багаж и уточнили выход и время посадки.</p><button class="action" data-airport-restart>Пройти ещё раз</button>';
 const [line,translation,task,answers,tip]=airport[sceneIndex];
 return intro+'<div class="mono">ДИАЛОГ · '+(sceneIndex+1)+' / '+airport.length+'</div><h1>В аэропорту</h1><div class="phrase"><strong lang="en">'+line+'</strong><br>'+translation+'</div><p class="intro">'+task+'</p>'+[1,0,2].map(offset=>(offset+sceneIndex)%3).map(i=>'<button class="choice '+(scenePick!==null?(i===0?'correct':i===scenePick?'wrong':''):'')+'" data-airport-answer="'+i+'" '+(scenePick!==null?'disabled':'')+'>'+answers[i]+'</button>').join('')+(scenePick===null?'':'<p class="feedback" role="status"><b>'+(scenePick===0?'Верно!':'Подходящий ответ: '+answers[0])+'</b><br>'+tip+'</p><button class="action" data-airport-next>'+(sceneIndex+1===airport.length?'Завершить диалог':'Следующая реплика')+'</button>');
}

function practiceBack(i,j){return reviewing?back('progress','Мой прогресс'):back('lesson/'+i+'/'+j,'Материал урока')}
function advanceReview(){
 if(session.pick===0)reviewSolved++;
 reviewQueue.shift();
 session=null;
 if(!reviewQueue.length){reviewing=false;reviewFinished=true;}
 render();
}
function airportClick(btn){
 if(btn.dataset.airportAnswer!==undefined&&scenePick===null){scenePick=Number(btn.dataset.airportAnswer);render(false);}
 if(btn.hasAttribute('data-airport-next')&&scenePick!==null){sceneIndex++;scenePick=null;render();}
 if(btn.hasAttribute('data-airport-restart')){sceneIndex=0;scenePick=null;render();}
}
