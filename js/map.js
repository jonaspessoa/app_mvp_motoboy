// Mapa: Leaflet (CDN) quando disponível; fallback SVG sem dependências (também serve de estado degradado).
const COR={alto:'#00C781',medio:'#F5B942',baixo:'#F05B62'};
export async function drawMap(el,rs,pos){ if(!el)return;
  if(window.L){const m=L.map(el,{zoomControl:true,attributionControl:true}).setView(pos?[pos.lat,pos.lng]:[-23.56,-46.66],12);
    const dark=getComputedStyle(document.documentElement).getPropertyValue('--night').trim().startsWith('#1');
    L.tileLayer(`https://{s}.basemaps.cartocdn.com/${dark?'dark_all':'light_all'}/{z}/{x}/{y}{r}.png`,{attribution:'© OpenStreetMap, © CARTO',maxZoom:18}).addTo(m);
    rs.forEach(r=>L.circleMarker([r.lat,r.lng],{radius:11,color:COR[r.level],fillColor:COR[r.level],fillOpacity:.55,weight:2}).addTo(m).bindTooltip(`${r.nome} • ${{alto:'alto',medio:'médio',baixo:'baixo'}[r.level]} (estimado)`).on('click',()=>location.hash='#/regiao/'+r.region_id));
    if(pos)L.circleMarker([pos.lat,pos.lng],{radius:6,color:'#fff',fillColor:'#2563EB',fillOpacity:1}).addTo(m);return}
  const la=rs.map(r=>r.lat),ln=rs.map(r=>r.lng),[a,b,c,d]=[Math.min(...la),Math.max(...la),Math.min(...ln),Math.max(...ln)];
  el.innerHTML=`<svg viewBox="0 0 300 300" style="width:100%;height:100%">${rs.map(r=>{const x=20+(r.lng-c)/(d-c||1)*260,y=20+(b-r.lat)/(b-a||1)*260;return `<a href="#/regiao/${r.region_id}"><circle cx="${x}" cy="${y}" r="14" fill="${COR[r.level]}" fill-opacity=".5" stroke="${COR[r.level]}" stroke-width="2"/><text x="${x}" y="${y+28}" font-size="10" text-anchor="middle" fill="currentColor">${r.nome.split(' ')[0]}</text></a>`}).join('')}</svg>`;
}
