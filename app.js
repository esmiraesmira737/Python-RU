// ============================================================================
// Python.RU — Основная логика приложения, навигация, прогресс и рендеринг
// ============================================================================

(function () {
  const STORAGE_KEY = 'python_ru_gec_state_v1';

  const defaultState = {
    theme: 'light',
    currentView: 'dashboard',
    completedModules: [],
    quizResults: {}, // { qId: { isCorrect: bool, userAnswer: string|number } }
    solvedSituations: [],
    quizFilter: 'Все',
    cheatFilter: 'Все',
    cheatSearch: ''
  };

  let state = loadState();
  let drawerOriginalCode = '';
  let drawerOriginalStdin = '';
  const traceSteps = {}; // { algId: activeRowIndex }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --------------------------------------------------------------------------
  // Тема (Light / Dark)
  // --------------------------------------------------------------------------
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const sun = document.getElementById('theme-icon-sun');
    const moon = document.getElementById('theme-icon-moon');
    if (theme === 'dark') {
      sun.classList.remove('hidden');
      moon.classList.add('hidden');
    } else {
      sun.classList.add('hidden');
      moon.classList.remove('hidden');
    }
  }

  // --------------------------------------------------------------------------
  // Прогресс и бейджи
  // --------------------------------------------------------------------------
  function updateProgressUI() {
    const totalModules = window.CURRICULUM_MODULES.length; // 4
    const totalQuiz = window.PRACTICE_QUESTIONS.length; // 28
    const totalSit = window.SITUATION_TASKS.length; // 5

    const doneModules = state.completedModules.length;
    const correctQuiz = Object.values(state.quizResults).filter((r) => r.isCorrect).length;
    const doneSit = state.solvedSituations.length;

    const totalItems = totalModules + totalQuiz + totalSit;
    const doneItems = doneModules + correctQuiz + doneSit;
    const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

    document.getElementById('global-progress-text').textContent = `${pct}%`;
    document.getElementById('global-progress-bar').style.width = `${pct}%`;

    document.getElementById('nav-quiz-badge').textContent = `${correctQuiz}/${totalQuiz}`;
    document.getElementById('nav-sit-badge').textContent = `${doneSit}/${totalSit}`;

    document.querySelectorAll('.nav-check[data-check]').forEach((el) => {
      const id = el.getAttribute('data-check');
      el.classList.toggle('done', state.completedModules.includes(id));
    });
  }

  // --------------------------------------------------------------------------
  // Навигация
  // --------------------------------------------------------------------------
  function navigateTo(viewId) {
    state.currentView = viewId;
    saveState();

    document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === viewId);
    });

    closeMobileSidebar();
    renderCurrentView();
    document.getElementById('main-content').scrollTop = 0;
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');
  }

  // --------------------------------------------------------------------------
  // Интерактивный редактор (Drawer)
  // --------------------------------------------------------------------------
  function openPlaygroundWithCode(code, stdin = '') {
    drawerOriginalCode = code;
    drawerOriginalStdin = stdin;
    document.getElementById('drawer-code-input').value = code;
    document.getElementById('drawer-stdin-input').value = stdin;
    const outEl = document.getElementById('drawer-console-output');
    outEl.textContent = 'Нажмите «Выполнить код», чтобы увидеть результат...';
    outEl.classList.remove('has-error');
    document.getElementById('drawer-exec-time').textContent = '';

    const drawer = document.getElementById('playground-drawer');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  async function runDrawerCode() {
    const code = document.getElementById('drawer-code-input').value;
    const stdin = document.getElementById('drawer-stdin-input').value;
    const outEl = document.getElementById('drawer-console-output');
    const timeEl = document.getElementById('drawer-exec-time');

    outEl.classList.remove('has-error');
    outEl.textContent = 'Выполнение...';

    const res = await window.PythonRunner.run(code, stdin);
    timeEl.textContent = `${res.timeMs} мс`;

    if (res.ok) {
      outEl.textContent = res.output ? res.output : '(Программа завершилась без вывода в консоль)';
    } else {
      outEl.classList.add('has-error');
      outEl.textContent = (res.output ? res.output + '\n' : '') + res.error;
    }
  }

  // --------------------------------------------------------------------------
  // Вспомогательный рендер блока кода с кнопкой "Запустить в редакторе"
  // --------------------------------------------------------------------------
  function renderCodeBlock(title, code, stdin = '') {
    const encodedCode = encodeURIComponent(code);
    const encodedStdin = encodeURIComponent(stdin || '');
    return `
      <div class="code-block-card">
        <div class="code-block-header">
          <span class="code-block-title">${escapeHtml(title)}</span>
          <button class="btn btn-primary btn-xs run-in-editor-btn" data-code="${encodedCode}" data-stdin="${encodedStdin}">
            ▶ Запустить в редакторе
          </button>
        </div>
        <pre class="code-block-pre"><code>${escapeHtml(code)}</code></pre>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Рендеринг представлений
  // --------------------------------------------------------------------------
  function renderCurrentView() {
    const container = document.getElementById('view-container');
    const v = state.currentView;

    if (v === 'dashboard') {
      container.innerHTML = renderDashboard();
    } else if (v.startsWith('module-')) {
      const mod = window.CURRICULUM_MODULES.find((m) => m.id === v);
      container.innerHTML = mod ? renderModule(mod) : '<p>Модуль не найден</p>';
    } else if (v === 'practice') {
      container.innerHTML = renderPractice();
    } else if (v === 'situations') {
      container.innerHTML = renderSituations();
    } else if (v === 'cheatsheet') {
      container.innerHTML = renderCheatsheet();
    } else if (v === 'playground-view') {
      container.innerHTML = renderFullPlayground();
    }

    bindDynamicEvents();
  }

  // 1. Dashboard
  function renderDashboard() {
    const doneMod = state.completedModules.length;
    const totalMod = window.CURRICULUM_MODULES.length;
    const correctQuiz = Object.values(state.quizResults).filter((r) => r.isCorrect).length;
    const totalQuiz = window.PRACTICE_QUESTIONS.length;
    const doneSit = state.solvedSituations.length;
    const totalSit = window.SITUATION_TASKS.length;

    const moduleCards = window.CURRICULUM_MODULES.map((m) => {
      const isDone = state.completedModules.includes(m.id);
      return `
        <div class="card" style="margin-bottom:0; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="page-kicker" style="margin:0;">Модуль ${m.number}</span>
              <span style="font-size:12px; color:${isDone ? 'var(--success-text)' : 'var(--text-muted)'}; font-weight:700;">
                ${isDone ? '✓ Пройдено' : m.estimatedTime}
              </span>
            </div>
            <h3 style="margin:0 0 6px; font-size:16.5px;">${escapeHtml(m.title.replace(/^Модуль \d+:\s*/, ''))}</h3>
            <p style="margin:0 0 14px; font-size:13.5px; color:var(--text-secondary);">${escapeHtml(m.subtitle)}</p>
          </div>
          <button class="btn btn-outline btn-sm nav-jump-btn" data-target="${m.id}">Открыть модуль →</button>
        </div>
      `;
    }).join('');

    return `
      <div class="page-header">
        <span class="page-kicker">Информатика 11 класс • Русский сектор</span>
        <h1>Подготовка к экзамену ГЭЦ (DİM) по Python</h1>
        <p>Интерактивный учебник, встроенный интерпретатор Python 3, таблицы трассировки, тесты ГЭЦ и ситуационные задачи.</p>
      </div>

      <div class="grid-3" style="margin-bottom:22px;">
        <div class="stat-card">
          <div class="stat-label">Пройдено модулей</div>
          <div class="stat-value" style="color:var(--accent);">${doneMod} / ${totalMod}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Решено тестов ГЭЦ</div>
          <div class="stat-value" style="color:var(--success);">${correctQuiz} / ${totalQuiz}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Ситуационные задачи</div>
          <div class="stat-value" style="color:var(--warning);">${doneSit} / ${totalSit}</div>
        </div>
      </div>

      <h2 style="font-size:18px; margin:0 0 12px;">Учебные модули</h2>
      <div class="grid-2" style="margin-bottom:24px;">
        ${moduleCards}
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title" style="margin-bottom:8px;">📝 Тестовые задания ГЭЦ (${totalQuiz})</h3>
          <p style="font-size:14px; color:var(--text-secondary); margin:0 0 14px;">
            Задания вида «Что будет выведено на экран?», поиск логических ошибок и трассировка циклов с мгновенным разбором.
          </p>
          <button class="btn btn-primary btn-sm nav-jump-btn" data-target="practice">Перейти к тестам</button>
        </div>
        <div class="card">
          <h3 class="card-title" style="margin-bottom:8px;">🧩 Ситуационные задачи (${totalSit})</h3>
          <p style="font-size:14px; color:var(--text-secondary); margin:0 0 14px;">
            Комплексные экзаменационные сценарии из 3 частей с проверкой кода прямо в браузере и пошаговым решением.
          </p>
          <button class="btn btn-primary btn-sm nav-jump-btn" data-target="situations">Решать ситуации</button>
        </div>
      </div>
    `;
  }

  // 2. Модули 1–4
  function renderModule(mod) {
    const isDone = state.completedModules.includes(mod.id);
    let bodyHtml = '';

    if (mod.sections) {
      bodyHtml = mod.sections.map((sec) => {
        const examplesHtml = (sec.examples || [])
          .map((ex) => renderCodeBlock(ex.title, ex.code, ex.stdin || ''))
          .join('');
        return `
          <div class="card">
            <h2 class="card-title" style="margin-bottom:12px;">${escapeHtml(sec.title)}</h2>
            <div class="theory-body">${sec.theory}</div>
            ${examplesHtml}
          </div>
        `;
      }).join('');
    }

    if (mod.algorithms) {
      bodyHtml = mod.algorithms.map((alg) => {
        const activeStep = traceSteps[alg.id] ?? 0;
        const rowsHtml = alg.traceRows.map((row, idx) => `
          <tr class="${idx === activeStep ? 'trace-row-active' : ''}">
            ${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}
          </tr>
        `).join('');

        return `
          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">${escapeHtml(alg.title)}</h2>
                <p style="margin:6px 0 0; font-size:14px; color:var(--text-secondary);">${escapeHtml(alg.description)}</p>
              </div>
            </div>
            ${renderCodeBlock('Код алгоритма (Python 3)', alg.code, alg.stdin || '')}
            <div style="margin-top:16px;">
              <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                <strong style="font-size:14px;">📊 ${escapeHtml(alg.traceTitle)}</strong>
                <div style="display:flex; gap:6px;">
                  <button class="btn btn-outline btn-xs trace-prev-btn" data-alg="${alg.id}" data-max="${alg.traceRows.length}">← Назад</button>
                  <button class="btn btn-primary btn-xs trace-next-btn" data-alg="${alg.id}" data-max="${alg.traceRows.length}">Следующий шаг →</button>
                </div>
              </div>
              <div class="table-wrap" style="margin:0;">
                <table class="trace-table">
                  <thead>
                    <tr>${alg.traceHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>${rowsHtml}</tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    return `
      <div class="page-header">
        <span class="page-kicker">Модуль ${mod.number} • ~${mod.estimatedTime}</span>
        <h1>${escapeHtml(mod.title)}</h1>
        <p>${escapeHtml(mod.subtitle)}</p>
      </div>
      ${bodyHtml}
      <div class="card" style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
        <div>
          <strong>Завершили изучение этого модуля?</strong>
          <div style="font-size:13px; color:var(--text-muted);">Отметка обновит ваш общий прогресс подготовки к ГЭЦ.</div>
        </div>
        <button class="btn ${isDone ? 'btn-success' : 'btn-primary'} toggle-module-done-btn" data-mod="${mod.id}">
          ${isDone ? '✓ Модуль пройден' : 'Отметить как пройденный'}
        </button>
      </div>
    `;
  }

  // 3. Тесты ГЭЦ
  function renderPractice() {
    const topics = ['Все', ...new Set(window.PRACTICE_QUESTIONS.map((q) => q.topic))];
    const filtered = state.quizFilter === 'Все'
      ? window.PRACTICE_QUESTIONS
      : window.PRACTICE_QUESTIONS.filter((q) => q.topic === state.quizFilter);

    const correctCount = Object.values(state.quizResults).filter((r) => r.isCorrect).length;

    const filterHtml = topics.map((t) => `
      <button class="tab-btn quiz-filter-btn ${state.quizFilter === t ? 'active' : ''}" data-topic="${escapeHtml(t)}">
        ${escapeHtml(t)}
      </button>
    `).join('');

    const cardsHtml = filtered.map((q, index) => {
      const saved = state.quizResults[q.id];
      let interactionHtml = '';

      if (q.type === 'mcq') {
        interactionHtml = `
          <div class="quiz-options">
            ${q.options.map((opt, oIdx) => {
              let cls = 'quiz-option';
              if (saved) {
                if (oIdx === q.correctIndex) cls += ' correct';
                else if (saved.userAnswer === oIdx && !saved.isCorrect) cls += ' wrong';
              }
              return `
                <button class="${cls}" data-qid="${q.id}" data-oidx="${oIdx}" ${saved ? 'disabled' : ''}>
                  <span style="font-family:var(--font-mono); font-weight:700;">${String.fromCharCode(65 + oIdx)})</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
      } else {
        const val = saved ? escapeHtml(saved.userAnswer) : '';
        interactionHtml = `
          <div class="quiz-open-row">
            <input type="text" class="input-field quiz-open-input" id="open-input-${q.id}" value="${val}" placeholder="Введите точный вывод программы..." ${saved ? 'disabled' : ''} />
            <button class="btn btn-primary btn-sm quiz-open-submit" data-qid="${q.id}" ${saved ? 'disabled' : ''}>Проверить</button>
          </div>
        `;
      }

      const feedbackHtml = saved ? `
        <div class="quiz-feedback ${saved.isCorrect ? 'ok' : 'err'}">
          <strong>${saved.isCorrect ? '✓ Верно!' : '✕ Неверно.'}</strong>
          ${!saved.isCorrect && q.type === 'open' ? `<div>Правильный ответ: <code>${escapeHtml(q.expectedAnswers[0])}</code></div>` : ''}
          <pre style="margin:6px 0 0; white-space:pre-wrap; font-family:var(--font-sans); font-size:13.5px;">${escapeHtml(q.trace)}</pre>
        </div>
      ` : '';

      return `
        <div class="quiz-card">
          <div class="quiz-meta">
            <span><strong>Задание #${q.id.replace('q', '')}</strong> (${q.type === 'mcq' ? 'Выбор ответа' : 'Открытый ответ'})</span>
            <span class="quiz-topic-tag">${escapeHtml(q.topic)}</span>
          </div>
          <p style="margin:0 0 10px; font-weight:600;">${escapeHtml(q.question)}</p>
          ${renderCodeBlock('Фрагмент кода', q.code)}
          ${interactionHtml}
          ${feedbackHtml}
        </div>
      `;
    }).join('');

    return `
      <div class="page-header">
        <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="page-kicker">Экзаменационный тренажёр</span>
            <h1>Тесты ГЭЦ (DİM) — ${window.PRACTICE_QUESTIONS.length} заданий</h1>
            <p>Решено верно: <strong>${correctCount} из ${window.PRACTICE_QUESTIONS.length}</strong>. Вы можете запустить любой код в редакторе.</p>
          </div>
          <button class="btn btn-outline btn-sm" id="reset-quiz-btn">Сбросить ответы</button>
        </div>
      </div>
      <div class="tabs">${filterHtml}</div>
      ${cardsHtml}
    `;
  }

  // 4. Ситуационные задачи ГЭЦ
  function renderSituations() {
    const cardsHtml = window.SITUATION_TASKS.map((sit) => {
      const isSolved = state.solvedSituations.includes(sit.id);
      const subsHtml = sit.subquestions.map((sq) => `
        <div style="margin-bottom:8px;">
          <strong>${escapeHtml(sq.label)}</strong>
          <span>${escapeHtml(sq.prompt)}</span>
        </div>
      `).join('');

      return `
        <div class="card">
          <div class="card-header">
            <div>
              <span class="page-kicker" style="margin-bottom:6px;">Ситуация #${sit.number}</span>
              <h2 class="card-title">${escapeHtml(sit.title)}</h2>
            </div>
            <span style="font-size:12.5px; font-weight:700; color:${isSolved ? 'var(--success-text)' : 'var(--text-muted)'};">
              ${isSolved ? '✓ Решено' : 'Ожидает решения'}
            </span>
          </div>

          <div class="callout" style="margin-top:0;">
            <strong>Условие задачи:</strong>
            ${escapeHtml(sit.context)}
          </div>

          <div style="font-size:14px; margin:12px 0;">
            ${subsHtml}
          </div>

          <div class="situation-editor-box">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
              <strong style="font-size:13.5px;">💻 Редактор решения (Часть В)</strong>
              <span style="font-size:12px; color:var(--text-muted);">Ожидаемый вывод: <code>${escapeHtml(sit.expectedOutput.replace(/\n/g, ' | '))}</code></span>
            </div>
            <textarea class="code-textarea sit-code-input" id="sit-code-${sit.id}" style="min-height:140px;" spellcheck="false">${escapeHtml(sit.starterCode)}</textarea>
            <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
              <button class="btn btn-success btn-sm sit-run-check-btn" data-sit="${sit.id}">▶ Запустить и проверить</button>
              <button class="btn btn-outline btn-sm sit-toggle-sol-btn" data-sit="${sit.id}">Посмотреть пошаговое решение</button>
            </div>
            <pre class="console-output hidden" id="sit-output-${sit.id}" style="margin-top:10px; border-radius:8px; max-height:160px;"></pre>
            <div class="quiz-feedback ok hidden" id="sit-sol-${sit.id}" style="margin-top:10px;">
              <strong>Пошаговое решение:</strong>
              <pre style="margin:6px 0 0; white-space:pre-wrap; font-family:var(--font-mono); font-size:13px;">${escapeHtml(sit.solutionSteps)}</pre>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="page-header">
        <span class="page-kicker">Письменная часть экзамена ГЭЦ</span>
        <h1>Ситуационные задачи (5 сценариев)</h1>
        <p>Каждая задача состоит из 3 взаимосвязанных вопросов: анализ алгоритма, заполнение пропусков и написание функции <code>def</code>.</p>
      </div>
      ${cardsHtml}
    `;
  }

  // 5. Шпаргалка
  function renderCheatsheet() {
    const categories = ['Все', 'Строки', 'Списки', 'Функции', 'Операторы и Escape'];
    const query = state.cheatSearch.trim().toLowerCase();

    const filtered = window.CHEATSHEET_ITEMS.filter((item) => {
      const matchCat = state.cheatFilter === 'Все' || item.category === state.cheatFilter;
      const matchSearch = !query ||
        item.syntax.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.example.toLowerCase().includes(query);
      return matchCat && matchSearch;
    });

    const tabsHtml = categories.map((cat) => `
      <button class="tab-btn cheat-filter-btn ${state.cheatFilter === cat ? 'active' : ''}" data-cat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `).join('');

    const rowsHtml = filtered.map((item) => `
      <tr>
        <td><span class="quiz-topic-tag">${escapeHtml(item.category)}</span></td>
        <td><code>${escapeHtml(item.syntax)}</code></td>
        <td>${escapeHtml(item.desc)}</td>
        <td><code>${escapeHtml(item.example)}</code></td>
      </tr>
    `).join('');

    return `
      <div class="page-header">
        <span class="page-kicker">Быстрое повторение перед экзаменом</span>
        <h1>Шпаргалка по Python (ГЭЦ)</h1>
        <p>Методы строк и списков, встроенные функции, операторы и управляющие последовательности (<code>\\n</code>, <code>\\t</code>).</p>
      </div>
      <input type="search" id="cheat-search-input" class="search-bar" value="${escapeHtml(state.cheatSearch)}" placeholder="Поиск по методу, функции или описанию (например: split, sorted, \\n)..." />
      <div class="tabs">${tabsHtml}</div>
      <div class="card" style="padding:0; overflow:hidden;">
        <div class="table-wrap" style="margin:0; border:none;">
          <table>
            <thead>
              <tr>
                <th>Раздел</th>
                <th>Синтаксис</th>
                <th>Описание</th>
                <th>Пример</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="4" style="text-align:center; padding:24px; color:var(--text-muted);">Ничего не найдено по вашему запросу.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // 6. Полноэкранная песочница
  function renderFullPlayground() {
    const sampleCode = `# Песочница Python 3 (ГЭЦ / DİM)
# Напишите свой код и нажмите «Выполнить»

def nod(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print("НОД(48, 18) =", nod(48, 18))`;

    return `
      <div class="page-header">
        <span class="page-kicker">Свободная практика</span>
        <h1>Песочница Python 3</h1>
        <p>Пишите и тестируйте собственные программы прямо в браузере.</p>
      </div>
      <div class="card">
        <div class="editor-toolbar" style="margin-bottom:10px;">
          <button id="full-pg-run" class="btn btn-success btn-sm">▶ Выполнить код</button>
          <span class="exec-time" id="full-pg-time"></span>
        </div>
        <textarea id="full-pg-code" class="code-textarea" style="min-height:240px;" spellcheck="false">${escapeHtml(sampleCode)}</textarea>
        <div class="stdin-wrap" style="margin-top:10px;">
          <div class="stdin-header"><label for="full-pg-stdin">Входные данные для <code>input()</code>:</label></div>
          <textarea id="full-pg-stdin" class="stdin-textarea" rows="2" spellcheck="false" placeholder="Каждое значение с новой строки..."></textarea>
        </div>
        <div class="console-wrap" style="margin-top:12px;">
          <div class="console-header"><span>Консоль вывода</span><span>stdout / ошибки</span></div>
          <pre id="full-pg-output" class="console-output">Нажмите «Выполнить код»...</pre>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Привязка динамических обработчиков после рендера
  // --------------------------------------------------------------------------
  function bindDynamicEvents() {
    document.querySelectorAll('.nav-jump-btn').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-target')));
    });

    document.querySelectorAll('.run-in-editor-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = decodeURIComponent(btn.getAttribute('data-code'));
        const stdin = decodeURIComponent(btn.getAttribute('data-stdin') || '');
        openPlaygroundWithCode(code, stdin);
      });
    });

    const toggleModBtn = document.querySelector('.toggle-module-done-btn');
    if (toggleModBtn) {
      toggleModBtn.addEventListener('click', () => {
        const id = toggleModBtn.getAttribute('data-mod');
        if (state.completedModules.includes(id)) {
          state.completedModules = state.completedModules.filter((x) => x !== id);
        } else {
          state.completedModules.push(id);
        }
        saveState();
        updateProgressUI();
        renderCurrentView();
      });
    }

    // Трассировка в Модуле 4
    document.querySelectorAll('.trace-next-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const alg = btn.getAttribute('data-alg');
        const max = Number(btn.getAttribute('data-max'));
        const cur = traceSteps[alg] ?? 0;
        traceSteps[alg] = (cur + 1) % max;
        renderCurrentView();
      });
    });

    document.querySelectorAll('.trace-prev-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const alg = btn.getAttribute('data-alg');
        const max = Number(btn.getAttribute('data-max'));
        const cur = traceSteps[alg] ?? 0;
        traceSteps[alg] = (cur - 1 + max) % max;
        renderCurrentView();
      });
    });

    // Фильтры тестов
    document.querySelectorAll('.quiz-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizFilter = btn.getAttribute('data-topic');
        saveState();
        renderCurrentView();
      });
    });

    // MCQ ответы
    document.querySelectorAll('.quiz-option[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-qid');
        const oIdx = Number(btn.getAttribute('data-oidx'));
        const q = window.PRACTICE_QUESTIONS.find((item) => item.id === qid);
        if (!q || state.quizResults[qid]) return;
        state.quizResults[qid] = {
          isCorrect: oIdx === q.correctIndex,
          userAnswer: oIdx
        };
        saveState();
        updateProgressUI();
        renderCurrentView();
      });
    });

    // Open-ended ответы
    document.querySelectorAll('.quiz-open-submit[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-qid');
        const q = window.PRACTICE_QUESTIONS.find((item) => item.id === qid);
        const input = document.getElementById(`open-input-${qid}`);
        if (!q || !input || state.quizResults[qid]) return;
        const val = input.value.trim();
        if (!val) return;
        const isCorrect = q.expectedAnswers.some((ans) => ans.trim() === val);
        state.quizResults[qid] = { isCorrect, userAnswer: val };
        saveState();
        updateProgressUI();
        renderCurrentView();
      });
    });

    const resetQuizBtn = document.getElementById('reset-quiz-btn');
    if (resetQuizBtn) {
      resetQuizBtn.addEventListener('click', () => {
        state.quizResults = {};
        saveState();
        updateProgressUI();
        renderCurrentView();
      });
    }

    // Ситуационные задачи
    document.querySelectorAll('.sit-run-check-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sitId = btn.getAttribute('data-sit');
        const sit = window.SITUATION_TASKS.find((s) => s.id === sitId);
        const code = document.getElementById(`sit-code-${sitId}`).value;
        const outEl = document.getElementById(`sit-output-${sitId}`);
        outEl.classList.remove('hidden', 'has-error');
        outEl.textContent = 'Проверка...';

        const res = await window.PythonRunner.run(code, sit.stdin || '');
        if (!res.ok) {
          outEl.classList.add('has-error');
          outEl.textContent = res.error;
          return;
        }

        const actual = res.output.trim().replace(/\r\n/g, '\n');
        const expected = sit.expectedOutput.trim().replace(/\r\n/g, '\n');
        if (actual === expected) {
          outEl.textContent = `✓ Тест пройден успешно!\nВывод:\n${actual}`;
          if (!state.solvedSituations.includes(sitId)) {
            state.solvedSituations.push(sitId);
            saveState();
            updateProgressUI();
          }
        } else {
          outEl.classList.add('has-error');
          outEl.textContent = `Вывод не совпал с ожидаемым.\nВаш вывод:\n${actual || '(пусто)'}\n\nОжидалось:\n${expected}`;
        }
      });
    });

    document.querySelectorAll('.sit-toggle-sol-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sitId = btn.getAttribute('data-sit');
        const solEl = document.getElementById(`sit-sol-${sitId}`);
        solEl.classList.toggle('hidden');
      });
    });

    // Шпаргалка
    const cheatSearch = document.getElementById('cheat-search-input');
    if (cheatSearch) {
      cheatSearch.addEventListener('input', (e) => {
        state.cheatSearch = e.target.value;
        const cursorPos = e.target.selectionStart;
        renderCurrentView();
        const el = document.getElementById('cheat-search-input');
        if (el) {
          el.focus();
          el.setSelectionRange(cursorPos, cursorPos);
        }
      });
    }

    document.querySelectorAll('.cheat-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cheatFilter = btn.getAttribute('data-cat');
        renderCurrentView();
      });
    });

    // Полноэкранная песочница
    const fullPgRun = document.getElementById('full-pg-run');
    if (fullPgRun) {
      fullPgRun.addEventListener('click', async () => {
        const code = document.getElementById('full-pg-code').value;
        const stdin = document.getElementById('full-pg-stdin').value;
        const outEl = document.getElementById('full-pg-output');
        const timeEl = document.getElementById('full-pg-time');
        outEl.classList.remove('has-error');
        outEl.textContent = 'Выполнение...';
        const res = await window.PythonRunner.run(code, stdin);
        timeEl.textContent = `${res.timeMs} мс`;
        if (res.ok) {
          outEl.textContent = res.output || '(Программа завершилась без вывода)';
        } else {
          outEl.classList.add('has-error');
          outEl.textContent = (res.output ? res.output + '\n' : '') + res.error;
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // Инициализация
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(state.theme);
    updateProgressUI();

    // Навигация в сайдбаре
    document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-view')));
    });

    document.getElementById('brand-home').addEventListener('click', () => navigateTo('dashboard'));

    // Переключение темы
    document.getElementById('theme-toggle').addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      saveState();
      applyTheme(state.theme);
    });

    // Мобильное меню
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebar-backdrop').classList.toggle('open');
    });
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

    // Drawer песочницы
    document.getElementById('open-playground-btn').addEventListener('click', () => {
      const current = document.getElementById('drawer-code-input').value;
      if (!current.trim()) {
        openPlaygroundWithCode('# Напишите ваш код на Python\nprint("Привет, Баку!")', '');
      } else {
        const drawer = document.getElementById('playground-drawer');
        drawer.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
      }
    });

    document.getElementById('drawer-close-btn').addEventListener('click', () => {
      const drawer = document.getElementById('playground-drawer');
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    });

    document.getElementById('drawer-run-btn').addEventListener('click', runDrawerCode);
    document.getElementById('drawer-reset-btn').addEventListener('click', () => {
      if (drawerOriginalCode) {
        document.getElementById('drawer-code-input').value = drawerOriginalCode;
        document.getElementById('drawer-stdin-input').value = drawerOriginalStdin;
      }
    });
    document.getElementById('drawer-clear-btn').addEventListener('click', () => {
      const outEl = document.getElementById('drawer-console-output');
      outEl.textContent = '';
      outEl.classList.remove('has-error');
    });

    // Восстановить активный экран
    navigateTo(state.currentView || 'dashboard');
  });
})();
