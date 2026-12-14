import {store,track,toast,setTheme} from './core.js';
import {routes,after,loading,state,reset} from './views.js';
const app=document.getElementById('app');
const PUBLIC=['splash','onboarding','login','cadastro'];
const FLOW=['permissao','gps'];
setTheme(store.get('theme','auto'));
async function render(){
  let [name,...args]=(location.hash.replace(/^#\//,'')||'').split('/');name=name||'splash';
  if(!routes[name])name='splash';
  const user=store.get('user');
  if(!user&&!PUBLIC.includes(name)){location.hash='#/login';return}
  if(user&&['splash','login','cadastro'].includes(name)){location.hash=store.get('perm')?'#/mapa':'#/permissao';return}
  if(!navigator.onLine&&!state.regioes&&!PUBLIC.includes(name)&&!FLOW.includes(name)){app.innerHTML=offline();return}
  const slow=['explorar','mapa','regiao'].includes(name)&&!state.regioes;
  if(slow&&name==='explorar')app.innerHTML=loading();
  try{app.innerHTML=await routes[name](args);}catch(e){console.error(e);track('erro_servico',{rota:name});app.innerHTML=routes.erro();}
  track('tela_vista',{tela:name});window.scrollTo(0,0);after[name]?.();app.querySelector('h1')?.setAttribute('tabindex','-1');
}
const offline=()=>`<main class="view"><div class="banner" role="status"><b>Sem conexão</b>Você está vendo dados salvos no aparelho.</div><div class="hero"><div class="badge warn">⌁</div><h1 class="t">Você está offline</h1><p class="sub">Ainda não temos dados salvos neste aparelho. Conecte-se para continuar.</p></div><div class="cta"><button class="btn" data-act="retry">Tentar de novo</button></div></main>`;
function gps(){ if(!navigator.geolocation){location.hash='#/gps';return}
  navigator.geolocation.getCurrentPosition(p=>{state.pos={lat:p.coords.latitude,lng:p.coords.longitude};store.set('perm',true);track('localizacao_permitida');location.hash='#/mapa'},
  ()=>{track('localizacao_negada');location.hash='#/gps'},{enableHighAccuracy:true,timeout:10000}) }
const val={email:v=>/^\S+@\S+\.\S+$/.test(v)||'E-mail inválido',senha:v=>v.length>=6||'Mínimo de 6 caracteres',nome:v=>v.trim().length>=2||'Informe seu nome'};
app.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const d=Object.fromEntries(new FormData(f));let ok=true;
  f.querySelectorAll('[data-e]').forEach(s=>{const k=s.dataset.e,r=val[k](d[k]||'');s.textContent=r===true?'':r;if(r!==true)ok=false});if(!ok)return;
  if(f.dataset.form==='login'){const u=store.get('account');if(!u){toast('Nenhuma conta neste aparelho. Crie uma conta ou use o acesso demo.');return}
    if(u.email.toLowerCase()!==d.email.trim().toLowerCase()){toast('E-mail não encontrado neste aparelho.');return}
    if(u.senha!==d.senha){toast('Senha incorreta.');return}store.set('user',{nome:u.nome,email:u.email});track('login')}
  else{store.set('account',d);store.set('user',{nome:d.nome,email:d.email});track('cadastro_concluido')}
  location.hash='#/permissao'});
app.addEventListener('click',e=>{const t=e.target.closest('[data-go],[data-act],[data-filtro],[data-theme],[data-track]');if(!t)return;
  if(t.dataset.go)location.hash=t.dataset.go;
  if(t.dataset.filtro){store.set('filtro',t.dataset.filtro);render()}
  if(t.dataset.theme){setTheme(t.dataset.theme);render()}
  const a=t.dataset.act;if(!a)return;
  if(a==='demo'){store.set('account',{nome:'Motoboy Demo',email:'demo@motoradar.app',senha:'demo123'});store.set('user',{nome:'Motoboy Demo',email:'demo@motoradar.app'});track('login_demo');location.hash='#/permissao'}
  if(a==='gps')gps();
  if(a==='semgps'){store.set('perm',true);location.hash='#/mapa'}
  if(a==='ajustes')toast('Abra os ajustes do navegador e permita a localização para este site.');
  if(a==='retry'){reset();render()}
  if(a==='support')toast('Suporte: em breve.');
  if(a==='fav'){const f=store.get('fav',[]),i=f.indexOf(t.dataset.id);i<0?f.push(t.dataset.id):f.splice(i,1);store.set('fav',f);render()}
  if(a==='feedback'){const m=prompt('Como podemos melhorar o Moto Radar?');if(m){const fb=store.get('feedback',[]);fb.push({m,t:Date.now()});store.set('feedback',fb);track('feedback_enviado');toast('Obrigado pelo feedback!')}}
  if(a==='sair'){store.del('user');track('logout');location.hash='#/splash'}});
app.addEventListener('input',e=>{if(e.target.id==='q'){store.set('q',e.target.value);clearTimeout(main.t);main.t=setTimeout(async()=>{const p=e.target.selectionStart;await render();const q=document.getElementById('q');q?.focus();q?.setSelectionRange(p,p)},200)}});
const main={};
addEventListener('hashchange',render);
addEventListener('offline',()=>{track('offline');render()});addEventListener('online',()=>{toast('Conexão restabelecida');render()});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('/sw.js').catch(()=>{});
render();
