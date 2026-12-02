const nav = document.getElementById('mainNav');
const menuToggle = document.getElementById('menuToggle');
const pages = [...document.querySelectorAll('.page')];
const navLinks = [...document.querySelectorAll('.nav-link')];

function openTab(id) {
  const target = document.getElementById(id);
  if (!target) return;
  pages.forEach(page => page.classList.toggle('active', page.id === id));
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.tab === id));
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
navLinks.forEach(link => link.addEventListener('click', () => openTab(link.dataset.tab)));
document.querySelectorAll('[data-open-tab]').forEach(button => button.addEventListener('click', () => openTab(button.dataset.openTab)));
document.querySelectorAll('a[href="#home"]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); openTab('home'); }));
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});

// Инженерная миссия №001 — прогресс и ответы сохраняются на устройстве.
const missionContent = document.getElementById('missionContent');
const stepLabel = document.getElementById('stepLabel');
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const missionStorageKey = 'academy-mission-001-state';
const stepProgress = [0,14,32,54,74,91,100];
let missionState = {step:0,answers:{},completed:false};
try {
  const saved = JSON.parse(localStorage.getItem(missionStorageKey) || 'null');
  if (saved && Number.isInteger(saved.step) && saved.step >= 0 && saved.step <= 6) missionState = {...missionState,...saved,answers:saved.answers || {}};
} catch (error) { console.warn('Не удалось восстановить прогресс миссии',error); }
function saveMission(){try{localStorage.setItem(missionStorageKey,JSON.stringify(missionState));}catch(error){console.warn('Не удалось сохранить прогресс',error);}}
function updateProgress(n){progressText.textContent=n+'%';progressBar.style.width=n+'%';}
function goMissionStep(n){missionState.step=n;saveMission();renderMission();}
function note(title,text){return '<div class="question-box"><b>'+title+'</b><p>'+text+'</p></div>';}
function option(name,value,title,desc,type,checked){return '<label class="choice'+(checked?' selected':'')+'"><input type="'+(type||'radio')+'" name="'+name+'" value="'+value+'"'+(checked?' checked':'')+'><span><strong>'+title+'</strong><small>'+desc+'</small></span></label>';}
function bindOptions(name,type){missionContent.querySelectorAll('input[name="'+name+'"]').forEach(function(input){input.addEventListener('change',function(){if(type==='checkbox'){input.closest('.choice').classList.toggle('selected',input.checked);}else{missionContent.querySelectorAll('.choice').forEach(function(label){const radio=label.querySelector('input[name="'+name+'"]');if(radio)label.classList.toggle('selected',radio.checked);});}});});}
function feedback(id,message,warning){const el=document.getElementById(id);if(el)el.innerHTML='<div class="mission-feedback'+(warning?' warning':'')+'">'+message+'</div>';}
function resetMission(){missionState={step:0,answers:{},completed:false};saveMission();renderMission();}

let activeMission='road';
let bridgeState={step:0,answers:{},completed:false};
try{const savedBridge=JSON.parse(localStorage.getItem('academy-mission-002-state')||'null');if(savedBridge&&Number.isInteger(savedBridge.step)&&savedBridge.step>=0&&savedBridge.step<=6)bridgeState={...bridgeState,...savedBridge,answers:savedBridge.answers||{}};}catch(error){console.warn('Не удалось восстановить прогресс миссии 002',error);}
function saveBridge(){try{localStorage.setItem('academy-mission-002-state',JSON.stringify(bridgeState));}catch(error){console.warn('Не удалось сохранить прогресс моста',error);}}
function switchMission(which){activeMission=which;document.querySelectorAll('.mission-pick').forEach(x=>x.classList.toggle('active',x.dataset.mission===which));const bridge=which==='bridge',tower=which==='tower',quake=which==='quake',materials=which==='materials',thermal=which==='thermal';document.getElementById('sidebarCase').textContent=thermal?'006':materials?'005':quake?'004':tower?'003':bridge?'002':'001';document.getElementById('sidebarTitle').textContent=thermal?'Почему один дом быстро остывает?':materials?'Почему одни материалы гнутся, а другие ломаются?':quake?'Почему здания выдерживают землетрясения?':tower?'Почему башня не падает?':bridge?'Сможет ли мост выдержать грузовик?':'Весеннее разрушение дороги';document.getElementById('sidebarDescription').textContent=thermal?'Исследуй, как стены, утепление и разница температур влияют на потерю тепла.':materials?'Сравни свойства материалов и выясни, почему они по-разному реагируют на нагрузку.':quake?'Исследуй колебания грунта, резонанс и способы защиты зданий.':tower?'Исследуй, как высота, ширина основания и боковой ветер влияют на устойчивость башни.':bridge?'На старом мосту заметно прогибается пролёт, когда рядом оказывается тяжёлый грузовик.':'На загородной дороге после зимы появились трещины, просадки и выбоины.';document.getElementById('sidebarTime').textContent=thermal?'◷ 8–12 мин':materials?'◷ 8–12 мин':quake?'◷ 10–12 мин':tower?'◷ 8–12 мин':bridge?'◷ 8–12 мин':'◷ 10–15 мин';document.getElementById('sidebarTopic').textContent=thermal?'⌖ Теплотехника':materials?'⌖ Материаловедение':quake?'⌖ Сейсмостойкость':tower?'⌖ Статика':bridge?'⌖ Механика':'⌖ Геотехника';renderMission();}
document.querySelectorAll('.mission-pick').forEach(x=>x.addEventListener('click',()=>switchMission(x.dataset.mission)));
function renderBridgeMission(){
 const step=bridgeState.step;const labels=['ЭТАП 01 / СИТУАЦИЯ','ЭТАП 02 / ГИПОТЕЗА','ЭТАП 03 / ЭКСПЕРИМЕНТ','ЭТАП 04 / ДАННЫЕ','ЭТАП 05 / РЕШЕНИЕ','ЭТАП 06 / ВЫВОД','МИССИЯ ЗАВЕРШЕНА'];const progress=[0,18,38,58,78,92,100];stepLabel.textContent=labels[step];updateProgress(progress[step]);
 const next=(n)=>{bridgeState.step=n;saveBridge();renderBridgeMission();};
 if(step===0){missionContent.innerHTML=['<h2>Мост прогибается!</h2><p class="mission-copy">По мосту должен пройти только пешеход. Но к нему подъехал тяжёлый грузовик — и пролёт заметно прогнулся.</p>','<div class="bridge-scene"><div class="bridge-sky"></div><div class="bridge-hill"></div><div class="bridge-water"></div><div class="bridge-deck"></div><div class="bridge-support support-a"></div><div class="bridge-support support-b"></div><div class="bridge-truck"><i></i><i></i></div></div>',note('Строитель: «Может, добавить ещё одну доску?»','Сначала выясним, почему мост прогибается. Инженер уже идёт!'),'<div class="mission-callout"><span>ТВОЯ МИССИЯ</span><b>Понять, от чего зависит прочность моста, и выбрать безопасное решение.</b></div>','<button class="button button-primary" id="bridgeNext">Начать исследование <span>→</span></button>'].join('');document.getElementById('bridgeNext').addEventListener('click',()=>next(1));}
 if(step===1){missionContent.innerHTML=['<h2>Как думаешь, в чём дело?</h2>',note('Инженер: «Почему мост прогибается?»','Выбери свою гипотезу.'),'<div class="choice-list">',option('bridgeHypothesis','load','Слишком большая нагрузка','Грузовик тяжелее того, для чего предназначен мост.','radio',bridgeState.answers.hypothesis==='load'),option('bridgeHypothesis','span','Слишком длинный пролёт','Большой пролёт может сильнее прогибаться.','radio',bridgeState.answers.hypothesis==='span'),option('bridgeHypothesis','support','Проблема с опорами','Опоры могут быть повреждены или недостаточно надёжны.','radio',bridgeState.answers.hypothesis==='support'),option('bridgeHypothesis','material','Слабый материал','Материал или его состояние могут влиять на прочность.','radio',bridgeState.answers.hypothesis==='material'),'</div><div id="bridgeFeedback"></div><button class="button button-primary" id="bridgeCheck">Проверить гипотезу <span>→</span></button>'].join('');bindOptions('bridgeHypothesis');document.getElementById('bridgeCheck').addEventListener('click',()=>{const v=missionContent.querySelector('input[name="bridgeHypothesis"]:checked');if(!v)return feedback('bridgeFeedback','Сначала выбери версию.',true);bridgeState.answers.hypothesis=v.value;next(2);});}
 if(step===2){missionContent.innerHTML=['<h2>Испытай мост нагрузкой</h2><p class="mission-copy">Меняй вес и тип конструкции. Наблюдай, как меняется условный прогиб.</p>','<div class="bridge-lab"><div class="bridge-lab-controls"><label><b>Нагрузка</b><output id="bridgeLoadValue">30</output><input id="bridgeLoad" type="range" min="10" max="100" step="5" value="30"></label><label><b>Конструкция</b><select id="bridgeType"><option value="1">Простая балка</option><option value="0.58">Балка с фермой</option><option value="0.7">Арочная схема</option></select></label></div><div class="bridge-model" id="bridgeModel"><div class="bridge-bank"></div><div class="bridge-waterline"></div><div class="bridge-beam"></div><div class="bridge-truss"><i></i><i></i><i></i><i></i></div><div class="bridge-load-dot"></div><div class="bridge-pier"></div></div><div class="bridge-meter"><span>УСЛОВНЫЙ ПРОГИБ</span><b id="bridgeDeflection">Небольшой</b><div class="risk-track"><i id="bridgeMeterFill"></i></div><p id="bridgeModelText">Попробуй увеличить нагрузку.</p></div></div>','<div class="engineering-note"><span class="engineering-tag">ИНЖЕНЕРНОЕ ПОНЯТИЕ 01</span><h3>Изгиб: балка меняет форму</h3><p>Когда груз давит на середину простой балки, она прогибается. Верхняя часть балки <b>сжимается</b>, а нижняя — <b>растягивается</b>.</p><div class="beam-forces" aria-label="При изгибе верх балки сжимается, а низ растягивается"><div class="force-zone force-compression"><b>СЖАТИЕ</b><span>верх балки</span><i>↓ ↓ ↓</i></div><div class="force-beam"></div><div class="force-zone force-tension"><b>РАСТЯЖЕНИЕ</b><span>низ балки</span><i>↑ ↑ ↑</i></div></div><p class="engineering-hint">Представь линейку, которую слегка прижали посередине: она прогнулась — это изгиб.</p></div>','<p class="simulator-footnote">Это наглядная учебная модель, а не расчёт реального моста: настоящая работа конструкции зависит от размеров, материалов, соединений, опор и многих других факторов.</p>','<button class="button button-primary" id="bridgeNext">Посмотреть данные моста <span>→</span></button>'].join('');const load=document.getElementById('bridgeLoad'),type=document.getElementById('bridgeType');function updateBridgeModel(){const amount=Number(load.value),factor=Number(type.value),index=Math.min(100,Math.round(amount*factor));const levels=index<25?['Небольшой прогиб','При небольшой нагрузке модель показывает малую деформацию.']:index<55?['Заметный прогиб','Конструкция деформируется сильнее. Важно проверить допустимую нагрузку.']:['Сильный прогиб','В этой модели нагрузка велика. Такой вариант нельзя считать безопасным.'];document.getElementById('bridgeLoadValue').textContent=amount+' усл. ед.';document.getElementById('bridgeDeflection').textContent=levels[0];document.getElementById('bridgeModelText').textContent=levels[1];document.getElementById('bridgeMeterFill').style.width=index+'%';document.getElementById('bridgeModel').style.setProperty('--bridge-angle',(index/100*4)+'deg');document.getElementById('bridgeModel').dataset.type=type.value;}load.addEventListener('input',updateBridgeModel);type.addEventListener('change',updateBridgeModel);updateBridgeModel();document.getElementById('bridgeNext').addEventListener('click',()=>next(3));}
 if(step===3){missionContent.innerHTML=['<h2>Открываем паспорт моста</h2><p class="mission-copy">Инженер нашёл табличку и результаты осмотра.</p>','<div class="field-report"><div class="report-stamp">ПАСПОРТ СООРУЖЕНИЯ / 002</div><ul><li>Мост предназначен только для пешеходов.</li><li>На въезде установлен запрет для автомобилей.</li><li>Осмотр не выявил повреждения опор, но расчёт на грузовой транспорт не выполнялся.</li></ul></div>',note('Инженер: «Сравни назначение моста и то, что на него пытаются поставить»','Отметь верные выводы.'),'<div class="choice-list">',option('bridgeFact','pedestrian','Мост рассчитан на пешеходов','Это указано в паспорте.','checkbox',bridgeState.answers.facts?.includes('pedestrian')),option('bridgeFact','truck','Грузовик может превышать расчётную нагрузку','Для такого транспорта мост не предназначен.','checkbox',bridgeState.answers.facts?.includes('truck')),option('bridgeFact','supports','Опоры точно сломаны','Осмотр этого не подтвердил.','checkbox',bridgeState.answers.facts?.includes('supports')),'</div><div id="bridgeDataFeedback"></div><button class="button button-primary" id="bridgeDataCheck">Подтвердить выводы <span>→</span></button>'].join('');bindOptions('bridgeFact','checkbox');document.getElementById('bridgeDataCheck').addEventListener('click',()=>{const vals=[...missionContent.querySelectorAll('input[name="bridgeFact"]:checked')].map(x=>x.value);bridgeState.answers.facts=vals;if(!vals.includes('pedestrian')||!vals.includes('truck')||vals.includes('supports')){saveBridge();return feedback('bridgeDataFeedback','Подсказка: опоры целы, а мост предназначен для пешеходов.',true);}next(4);});}
 if(step===4){missionContent.innerHTML=['<h2>Что делать с мостом?</h2>',note('Строитель: «Запретим грузовикам проезд?»','А может, есть и другие шаги? Выбери лучший план.'),'<div class="choice-list">',option('bridgeSolution','close','Не пускать тяжёлый транспорт','Ограничить движение и установить понятные знаки.','radio',bridgeState.answers.solution==='close'),option('bridgeSolution','inspect','Провести обследование и расчёт','Проверить состояние, определить допустимую нагрузку и только потом решать, нужно ли усиление.','radio',bridgeState.answers.solution==='inspect'),option('bridgeSolution','plank','Положить сверху ещё досок','Быстрое решение без расчёта может не помочь.','radio',bridgeState.answers.solution==='plank'),option('bridgeSolution','ignore','Ничего не менять','Продолжить пропускать транспорт.','radio',bridgeState.answers.solution==='ignore'),'</div><div id="bridgeSolutionFeedback"></div><button class="button button-primary" id="bridgeSolutionCheck">Проверить решение <span>→</span></button>'].join('');bindOptions('bridgeSolution');document.getElementById('bridgeSolutionCheck').addEventListener('click',()=>{const v=missionContent.querySelector('input[name="bridgeSolution"]:checked');if(!v)return feedback('bridgeSolutionFeedback','Выбери план действий.',true);bridgeState.answers.solution=v.value;next(5);});}
 if(step===5){const solution=bridgeState.answers.solution;const messages={close:['Ограничение движения — первый важный шаг.','Нужно не допускать на мост транспорт, для которого он не предназначен. Затем следует проверить состояние сооружения и актуальность ограничений.'],inspect:['Верный инженерный подход!','Сначала ограничивают опасную нагрузку, затем проводят обследование и расчёт. Усиление или перестройку выбирают только по их результатам.'],plank:['Одной доски недостаточно.','Дополнительный материал не гарантирует прочность. Важно понять, как нагрузка передаётся через весь мост — от пролёта к опорам и основанию.'],ignore:['Игнорировать проблему опасно.','Мост не рассчитан на грузовики. Движение нужно ограничить и организовать обследование.']};const msg=messages[solution]||messages.inspect;missionContent.innerHTML=['<h2>'+msg[0]+'</h2>','<div class="mission-feedback">'+msg[1]+'</div>','<div class="solution-plan"><span>ЗАПОМНИ</span><b>Нагрузка → пролёт → опоры → основание</b><p>Прочность моста зависит не от одной детали. Вся конструкция должна безопасно передавать нагрузку на грунт.</p></div>','<div class="engineering-note engineering-note-small"><span class="engineering-tag">ИНЖЕНЕРНОЕ ПОНЯТИЕ 02</span><h3>Опорная реакция — ответ опоры</h3><p>Балка давит на опоры вниз, а опоры действуют на балку вверх. Эта ответная сила называется <b>опорной реакцией</b>.</p><div class="support-reaction" aria-label="Балка давит вниз на опоры, опоры действуют вверх"><span>↓ нагрузка</span><div class="reaction-beam"></div><div class="reaction-piers"><i>↑</i><i>↑</i></div><small>ответ опор</small></div></div>',note('Инженер: «Сначала безопасность, потом проект!»','Нельзя проверять настоящий мост грузовиком ради эксперимента. Для этого нужны расчёты и специальные испытания.'),'<button class="button button-primary" id="bridgeFinish">Завершить миссию <span>✓</span></button>'].join('');document.getElementById('bridgeFinish').addEventListener('click',()=>{bridgeState.completed=true;bridgeState.step=6;saveBridge();renderBridgeMission();});}
 if(step===6){missionContent.innerHTML=['<div class="mission-complete-mark">★</div><h2>Мост исследован!</h2><p class="mission-copy">Ты сравнил нагрузку с назначением сооружения, изучил конструкцию и выбрал безопасные действия.</p>','<div class="mission-callout"><span>ДОСЬЕ №002 ЗАКРЫТО</span><b>Теперь ты знаешь: мост должен передавать нагрузку через пролёт и опоры к основанию.</b></div>','<button class="button button-primary" id="bridgeRestart">Пройти миссию заново <span>↻</span></button>'].join('');document.getElementById('bridgeRestart').addEventListener('click',()=>{bridgeState={step:0,answers:{},completed:false};saveBridge();renderBridgeMission();});}
}

