/* Digital Mana Badi — shared horizontal school social ribbon. */
(function () {
  'use strict';
    var items = [
    {
      name: 'WhatsApp',
      href: 'https://wa.me/919666766688',
      label: 'WhatsApp',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#25D366" d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.64a11.9 11.9 0 0 0 5.8 1.48h.01C18.66 23.84 24 18.5 24 11.92c0-3.18-1.24-6.17-3.48-8.44ZM12.08 21.8a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.84 9.84 0 1 1 8.36 4.61Zm5.4-7.37c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>'
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com/@srinivasarajuvegesna-i1k?si=tZVzZlPjnANCrjFt',
      label: 'YouTube',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF0033" d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.4.51A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.51 9.4.51 9.4.51s7.55 0 9.4-.51a3 3 0 0 0 2.1-2.12A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.55 15.58V8.42L15.82 12l-6.27 3.58Z"/></svg>'
    },
    {
      name: 'Website',
      href: 'https://daggulurumppschoolno1.pages.dev/',
      label: 'పాఠశాల వెబ్‌సైట్',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.25" fill="none" stroke="#2876C7" stroke-width="1.8"/><path d="M2.9 12h18.2M12 2.75c2.35 2.5 3.5 5.58 3.5 9.25S14.35 18.75 12 21.25C9.65 18.75 8.5 15.67 8.5 12S9.65 5.25 12 2.75Z" fill="none" stroke="#2876C7" stroke-width="1.5"/></svg>'
    },
    {
      name: 'Instagram',
      href: '',
      label: 'Instagram — లింక్ త్వరలో',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="dmb-ig-gradient" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FFB13D"/><stop offset=".48" stop-color="#E1306C"/><stop offset="1" stop-color="#833AB4"/></linearGradient></defs><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="6" fill="none" stroke="url(#dmb-ig-gradient)" stroke-width="2.2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="url(#dmb-ig-gradient)" stroke-width="2"/><circle cx="18" cy="6.3" r="1.35" fill="#E1306C"/></svg>'
    },
    {
      name: 'Facebook',
      href: '',
      label: 'Facebook — లింక్ త్వరలో',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877F2" d="M13.6 22v-9.1h3.06l.46-3.55H13.6V7.08c0-1.03.29-1.73 1.76-1.73h1.88V2.17c-.33-.04-1.48-.14-2.82-.14-2.79 0-4.7 1.7-4.7 4.82v2.5H6.56v3.55h3.16V22h3.88Z"/></svg>'
    }
  ];
  var ribbonMounted = false;
  function mountRibbon() {
    if (ribbonMounted) return;
    ribbonMounted = true;
    var style = document.createElement('style');
    style.id = 'dmb-social-ribbon-style';
    style.textContent = [
      '.dmb-social-ribbon-card{width:100%;margin:10px 0 12px;padding:10px 12px;background:rgba(255,255,255,.97);border:1px solid #dce9dc;border-radius:16px;box-shadow:0 3px 12px rgba(31,78,43,.08)}',
      '.dmb-social-ribbon-heading{margin:0 0 8px;text-align:center;color:#245b37;font:800 13px/1.4 "Noto Sans Telugu","Nunito",sans-serif}',
      '.dmb-social-ribbon{display:flex;flex-direction:row;align-items:center;justify-content:space-around;gap:8px;width:100%;margin:0;padding:0;list-style:none}',
      '.dmb-social-ribbon .dmb-social-item{width:38px;height:38px;flex:0 1 38px;display:flex;align-items:center;justify-content:center;border:1px solid #edf2ed;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgba(25,55,31,.06);text-decoration:none;transition:transform .16s ease,box-shadow .16s ease}',
      '.dmb-social-ribbon .dmb-social-item:focus-visible{outline:3px solid #8fc99a;outline-offset:2px}',
      '.dmb-social-ribbon .dmb-social-item:active{transform:scale(.94)}',
      '.dmb-social-ribbon .dmb-social-item svg{width:22px;height:22px;display:block}',
      '.dmb-social-ribbon .dmb-social-item[aria-disabled="true"]{cursor:default;opacity:.78}',
      '@media(hover:hover){.dmb-social-ribbon a:hover{transform:translateY(-2px);box-shadow:0 3px 9px rgba(25,55,31,.12)}}',
      '@media(max-width:380px){.dmb-social-ribbon-card{padding:8px 9px}.dmb-social-ribbon{gap:5px}.dmb-social-ribbon .dmb-social-item{width:34px;height:34px;flex-basis:34px;border-radius:10px}.dmb-social-ribbon .dmb-social-item svg{width:20px;height:20px}}',
      '@media(prefers-reduced-motion:reduce){.dmb-social-ribbon .dmb-social-item{transition:none}}'
    ].join('');
    if (!document.getElementById(style.id)) document.head.appendChild(style);
    function renderInto(host) {
      if (!host || host.querySelector('.dmb-social-ribbon-card')) return;
      var card = document.createElement('div');
      card.className = 'dmb-social-ribbon-card';
      var heading = document.createElement('div');
      heading.className = 'dmb-social-ribbon-heading';
      heading.textContent = 'మన స్కూల్‌తో అనుసంధానం అవ్వండి';
      var ribbon = document.createElement('nav');
      ribbon.className = 'dmb-social-ribbon';
      ribbon.setAttribute('aria-label', 'పాఠశాల సామాజిక మాధ్యమాలు');
      items.forEach(function (item) {
        var node = document.createElement(item.href ? 'a' : 'span');
        node.className = 'dmb-social-item';
        node.setAttribute('aria-label', item.label);
        node.setAttribute('title', item.label);
        if (item.href) {
          node.href = item.href;
          node.target = '_blank';
          node.rel = 'noopener noreferrer';
        } else {
          node.setAttribute('aria-disabled', 'true');
          node.setAttribute('tabindex', '-1');
        }
        node.innerHTML = item.svg;
        ribbon.appendChild(node);
      });
      card.appendChild(heading);
      card.appendChild(ribbon);
      host.appendChild(card);
    }
    function renderHosts() {
      renderInto(document.getElementById('dmb-social-ribbon-home'));
      renderInto(document.getElementById('dmb-social-ribbon-profile'));
    }
    renderHosts();
    if (document.body && window.MutationObserver) {
      var observer = new MutationObserver(renderHosts);
      observer.observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('pageshow', renderHosts);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) renderHosts();
    });
    renderHosts();
  }
  function start() {
    var path = location.pathname;
    /* GitHub Pages project sites open at /repository-name/, not only /index.html. */
    var isHomePage = path === '/' || path.endsWith('/') || path.endsWith('/index.html');
    var splash = document.getElementById('wel');
    if (isHomePage && splash && !splash.classList.contains('off')) {
      var splashObserver = new MutationObserver(function () {
        if (splash.classList.contains('off')) {
          splashObserver.disconnect();
          mountRibbon();
        }
      });
      splashObserver.observe(splash, { attributes: true, attributeFilter: ['class'] });
      return;
    }
    mountRibbon();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
