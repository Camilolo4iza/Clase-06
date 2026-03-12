// ─────────────────────────────────────────────
//  Selectores cacheados - se buscan una sola vez
// ─────────────────────────────────────────────
const texto1      = document.getElementById('texto-1');
const texto2Camilo = document.getElementById('texto-2-camilo');
const cajaHtml    = document.getElementById('caja-html');
const cajaHtmlCamilo    = document.getElementById('caja-html-camilo');
const input3      = document.getElementById('input-3');
const input3camilo      = document.getElementById('input-3-camilo');
const resultado3  = document.getElementById('resultado-3');
const resultado3camilo  = document.getElementById('resultado-3-camilo');
const textoClase  = document.getElementById('texto-clase');
const textoClaseCamilo  = document.getElementById('texto-clase-camilo');
const cajaColor   = document.getElementById('caja-color');
const cajaColorcamilo   = document.getElementById('caja-color-camilo');
const btnClick    = document.getElementById('btn-click');
const resultado6  = document.getElementById('resultado-6');
const inputLive   = document.getElementById('input-live');
const resultado7  = document.getElementById('resultado-7');
const miLista     = document.getElementById('mi-lista');
const panel       = document.getElementById('panel');
const resultado12 = document.getElementById('resultado-12');
const inputDis    = document.getElementById('input-dis');
const miForm      = document.getElementById('mi-form');
const resultado14 = document.getElementById('resultado-14');


// ─────────────────────────────────────────────
//  Funciones - una por responsabilidad
// ─────────────────────────────────────────────

// 1. textContent
function cambiarTexto() {
  texto1.textContent = '¡Texto cambiado!';
}


function resetTexto() {
  texto1.textContent = 'Texto original';
}


// 1. textContent Repica
function cambiarTexto2() {
  texto2Camilo.textContent = '¡Estudiante: Camilo!';
}

function resetTexto2() {
  texto2Camilo.textContent = 'Texto original';
}


// 2. innerHTML
function insertarHTML() {
  cajaHtml.innerHTML = 'Hola <strong>mundo</strong> 🎉';
}

function resetHTML() {
  cajaHtml.innerHTML = 'Contenido inicial';
}

// 2. innerHTML Repica
function insertarHTML() {
  cajaHtmlCamilo.innerHTML = 'No <strong>Autorizo</strong> ';
}

function resetHTML() {
  cajaHtmlCamilo.innerHTML = 'Contenido inicial';
}

// 3. value
function leerInput() {
  const valor = input3.value.trim();
  resultado3.textContent = valor
    ? 'Escribiste: ' + valor
    : '(el input estaba vacío)';
}

// 3. value Replica
function leerInputCamilo() {
  const valor = input3camilo.value.trim();
  resultado3camilo.textContent = valor
    ? 'Escribiste: ' + valor
    : '(el input estaba vacío)';
}

// 4. classList
function claseAdd()    { textoClase.classList.add('resaltado'); }
function claseRemove() { textoClase.classList.remove('resaltado'); }
function claseToggle() { textoClase.classList.toggle('resaltado'); }

// 4. classList Replica
function claseAddCamilo()    { textoClase.classList.add('resaltado'); }
function claseRemoveCamilo() { textoClase.classList.remove('resaltado'); }
function claseToggleCamilo() { textoClase.classList.toggle('resaltado'); }

// 5. style
const COLORES = {
  azul:  '#cfe2ff',
  verde: '#d1e7dd',
  rojo:  '#f8d7da',
  reset: '',
};

function cambiarColor(color) {
  cajaColor.style.backgroundColor = COLORES[color];
}

// 5. style Replica
const COLOREScamilo= {
  Negro: '#000000',
  blanco: '#ffffff',
  gris: '#909090',
  reset: '',
};


function cambiarColorcamilo(color) {
  cajaColorcamilo.style.backgroundColor = COLOREScamilo[color];
}

// 8. createElement
function agregarItem() {
  const li = document.createElement('li');
  li.textContent = 'Item ' + (miLista.children.length + 1);
  miLista.appendChild(li);
}

function resetLista() {
  miLista.innerHTML = '<li>Item inicial</li>';
}