let towerState={step:0,answers:{},completed:false};
try{const savedTower=JSON.parse(localStorage.getItem('academy-mission-003-state')||'null');if(savedTower&&Number.isInteger(savedTower.step)&&savedTower.step>=0&&savedTower.step<=6)towerState={...towerState,...savedTower,answers:savedTower.answers||{}};}catch(error){console.warn('Не удалось восстановить прогресс миссии 003',error);}
function saveTower(){try{localStorage.setItem('academy-mission-003-state',JSON.stringify(towerState));}catch(error){console.warn('Не удалось сохранить прогресс башни',error);}}
function renderTowerMission(){
 const step=towerState.step;
 const labels=['ЭТАП 01 / СИТУАЦИЯ','ЭТАП 02 / ГИПОТЕЗА','ЭТАП 03 / ЭКСПЕРИМЕНТ','ЭТАП 04 / ПОНЯТИЕ','ЭТАП 05 / РЕШЕНИЕ','ЭТАП 06 / ВЫВОД','МИССИЯ ЗАВЕРШЕНА'];
 const progress=[0,18,38,58,78,92,100];
 stepLabel.textContent=labels[step];updateProgress(progress[step]);
 const next=n=>{towerState.step=n;saveTower();renderTowerMission();};
 if(step===0){
  missionContent.innerHTML=['<h2>Башня качается!</h2><p class="mission-copy">На смотровой площадке поднялся сильный ветер. Высокая башня заметно раскачивается, а рядом стоит маленькая устойчивая башенка.</p>',
  '<div class="tower-scene"><div class="tower-cloud"></div><div class="tower-wind">〰 〰 〰</div><div class="tower-ground"></div><div class="scene-tower tall"><i></i><i></i><i></i><b></b></div><div class="scene-tower short"><i></i><i></i><b></b></div></div>',
  note('Строитель: «Может, просто сделать башню потяжелее?»','Инженер предлагает сначала выяснить, от чего зависит устойчивость.'),
  '<div class="mission-callout"><span>ТВОЯ МИССИЯ</span><b>Найти способ защитить башню от опрокидывания.</b></div>',
  '<button class="button button-primary" id="towerNext">Начать исследование <span>→</span></button>'].join('');
  document.getElementById('towerNext').addEventListener('click',()=>next(1));
 }
 if(step===1){
  missionContent.innerHTML=['<h2>Почему одна башня устойчивее?</h2>',note('Инженер: «Что может повлиять на устойчивость?»','Выбери гипотезу. Можно подумать о нескольких причинах.'),
  '<div class="choice-list">',
  option('towerHypothesis','base','Ширина основания','Широкая опора может лучше сопротивляться опрокидыванию.','radio',towerState.answers.hypothesis==='base'),
  option('towerHypothesis','height','Высота и распределение веса','Высокая башня может сильнее реагировать на боковой ветер.','radio',towerState.answers.hypothesis==='height'),
  option('towerHypothesis','wind','Боковой ветер','Ветер толкает башню в сторону.','radio',towerState.answers.hypothesis==='wind'),
  option('towerHypothesis','color','Цвет стен','Цвет не определяет устойчивость конструкции.','radio',towerState.answers.hypothesis==='color'),
  '</div><div id="towerHypothesisFeedback"></div><button class="button button-primary" id="towerHypothesisCheck">Проверить версию <span>→</span></button>'].join('');
  bindOptions('towerHypothesis');
  document.getElementById('towerHypothesisCheck').addEventListener('click',()=>{const v=missionContent.querySelector('input[name="towerHypothesis"]:checked');if(!v)return feedback('towerHypothesisFeedback','Сначала выбери гипотезу.',true);towerState.answers.hypothesis=v.value;next(2);});
 }
 if(step===2){
  missionContent.innerHTML=['<h2>Испытай башню ветром</h2><p class="mission-copy">Меняй параметры и смотри, когда башне становится труднее сохранять равновесие.</p>',
  '<div class="tower-lab"><div class="tower-controls">',
  '<label class="tower-control"><b>Высота башни</b><output id="towerHeightValue">3 уровня</output><input id="towerHeight" type="range" min="1" max="5" value="3"></label>',
  '<label class="tower-control"><b>Ширина основания</b><output id="towerBaseValue">3 деления</output><input id="towerBase" type="range" min="1" max="5" value="3"></label>',
  '<label class="tower-control tower-control-wide"><b>Сила бокового ветра</b><output id="towerWindValue">20%</output><input id="towerWind" type="range" min="0" max="100" step="5" value="20"></label>',
  '</div><div class="tower-model-wrap"><div class="tower-model" id="towerModel"><div class="tower-wind-lines">〰 〰 〰</div><div class="tower-structure"><i></i><i></i><i></i><i></i><b></b><span id="towerCenter" class="tower-center"></span><span class="tower-plumb"></span></div><div class="tower-footprint" id="towerFootprint"></div><div class="tower-groundline"></div></div><div class="tower-readout"><span>УСТОЙЧИВОСТЬ МОДЕЛИ</span><b id="towerStatus">Устойчиво</b><div class="risk-track"><i id="towerRiskFill"></i></div><p id="towerExplanation">Попробуй увеличить ветер или высоту башни.</p></div></div></div>',
  '<p class="simulator-footnote">Это упрощённый учебный эксперимент. Он показывает общую идею опрокидывания, но не рассчитывает настоящие здания: в реальности важны масса, форма, жёсткость, грунт, крепления и характер ветра.</p>',
  '<button class="button button-primary" id="towerNext">Узнать секрет устойчивости <span>→</span></button>'].join('');
  const height=document.getElementById('towerHeight'),base=document.getElementById('towerBase'),wind=document.getElementById('towerWind');
  function updateTower(){
   const h=Number(height.value),b=Number(base.value),w=Number(wind.value);
   const demand=w*h*0.72,capacity=b*18,ratio=demand/Math.max(1,capacity);
   const level=ratio<0.55?['Устойчива','В этой модели башня сохраняет равновесие.']:ratio<1?['Запас уменьшается','Башня сильнее наклоняется, но проекция её центра тяжести пока остаётся над основанием.']:['Риск опрокидывания','В этой модели ветер создаёт сильный опрокидывающий эффект.'];
   const lean=Math.min(12,ratio*5.2);
   document.getElementById('towerHeightValue').textContent=h+' уровня';
   document.getElementById('towerBaseValue').textContent=b+' деления';
   document.getElementById('towerWindValue').textContent=w+'%';
   document.querySelector('#towerModel .tower-structure').style.height=(50+h*25)+'px';
   document.getElementById('towerStatus').textContent=level[0];
   document.getElementById('towerExplanation').textContent=level[1];
   document.getElementById('towerRiskFill').style.width=Math.min(100,ratio*65)+'%';
   document.getElementById('towerModel').style.setProperty('--tower-lean',lean+'deg');
   document.getElementById('towerModel').style.setProperty('--tower-width',(35+b*7)+'px');
   document.getElementById('towerCenter').style.left=(50+Math.min(28,ratio*10))+'%';
   document.getElementById('towerFootprint').style.width=(35+b*7+22)+'px';
   document.getElementById('towerModel').dataset.state=ratio>=1?'tip':ratio>=0.55?'watch':'safe';document.querySelector('.tower-readout').dataset.state=ratio>=1?'tip':ratio>=0.55?'watch':'safe';
  }
  [height,base,wind].forEach(el=>el.addEventListener('input',updateTower));updateTower();
  document.getElementById('towerNext').addEventListener('click',()=>next(3));
 }
 if(step===3){
  missionContent.innerHTML=['<h2>Где находится центр тяжести?</h2><p class="mission-copy">Представь, что вес всей башни собран в одной условной точке.</p>',
  '<div class="engineering-note tower-concept"><span class="engineering-tag">ИНЖЕНЕРНОЕ ПОНЯТИЕ 01</span><h3>Центр тяжести</h3><p>Это условная точка, в которой для простых задач можно представить вес всего сооружения. Чем выше расположен центр тяжести, тем легче некоторым воздействиям наклонить конструкцию.</p><div class="center-demo"><div class="center-building"><i></i><i></i><i></i><b></b><span></span></div><div class="center-line"></div><div class="center-ground"></div><small>точка — центр тяжести · линия — направление силы тяжести</small></div></div>',
  '<div class="engineering-note tower-concept tower-concept-blue"><span class="engineering-tag">ИНЖЕНЕРНОЕ ПОНЯТИЕ 02</span><h3>Площадь опоры</h3><p>В простом случае, когда действует только сила тяжести, её вертикальная проекция должна оставаться внутри площади опоры. При ветре инженер дополнительно учитывает опрокидывающий момент.</p><div class="support-area-demo"><div class="support-area-base"></div><div class="support-area-dot inside"></div><div class="support-area-dot outside"></div><span>ВНУТРИ — ЕСТЬ РАВНОВЕСИЕ</span><span>ЗА КРАЕМ — ОПРОКИДЫВАНИЕ</span></div></div>',
  note('Инженер: «Шире основание — больше запас до края!»','Равновесие — когда силы и их повороты не заставляют башню двигаться или опрокидываться. Но одной ширины недостаточно: важны масса, форма, крепления и условия воздействия.'),
  '<button class="button button-primary" id="towerNext">Перейти к проекту <span>→</span></button>'].join('');
  document.getElementById('towerNext').addEventListener('click',()=>next(4));
 }
 if(step===4){
  missionContent.innerHTML=['<h2>Как укрепить башню?</h2>',note('Строитель: «А если надстроить ещё пять этажей?»','Выбери два решения, которые помогут сделать башню устойчивее в нашей задаче.'),
  '<div class="choice-list">',
  option('towerSolution','base','Расширить основание','Увеличить площадь опоры.','checkbox',towerState.answers.solutions?.includes('base')),
  option('towerSolution','lower','Опустить тяжёлое оборудование ниже','Понизить центр тяжести.','checkbox',towerState.answers.solutions?.includes('lower')),
  option('towerSolution','anchor','Добавить рассчитанные связи и крепления','Они могут помочь сопротивляться боковым воздействиям.','checkbox',towerState.answers.solutions?.includes('anchor')),
  option('towerSolution','height','Сделать башню ещё выше','Это увеличит воздействие ветра на сооружение.','checkbox',towerState.answers.solutions?.includes('height')),
  '</div><div id="towerSolutionFeedback"></div><button class="button button-primary" id="towerSolutionCheck">Проверить проект <span>→</span></button>'].join('');
  bindOptions('towerSolution','checkbox');
  document.getElementById('towerSolutionCheck').addEventListener('click',()=>{const vals=[...missionContent.querySelectorAll('input[name="towerSolution"]:checked')].map(x=>x.value);towerState.answers.solutions=vals;if(!vals.includes('base')||!vals.includes('lower')||vals.includes('height')){saveTower();return feedback('towerSolutionFeedback','Подсказка: расширение основания и понижение центра тяжести повышают устойчивость. Крепления тоже могут помочь, если их правильно рассчитать.',true);}next(5);});
 }
 if(step===5){
  const solutions=towerState.answers.solutions||[];
  const messages=solutions.includes('anchor')?['Хороший инженерный план!','Широкая площадь опоры и низкое расположение тяжёлых частей помогают противостоять опрокидыванию. Рассчитанные связи и крепления могут дополнительно передавать боковые усилия.']:['Башня стала устойчивее!','Широкая площадь опоры и низкое расположение тяжёлых частей помогают противостоять опрокидыванию. В реальном проекте ещё проверяют прочность, жёсткость, фундамент и ветер.'];
  missionContent.innerHTML=['<h2>'+messages[0]+'</h2>','<div class="mission-feedback">'+messages[1]+'</div>',
  '<div class="solution-plan"><span>ЗАПОМНИ</span><b>Центр тяжести + площадь опоры + внешнее воздействие</b><p>Устойчивость — это способность сохранять равновесие. Широкая опора и низкий центр тяжести часто увеличивают запас устойчивости.</p></div>',
  note('Инженер: «Проверяем не только высоту, но и то, куда может сместиться центр тяжести»','Настоящие башни проектируют с расчётом ветра, основания, материалов и соединений.'),
  '<button class="button button-primary" id="towerFinish">Завершить миссию <span>✓</span></button>'].join('');
  document.getElementById('towerFinish').addEventListener('click',()=>{towerState.completed=true;towerState.step=6;saveTower();renderTowerMission();});
 }
 if(step===6){
  missionContent.innerHTML=['<div class="mission-complete-mark">★</div><h2>Башня устойчива!</h2><p class="mission-copy">Ты исследовал влияние высоты, основания и ветра, а затем выбрал способы повысить устойчивость.</p>',
  '<div class="mission-callout"><span>ДОСЬЕ №003 ЗАКРЫТО</span><b>Теперь ты знаешь: важно, где находится центр тяжести и остаётся ли его проекция над площадью опоры.</b></div>',
  '<button class="button button-primary" id="towerRestart">Пройти миссию заново <span>↻</span></button>'].join('');
  document.getElementById('towerRestart').addEventListener('click',()=>{towerState={step:0,answers:{},completed:false};saveTower();renderTowerMission();});
 }
}


