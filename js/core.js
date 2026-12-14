const L=localStorage;const g=(k,d)=>{try{const v=L.getItem('mr_'+k);return v==null?d:JSON.parse(v)}catch{return d}};
const s=(k,v)=>{try{L.setItem('mr_'+k,JSON.stringify(v))}catch{}};
export const store={get:g,set:s,del:k=>{try{L.removeItem('mr_'+k)}catch{}}};
// Analytics: troque o corpo por posthog.capture(name,props). Nunca enviar localização exata.
export function track(name,props={}){const ev=g('events',[]);ev.push({name,props,t:new Date().toISOString()});s('events',ev.slice(-200));
 if(window.posthog)window.posthog.capture(name,props);console.debug('[track]',name,props)}
export function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2200)}
export function setTheme(t){if(t==='auto'){document.documentElement.removeAttribute('data-theme')}else document.documentElement.dataset.theme=t;s('theme',t);
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--night').trim()||'#101715'}
export const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const ic={
 mapa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',
 explorar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
 atividade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 perfil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>'};