// 9. eliminar con closest
function eliminarItem(btn) {
  btn.closest('li').remove();
}

// 10. toggle panel
function togglePanel() {
  panel.classList.toggle('oculto');
}

// 11. querySelectorAll
function resaltarFrutas() {
  document.querySelectorAll('.fruta').forEach(li => li.classList.add('resaltado'));
}

function quitarFrutas() {
  document.querySelectorAll('.fruta').forEach(li => li.classList.remove('resaltado'));
}

// 12. dataset
function verProducto(el) {
  const precio = parseInt(el.dataset.precio).toLocaleString('es-CO');
  resultado12.textContent = el.dataset.nombre + ' - $' + precio;
}

// 13. disabled
function habilitarInput()    { inputDis.disabled = false; }
function deshabilitarInput() { inputDis.disabled = true; }


// ─────────────────────────────────────────────
//  Event Listeners - todos juntos, separados del HTML
// ─────────────────────────────────────────────

// 6. click con contador
let clicks = 0;
btnClick.addEventListener('click', function() {
  clicks++;
  resultado6.textContent = 'Clicks: ' + clicks;
});

// 7. input en tiempo real
inputLive.addEventListener('input', function() {
  resultado7.textContent = this.value + '  (' + this.value.length + ' caracteres)';
});

// 14. submit
miForm.addEventListener('submit', function(e) {
  e.preventDefault();
  resultado14.textContent = 'Recibido: ' + this.nombre.value + ' - ' + this.email.value;
  this.reset();
});

// ─────────────────────────────────────────────
//  Event Delegation - un listener para todos los botones
//  En lugar de onclick="" en cada botón del HTML
// ─────────────────────────────────────────────
document.addEventListener('click', function(e) {
  const accion = e.target.dataset.accion;
  if (!accion) return; // ignorar clicks sin data-accion

  switch (accion) {
    case 'cambiar-texto':   cambiarTexto();          break;
    case 'reset-texto':     resetTexto();            break;
    case 'cambiar-texto-2-camilo': cambiarTexto2();         break;
    case 'reset-texto-2-camilo':   resetTexto2();           break;
    case 'insertar-html':   insertarHTML();          break;
    case 'reset-html':      resetHTML();             break;
    case 'insertar-html-camilo':   insertarHTML();          break;
    case 'reset-html-camilo':      resetHTML();             break;
    case 'leer-input':      leerInput();             break;
    case 'leer-input-camilo':      leerInputCamilo();             break;
    case 'clase-add':       claseAdd();              break;
    case 'clase-remove':    claseRemove();           break;
    case 'clase-toggle':    claseToggle();           break;
    case 'clase-add-camilo':       claseAddCamilo();              break;
    case 'clase-remove-camilo':    claseRemoveCamilo();           break;
    case 'clase-toggle-camilo':    claseToggleCamilo();           break;
    case 'color-azul':      cambiarColor('azul');    break;
    case 'color-verde':     cambiarColor('verde');   break;
    case 'color-rojo':      cambiarColor('rojo');    break;
    case 'color-reset':     cambiarColor('reset');   break;
    case 'color-Negro-camilo':      cambiarColorcamilo('Negro');    break;
    case 'color-blanco-camilo':     cambiarColorcamilo('blanco');   break;
    case 'color-gris-camilo':      cambiarColorcamilo('gris');    break;
    case 'color-reset-camilo':     cambiarColorcamilo('reset');   break;
    case 'agregar-item':    agregarItem();           break;
    case 'reset-lista':     resetLista();            break;
    case 'eliminar-item':   eliminarItem(e.target);  break;
    case 'toggle-panel':    togglePanel();           break;
    case 'resaltar-frutas': resaltarFrutas();        break;
    case 'quitar-frutas':   quitarFrutas();          break;
    case 'habilitar':       habilitarInput();        break;
    case 'deshabilitar':    deshabilitarInput();     break;
  }
});

// ─────────────────────────────────────────────
//  Dataset - lista de productos (event delegation)
// ─────────────────────────────────────────────
document.getElementById('lista-productos').addEventListener('click', function(e) {
  const producto = e.target.closest('.producto');
  if (producto) verProducto(producto);
});