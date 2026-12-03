  /* ---------------- i18n ---------------- */
  function applyLang(lang){
    document.documentElement.lang = lang;
    document.body.setAttribute('data-lang', lang);
    document.querySelectorAll('.t').forEach(function(el){
      var val = el.getAttribute('data-' + lang);
      if(val !== null) el.innerHTML = val;
    });
    document.querySelectorAll('[data-es-placeholder]').forEach(function(el){
      var val = el.getAttribute('data-' + lang + '-placeholder');
      if(val !== null) el.setAttribute('placeholder', val);
    });
    var esBtn = document.getElementById('langEs');
    var enBtn = document.getElementById('langEn');
    if(esBtn && enBtn){
      esBtn.classList.toggle('active', lang === 'es');
      enBtn.classList.toggle('active', lang === 'en');
    }
    var gateLang = document.getElementById('gate-lang');
    if(gateLang) gateLang.textContent = lang === 'es' ? 'EN' : 'ES';
    if(window.__termWelcome) window.__termWelcome();
    if(window.__gateRerender) window.__gateRerender();
    if(window.__footerRetype) window.__footerRetype();
    if(window.__updateThemeToggleLabel) window.__updateThemeToggleLabel();
  }
  window.__setLang = applyLang;

  /* ---------------- language auto-detect (saved choice, timezone, browser) ---------------- */
  var ES_TZ_HINTS = ['America/Argentina','America/Mexico_City','America/Bogota','America/Lima','America/Santiago','America/Caracas','America/Montevideo','America/Asuncion','America/La_Paz','America/Guayaquil','Europe/Madrid'];

  function detectInitialLang(){
    try{
      var stored = localStorage.getItem('luq_lang');
      if(stored === 'es' || stored === 'en') return stored;
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if(ES_TZ_HINTS.some(function(h){ return tz.indexOf(h) === 0; })) return 'es';
      var nav = (navigator.language || navigator.userLanguage || '').toLowerCase();
      if(nav.indexOf('es') === 0) return 'es';
      if(nav) return 'en';
    } catch(e){}
    return 'es';
  }

  applyLang(detectInitialLang());

  document.getElementById('langEs').addEventListener('click', function(){ applyLang('es'); localStorage.setItem('luq_lang','es'); });
  document.getElementById('langEn').addEventListener('click', function(){ applyLang('en'); localStorage.setItem('luq_lang','en'); });
  document.getElementById('gate-lang').addEventListener('click', function(){
    var next = document.body.getAttribute('data-lang') === 'es' ? 'en' : 'es';
    applyLang(next); localStorage.setItem('luq_lang', next);
  });

