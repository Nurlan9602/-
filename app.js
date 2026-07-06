document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. HIGH-PRECISION 5-MINUTE COUNTDOWN TIMER
  // ==========================================
  const timerDuration = 5 * 60 * 1000; // 5 minutes in ms
  const startTime = Date.now();

  const hrEl = document.getElementById('hr');
  const minEl = document.getElementById('min');
  const secEl = document.getElementById('sec');
  const msEl = document.getElementById('ms');

  function updateTimer() {
    const elapsed = Date.now() - startTime;
    let remaining = timerDuration - elapsed;

    if (remaining <= 0) {
      // Loop the timer back to 5 mins for persistent effect
      remaining = timerDuration - (elapsed % timerDuration);
    }

    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    const milliseconds = Math.floor(remaining % 1000);

    // Format output
    hrEl.textContent = '00';
    minEl.textContent = String(minutes).padStart(2, '0');
    secEl.textContent = String(seconds).padStart(2, '0');
    msEl.textContent = String(milliseconds).padStart(3, '0');

    requestAnimationFrame(updateTimer);
  }

  requestAnimationFrame(updateTimer);

  // ==========================================
  // 2. INTERACTIVE SMART AUDIT CONFIGURATOR
  // ==========================================
  const goalButtons = document.querySelectorAll('#goal-toggles .toggle-btn');
  const budgetButtons = document.querySelectorAll('#budget-toggles .toggle-btn');
  const focusTag = document.getElementById('audit-focus-tag');
  const pointsList = document.getElementById('audit-points');
  const auditSubmitBtn = document.getElementById('audit-submit-btn');

  const auditData = {
    goals: {
      cost: {
        title: "Снижение стоимости заявки (CPL)",
        points: [
          "Поиск скрытых утечек бюджета в текущих кампаниях.",
          "Анализ 5 главных конкурентов и копирование их рабочих креативов.",
          "Расчет окупаемости и план снижения CPL на 30-40% за первую неделю."
        ],
        text: "Снизить цену лида"
      },
      scale: {
        title: "Масштабирование трафика и продаж",
        points: [
          "Поиск новых сегментов аудитории и рекламных каналов.",
          "Разработка стресс-теста для текущей воронки продаж.",
          "План увеличения бюджета в 2-3 раза без пропорционального роста CPL."
        ],
        text: "Масштабировать бюджет"
      },
      new: {
        title: "Запуск рекламы с нуля (Стартап)",
        points: [
          "Быстрый тест гипотез: запуск 15+ креативов за 3 дня.",
          "Проектирование логики конверсионного чат-бота для вашей ниши.",
          "Выстраивание базовой воронки CRM для фиксации первых заявок."
        ],
        text: "Запустить новую нишу"
      }
    },
    budgets: {
      low: "до 300 000 ₸",
      mid: "300 000 – 1 000 000 ₸",
      high: "более 1 000 000 ₸"
    }
  };

  let activeGoal = 'cost';
  let activeBudget = 'low';

  function updateAuditUI() {
    const goalInfo = auditData.goals[activeGoal];
    const budgetInfo = auditData.budgets[activeBudget];

    // Update dynamic text
    focusTag.textContent = goalInfo.title;

    // Update list points
    pointsList.innerHTML = '';
    goalInfo.points.forEach(point => {
      const li = document.createElement('li');
      li.textContent = point;
      pointsList.appendChild(li);
    });

    // Update WhatsApp link with pre-filled message
    const message = `Здравствуйте! Хочу заказать бесплатный умный аудит. %0A%0A🎯 Цель: ${goalInfo.text}%0A💸 Бюджет: ${budgetInfo}`;
    auditSubmitBtn.href = `https://wa.me/placeholder_number?text=${message}`;
  }

  goalButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      goalButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGoal = btn.dataset.value;
      updateAuditUI();
    });
  });

  budgetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      budgetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeBudget = btn.dataset.value;
      updateAuditUI();
    });
  });

  // Run initial configuration
  updateAuditUI();

  // ==========================================
  // 3. SMOOTH ANCHOR SCROLLING
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ==========================================
  // 4. ANIMATION ON SCROLL (REVEAL EFFECTS)
  // ==========================================
  const revealElements = document.querySelectorAll(
    '.problem-card, .adv-item, .stat-card-big, .table-row, .audit-card'
  );

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    observer.observe(el);
  });
});