let quakeState={step:0,answers:{},completed:false};
try{const savedQuake=JSON.parse(localStorage.getItem('academy-mission-004-state')||'null');if(savedQuake&&Number.isInteger(savedQuake.step)&&savedQuake.step>=0&&savedQuake.step<=6)quakeState={...quakeState,...savedQuake,answers:savedQuake.answers||{}};}catch(error){console.warn('Не удалось восстановить прогресс миссии 004',error);}
function saveQuake(){try{localStorage.setItem('academy-mission-004-state',JSON.stringify(quakeState));}catch(error){console.warn('Не удалось сохранить прогресс миссии 004',error);}}
function renderQuakeMission(){
 const step=quakeState.step;
 const labels=['ЭТАП 01 / СИТУАЦИЯ','ЭТАП 02 / ГИПОТЕЗА','ЭТАП 03 / ЭКСПЕРИМЕНТ','ЭТАП 04 / ПОНЯТИЕ','ЭТАП 05 / РЕШЕНИЕ','ЭТАП 06 / ВЫВОД','МИССИЯ ЗАВЕРШЕНА'];
 const progress=[0,18,38,58,78,92,100];stepLabel.textContent=labels[step];updateProgress(progress[step]);
 const next=n=>{quakeState.step=n;saveQuake();renderQuakeMission();};
 if(step===0){
  missionContent.innerHTML=['<h2>Земля качается!</h2><p class="mission-copy">Во время землетрясения грунт движется, а здания начинают колебаться. Одни конструкции повреждаются сильнее других.</p>',
  '<div class="quake-scene"><div class="quake-sky"></div><div class="quake-ground"></div><div class="quake-crack"></div><div class="quake-building quake-building-a"><i></i><i></i><i></i><b></b></div><div class="quake-building quake-building-b"><i></i><i></i><i></i><b></b></div><div class="quake-wave">〰 〰 〰</div></div>',
  note('Строитель: «Может, нужно просто построить здание покрепче?»','Инженер: «Прочность важна. Но нужно понять, как здание движется во время толчков».'),
  '<div class="mission-callout"><span>ТВОЯ МИССИЯ</span><b>Узнать, почему здания по-разному реагируют на землетрясение и как снизить риск повреждений.</b></div>',
  '<button class="button button-primary" id="quakeNext">Начать исследование <span>→</span></button>'].join('');
  document.getElementById('quakeNext').addEventListener('click',()=>next(1));
 }
 if(step===1){
  missionContent.innerHTML=['<h2>Что опасно для здания?</h2>',note('Инженер: «Что может повлиять на поведение здания?»','Выбери гипотезу.'),
  '<div class="choice-list">',
  option('quakeHypothesis','ground','Движение грунта','Колебания передаются от грунта фундаменту и зданию.','radio',quakeState.answers.hypothesis==='ground'),
  option('quakeHypothesis','resonance','Совпадение частоты колебаний','При определённых условиях колебания могут усиливаться.','radio',quakeState.answers.hypothesis==='resonance'),
  option('quakeHypothesis','structure','Особенности конструкции','Жёсткость, масса, форма и соединения влияют на реакцию здания.','radio',quakeState.answers.hypothesis==='structure'),
  option('quakeHypothesis','paint','Цвет фасада','Цвет сам по себе не определяет сейсмостойкость.','radio',quakeState.answers.hypothesis==='paint'),
  '</div><div id="quakeHypothesisFeedback"></div><button class="button button-primary" id="quakeHypothesisCheck">Проверить версию <span>→</span></button>'].join('');
  bindOptions('quakeHypothesis');
  document.getElementById('quakeHypothesisCheck').addEventListener('click',()=>{const v=missionContent.querySelector('input[name="quakeHypothesis"]:checked');if(!v)return feedback('quakeHypothesisFeedback','Сначала выбери версию.',true);quakeState.answers.hypothesis=v.value;next(2);});
 }
 if(step===2){
  missionContent.innerHTML=['<h2>Поймай резонанс</h2><p class="mission-copy">У каждого здания есть собственные частоты колебаний. Измени частоту толчков и сравни её с частотой модели.</p>',
  '<div class="quake-lab"><div class="quake-controls">',
  '<label class="quake-control"><b>Частота толчков грунта</b><output id="quakeGroundValue">2</output><input id="quakeGroundFreq" type="range" min="1" max="5" step="1" value="2"><small>Условная шкала: от медленных до более частых колебаний.</small></label>',
  '<label class="quake-control"><b>Собственная частота здания</b><output id="quakeBuildingValue">3</output><input id="quakeBuildingFreq" type="range" min="1" max="5" step="1" value="3"><small>В модели зависит от условных свойств конструкции.</small></label>',
  '</div><div class="quake-model-wrap"><div class="quake-model" id="quakeModel"><div class="quake-groundline"></div><div class="quake-base"></div><div class="quake-structure"><i></i><i></i><i></i><b></b></div><div class="quake-motion-arrows">↔</div></div><div class="quake-readout" id="quakeReadout"><span>ОТКЛИК МОДЕЛИ</span><b id="quakeResponse">Умеренный</b><div class="risk-track"><i id="quakeResponseFill"></i></div><p id="quakeExplanation">Измени частоты и посмотри, как меняется условный отклик.</p></div></div>',
  '<label class="quake-isolation"><input id="quakeIsolation" type="checkbox"><span><b>Добавить условную сейсмоизоляцию</b><small>Слой между фундаментом и зданием частично ослабляет передачу движения в этой модели.</small></span></label></div>',
  '<div class="engineering-note"><span class="engineering-tag">ИНЖЕНЕРНОЕ ПОНЯТИЕ 01</span><h3>Резонанс</h3><p>Если частота внешних толчков близка к собственной частоте системы, колебания при определённых условиях могут заметно усилиться.</p><div class="quake-frequency-demo"><span>ТОЛЧКИ ГРУНТА</span><div class="quake-frequency-bars"><i></i><i></i><i></i><i></i><i></i></div><span>ОТКЛИК ЗДАНИЯ</span></div></div>',
  '<p class="simulator-footnote">Это условная учебная модель для знакомства с идеей резонанса. Она не рассчитывает землетрясение и не предсказывает поведение реального здания: для этого нужны инженерно-геологические данные, динамические расчёты и нормы проектирования.</p>',
  '<button class="button button-primary" id="quakeNext">Разобраться в защите зданий <span>→</span></button>'].join('');
  const ground=document.getElementById('quakeGroundFreq'),building=document.getElementById('quakeBuildingFreq'),isolation=document.getElementById('quakeIsolation');
  function updateQuake(){
   const g=Number(ground.value),b=Number(building.value),isolated=isolation.checked;
   const closeness=1-Math.abs(g-b)/4;
   const response=Math.round((22+closeness*68)*(isolated?0.58:1));
   const level=response<38?['Небольшой отклик','В этой учебной модели колебания здания выражены слабо.']:response<65?['Умеренный отклик','Модель показывает заметное движение конструкции.']:['Усиленный отклик','Частоты близки: в модели отклик становится сильнее.'];
   const model=document.getElementById('quakeModel');
   const structure=model.querySelector('.quake-structure');
   const groundLine=model.querySelector('.quake-groundline');
   const state=response>=65?'high':response>=38?'medium':'low';
   const sway=isolated?Math.max(1.2,response/18):Math.max(1.5,response/13);
   document.getElementById('quakeGroundValue').textContent=g+' / 5';
   document.getElementById('quakeBuildingValue').textContent=b+' / 5';
   document.getElementById('quakeResponse').textContent=level[0];
   document.getElementById('quakeExplanation').textContent=isolated?'Изоляция условно уменьшает размах движения здания. Частота толчков грунта при этом не меняется.':level[1];
   document.getElementById('quakeResponseFill').style.width=response+'%';
   groundLine.style.animationDuration=(2.2-(g-1)*0.38)+'s';
   structure.style.animationDuration=(2.2-(b-1)*0.38)+'s';
   model.style.setProperty('--quake-left',(-sway)+'deg');
   model.style.setProperty('--quake-right',sway+'deg');
   model.dataset.response=state;
   document.getElementById('quakeReadout').dataset.response=state;
  }
  [ground,building,isolation].forEach(el=>{el.addEventListener('input',updateQuake);el.addEventListener('change',updateQuake);});updateQuake();
  document.getElementById('quakeNext').addEventListener('click',()=>next(3));
 }
 if(step===3){
  missionContent.innerHTML=['<h2>Как здания защищаются?</h2>',
  '<div class="engineering-note quake-concept"><span class="engineering-tag">ИНЖЕНЕРНОЕ ПОНЯТИЕ 02</span><h3>Сейсмоизоляция</h3><p>Специальные устройства между фундаментом и зданием могут уменьшать передачу части движения грунта на сооружение. Это не делает здание неподвижным и требует точного расчёта.</p><div class="quake-isolator-demo"><div class="quake-demo-building"><i></i><i></i><i></i></div><div class="quake-bearings"><b></b><b></b><b></b></div><div class="quake-demo-ground"></div><small>условный изолирующий слой</small></div></div>',
  '<div class="engineering-note quake-concept quake-concept-blue"><span class="engineering-tag">ИНЖЕНЕРНОЕ ПОНЯТИЕ 03</span><h3>Пластичность и рассеивание энергии</h3><p>Некоторые элементы конструкции могут контролируемо деформироваться и рассеивать часть энергии колебаний. Важно, чтобы повреждения не приводили к обрушению.</p><div class="quake-brace-demo"><div><i></i><i></i><i></i><b></b></div><span>связи и диагональные элементы</span></div></div>',
  note('Инженер: «Сейсмостойкость — это целая система»','Учитывают грунт, фундамент, форму здания, материалы, соединения и ожидаемые воздействия.'),
  '<button class="button button-primary" id="quakeNext">Выбрать инженерные меры <span>→</span></button>'].join('');
  document.getElementById('quakeNext').addEventListener('click',()=>next(4));
 }
 if(step===4){
  missionContent.innerHTML=['<h2>Собери план защиты</h2>',note('Строитель: «Добавим побольше бетона — и готово?»','Масса сама по себе не гарантирует безопасность. Выбери подходящие инженерные меры.'),
  '<div class="choice-list">',
  option('quakeSolution','soil','Изучить грунт и выбрать подходящий фундамент','Условия площадки важны для проекта.','checkbox',quakeState.answers.solutions?.includes('soil')),
  option('quakeSolution','shape','Продумать форму и регулярность конструкции','Планировка и распределение жёсткости влияют на поведение здания.','checkbox',quakeState.answers.solutions?.includes('shape')),
  option('quakeSolution','ductile','Предусмотреть пластичные элементы и надёжные связи','Конструкция должна выдерживать расчётные воздействия и контролируемо деформироваться.','checkbox',quakeState.answers.solutions?.includes('ductile')),
  option('quakeSolution','isolation','Рассмотреть сейсмоизоляцию или демпферы','Их применимость определяют расчётом.','checkbox',quakeState.answers.solutions?.includes('isolation')),
  option('quakeSolution','mass','Просто сделать здание тяжелее','Большая масса не является универсальной защитой.','checkbox',quakeState.answers.solutions?.includes('mass')),
  '</div><div id="quakeSolutionFeedback"></div><button class="button button-primary" id="quakeSolutionCheck">Проверить план <span>→</span></button>'].join('');
  bindOptions('quakeSolution','checkbox');
  document.getElementById('quakeSolutionCheck').addEventListener('click',()=>{const vals=[...missionContent.querySelectorAll('input[name="quakeSolution"]:checked')].map(x=>x.value);quakeState.answers.solutions=vals;if(!vals.some(x=>['soil','shape','ductile','isolation'].includes(x))||vals.includes('mass')){saveQuake();return feedback('quakeSolutionFeedback','Подсказка: выбери хотя бы одну инженерную меру и не полагайся только на увеличение массы.',true);}next(5);});
 }
 if(step===5){
  const vals=quakeState.answers.solutions||[];
  const messages=vals.includes('isolation')?['Хороший инженерный план!','Ты учёл, что сейсмоизоляция может помочь уменьшить передачу движения, но её применимость подтверждают расчётами.']:['Ты собрал инженерный план!','Защита здания начинается с изучения площадки и расчёта всей конструкции. Одного универсального приёма не существует.'];
  missionContent.innerHTML=['<h2>'+messages[0]+'</h2>','<div class="mission-feedback">'+messages[1]+'</div>',
  '<div class="solution-plan"><span>ЗАПОМНИ</span><b>Грунт → фундамент → конструкция → связи</b><p>Сейсмостойкость — результат совместной работы многих частей здания. Конструкция должна безопасно воспринимать колебания и контролируемо рассеивать энергию.</p></div>',
  note('Инженер: «Не существует одной волшебной детали»','Настоящие здания проектируют по нормам с учётом сейсмичности района, грунта, фундамента и динамических характеристик конструкции.'),
  '<button class="button button-primary" id="quakeFinish">Завершить миссию <span>✓</span></button>'].join('');
  document.getElementById('quakeFinish').addEventListener('click',()=>{quakeState.completed=true;quakeState.step=6;saveQuake();renderQuakeMission();});
 }
 if(step===6){
  missionContent.innerHTML=['<div class="mission-complete-mark">★</div><h2>Землетрясение исследовано!</h2><p class="mission-copy">Ты изучил колебания, проверил идею резонанса и собрал план инженерной защиты.</p>',
  '<div class="mission-callout"><span>ДОСЬЕ №004 ЗАКРЫТО</span><b>Теперь ты знаешь: сейсмостойкость создаётся расчётом всей системы, а не одной усиленной деталью.</b></div>',
  '<button class="button button-primary" id="quakeRestart">Пройти миссию заново <span>↻</span></button>'].join('');
  document.getElementById('quakeRestart').addEventListener('click',()=>{quakeState={step:0,answers:{},completed:false};saveQuake();renderQuakeMission();});
 }
}

