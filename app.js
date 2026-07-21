
let DATA=[];
const q=document.getElementById('q');
const cat=document.getElementById('cat');
const state=document.getElementById('state');
const grid=document.getElementById('grid');
const count=document.getElementById('count');

function badgeClass(s){
  if(s==='Vigente') return 'ok';
  if(s==='Vencido') return 'bad';
  if(s==='Consulta') return 'info';
  return 'pending';
}
function render(){
  const term=q.value.toLowerCase().trim();
  const items=DATA.filter(x =>
    (!cat.value || x.categoria===cat.value) &&
    (!state.value || x.estado===state.value) &&
    JSON.stringify(x).toLowerCase().includes(term)
  );
  count.textContent=`Registros visibles: ${items.length} de ${DATA.length}`;
  if(!items.length){
    grid.innerHTML='<div class="empty">No se encontraron resultados con los filtros seleccionados.</div>';
    return;
  }
  grid.innerHTML=items.map(x=>`
    <article class="card">
      <span class="badge ${badgeClass(x.estado)}">${x.estado}</span>
      <h2>${x.marca} — ${x.referencia}</h2>
      <div class="meta">
        <b>Categoría</b><span>${x.categoria}</span>
        <b>Certificado</b><span>${x.certificado}</span>
        <b>Organismo</b><span>${x.organismo}</span>
        <b>Fecha</b><span>${x.fecha}</span>
        <b>Vencimiento</b><span>${x.vencimiento}</span>
      </div>
      <div class="docs">
        ${x.docs.map(d=>`<a href="${d[1]}" target="_blank" rel="noopener">${d[0]}</a>`).join('')}
      </div>
      <div class="note">${x.nota}</div>
    </article>
  `).join('');
}
fetch('data.json')
  .then(r=>r.json())
  .then(data=>{
    DATA=data;
    [...new Set(DATA.map(x=>x.categoria))].sort().forEach(v=>cat.add(new Option(v,v)));
    [...new Set(DATA.map(x=>x.estado))].sort().forEach(v=>state.add(new Option(v,v)));
    render();
  })
  .catch(err=>{
    grid.innerHTML='<div class="empty">No fue posible cargar la base documental. Verifica que el portal esté publicado mediante un servidor web.</div>';
    console.error(err);
  });
[q,cat,state].forEach(e=>e.addEventListener('input',render));
