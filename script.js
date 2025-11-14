(function(){
  const KEY = 'theme-preference';
  const root = document.documentElement;
  const toggle = () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem(KEY, next); } catch(e){}
  };
  const apply = (mode) => {
    if(mode === 'dark'){
      root.setAttribute('data-theme','dark');
      setToggleState(true);
    } else {
      root.setAttribute('data-theme','light');
      setToggleState(false);
    }
  };
  const setToggleState = (isDark) => {
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.textContent = isDark ? '☀️' : '🌙';
    });
  };
  const init = () => {
    const saved = (() => { try { return localStorage.getItem(KEY); } catch(e){return null} })();
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const start = saved || (prefersDark ? 'dark' : 'light');
    apply(start);

    document.addEventListener('click', (e) => {
      const t = e.target.closest && e.target.closest('.theme-toggle');
      if(t){ toggle(); }
    });

    // listen to system changes if no saved preference
    if(!saved && window.matchMedia){
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        apply(e.matches ? 'dark' : 'light');
      });
    }
  };
  // init after DOM ready
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