let materialsState={step:0,answers:{},completed:false};
try{const savedMaterials=JSON.parse(localStorage.getItem('academy-mission-005-state')||'null');if(savedMaterials&&Number.isInteger(savedMaterials.step)&&savedMaterials.step>=0&&savedMaterials.step<=6)materialsState={...materialsState,...savedMaterials,answers:savedMaterials.answers||{}};}catch(error){console.warn('Не удалось восстановить прогресс миссии 005',error);}
function saveMaterials(){try{localStorage.setItem('academy-mission-005-state',JSON.stringify(materialsState));}catch(error){console.warn('Не удалось сохранить прогресс миссии 005',error);}}
function renderMaterialsMission(){
 const step=materialsState.step;
 const labels=['ЭТАП 01 / СИТУАЦИЯ','ЭТАП 02 / ГИПОТЕЗА','ЭТАП 03 / ЭКСПЕРИМЕНТ','ЭТАП 04 / ПОНЯТИЕ','ЭТАП 05 / ИНЖЕНЕРНАЯ ЗАДАЧА','ЭТАП 06 / ВЫВОД','МИССИЯ ЗАВЕРШЕНА'];
 const progress=[0,18,38,58,78,92,100];stepLabel.textContent=labels[step];updateProgress(progress[step]);
 const next=n=>{materialsState.step=n;saveMaterials();renderMaterialsMission();};
 if(step===0){
  missionContent.innerHTML=['<h2>Почему материалы ведут себя по-разному?</h2><p class="mission-copy">На одну деталь давят. Резина сжимается, металлическая пластинка гнётся, а кусочек керамики может треснуть.</p>',
  '<div class="materials-scene"><div class="material-sample sample-rubber">РЕЗИНА</div><div class="material-sample sample-metal">МЕТАЛЛ</div><div class="material-sample sample-ceramic">КЕРАМИКА</div><div class="material-force">↓ НАГРУЗКА</div></div>',
  note('Строитель: «Надо брать самый твёрдый материал!»','Инженер: «Не всегда. Для разных задач нужны разные свойства».'),
  '<div class="mission-callout"><span>ТВОЯ МИССИЯ</span><b>Исследовать, как материалы деформируются и какой из них подойдёт для конкретной задачи.</b></div>',
  '<button class="button button-primary" id="materialsNext">Начать эксперимент <span>→</span></button>'].join('');
  document.getElementById('materialsNext').addEventListener('click',()=>next(1));
 }
 if(step===1){
  missionContent.innerHTML=['<h2>От чего зависит результат?</h2>',note('Инженер: «Что может произойти с материалом под нагрузкой?»','Выбери главные факторы.'),
  '<div class="choice-list">',
  option('materialsHypothesis','type','Свойства самого материала','Разные материалы по-разному сопротивляются деформации.','radio',materialsState.answers.hypothesis==='type'),
  option('materialsHypothesis','load','Величина нагрузки','Чем больше нагрузка, тем сильнее может быть деформация.','radio',materialsState.answers.hypothesis==='load'),
  option('materialsHypothesis','shape','Форма и размеры детали','Геометрия тоже влияет на её поведение.','radio',materialsState.answers.hypothesis==='shape'),
  option('materialsHypothesis','color','Цвет детали','Цвет сам по себе не определяет механические свойства.','radio',materialsState.answers.hypothesis==='color'),
  '</div><div id="materialsHypothesisFeedback"></div><button class="button button-primary" id="materialsHypothesisCheck">Проверить гипотезу <span>→</span></button>'].join('');
  bindOptions('materialsHypothesis');
  document.getElementById('materialsHypothesisCheck').addEventListener('click',()=>{const v=missionContent.querySelector('input[name="materialsHypothesis"]:checked');if(!v)return feedback('materialsHypothesisFeedback','Сначала выбери гипотезу.',true);materialsState.answers.hypothesis=v.value;next(2);});
 }
 if(step===2){
  missionContent.innerHTML=['<h2>Испытай образец</h2><p class="mission-copy">Выбери материал и увеличивай нагрузку. Посмотри, как меняется поведение образца.</p>',
  '<div class="materials-lab"><div class="materials-controls"><label><b>Материал</b><select id="materialsType"><option value="rubber">Резина</option><option value="steel">Сталь</option><option value="wood">Дерево</option><option value="ceramic">Керамика</option></select></label><label><b>Условная нагрузка</b><output id="materialsLoadValue">30 / 100</output><input id="materialsLoad" type="range" min="0" max="100" value="30"></label></div>',
  '<div class="materials-test-area"><div class="materials-platen"></div><div class="materials-specimen" id="materialsSpecimen"></div><div class="materials-base"></div><div class="materials-arrows">↓</div></div>',
  '<div class="materials-readout" id="materialsReadout"><b id="materialsBehavior">Образец деформируется</b><p id="materialsExplanation">Измени нагрузку и сравни реакцию.</p></div>',
  '<p class="simulator-footnote">Учебная модель показывает только качественные различия. Нагрузка условная: здесь нет реальных значений прочности, жёсткости или предельной деформации.</p></div>',
  '<button class="button button-primary" id="materialsNext">Разобраться в свойствах <span>→</span></button>'].join('');
  const type=document.getElementById('materialsType'),load=document.getElementById('materialsLoad');
  function updateMaterials(){
   const t=type.value,n=Number(load.value),sample=document.getElementById('materialsSpecimen');
   const data={
    rubber:{name:'Резина',threshold:88,behavior:n<88?'Сжимается и может восстановиться':'Сильно деформирована',explain:n<88?'Эластичный материал может заметно менять форму и возвращаться к исходной после снятия нагрузки — в пределах допустимой деформации.':'Даже эластичный материал имеет пределы: чрезмерная нагрузка может повредить его.'},
    steel:{name:'Сталь',threshold:78,behavior:n<78?'Слабо прогибается':'Возможна остаточная деформация',explain:n<78?'Сталь обычно жёстче резины: при той же геометрии её деформация часто меньше.':'Если напряжение превысит предел упругости, может остаться пластическая деформация; при ещё большей нагрузке возможно разрушение.'},
    wood:{name:'Дерево',threshold:68,behavior:n<68?'Немного изгибается':'Возможны трещины или излом',explain:n<68?'Древесина может изгибаться, но её свойства зависят от направления волокон, влажности и дефектов.':'При неблагоприятной нагрузке или направлении волокон дерево может растрескаться или сломаться.'},
    ceramic:{name:'Керамика',threshold:42,behavior:n<42?'Почти не меняет форму':'Хрупкое разрушение',explain:n<42?'Керамика обычно мало деформируется до разрушения. Малая заметная деформация не означает, что материал неуязвим.':'Хрупкий материал может разрушиться при небольшой пластической деформации. Реальная прочность зависит от состава и дефектов.'}
   }[t];
   const failed=n>=data.threshold;
   document.getElementById('materialsLoadValue').textContent=n+' / 100';
   document.getElementById('materialsBehavior').textContent=data.behavior;
   document.getElementById('materialsExplanation').textContent=data.explain;
   document.getElementById('materialsReadout').dataset.state=failed?'warning':'normal';
   sample.dataset.material=t;sample.dataset.failed=failed?'true':'false';
   sample.style.setProperty('--sample-bend',(Math.min(n,85)/85*12)+'deg');
   sample.style.setProperty('--sample-squash',(1-Math.min(n,85)/850).toFixed(2));
  }
  type.addEventListener('change',updateMaterials);load.addEventListener('input',updateMaterials);updateMaterials();
  document.getElementById('materialsNext').addEventListener('click',()=>next(3));
 }
 if(step===3){
  missionContent.innerHTML=['<h2>Четыре свойства — не одно и то же</h2>',
  '<div class="engineering-note"><span class="engineering-tag">ЖЁСТКОСТЬ</span><h3>Насколько трудно изменить форму?</h3><p>Жёсткость — сопротивление деформации. Жёсткая деталь при одинаковых условиях прогибается меньше.</p></div>',
  '<div class="engineering-note engineering-note-small"><span class="engineering-tag">ПРОЧНОСТЬ</span><h3>Какую нагрузку выдержит?</h3><p>Прочность характеризует сопротивление разрушению при нагрузке.</p></div>',
  '<div class="engineering-note"><span class="engineering-tag">ПЛАСТИЧНОСТЬ</span><h3>Может ли изменить форму и не сломаться?</h3><p>Пластичный материал способен получить остаточную деформацию без разрушения.</p></div>',
  '<div class="engineering-note engineering-note-small"><span class="engineering-tag">ХРУПКОСТЬ</span><h3>Ломается почти без пластической деформации</h3><p>Хрупкий материал разрушается, почти не меняя форму необратимо.</p></div>',
  '<div class="mission-feedback">Упругость — способность возвращаться к исходной форме после снятия нагрузки, если предел упругости не превышен.</div>',
  '<button class="button button-primary" id="materialsNext">Применить знания <span>→</span></button>'].join('');
  document.getElementById('materialsNext').addEventListener('click',()=>next(4));
 }
 if(step===4){
  missionContent.innerHTML=['<h2>Подбери материал для задачи</h2>',note('Сметчица: «Нам нужен материал не просто крепкий, а подходящий по свойствам».','Выбери варианты, которые разумно подходят для каждой детали.'),
  '<div class="materials-task"><b>Амортизирующая прокладка</b><p>Нужно сжиматься и частично возвращать форму.</p><div class="choice-list">',
  option('materialsTask','rubber','Резина','Подходит благодаря эластичности.','radio',materialsState.answers.task==='rubber'),
  option('materialsTask','ceramic','Керамика','Обычно хрупкая и плохо подходит для такой задачи.','radio',materialsState.answers.task==='ceramic'),
  option('materialsTask','glass','Стекло','Жёсткое, но хрупкое.','radio',materialsState.answers.task==='glass'),
  '</div><div id="materialsTaskFeedback"></div><button class="button button-primary" id="materialsTaskCheck">Проверить выбор <span>→</span></button></div>'].join('');
  bindOptions('materialsTask');
  document.getElementById('materialsTaskCheck').addEventListener('click',()=>{const v=missionContent.querySelector('input[name="materialsTask"]:checked');if(!v)return feedback('materialsTaskFeedback','Сначала выбери материал.',true);materialsState.answers.task=v.value;if(v.value!=='rubber')return feedback('materialsTaskFeedback','Подумай, какой материал может сжиматься и восстанавливать форму.',true);next(5);});
 }
 if(step===5){
  missionContent.innerHTML=['<h2>Ты выбрал по свойствам!</h2><p class="mission-copy">Для амортизирующей прокладки важна упругость, а не только высокая жёсткость или прочность.</p>',
  '<div class="solution-plan"><span>ЗАПОМНИ</span><b>Сначала задача — потом материал</b><p>В инженерии учитывают нагрузку, форму детали, условия работы, температуру, износ, стоимость и безопасность. Один материал не бывает лучшим для всего.</p></div>',
  note('Инженер: «Материал выбирают не по одному красивому слову в паспорте»','Проверяют свойства всей детали и условия, в которых она будет работать.'),
  '<button class="button button-primary" id="materialsFinish">Завершить миссию <span>✓</span></button>'].join('');
  document.getElementById('materialsFinish').addEventListener('click',()=>{materialsState.completed=true;materialsState.step=6;saveMaterials();renderMaterialsMission();});
 }
 if(step===6){
  missionContent.innerHTML=['<div class="mission-complete-mark">★</div><h2>Лаборатория закрыта!</h2><p class="mission-copy">Ты сравнил материалы, увидел разные виды деформации и подобрал материал для инженерной задачи.</p>',
  '<div class="mission-callout"><span>ДОСЬЕ №005 ЗАКРЫТО</span><b>Жёсткость, прочность, пластичность и хрупкость — разные свойства.</b></div>',
  '<button class="button button-primary" id="materialsRestart">Пройти миссию заново <span>↻</span></button>'].join('');
  document.getElementById('materialsRestart').addEventListener('click',()=>{materialsState={step:0,answers:{},completed:false};saveMaterials();renderMaterialsMission();});
 }
}

