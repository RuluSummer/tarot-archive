'use strict';
(() => {
 const rail = document.querySelector('.queen-rail');
 if (window.SCENE_DATA) document.querySelectorAll('img[data-img]').forEach(img => { const d = SCENE_DATA[img.dataset.img]; if (d) img.src = d; });
 const toggle = document.getElementById('queen-motion-toggle');
 const nav = document.querySelector('.sidebar');
 const main = document.getElementById('main');
 if (!rail || !toggle || !nav || !main) return;
 const scenes = new Map([...rail.querySelectorAll('[data-scene]')].map(el => [el.dataset.scene, el]));
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 let preference = true, current = 'dashboard', cleanupTimer;
 try { preference = localStorage.getItem('tarot_ashen_motion') !== 'off'; } catch {}
 const enabled = () => preference && !motion.matches && !document.hidden;
 function clearTransitions() {
   clearTimeout(cleanupTimer);
   for (const scene of scenes.values()) scene.classList.remove('is-arriving','is-leaving');
 }
 function setScene(next, replay = false) {
   if (!scenes.has(next)) next = 'dashboard';
   if (next === current && !replay) return;
   const previous = scenes.get(current), incoming = scenes.get(next);
   clearTransitions();
   for (const [key, scene] of scenes) {
     scene.classList.toggle('is-active', key === next);
     scene.setAttribute('aria-hidden', String(key !== next));
   }
   if (enabled()) {
     if (previous !== incoming) previous.classList.add('is-leaving');
     void incoming.offsetWidth;
     incoming.classList.add('is-arriving');
     cleanupTimer = setTimeout(clearTransitions, 800);
   }
   current = next;
 }
 function refresh() {
   rail.classList.toggle('motion-paused', !enabled());
   if (!enabled()) clearTransitions();
   toggle.setAttribute('aria-pressed', String(preference && !motion.matches));
   toggle.textContent = motion.matches ? '動き軽減中' : preference ? '演出を停止' : '演出を再生';
   toggle.disabled = motion.matches;
 }
 function sync(replay = false) {
   let next = 'dashboard';
   for (const button of nav.querySelectorAll('.nav-btn')) {
     const active = button.classList.contains('active');
     if (active) {
       button.setAttribute('aria-current','page');
       if (!nav.hidden && !button.disabled) next = button.dataset.view;
     } else button.removeAttribute('aria-current');
   }
   if (!nav.hidden && document.getElementById('reading-form')) next = 'readings';
   setScene(next, replay === true);
 }
 toggle.addEventListener('click', () => {
   preference = !preference;
   try { localStorage.setItem('tarot_ashen_motion', preference ? 'on' : 'off'); } catch {}
   refresh();
 });
 document.addEventListener('visibilitychange', refresh);
 motion.addEventListener('change', refresh);
 const observer = new MutationObserver(() => sync());
 observer.observe(nav, {subtree:true,attributes:true,attributeFilter:['class','hidden','disabled']});
 observer.observe(main, {childList:true});
 nav.addEventListener('click', event => {
   if (event.target.closest('.nav-btn:not(:disabled)')) {
     sync(true);
     // On phones the character is above the content rather than in a sticky rail.
     if (window.innerWidth <= 800) window.scrollTo(0,0);
   }
 });
 refresh();
 sync();
})();
