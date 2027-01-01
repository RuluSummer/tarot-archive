'use strict';
(() => {
 const rail = document.querySelector('.queen-rail');
 const toggle = document.getElementById('queen-motion-toggle');
 if (!rail || !toggle) return;
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 let preference = true;
 try { preference = localStorage.getItem('tarot_ashen_motion') !== 'off'; } catch {}
 function refresh() {
   const enabled = preference && !motion.matches && !document.hidden;
   rail.classList.toggle('motion-paused', !enabled);
   if (!enabled) rail.classList.remove('queen-react');
   toggle.setAttribute('aria-pressed', String(preference && !motion.matches));
   toggle.textContent = motion.matches ? '動き軽減中' : preference ? '演出を停止' : '演出を再生';
   toggle.disabled = motion.matches;
 }
 function react() {
   if (!preference || document.hidden || motion.matches) return;
   rail.classList.remove('queen-react');
   // Restart the bounded visual reaction, without changing the application state.
   void rail.offsetWidth;
   rail.classList.add('queen-react');
 }
 toggle.addEventListener('click', () => {
   preference = !preference;
   try { localStorage.setItem('tarot_ashen_motion', preference ? 'on' : 'off'); } catch {}
   refresh();
 });
 document.addEventListener('visibilitychange', refresh);
 motion.addEventListener('change', refresh);
 const nav = document.querySelector('.sidebar');
 if (nav) {
   const updateSelection = () => nav.querySelectorAll('.nav-btn').forEach(button => {
     if (button.classList.contains('active')) button.setAttribute('aria-current','page');
     else button.removeAttribute('aria-current');
   });
   new MutationObserver(updateSelection).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});
   nav.addEventListener('click',event => { if(event.target.closest('.nav-btn:not(:disabled)')) react(); });
   updateSelection();
 }
 rail.addEventListener('animationend', e => { if(e.animationName === 'queen-react') rail.classList.remove('queen-react'); });
 refresh();
})();
