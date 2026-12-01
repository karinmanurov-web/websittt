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

const missionContent = document.getElementById('missionContent');
const stepLabel = document.getElementById('stepLabel');
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
let missionStep = 0;
const missionAnswers = {};

function updateProgress(value) {
  progressText.textContent = value + '%';
  progressBar.style.width = value + '%';
}
function renderMission() {
  if (missionStep === 0) {
    stepLabel.textContent = 'ЭТАП 01 / СИТУАЦИЯ';
    missionContent.innerHTML = `
      <h2>Что случилось с дорогой?</h2>
      <p class="mission-copy">Представь: наступила весна. Снег растаял, и на участке дороги обнаружились трещины, неровности и несколько глубоких выбоин. Осенью покрытие было почти ровным.</p>
      <div class="case-scene"><div class="scene-sky"></div><div class="scene-ground"></div><div class="scene-road"><i></i><i></i><i></i></div><div class="scene-crack"></div><div class="scene-marker">!</div></div>
      <div class="question-box"><b>Твоя задача</b><p>Выяснить, почему дорога разрушилась, и предложить инженерное решение, которое поможет снизить риск повторения проблемы.</p></div>
      <button class="button button-primary" id="missionNext">Начать расследование <span>→</span></button>`;
    document.getElementById('missionNext').addEventListener('click', () => { missionStep = 1; updateProgress(15); renderMission(); });
  } else if (missionStep === 1) {
    stepLabel.textContent = 'ЭТАП 02 / ГИПОТЕЗА';
    missionContent.innerHTML = `
      <h2>С чего начнём расследование?</h2>
      <p class="mission-copy">Инженер не угадывает причину по одному признаку. Он формулирует гипотезу, а затем ищет данные, которые могут её подтвердить или опровергнуть.</p>
      <p class="mission-copy"><b>Как ты думаешь, что могло стать главной причиной повреждений?</b></p>
      <div class="choice-list">
        <label class="choice"><input type="radio" name="hypothesis" value="frost"><span><strong>Морозное пучение грунта</strong><small>Вода в грунте замерзала, лёд деформировал основание дороги.</small></span></label>
        <label class="choice"><input type="radio" name="hypothesis" value="water"><span><strong>Избыток воды</strong><small>Талые или грунтовые воды переувлажнили основание.</small></span></label>
        <label class="choice"><input type="radio" name="hypothesis" value="load"><span><strong>Транспортная нагрузка</strong><small>Тяжёлые машины постепенно разрушили покрытие.</small></span></label>
        <label class="choice"><input type="radio" name="hypothesis" value="material"><span><strong>Некачественные материалы</strong><small>Покрытие или основание могли быть устроены с нарушениями.</small></span></label>
      </div>
      <div id="hypothesisFeedback"></div>
      <button class="button button-primary" id="checkHypothesis">Проверить гипотезу <span>→</span></button>`;
    missionContent.querySelectorAll('input[name="hypothesis"]').forEach(input => input.addEventListener('change', () => {
      missionContent.querySelectorAll('.choice').forEach(label => label.classList.toggle('selected', label.querySelector('input').checked));
    }));
    document.getElementById('checkHypothesis').addEventListener('click', () => {
      const selected = missionContent.querySelector('input[name="hypothesis"]:checked');
      if (!selected) {
        document.getElementById('hypothesisFeedback').innerHTML = '<div class="mission-feedback warning">Сначала выбери гипотезу — можно ошибаться, это часть исследования.</div>';
        return;
      }
      missionAnswers.hypothesis = selected.value;
      missionStep = 2; updateProgress(35); renderMission();
    });
  } else if (missionStep === 2) {
    stepLabel.textContent = 'ЭТАП 03 / ОБЪЯСНЕНИЕ';
    const frost = missionAnswers.hypothesis === 'frost';
    missionContent.innerHTML = `
      <h2>${frost ? 'Хорошая гипотеза. Проверим, как это работает.' : 'Интересная версия. Посмотрим на механизм.'}</h2>
      <p class="mission-copy">Морозное пучение — это увеличение объёма и деформация грунта при промерзании. В некоторых грунтах вода может перемещаться к зоне промерзания и образовывать там ледяные линзы. Они способны поднимать грунт и деформировать дорожную конструкцию.</p>
      <div class="fact-grid">
        <div class="fact-card"><b>01 / ГРУНТ</b><p>Нужен грунт, склонный к морозному пучению. Например, некоторые пылеватые грунты и суглинки.</p></div>
        <div class="fact-card"><b>02 / ХОЛОД</b><p>Фронт промерзания должен достигнуть пучинистого слоя.</p></div>
        <div class="fact-card"><b>03 / ВОДА</b><p>В зоне промерзания должна быть доступная вода, которая может поступать к ледяным линзам.</p></div>
      </div>
      <div class="question-box"><b>Важное различие</b><p>Морозное пучение может деформировать грунт зимой, а весной оттаявший и переувлажнённый грунт теряет часть прочности. Под действием транспорта повреждения покрытия могут усиливаться.</p></div>
      <button class="button button-primary" id="missionNext">Перейти к диагностике <span>→</span></button>`;
    document.getElementById('missionNext').addEventListener('click', () => { missionStep = 3; updateProgress(50); renderMission(); });
  } else if (missionStep === 3) {
    stepLabel.textContent = 'ЭТАП 04 / ДИАГНОСТИКА';
    missionContent.innerHTML = `
      <h2>Соберём данные об участке</h2>
      <p class="mission-copy">В этой учебной модели у нас есть три исходных наблюдения. Определи, какие условия присутствуют на участке.</p>
      <div class="question-box"><b>Данные из инженерного отчёта</b><p>В разрезе обнаружен пылеватый суглинок. По расчёту фронт промерзания достиг этого слоя. Уровень грунтовых вод относительно близкий, а капиллярная кайма может достигать зоны промерзания.</p></div>
      <div class="choice-list">
        <label class="choice"><input type="checkbox" name="condition" value="soil"><span><strong>Есть потенциально морозопучинистый грунт</strong><small>Пылеватый суглинок при подходящем составе и водном режиме может быть пучинистым.</small></span></label>
        <label class="choice"><input type="checkbox" name="condition" value="freeze"><span><strong>Промерзание достигает этого слоя</strong><small>Фронт промерзания проходит через исследуемый грунт.</small></span></label>
        <label class="choice"><input type="checkbox" name="condition" value="water"><span><strong>Есть доступная для миграции вода</strong><small>Вода может поступать к фронту промерзания из близкой зоны насыщения.</small></span></label>
      </div>
      <div id="diagnosisFeedback"></div>
      <button class="button button-primary" id="checkDiagnosis">Проверить диагностику <span>→</span></button>`;
    missionContent.querySelectorAll('input[name="condition"]').forEach(input => input.addEventListener('change', () => {
      input.closest('.choice').classList.toggle('selected', input.checked);
    }));
    document.getElementById('checkDiagnosis').addEventListener('click', () => {
      const checked = [...missionContent.querySelectorAll('input[name="condition"]:checked')].map(input => input.value);
      if (checked.length !== 3) {
        document.getElementById('diagnosisFeedback').innerHTML = '<div class="mission-feedback warning">Пока отмечены не все условия. Вернись к данным отчёта и проверь каждый пункт.</div>';
        return;
      }
      missionAnswers.conditions = checked; missionStep = 4; updateProgress(70); renderMission();
    });
  } else if (missionStep === 4) {
    stepLabel.textContent = 'ЭТАП 05 / ИНЖЕНЕРНОЕ РЕШЕНИЕ';
    missionContent.innerHTML = `
      <h2>Как снизить риск повторения?</h2>
      <p class="mission-copy">Теперь нужно предложить решение. Помни: хороший инженер не просто маскирует повреждение, а воздействует на причину.</p>
      <div class="choice-list">
        <label class="choice"><input type="radio" name="solution" value="drainage"><span><strong>Улучшить водоотвод</strong><small>Организовать отвод поверхностной и, если нужно, подземной воды, чтобы уменьшить поступление влаги к зоне промерзания.</small></span></label>
        <label class="choice"><input type="radio" name="solution" value="replace"><span><strong>Заменить пучинистый грунт</strong><small>Удалить проблемный грунт в расчётной зоне и устроить слой из подходящего непучинистого материала.</small></span></label>
        <label class="choice"><input type="radio" name="solution" value="insulate"><span><strong>Предусмотреть теплоизоляцию</strong><small>Ограничить глубину промерзания в конструкции дороги с помощью рассчитанного теплоизоляционного решения.</small></span></label>
        <label class="choice"><input type="radio" name="solution" value="asphalt"><span><strong>Просто уложить новый асфальт</strong><small>Восстановить покрытие, не меняя грунт и водный режим.</small></span></label>
      </div>
      <div id="solutionFeedback"></div>
      <button class="button button-primary" id="checkSolution">Проверить решение <span>→</span></button>`;
    missionContent.querySelectorAll('input[name="solution"]').forEach(input => input.addEventListener('change', () => {
      missionContent.querySelectorAll('.choice').forEach(label => label.classList.toggle('selected', label.querySelector('input').checked));
    }));
    document.getElementById('checkSolution').addEventListener('click', () => {
      const selected = missionContent.querySelector('input[name="solution"]:checked');
      if (!selected) {
        document.getElementById('solutionFeedback').innerHTML = '<div class="mission-feedback warning">Выбери одно решение, чтобы мы могли разобрать его плюсы и ограничения.</div>';
        return;
      }
      missionAnswers.solution = selected.value;
      missionStep = 5; updateProgress(90); renderMission();
    });
  } else {
    stepLabel.textContent = 'ЭТАП 06 / ВЫВОДЫ';
    const chosen = missionAnswers.solution;
    const solutions = {
      drainage: ['Водоотвод — разумное направление решения.', 'Снижение поступления и накопления воды может уменьшить риск морозного пучения и весеннего переувлажнения. Но сначала нужно выяснить, откуда именно приходит вода, куда её можно безопасно отвести и не перекроет ли дренаж капиллярный приток только частично.'],
      replace: ['Замена грунта может быть эффективной.', 'Если проблемный слой действительно морозопучинистый, его замена на подходящий непучинистый материал может устранить один из ключевых факторов. Важно рассчитать глубину и ширину замены, уплотнение и фильтрационную совместимость слоёв.'],
      insulate: ['Теплоизоляция может ограничить промерзание.', 'Правильно рассчитанная теплоизоляция помогает не допустить промерзания пучинистого слоя в критической зоне. Нужно учитывать климат, нагрузки, влажность и долговечность материала.'],
      asphalt: ['Одного нового слоя асфальта недостаточно.', 'Покрытие скроет повреждения, но если грунт продолжит пучиться или переувлажняться, деформации могут появиться снова. Сначала нужно разобраться с основанием и водой.']
    };
    const result = solutions[chosen];
    missionContent.innerHTML = `
      <h2>${result[0]}</h2>
      <div class="mission-feedback">${result[1]}</div>
      <div class="question-box"><b>Главный инженерный вывод</b><p>В учебной модели риск морозного пучения связан с сочетанием трёх условий: подходящего грунта, промерзания и доступной воды. В реальном проекте решение выбирают после инженерно-геологических и гидрогеологических изысканий, оценки конструкции дороги и расчётов.</p></div>
      <div class="fact-grid"><div class="fact-card"><b>ТЫ ИССЛЕДОВАЛ</b><p>Сформулировал гипотезу и изучил механизм.</p></div><div class="fact-card"><b>ТЫ ПРОВЕРИЛ</b><p>Сопоставил условия участка с признаками процесса.</p></div><div class="fact-card"><b>ТЫ ПРЕДЛОЖИЛ</b><p>Инженерное решение и оценил его ограничения.</p></div></div>
      <button class="button button-primary" id="finishMission">Завершить миссию <span>✓</span></button>
      <button class="button button-quiet" id="restartMission">Пройти ещё раз</button>`;
    document.getElementById('finishMission').addEventListener('click', () => {
      localStorage.setItem('academy-mission-001-complete', 'true');
      updateProgress(100);
      missionContent.querySelector('h2').textContent = 'Миссия выполнена. Отличная работа!';
      document.getElementById('finishMission').remove();
    });
    document.getElementById('restartMission').addEventListener('click', () => { missionStep = 0; updateProgress(0); renderMission(); });
  }
}
if (localStorage.getItem('academy-mission-001-complete') === 'true') updateProgress(100);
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
