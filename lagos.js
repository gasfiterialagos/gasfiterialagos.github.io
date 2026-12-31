'use strict';
const $ = s => document.querySelector(s);
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const chat = msg => 'https://wa.me/56993992990?text='+encodeURIComponent(msg);
const diagnosis = 'Si apruebas el trabajo, se descuenta el valor de la visita del total.';
const services = [
  {id:'calefones', title:'Calefones', audience:['hogar','negocio'],
   description:'Servicio a domicilio para calefones de tiro natural y forzado.',
   rates:[
     ['Visita y diagnóstico','$20.000'],
     ['Mantención correctiva y reparación','$40.000'],
     ['Mantención profunda','$70.000',{
       items:[['Mano de obra','$50.000'],['Kit de repuestos','$20.000']],
       note:'Kit incluido según compatibilidad del modelo.'
     }],
     ['Cambio de calefón','Desde $65.000',{
       note:'Mano de obra en el mismo lugar, con conexiones y ducto compatibles. Las modificaciones de cañerías de gas o agua, soldaduras, ajustes del ducto y materiales se cotizan aparte.'
     }],
     ['Instalación · mano de obra','Desde $100.000'],
     ['Conversión compatible · mano de obra','$50.000']
   ],
   note:diagnosis+' Cualquier extra requiere tu aprobación. Garantía escrita de 3 meses en la mano de obra.'},
  {id:'griferia',title:'Gasfitería',audience:['hogar','negocio'],
   description:'¿Gotea una llave o hay agua bajo el lavaplatos? Reviso filtraciones y cambio monomandos, grifería y flexibles.',
   rates:[['Revisión del caso por foto','A cotizar']],
   note:'Envíame por WhatsApp una foto de la llave o de la conexión y otra del lugar completo. Así podemos identificar el repuesto y estimar el trabajo.'},
  {id:'cocinas',title:'Cocinas a gas',audience:['hogar'],
   description:'Revisión y mantención de cocinas domésticas a gas. Limpieza de quemadores con encendido irregular o poca llama.',
   rates:[['Visita y diagnóstico','$20.000'],['Limpieza de quemadores','$40.000']],
   note:diagnosis+' La limpieza no incluye reparación del sistema de chispa.'},
  {id:'estufas',title:'Estufas a gas',audience:['hogar'],
   description:'Mantención de estufas a gas en taller o en tu domicilio. Indícame la marca y el modelo para coordinar la atención.',
   rates:[['Visita y diagnóstico','$20.000'],['Mantención en taller','$35.000'],['Mantención a domicilio','$55.000']],
   note:diagnosis+' Para llevar la estufa al taller, coordinemos la recepción por WhatsApp.'},
  {id:'industrial',title:'Cocinas industriales',audience:['negocio'],
   description:'Revisión y mantención de cocinas a gas para restaurantes, casinos y locales de comida. La cotización depende del equipo y del número de quemadores.',
   rates:[['Visita y diagnóstico','$20.000'],['Mantención o reparación','A cotizar']],
   note:diagnosis+' Una foto general del equipo y su placa de características ayudan a preparar la visita.'}
];
const towns = ['Concepción','Talcahuano','Hualpén','San Pedro de la Paz','Chiguayante','Otra comuna'];
const panel = $('#panel');
const body = $('#panelBody');
const media = s => '<span class="media '+s.id+'"><img alt="" '+(s.id==='calefones'?'class="solo" src="img/calefon-splendid-lagos.jpg"':'class="quad" src="lagos-equipos.jpg"')+'></span>';
$('#catalog').innerHTML = services.map(s=>'<button data-open="'+s.id+'" class="tile" aria-label="Ver detalles de '+s.title+'">'+media(s)+'<span class="tile-text"><span class="title">'+s.title+'</span>'+icon('plus')+'</span></button>').join('');
$('#towns').innerHTML = towns.map(t=>'<button data-town="'+t+'">'+t+icon('plus')+'</button>').join('');
$('#sendPic').href = chat('Hola, Seba. Te envío una foto para que me orientes sobre el servicio que necesito.');
const nav = $('#nav'), trigger = $('#menuBtn');
function menu(open) {
  trigger.setAttribute('aria-expanded',String(open));
  trigger.innerHTML=icon(open?'x':'menu');
  nav.classList.toggle('open',open);
}
trigger.addEventListener('click',()=>menu(!nav.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);trigger.focus();}});
function highlight(){
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? 'perfil' : ['perfil','cobertura','servicios','inicio'].find(id=>{
    const section = document.getElementById(id);
    return section && section.getBoundingClientRect().top < Math.min(220,window.innerHeight*.46);
  }) || 'inicio';
  nav.querySelectorAll('a').forEach(a=>{
    a.classList.toggle('current',a.hash==='#'+active);
    if (a.hash==='#'+active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',highlight,{passive:true});
highlight();
function show(html) {
  body.innerHTML=html;
  if (!panel.open) panel.showModal();
  panel.scrollTop=0;
  $('#panelTitle').focus({preventScroll:true});
}
function rateRow([name,price,info]) {
  if(!info) return '<div><dt>'+name+'</dt><dd>'+price+'</dd></div>';
  const parts=info.items?'<dl class="parts">'+info.items.map(rateRow).join('')+'</dl>':'';
  return '<div class="itemized'+(parts?' included':'')+'"><dt>'+name+'</dt><dd>'+price+'</dd>'+
    '<dd class="scope">'+parts+'<span>'+info.note+'</span></dd></div>';
}
function detail(s) {
  const pages={calefones:['calefones.html','Ver cotizador, trabajos y reseñas'],cocinas:['cocinas.html','Ver servicio de cocinas a gas'],estufas:['estufas.html','Ver servicio de estufas a gas'],industrial:['cocinas-industriales.html','Ver servicio de cocinas industriales']};
  const page=pages[s.id];
  const more=page?'<a class="tlink more-service" href="'+page[0]+'">'+page[1]+'</a>':'';
  show(media(s)+'<div class="dialogContent"><div class="eyebrow">Servicio técnico</div>'+
       '<h2 tabindex="-1" id="panelTitle">'+s.title+'</h2><p>'+s.description+'</p>'+
       '<dl class="rates">'+s.rates.map(rateRow).join('')+'</dl>'+
       '<p class="note">'+s.note+'</p><button class="btn primary" data-service="'+s.id+'">'+icon('calendar')+
       (s.id==='griferia'?'Cotizar por foto':s.id==='estufas'?'Coordinar atención':'Solicitar visita')+'</button>'+more+'</div>');
}
function tech(){
  const courseUrl='https://aprendecalefon.github.io/?utm_source=gasfiterialagos&amp;utm_medium=referral&amp;utm_campaign=para_tecnicos#seleccion';
  show('<div class="tech-panel"><div class="tech-head"><div class="eyebrow">Gasfitería Lagos</div><h2 tabindex="-1" id="panelTitle">Para técnicos</h2></div>'+
    '<div class="tech-grid"><section class="tech" aria-labelledby="impulso-title">'+
    '<img class="tech-art" src="impulso-lagos.jpg" width="1080" height="537" alt="Un técnico recibe consultas de su zona por celular junto a sus herramientas." decoding="async">'+
    '<div class="tech-body"><h3 id="impulso-title">Impulso Digital</h3><p>¿Te gustaría que tus clientes te encontraran como tú me encontraste a mí?</p>'+
    '<p>Soy técnico al igual que tú. Desarrollé mi propio sistema para atraer clientes y hoy lo implemento en los negocios de otros colegas.</p>'+
    '<details><summary>¿Qué incluye el servicio?</summary><p>Me encargo de diseñar tus anuncios, gestionar tu publicidad y optimizar tus campañas para conseguir solicitudes de trabajo directamente en tu WhatsApp, dentro de las comunas donde quieres trabajar.</p><p>Menos dependencia de las recomendaciones. Más oportunidades para llenar tu agenda.</p></details>'+
    '</div><a class="btn primary" target="_blank" rel="noopener" href="'+chat('Hola, Seba. Vi Impulso Digital para técnicos en Gasfitería Lagos. Quiero conseguir más clientes en mi zona. ¿Cómo funciona el servicio y cuánto cuesta?')+'">'+icon('wa')+'Quiero potenciar mi negocio</a></section>'+
    '<section class="tech" aria-labelledby="aprende-title">'+
    '<a class="tech-course" href="'+courseUrl+'" target="_blank" rel="noopener" aria-label="Abrir las clases de Aprende Calefón">'+
    '<img class="tech-art" src="aprende-calefon-lagos.jpg" width="1080" height="537" alt="Clase en una tablet junto a un calefón abierto y un multímetro." decoding="async"></a>'+
    '<div class="tech-body"><h3 id="aprende-title">Aprende Calefón</h3><p>Aprende a diagnosticar fallas y hacer mantenciones en calefones de tiro natural y forzado con animaciones y reparaciones en terreno.</p></div>'+
    '<a class="btn tech-lesson" href="'+courseUrl+'" target="_blank" rel="noopener">Ver 3 clases gratis'+icon('out')+'</a></section></div></div>');
}
function visit(id='',town=''){
  show('<form class="dialogContent" id="visit"><div class="eyebrow">Gasfitería Lagos</div><h2 tabindex="-1" id="panelTitle">Coordina tu atención</h2>'+
    '<p>Elige el servicio y la comuna. Te confirmo disponibilidad por WhatsApp.</p>'+
    '<label>Servicio<select name="service" required><option value="">Elige un servicio</option>'+services.map(s=>'<option value="'+s.id+'">'+s.title+'</option>').join('')+'<option value="otro">Necesito orientación</option></select></label>'+
    '<div id="typeField" hidden><label>Modalidad<select name="type"><option>A domicilio</option><option>En taller</option><option>Por definir</option></select></label></div>'+
    '<label>Comuna<select name="town" required><option value="">Selecciona tu comuna</option>'+towns.map(t=>'<option>'+t+'</option>').join('')+'</select></label>'+
    '<div id="other" hidden><label>Nombre de la comuna<input name="other" maxlength="55" placeholder="Escribe tu comuna" pattern=".*\\S.*"></label></div>'+
    '<label>¿Qué necesitas? <small>(opcional)</small><textarea name="detail" maxlength="400" rows="2" placeholder="Cuéntame qué pasa o qué horario te acomoda"></textarea></label>'+
    '<button type="submit" class="btn green">'+icon('wa')+'Continuar en WhatsApp</button>'+
    '<p class="note">Podrás revisar el mensaje y adjuntar fotos antes de enviarlo. La visita queda sujeta a confirmación.</p></form>');
  const form=$('#visit'), f=form.elements;
  f.service.value=id;f.town.value=town;
  const fields=()=>{
    $('#typeField').hidden=f.service.value!=='estufas';
    $('#other').hidden=f.town.value!=='Otra comuna';
    f.other.required=!$('#other').hidden;
  };
  fields();
  form.addEventListener('change',fields);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const s=services.find(s=>s.id===f.service.value);
    const location=f.other.required?f.other.value.trim():f.town.value;
    let request='Necesito orientación para elegir un servicio';
    if(s) request= s.id==='griferia'?'Quiero cotizar un trabajo de gasfitería por foto':s.id==='estufas'?'Quisiera coordinar una mantención de estufa a gas ('+f.type.value.toLowerCase()+')':'Quisiera coordinar una visita por '+s.title.toLowerCase();
    const msg='Hola, Seba. '+request+'. Estoy en '+location+'. '+f.detail.value.trim()+' ¿Me puedes confirmar disponibilidad y valor?';
    window.open(chat(msg.replace(/ +/g,' ')),'_blank','noopener,noreferrer');
  });
}
panel.addEventListener('click',e=>{
  if(e.target!==panel) return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) panel.close();
});
document.addEventListener('click',e=>{
  if(e.composedPath().includes(trigger)) return;
  if(nav.classList.contains('open')) menu(false);
  const button=e.target.closest('button');
  if(!button) return;
  const {open,service,town,filter,close}=button.dataset;
  if(close!==undefined) panel.close();
  if(open==='tecnicos') tech();
  else if(open==='visita'||service||town) visit(service,town);
  else if(open) detail(services.find(s=>s.id===open));
  if(filter) {
    document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    services.forEach(s=>{document.querySelector('[data-open="'+s.id+'"]').hidden=filter!=='todos'&&!s.audience.includes(filter);});
  }
});
function route(initial=false){
  const hash=location.hash;
  if(['#tarifas','#cotizador','#trabajos','#resenas','#preguntas','#agendar','#antes-despues'].includes(hash)){
    location.replace('calefones.html'+location.search+hash);
    return;
  }
  if(hash==='#tecnicos') return tech();
  if(hash==='#otros') return $('#servicios').scrollIntoView();
  if(initial && !hash){
    const id=new URLSearchParams(location.search).get('servicio');
    const service=services.find(s=>s.id===id);
    if(service) detail(service);
  }
}
window.addEventListener('hashchange',()=>route());
route(true);
