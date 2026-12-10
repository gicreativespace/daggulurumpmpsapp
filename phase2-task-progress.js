/* Phase 2: additive task progress layer. Existing learning/game logic remains untouched. */
(function () {
  'use strict';
  if (window.__DMB_PHASE2_PROGRESS__) return;
  window.__DMB_PHASE2_PROGRESS__ = true;

  const params = new URLSearchParams(location.search);
  const classNo = Number(params.get('class')) || (/class3-5/.test(location.pathname) ? 3 : 1);
  const group = classNo >= 3 ? '3-5' : '1-2';
  const storeKey = 'dmb.phase2.progress.v1.' + group + '.' + classNo;
  const dayFromRoute = () => {
    const m = String(location.hash || '').match(/#day\/(\d+)/);
    return m ? 'day-' + m[1] : new Date().toISOString().slice(0, 10);
  };
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storeKey) || '{}') || {}; } catch (_) {}
  saved.days = saved.days || {};
  let frame = 0;

  const t = (te, en) => (window.__DMB_LANG || 'te') === 'te' ? te : en;
  const ensureStyles = () => {
    if (document.getElementById('dmb-phase2-style')) return;
    const style = document.createElement('style');
    style.id = 'dmb-phase2-style';
    style.textContent = `
      #dmb-phase2-progress{margin:12px 0;padding:13px 15px;border:1px solid #cfe5d5;border-radius:16px;background:linear-gradient(135deg,#f5fbf6,#fff);color:#174b35;box-shadow:0 4px 14px #174b350d}
      #dmb-phase2-progress .p2-head{display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:800;font-size:14px}
      #dmb-phase2-progress .p2-count{font-size:12px;font-weight:800;color:#287447;white-space:nowrap}
      #dmb-phase2-progress .p2-track{height:8px;margin:9px 0 6px;border-radius:20px;background:#e3eee6;overflow:hidden}
      #dmb-phase2-progress .p2-fill{height:100%;width:0;background:linear-gradient(90deg,#48a66a,#1b7845);border-radius:20px;transition:width .2s ease}
      #dmb-phase2-progress .p2-foot{font-size:11px;color:#587464;line-height:1.45}
      #dmb-phase2-progress .p2-done{color:#197344}
    `;
    document.head.appendChild(style);
  };

  function render() {
    const app = document.getElementById('app');
    if (!app) return;
    const activities = Array.from(app.querySelectorAll('.games .gbtn[id^="dmb-activity-"]'));
    const journeyFrame = app.querySelector('#journey-frame');
    const routeDay = dayFromRoute();
    const record = saved.days[routeDay] || { tasks: {}, journey: null };
    let total = activities.length;
    let done = activities.filter(el => !!el.querySelector('.dmb-activity-check')).length;

    if (total) {
      record.tasks = record.tasks || {};
      activities.forEach(el => {
        const id = el.id;
        if (el.querySelector('.dmb-activity-check')) record.tasks[id] = true;
      });
      done = activities.filter(el => record.tasks[el.id] || el.querySelector('.dmb-activity-check')).length;
      record.total = total;
      record.done = done;
      record.updatedAt = new Date().toISOString();
      saved.days[routeDay] = record;
      try { localStorage.setItem(storeKey, JSON.stringify(saved)); } catch (_) {}
    } else if (journeyFrame && record.journey) {
      total = Number(record.journey.total) || 0;
      done = Number(record.journey.done) || 0;
    }

    let panel = document.getElementById('dmb-phase2-progress');
    const shouldShow = total > 0;
    if (!shouldShow) {
      if (panel) panel.remove();
      return;
    }
    ensureStyles();
    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'dmb-phase2-progress';
      panel.setAttribute('aria-live', 'polite');
      app.insertBefore(panel, app.firstChild);
    }
    const pct = total ? Math.round(done / total * 100) : 0;
    const complete = total > 0 && done >= total;
    const markup =
      '<div class="p2-head"><span>' + t('ఈ రోజు పనుల పురోగతి', 'Today’s task progress') + '</span>' +
      '<span class="p2-count ' + (complete ? 'p2-done' : '') + '">' + done + ' / ' + total + ' · ' + pct + '%</span></div>' +
      '<div class="p2-track"><div class="p2-fill" style="width:' + pct + '%"></div></div>' +
      '<div class="p2-foot">' + (complete
        ? t('అన్ని పనులు పూర్తయ్యాయి! కావాలంటే ప్రతి ఆటను మళ్లీ అభ్యసించవచ్చు.', 'All tasks completed! You can replay any activity whenever you like.')
        : t('పూర్తయిన పనులకు గుర్తు కనిపిస్తుంది. ఏ ఆటనైనా మళ్లీ తెరిచి అభ్యసించవచ్చు.', 'Completed tasks are marked. Open any activity again to practise it.')) + '</div>';
    if (panel.innerHTML !== markup) panel.innerHTML = markup;
  }

  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; render(); });
  }

  const app = document.getElementById('app');
  if (app) new MutationObserver(schedule).observe(app, { childList: true, subtree: true });
  window.addEventListener('hashchange', schedule);
  window.addEventListener('storage', e => { if (e.key === storeKey) { try { saved = JSON.parse(e.newValue || '{}') || {}; } catch (_) { saved = {}; } saved.days = saved.days || {}; schedule(); } });
  window.addEventListener('message', e => {
    if (!e.data || e.data.type !== 'DMB_JOURNEY_PROGRESS') return;
    const key = dayFromRoute(), record = saved.days[key] || { tasks: {} };
    record.journey = { done: Number(e.data.done) || 0, total: Number(e.data.total) || 0 };
    saved.days[key] = record;
    try { localStorage.setItem(storeKey, JSON.stringify(saved)); } catch (_) {}
    schedule();
  });
  schedule();
})();