let thermalState={step:0,answers:{},completed:false};
try{const savedThermal=JSON.parse(localStorage.getItem('academy-mission-006-state')||'null');if(savedThermal&&Number.isInteger(savedThermal.step)&&savedThermal.step>=0&&savedThermal.step<=6)thermalState={...thermalState,...savedThermal,answers:savedThermal.answers||{}};}catch(error){console.warn('Не удалось восстановить прогресс миссии 006',error);}
function saveThermal(){try{localStorage.setItem('academy-mission-006-state',JSON.stringify(thermalState));}catch(error){console.warn('Не удалось сохранить прогресс миссии 006',error);}}
function renderThermalMission(){
 const step=thermalState.step;
 const labels=['ЭТАП 01 / СИТУАЦИЯ','ЭТАП 02 / ГИПОТЕЗА','ЭТАП 03 / ЭКСПЕРИМЕНТ','ЭТАП 04 / ПОНЯТИЕ','ЭТАП 05 / РЕШЕНИЕ','ЭТАП 06 / ВЫВОД','МИССИЯ ЗАВЕРШЕНА'];
 const progress=[0,18,38,58,78,92,100];stepLabel.textContent=labels[step];updateProgress(progress[step]);
 const next=n=>{thermalState.step=n;saveThermal();renderThermalMission();};
 if(step===0){
  missionContent.innerHTML=['<h2>В одном доме тепло, в другом холодно</h2><p class="mission-copy">На улице мороз. В одном доме тепло держится долго, а другой быстро остывает, хотя отопление одинаковое.</p>',
  '<div class="thermal-scene"><div class="thermal-house warm"><i class="thermal-window"></i><b>ТЕПЛО</b><span>утеплённый дом</span></div><div class="thermal-house cold"><i class="thermal-window"></i><b>ХОЛОДНО</b><span>тепло уходит</span></div><div class="thermal-snow">❄　❄　❄</div></div>',
  note('Строитель: «Может, просто поставить батарею побольше?»','Инженер: «Сначала выясним, куда уходит тепло и как замедлить его потерю».'),
  '<div class="mission-callout"><span>ТВОЯ МИССИЯ</span><b>Найти, почему дом теряет тепло, и предложить способы сохранить его.</b></div>',
  '<button class="button button-primary" id="thermalNext">Начать исследование <span>→</span></button>'].join('');
  document.getElementById('thermalNext').addEventListener('click',()=>next(1));
 }
 if(step===1){
  missionContent.innerHTML=['<h2>Куда может уходить тепло?</h2>',note('Инженер: «Что влияет на скорость остывания дома?»','Выбери главные причины.'),
  '<div class="choice-list">',
  option('thermalHypothesis','walls','Тепло проходит через стены, крышу и пол','Ограждающие конструкции передают тепло наружу.','radio',thermalState.answers.hypothesis==='walls'),
  option('thermalHypothesis','windows','Окна и щели тоже влияют','Через окна и с потоками воздуха может уходить тепло.','radio',thermalState.answers.hypothesis==='windows'),
  option('thermalHypothesis','difference','Важна разница температур','Чем больше разница между домом и улицей, тем интенсивнее теплообмен при прочих равных.','radio',thermalState.answers.hypothesis==='difference'),
  option('thermalHypothesis','paint','Цвет обоев внутри','Сам по себе цвет обоев почти не определяет теплопотери дома.','radio',thermalState.answers.hypothesis==='paint'),
  '</div><div id="thermalHypothesisFeedback"></div><button class="button button-primary" id="thermalHypothesisCheck">Проверить гипотезу <span>→</span></button>'].join('');
  bindOptions('thermalHypothesis');
  document.getElementById('thermalHypothesisCheck').addEventListener('click',()=>{const v=missionContent.querySelector('input[name="thermalHypothesis"]:checked');if(!v)return feedback('thermalHypothesisFeedback','Сначала выбери гипотезу.',true);thermalState.answers.hypothesis=v.value;next(2);});
 }
 if(step===2){
  missionContent.innerHTML=['<h2>Проведи теплоизоляционный эксперимент</h2><p class="mission-copy">Выбери материал стены, толщину утеплителя и разницу температур. Сравни условную потерю тепла.</p>',
  '<div class="thermal-lab"><div class="thermal-controls">',
  '<label><b>Материал стены</b><select id="thermalMaterial"><option value="brick">Кирпич</option><option value="wood">Дерево</option><option value="concrete">Бетон</option></select></label>',
  '<label><b>Толщина утеплителя</b><output id="thermalInsulationValue">5 см</output><input id="thermalInsulation" type="range" min="0" max="20" value="5" step="1"></label>',
  '<label class="thermal-temp-control"><b>Разница температур</b><output id="thermalDeltaValue">30 °C</output><input id="thermalDelta" type="range" min="5" max="50" value="30" step="5"></label>',
  '</div><div class="thermal-model"><div class="thermal-inside"><b>ВНУТРИ</b><span>+20 °C</span><i>⌂</i></div><div class="thermal-wall" id="thermalWall"><i class="thermal-insulation-layer" id="thermalInsulationLayer"></i><i class="thermal-heat-arrow">» » »</i></div><div class="thermal-outside"><b>СНАРУЖИ</b><span id="thermalOutsideTemp">−10 °C</span><i>❄</i></div></div>',
  '<div class="thermal-readout" id="thermalReadout"><span>УСЛОВНЫЙ ИНДЕКС ТЕПЛОПОТЕРЬ</span><b id="thermalLossValue">—</b><div class="risk-track"><i id="thermalLossFill"></i></div><p id="thermalExplanation">Измени параметры и сравни результат.</p></div>',
  '<p class="simulator-footnote">Это сравнительная учебная модель, а не расчёт отопления или теплопотерь здания. Она не учитывает площадь стен, окна, крышу, вентиляцию, мостики холода, влажность и реальные характеристики материалов.</p></div>',
  '<button class="button button-primary" id="thermalNext">Узнать, как движется тепло <span>→</span></button>'].join('');
  const material=document.getElementById('thermalMaterial'),insulation=document.getElementById('thermalInsulation'),delta=document.getElementById('thermalDelta');
  function updateThermal(){
   const factors={brick:0.72,wood:0.48,concrete:0.9},names={brick:'Кирпичная стена',wood:'Деревянная стена',concrete:'Бетонная стена'};
   const m=material.value,t=Number(insulation.value),d=Number(delta.value);
   const raw=d*factors[m]/(1+t/5);
   const score=Math.max(1,Math.min(100,Math.round(raw*2.1)));
   const outside=20-d;
   document.getElementById('thermalInsulationValue').textContent=t+' см';
   document.getElementById('thermalDeltaValue').textContent=d+' °C';
   document.getElementById('thermalOutsideTemp').textContent=(outside<0?'−':'+')+Math.abs(outside)+' °C';
   document.getElementById('thermalLossValue').textContent=score+' / 100';
   document.getElementById('thermalLossFill').style.width=score+'%';
   document.getElementById('thermalExplanation').textContent=score>65?'В этой модели тепло уходит быстро: увеличь утепление или уменьши разницу температур.':score>35?'Потери умеренные в рамках модели. Дополнительное утепление уменьшит условный показатель.':'Условные потери невелики. В настоящем доме нужно проверить также окна, крышу, пол и вентиляцию.';
   document.getElementById('thermalWall').dataset.material=m;
   document.getElementById('thermalInsulationLayer').style.width=(t/20*32)+'%';
   document.getElementById('thermalWall').dataset.insulated=t>0?'true':'false';
   document.getElementById('thermalReadout').dataset.state=score>65?'warning':'normal';
   document.getElementById('thermalWall').setAttribute('aria-label',names[m]+', утеплитель '+t+' сантиметров');
  }
  [material,insulation,delta].forEach(el=>{el.addEventListener('input',updateThermal);el.addEventListener('change',updateThermal);});updateThermal();
  document.getElementById('thermalNext').addEventListener('click',()=>next(3));
 }
 if(step===3){
  missionContent.innerHTML=['<h2>Тепло передаётся тремя способами</h2>',
  '<div class="engineering-note"><span class="engineering-tag">ТЕПЛОПРОВОДНОСТЬ</span><h3>Через материал</h3><p>Энергия передаётся от более тёплых участков к холодным внутри материала. Утеплитель замедляет этот перенос.</p><div class="thermal-concept-demo conduction"><i></i><i></i><i></i><span>стена</span></div></div>',
  '<div class="engineering-note"><span class="engineering-tag">КОНВЕКЦИЯ</span><h3>Потоками воздуха</h3><p>Тёплый воздух может уходить через щели, а холодный — проникать внутрь. Вентиляция тоже переносит тепло, но нужна для качества воздуха.</p><div class="thermal-concept-demo convection">↗　↘　↗</div></div>',
  '<div class="engineering-note"><span class="engineering-tag">ТЕПЛОВОЕ ИЗЛУЧЕНИЕ</span><h3>Энергией волн</h3><p>Поверхности обмениваются тепловым излучением. Оно не требует движения воздуха или прямого контакта.</p><div class="thermal-concept-demo radiation">☀　〰　〰　▥</div></div>',
  note('Инженер: «Утепление стен — только часть задачи»','Важно продумать крышу, пол, окна, герметичность и вентиляцию.'),
  '<button class="button button-primary" id="thermalNext">Спроектировать тёплый дом <span>→</span></button>'].join('');
  document.getElementById('thermalNext').addEventListener('click',()=>next(4));
 }
 if(step===4){
  missionContent.innerHTML=['<h2>Собери план тёплого дома</h2>',note('Сметчица: «У нас ограниченный бюджет. Что даст разумный результат?»','Выбери подходящие меры.'),
  '<div class="choice-list">',
  option('thermalSolution','insulation','Утеплить стены, крышу и пол по проекту','Снижает передачу тепла через ограждающие конструкции.','checkbox',thermalState.answers.solutions?.includes('insulation')),
  option('thermalSolution','windows','Установить подходящие энергоэффективные окна','Помогает снизить потери через остекление и рамы.','checkbox',thermalState.answers.solutions?.includes('windows')),
  option('thermalSolution','seal','Устранить неконтролируемые щели и продувание','Снижает нежелательный воздухообмен.','checkbox',thermalState.answers.solutions?.includes('seal')),
  option('thermalSolution','ventilation','Предусмотреть правильную вентиляцию','Нужна для свежего воздуха; систему выбирают с учётом теплопотерь.','checkbox',thermalState.answers.solutions?.includes('ventilation')),
  option('thermalSolution','paint','Покрасить стены в яркий цвет','Цвет сам по себе не заменяет теплоизоляцию.','checkbox',thermalState.answers.solutions?.includes('paint')),
  '</div><div id="thermalSolutionFeedback"></div><button class="button button-primary" id="thermalSolutionCheck">Проверить план <span>→</span></button>'].join('');
  bindOptions('thermalSolution','checkbox');
  document.getElementById('thermalSolutionCheck').addEventListener('click',()=>{const vals=[...missionContent.querySelectorAll('input[name="thermalSolution"]:checked')].map(x=>x.value);thermalState.answers.solutions=vals;if(!vals.some(x=>['insulation','windows','seal'].includes(x))||vals.includes('paint')){saveThermal();return feedback('thermalSolutionFeedback','Выбери хотя бы одну меру, которая действительно помогает уменьшить теплопотери. Вентиляцию важно сохранить, а не отключать.',true);}next(5);});
 }
 if(step===5){
  const vals=thermalState.answers.solutions||[];
  missionContent.innerHTML=['<h2>Дом готов к холодам!</h2><p class="mission-copy">Ты учёл не только стены, но и окна, щели и вентиляцию.</p>',
  '<div class="solution-plan"><span>ЗАПОМНИ</span><b>Снизить потери — не значит просто сильнее греть</b><p>Теплоизоляция замедляет передачу тепла, герметичность уменьшает неконтролируемый воздухообмен, а вентиляция обеспечивает свежий воздух. Все решения должны работать вместе.</p></div>',
  '<div class="mission-feedback">'+(vals.includes('ventilation')?'Отлично: ты не забыл о вентиляции.':'Подсказка на будущее: утеплённому дому всё равно нужна правильно устроенная вентиляция.')+'</div>',
  note('Инженер: «Тёплый дом — это продуманная система»','Для настоящего проекта нужны расчёты теплотехники, климатические данные и проверка защиты от влаги и конденсата.'),
  '<button class="button button-primary" id="thermalFinish">Завершить миссию <span>✓</span></button>'].join('');
  document.getElementById('thermalFinish').addEventListener('click',()=>{thermalState.completed=true;thermalState.step=6;saveThermal();renderThermalMission();});
 }
 if(step===6){
  missionContent.innerHTML=['<div class="mission-complete-mark">★</div><h2>Тепловая лаборатория закрыта!</h2><p class="mission-copy">Ты исследовал теплопотери, сравнил утепление и собрал план тёплого дома.</p>',
  '<div class="mission-callout"><span>ДОСЬЕ №006 ЗАКРЫТО</span><b>Тепло сохраняют не одна толстая стена, а продуманная оболочка и вентиляция.</b></div>',
  '<button class="button button-primary" id="thermalRestart">Пройти миссию заново <span>↻</span></button>'].join('');
  document.getElementById('thermalRestart').addEventListener('click',()=>{thermalState={step:0,answers:{},completed:false};saveThermal();renderThermalMission();});
 }
}

