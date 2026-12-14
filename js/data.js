// Dados DEMONSTRATIVOS. Contrato pensado para a API futura:
// region_id, metric_type, level, data_status, updated_at, sample_size, source_label, confidence
export const STATUS={ESTIMADO:'Estimado',OBSERVADO:'Observado',PREVISTO:'Previsto'};
export const REGIOES=[
 {id:'paulista',nome:'Paulista • Bela Vista',lat:-23.5614,lng:-46.6559,level:'alto',sample:42,conf:.7,status:'ESTIMADO'},
 {id:'pinheiros',nome:'Pinheiros',lat:-23.5667,lng:-46.6925,level:'alto',sample:36,conf:.65,status:'ESTIMADO'},
 {id:'itaim',nome:'Itaim Bibi',lat:-23.5846,lng:-46.6791,level:'medio',sample:28,conf:.6,status:'ESTIMADO'},
 {id:'moema',nome:'Moema',lat:-23.6021,lng:-46.6663,level:'medio',sample:19,conf:.5,status:'PREVISTO'},
 {id:'se',nome:'Sé • Centro',lat:-23.5505,lng:-46.6333,level:'medio',sample:24,conf:.55,status:'ESTIMADO'},
 {id:'tatuape',nome:'Tatuapé',lat:-23.5403,lng:-46.5766,level:'baixo',sample:12,conf:.4,status:'ESTIMADO'},
 {id:'vilamada',nome:'Vila Madalena',lat:-23.5547,lng:-46.6911,level:'alto',sample:31,conf:.6,status:'ESTIMADO'},
 {id:'santana',nome:'Santana',lat:-23.5008,lng:-46.6258,level:'baixo',sample:3,conf:.2,status:'ESTIMADO'}
];
export const LOJAS=[
 ['Burger do Zé','paulista','Hamburgueria'],['Pizza Nova','paulista','Pizzaria'],['Sushi Kaze','pinheiros','Japonês'],
 ['Açaí Mania','vilamada','Açaí'],['Padaria Central','se','Padaria'],['Marmita Express','itaim','Marmitaria'],
 ['Doce Vida','moema','Confeitaria'],['Lanche 24h','tatuape','Lanchonete'],['Farmácia Vida','pinheiros','Farmácia'],['Mercado Bairro','santana','Mercado']
].map((x,i)=>({id:'l'+i,nome:x[0],regiao:x[1],tipo:x[2],lat:0,lng:0}));
export const HORAS=[2,1,1,1,2,3,4,5,4,3,4,6,9,8,5,4,5,6,9,10,8,6,4,3]; // índice 0–10 por hora (demonstrativo)
export const LEVEL={alto:'Potencial alto',medio:'Potencial médio',baixo:'Potencial baixo'};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// Camada de dados atrás de uma interface: trocar por fetch() real depois.
export async function getRegioes({falha=false}={}){await wait(450);if(falha)throw new Error('SRV-503');
 return REGIOES.map(r=>({region_id:r.id,nome:r.nome,lat:r.lat,lng:r.lng,metric_type:'potencial',level:r.level,data_status:r.status,
 sample_size:r.sample,confidence:r.conf,source_label:'Dados demonstrativos',updated_at:null}));}
export const insuficiente=r=>r.sample_size<5;
export function dist(a,b){const k=111,dx=(a.lng-b.lng)*k*Math.cos(a.lat*Math.PI/180),dy=(a.lat-b.lat)*k;return Math.hypot(dx,dy)}