function renderMission(){
 if(activeMission==='thermal'){renderThermalMission();return;}
 if(activeMission==='materials'){renderMaterialsMission();return;}
 if(activeMission==='tower'){renderTowerMission();return;}
 if(activeMission==='bridge'){renderBridgeMission();return;}
 if(activeMission==='quake'){renderQuakeMission();return;}
 const step=missionState.step;
 const labels=['ЭТАП 01 / СИТУАЦИЯ','ЭТАП 02 / ГИПОТЕЗА','ЭТАП 03 / ИССЛЕДОВАНИЕ','ЭТАП 04 / ДИАГНОСТИКА','ЭТАП 05 / РЕШЕНИЕ','ЭТАП 06 / ПРОВЕРКА','МИССИЯ ЗАВЕРШЕНА'];
 stepLabel.textContent=labels[step];updateProgress(stepProgress[step]);

 if(step===0){
  missionContent.innerHTML=[
   '<h2>Ой! Что случилось с дорогой?</h2>',
   '<p class="mission-copy">После зимы дорога покрылась трещинами, появились ямы и волны. Осенью всё было ровно.</p>',
   '<div class="case-scene"><div class="scene-sky"></div><div class="scene-ground"></div><div class="scene-road"><i></i><i></i><i></i></div><div class="scene-crack"></div><div class="scene-marker">!</div></div>',
   note('Строитель: «Я могу просто залатать ямы?»','Погоди! Если не найти причину, ямы появятся снова. Позовём Инженера!'),
   '<div class="mission-callout"><span>ТВОЯ МИССИЯ</span><b>Выяснить, почему дорога разрушилась, и найти решение.</b></div>',
   '<button class="button button-primary" id="missionNext">Вызвать Инженера <span>→</span></button>'
  ].join('');
  document.getElementById('missionNext').addEventListener('click',function(){goMissionStep(1);});
 }
 if(step===1){
  missionContent.innerHTML=[
   '<h2>Сначала — гипотеза!</h2><p class="mission-copy">У проблемы может быть несколько причин. Выбери версию — потом проверим её.</p>',
   note('Инженер: «Что могло повредить дорогу?»','Как думаешь, что случилось? Ошибаться можно — мы всё проверим.'),
   '<div class="choice-list">',
   option('hypothesis','frost','Морозное пучение грунта','Вода замерзает в грунте и может приподнимать его.','radio',missionState.answers.hypothesis==='frost'),
   option('hypothesis','water','Переувлажнение основания','Вода могла переувлажнить и ослабить грунт.','radio',missionState.answers.hypothesis==='water'),
   option('hypothesis','load','Тяжёлый транспорт','Тяжёлые машины могли постепенно повредить дорогу.','radio',missionState.answers.hypothesis==='load'),
   option('hypothesis','material','Дефекты материалов или строительства','Ошибки при строительстве тоже бывают причиной.','radio',missionState.answers.hypothesis==='material'),
   '</div><div id="hypothesisFeedback"></div><button class="button button-primary" id="checkHypothesis">Зафиксировать гипотезу <span>→</span></button>'
  ].join('');
  bindOptions('hypothesis');
  document.getElementById('checkHypothesis').addEventListener('click',function(){const v=missionContent.querySelector('input[name="hypothesis"]:checked');if(!v)return feedback('hypothesisFeedback','Выбери одну версию. Расследование начинается с вопроса.',true);missionState.answers.hypothesis=v.value;goMissionStep(2);});
 }
 if(step===2){
  missionContent.innerHTML=[
   '<h2>Заглянем под асфальт</h2><p class="mission-copy">Нажимай на слои дороги, а затем посмотри, что происходит с грунтом зимой и весной.</p>',
   note('Инженер: «Сверху видны трещины. А что происходит под дорогой?»','У разных грунтов — разные свойства. Важны состав, вода и холод.'),
   '<div class="road-lab"><div class="road-cross-section" aria-label="Интерактивный разрез дорожной конструкции">',
   '<button class="road-layer layer-asphalt active" data-layer="asphalt"><span>01</span> Асфальт</button><button class="road-layer layer-base" data-layer="base"><span>02</span> Основание</button><button class="road-layer layer-subbase" data-layer="subbase"><span>03</span> Подстилающий слой</button><button class="road-layer layer-soil" data-layer="soil"><span>04</span> Естественный грунт</button><div class="layer-water"><i></i><i></i><i></i></div></div>',
   '<div class="layer-info" id="layerInfo"><b>Асфальтобетонное покрытие</b><p>Асфальт принимает на себя колёса, дождь и перепады температуры.</p></div></div>',
   '<div class="season-lab"><div class="season-heading"><span>МИНИ-ЭКСПЕРИМЕНТ</span><b>Что происходит с грунтом в течение года?</b></div><div class="season-buttons"><button class="season-button active" data-season="autumn">Осень</button><button class="season-button" data-season="winter">Зима</button><button class="season-button" data-season="spring">Весна</button></div><div class="season-result" id="seasonResult">Осенью грунт ещё не промёрз. Вода находится в порах, а её количество зависит от осадков, грунтовых вод и водоотвода.</div></div>',
   '<button class="button button-primary" id="missionNext">Перейти к полевым данным <span>→</span></button>'
  ].join('');
  const layers={
   asphalt:['Асфальтобетонное покрытие','Верхний слой принимает воздействие колёс, осадков и перепадов температуры. Трещины могут быть следствием процессов в нижележащих слоях.'],
   base:['Основание дорожной одежды','Распределяет нагрузку от машин и поддерживает покрытие.'],
   subbase:['Подстилающий слой','Может разделять слои, отводить воду или помогать сохранять тепло.'],
   soil:['Естественный грунт','Состав, влажность и температура влияют на поведение грунта. Не каждый суглинок пучинистый.']
  };
  missionContent.querySelectorAll('[data-layer]').forEach(function(btn){btn.addEventListener('click',function(){missionContent.querySelectorAll('[data-layer]').forEach(function(x){x.classList.toggle('active',x===btn);});const f=layers[btn.dataset.layer];document.getElementById('layerInfo').innerHTML='<b>'+f[0]+'</b><p>'+f[1]+'</p>';});});
  const seasons={
   autumn:'Осенью грунт ещё не замёрз. Вода находится в его порах.',
   winter:'Зимой вода может собираться в ледяные линзы и приподнимать грунт.',
   spring:'Весной лёд тает, грунт переувлажняется и слабеет. Машины усиливают повреждения.'
  };
  missionContent.querySelectorAll('[data-season]').forEach(function(btn){btn.addEventListener('click',function(){missionContent.querySelectorAll('[data-season]').forEach(function(x){x.classList.toggle('active',x===btn);});document.getElementById('seasonResult').textContent=seasons[btn.dataset.season];});});
  // Упрощённая учебная модель: не является инженерным расчётом.
  const simulatorMarkup = [
   '<div class="heave-simulator">',
   '<div class="simulator-heading"><span>ИНЖЕНЕРНАЯ ЛАБОРАТОРИЯ</span><b>Поиграй с условиями морозного пучения</b><p>Меняй параметры и смотри, как меняется условный риск в этой учебной модели.</p></div>',
   '<div class="simulator-controls">',
   '<label class="sim-control"><span><b>Доступная вода</b><output id="waterValue">60%</output></span><input id="waterSlider" type="range" min="0" max="100" step="5" value="60"><small>Насколько много воды может поступать к зоне промерзания.</small></label>',
   '<label class="sim-control"><span><b>Глубина промерзания</b><output id="frostValue">65%</output></span><input id="frostSlider" type="range" min="0" max="100" step="5" value="65"><small>Насколько глубоко фронт промерзания проникает в рассматриваемый слой.</small></label>',
   '<label class="sim-control"><span><b>Тип грунта</b></span><select id="soilSelect"><option value="0.2">Песок с хорошим дренированием</option><option value="0.65" selected>Пылеватый суглинок</option><option value="0.9">Сильно морозочувствительный грунт</option></select><small>Условная восприимчивость грунта к морозному пучению.</small></label>',
   '</div>',
   '<div class="simulator-visual"><div class="sim-ground" id="simGround"><div class="sim-surface"></div><div class="sim-frozen" id="simFrozen"></div><div class="sim-front" id="simFront"><span>Фронт промерзания</span></div><div class="sim-ice" id="simIce"></div><div class="sim-water" id="simWater"></div><div class="sim-roots">ГРУНТ</div></div><div class="sim-readout"><span>УСЛОВНЫЙ ИНДИКАТОР</span><b id="riskValue">Средний риск</b><div class="risk-track"><i id="riskBar"></i></div><p id="riskExplanation">Вода и промерзание могут сочетаться с восприимчивым грунтом. Изучи, как меняется показатель при изменении условий.</p></div></div>',
   '<div class="sim-interventions"><div class="sim-intervention-heading"><span>ИНЖЕНЕРНЫЙ ВЫЗОВ</span><b>Попробуй изменить условия участка</b><p>Включай меры по одной или вместе. Сравни исходный показатель с условным результатом после вмешательства.</p></div>',
   '<label class="sim-action"><input type="checkbox" id="reduceWater"><span><b>Уменьшить приток воды</b><small>Условно снизить доступность воды на 35%.</small></span></label>',
   '<label class="sim-action"><input type="checkbox" id="replaceSoil"><span><b>Заменить проблемный грунт</b><small>В модели заменить его на менее морозочувствительный материал.</small></span></label>',
   '<label class="sim-action"><input type="checkbox" id="limitFrost"><span><b>Ограничить промерзание</b><small>Условно уменьшить глубину промерзания на 35%.</small></span></label>',
   '<div class="sim-comparison"><div><span>ИСХОДНОЕ ЗНАЧЕНИЕ</span><b id="baselineRisk">—</b></div><div><span>ПОСЛЕ ВМЕШАТЕЛЬСТВА</span><b id="afterRisk">—</b></div><p id="interventionResult">Пока меры не выбраны. Попробуй включить одно из вмешательств.</p></div>',
   '<button type="button" class="button button-quiet sim-reset" id="resetInterventions">Сбросить вмешательства</button></div>',
   '<div class="simulator-footnote">Модель условная: показатель не является вероятностью, нормативной оценкой или прогнозом деформаций. В реальности нужны характеристики грунта, влажность, температура, геология, конструкция дороги и расчёты. Меры требуют проектной проверки: они не всегда применимы по отдельности и могут влиять друг на друга.</div>',
   '</div>'
  ].join('');
  const seasonLab = missionContent.querySelector('.season-lab');
  if (seasonLab) seasonLab.insertAdjacentHTML('afterend', simulatorMarkup);
  function updateHeaveModel() {
   const water = Number(document.getElementById('waterSlider').value);
   const frost = Number(document.getElementById('frostSlider').value);
   const soilFactor = Number(document.getElementById('soilSelect').value);
   const waterAction = document.getElementById('reduceWater').checked;
   const soilAction = document.getElementById('replaceSoil').checked;
   const frostAction = document.getElementById('limitFrost').checked;
   const baseline = Math.round(water * frost * soilFactor / 100);
   const adjustedWater = waterAction ? water * 0.65 : water;
   const adjustedFrost = frostAction ? frost * 0.65 : frost;
   const adjustedSoil = soilAction ? 0.2 : soilFactor;
   const score = Math.round(adjustedWater * adjustedFrost * adjustedSoil / 100);
   const level = score < 15 ? ['Низкий условный риск','При таких настройках одно или несколько необходимых условий выражены слабо. Это снижает риск в модели, но не доказывает безопасность реального участка.'] : score < 40 ? ['Умеренный условный риск','Некоторые условия сочетаются. Для оценки участка важно проверить свойства грунта, влагу и глубину промерзания.'] : score < 65 ? ['Повышенный условный риск','Сочетание доступной воды, промерзания и восприимчивого грунта становится заметным.'] : ['Высокий условный риск','В модели все три фактора выражены сильно. В реальности это повод для подробных изысканий и расчётов, а не готовый диагноз.'];
   document.getElementById('waterValue').textContent = water + '%';
   document.getElementById('frostValue').textContent = frost + '%';
   document.getElementById('riskValue').textContent = level[0];
   document.getElementById('riskExplanation').textContent = level[1];
   document.getElementById('riskBar').style.width = score + '%';
   document.getElementById('simFrozen').style.height = adjustedFrost + '%';
   document.getElementById('simFront').style.top = (100 - adjustedFrost) + '%';
   document.getElementById('simWater').style.opacity = String(0.12 + adjustedWater / 120);
   document.getElementById('simIce').style.opacity = String(Math.min(1, adjustedWater / 100 * adjustedFrost / 100 * adjustedSoil * 2.2));
   document.getElementById('simIce').style.width = Math.max(4, score) + '%';
   document.getElementById('simGround').dataset.risk = score < 15 ? 'low' : score < 40 ? 'medium' : score < 65 ? 'high' : 'very-high';
   document.getElementById('baselineRisk').textContent = baseline + ' / 100';
   document.getElementById('afterRisk').textContent = score + ' / 100';
   const selected = [waterAction,soilAction,frostAction].filter(Boolean).length;
   const result = document.getElementById('interventionResult');
   if (!selected) result.textContent = 'Пока меры не выбраны. Попробуй включить одно из вмешательств.';
   else if (score < baseline) result.textContent = 'В этой модели показатель уменьшился на ' + (baseline-score) + ' пунктов. Это сравнение учебных сценариев, а не гарантия результата на реальной дороге.';
   else result.textContent = 'При выбранных настройках показатель не изменился. Попробуй другую комбинацию мер или проверь исходные параметры.';
  }
  ['waterSlider','frostSlider','soilSelect','reduceWater','replaceSoil','limitFrost'].forEach(function(id) {
   document.getElementById(id).addEventListener('input',updateHeaveModel);
   document.getElementById(id).addEventListener('change',updateHeaveModel);
  });
  document.getElementById('resetInterventions').addEventListener('click',function(){
   ['reduceWater','replaceSoil','limitFrost'].forEach(function(id){document.getElementById(id).checked=false;});
   updateHeaveModel();
  });
  updateHeaveModel();
  document.getElementById('missionNext').addEventListener('click',function(){goMissionStep(3);});
 }
 if(step===3){
  missionContent.innerHTML=[
   '<h2>Проверим три условия</h2><p class="mission-copy">Инженер изучил разрез и подготовил учебный отчёт. Отметь, какие факторы присутствуют на участке.</p>',
   note('Инженер: «Для морозного пучения важна комбинация условий»','Нужны три условия: подходящий грунт, мороз и вода.'),
   '<div class="field-report"><div class="report-stamp">ПОЛЕВОЙ ОТЧЁТ / 001-А</div><ul><li>В разрезе обнаружен пылеватый суглинок; лабораторная оценка указывает на потенциальную морозную пучинистость.</li><li>Расчётная глубина промерзания достигает исследуемого слоя.</li><li>Грунтовые воды расположены относительно близко; капиллярная кайма может достигать зоны промерзания.</li></ul></div><div class="choice-list">',
   option('condition','soil','Потенциально морозопучинистый грунт','Это подтверждено описанием и лабораторной оценкой.','checkbox',missionState.answers.conditions&&missionState.answers.conditions.includes('soil')),
   option('condition','freeze','Промерзание достигает слоя','Это подтверждено расчётом глубины промерзания.','checkbox',missionState.answers.conditions&&missionState.answers.conditions.includes('freeze')),
   option('condition','water','Доступная для миграции вода','Капиллярная кайма может достигать зоны промерзания.','checkbox',missionState.answers.conditions&&missionState.answers.conditions.includes('water')),
   '</div><div id="diagnosisFeedback"></div><button class="button button-primary" id="checkDiagnosis">Подтвердить диагностику <span>→</span></button>'
  ].join('');
  bindOptions('condition','checkbox');
  document.getElementById('checkDiagnosis').addEventListener('click',function(){const values=[...missionContent.querySelectorAll('input[name="condition"]:checked')].map(function(x){return x.value;});missionState.answers.conditions=values;if(values.length!==3){saveMission();return feedback('diagnosisFeedback','В отчёте указаны все три фактора. Проверь, не пропустил ли ты один из них.',true);}goMissionStep(4);});
 }
 if(step===4){
  missionContent.innerHTML=[
   '<h2>Выбираем инженерное решение</h2><p class="mission-copy">Можно воздействовать на водный режим, свойства грунта или глубину промерзания. Выбери стратегию и оцени её ограничения.</p>',
   note('Строитель: «А если просто положить новый асфальт?»','Это быстро, но поможет ли? Подумай, устраняет ли выбранный способ причину, которая находится под покрытием.'),
   '<div class="choice-list">',
   option('solution','drainage','Улучшить водоотвод','Организовать отвод поверхностной и, если требуется, подземной воды.','radio',missionState.answers.solution==='drainage'),
   option('solution','replace','Заменить проблемный грунт','Удалить пучинистый грунт в расчётной зоне и устроить подходящий непучинистый материал.','radio',missionState.answers.solution==='replace'),
   option('solution','insulate','Ограничить промерзание','Предусмотреть рассчитанную теплоизоляцию в конструкции дороги.','radio',missionState.answers.solution==='insulate'),
   option('solution','asphalt','Только восстановить асфальт','Залатать трещины и уложить новое покрытие, не меняя основание.','radio',missionState.answers.solution==='asphalt'),
   '</div><div id="solutionFeedback"></div><button class="button button-primary" id="checkSolution">Оценить моё решение <span>→</span></button>'
  ].join('');
  bindOptions('solution');
  document.getElementById('checkSolution').addEventListener('click',function(){const v=missionContent.querySelector('input[name="solution"]:checked');if(!v)return feedback('solutionFeedback','Выбери стратегию, которую ты предложил бы для этого участка.',true);missionState.answers.solution=v.value;goMissionStep(5);});
 }
 if(step===5){
  const solutions={
   drainage:['Водоотвод — разумное направление решения.','Водоотвод может помочь, если правильно определить источник воды и путь её отвода. Одного дренажа бывает недостаточно.','Водоотвод и управление влагой'],
   replace:['Замена грунта может быть эффективной.','Замена проблемного слоя может помочь. Важно правильно подобрать материал, глубину и уплотнение.','Замена грунта в расчётной зоне'],
   insulate:['Теплоизоляция может ограничить промерзание.','Теплоизоляция может ограничить промерзание. Её толщину и материал рассчитывают под условия участка.','Теплоизоляция дорожной конструкции'],
   asphalt:['Новый асфальт не устраняет причину.','Новый асфальт скроет повреждения, но не устранит причину. Дефекты могут вернуться.','Сначала диагностика основания, затем ремонт покрытия']
  };
  const result=solutions[missionState.answers.solution]||solutions.asphalt;
  missionContent.innerHTML=[
   '<h2>'+result[0]+'</h2><div class="mission-feedback">'+result[1]+'</div>',
   '<div class="solution-plan"><span>ТВОЙ ПЛАН ДЕЙСТВИЙ</span><b>'+result[2]+'</b><p>Перед работами инженер проверит грунт, воду, нагрузку и конструкцию дороги.</p></div>',
   note('Инженер: «Решение должно работать не только на бумаге»','После ремонта важно следить за дорогой и водоотводом.'),
   '<div class="question-box"><b>Проверка результата</b><p>Мы нашли три важных условия морозного пучения. На настоящем объекте нужны изыскания и расчёты.</p></div>',
   '<button class="button button-primary" id="finishMission">Завершить расследование <span>✓</span></button><button class="button button-quiet" id="restartMission">Пройти заново</button>'
  ].join('');
  document.getElementById('finishMission').addEventListener('click',function(){missionState.completed=true;missionState.step=6;saveMission();renderMission();});
  document.getElementById('restartMission').addEventListener('click',resetMission);
 }
 if(step===6){
  missionContent.innerHTML=[
   '<div class="mission-complete-mark">★</div><h2>Расследование завершено!</h2>',
   '<p class="mission-copy">Ты выдвинул гипотезу, изучил дорогу, проверил данные и выбрал решение. Отличная работа!</p>',
   '<div class="mission-callout"><span>ДОСЬЕ №001 ЗАКРЫТО</span><b>Следующая миссия уже ждёт тебя!</b></div>',
   '<div class="fact-grid"><div class="fact-card"><b>НАБЛЮДЕНИЕ</b><p>Заметить проблему и собрать факты.</p></div><div class="fact-card"><b>АНАЛИЗ</b><p>Проверить гипотезу по данным.</p></div><div class="fact-card"><b>РЕШЕНИЕ</b><p>Выбрать меру и оценить ограничения.</p></div></div>',
   '<button class="button button-primary" id="restartMission">Начать миссию заново <span>↻</span></button>'
  ].join('');
  document.getElementById('restartMission').addEventListener('click',resetMission);
 }
}
renderMission();

const librarySearch = document.getElementById('librarySearch');
librarySearch.addEventListener('input', () => {
  const query = librarySearch.value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll('.library-item').forEach(item => {
    const match = (item.dataset.search + ' ' + item.innerText).toLowerCase().includes(query);
    item.hidden = !match;
    if (match) visible++;
  });
  document.getElementById('emptySearch').hidden = visible > 0;
});
