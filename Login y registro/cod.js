/* ===========================
   AUTH — cod.js
   Lógica de login, registro
   y recuperación con localStorage
   =========================== */

// ─── Navegación entre paneles ──────────────────────────
function mostrar(panel) {
  document.querySelectorAll('.auth-card').forEach(c => c.classList.remove('active-card'));
  document.getElementById(panel).classList.add('active-card');
}

function mostrarLogin()     { mostrar('login'); }
function mostrarRegistro()  { mostrar('registro'); }
function mostrarRecuperar() { mostrar('recuperar'); }

// ─── Toast de notificaciones ───────────────────────────
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast ' + (type || '');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ─── Utilidad: leer/guardar usuarios en localStorage ───
function getUsuarios() {
  return JSON.parse(localStorage.getItem('usuarios')) || [];
}

function saveUsuarios(lista) {
  localStorage.setItem('usuarios', JSON.stringify(lista));
}

// ─── Cargar datos de muestra desde usuarios.json ───────
// Solo carga si localStorage está vacío (primera vez)
fetch('usuarios.json')
  .then(res => res.json())
  .then(data => {
    if (getUsuarios().length === 0 && Array.isArray(data)) {
      saveUsuarios(data);
      console.log('[AUTH] Usuarios de muestra cargados desde usuarios.json:', data.length);
    }
  })
  .catch(() => {
    // Si no existe el JSON o hay error de CORS al abrir en file://, no pasa nada
    console.warn('[AUTH] usuarios.json no encontrado o no accesible. Se usará localStorage vacío.');
  });

// ─── REGISTRO ──────────────────────────────────────────
document.getElementById('btnRegistro').addEventListener('click', function () {
  const campos = ['nombre', 'edad', 'email', 'password'];
  let valido = true;

  campos.forEach(id => {
    const el = document.getElementById(id);
    const vacio = !el.value.trim();
    el.classList.toggle('error', vacio);
    if (vacio) valido = false;
  });

  if (!valido) {
    showToast('Completa todos los campos', 'error');
    return;
  }

  const nombre   = document.getElementById('nombre').value.trim();
  const edad     = document.getElementById('edad').value.trim();
  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  const usuarios = getUsuarios();

  if (usuarios.find(u => u.email === email)) {
    showToast('Ese correo ya está registrado', 'error');
    document.getElementById('email').classList.add('error');
    return;
  }

  usuarios.push({ nombre, edad, email, password });
  saveUsuarios(usuarios);

  showToast('Registro exitoso. Bienvenido ' + nombre, 'success');

  campos.forEach(id => {
    document.getElementById(id).value = '';
    document.getElementById(id).classList.remove('error');
  });

  setTimeout(() => mostrar('login'), 1500);
});

// ─── LOGIN ─────────────────────────────────────────────
document.getElementById('btnLogin').addEventListener('click', function () {
  const emailLogin    = document.getElementById('emailLogin').value.trim();
  const passwordLogin = document.getElementById('passwordLogin').value.trim();

  document.getElementById('emailLogin').classList.toggle('error', !emailLogin);
  document.getElementById('passwordLogin').classList.toggle('error', !passwordLogin);

  if (!emailLogin || !passwordLogin) {
    showToast('Ingresa correo y contraseña', 'error');
    return;
  }

  const usuarios   = getUsuarios();
  const encontrado = usuarios.find(u =>
    u.email === emailLogin && u.password === passwordLogin
  );

  if (encontrado) {
    showToast('Bienvenido, ' + encontrado.nombre, 'success');
    ['emailLogin', 'passwordLogin'].forEach(id =>
      document.getElementById(id).classList.remove('error')
    );
  } else {
    showToast('Correo o contraseña incorrectos', 'error');
    document.getElementById('passwordLogin').classList.add('error');
  }
});

// ─── RECUPERAR CONTRASEÑA ──────────────────────────────
document.getElementById('btnRecuperar').addEventListener('click', function () {
  const correo = document.getElementById('emailRecuperar').value.trim();

  document.getElementById('emailRecuperar').classList.toggle('error', !correo);

  if (!correo) {
    showToast('Ingresa tu correo', 'error');
    return;
  }

  const usuarios   = getUsuarios();
  const encontrado = usuarios.find(u => u.email === correo);

  if (encontrado) {
    showToast('Tu contraseña es: ' + encontrado.password, 'success');
    document.getElementById('emailRecuperar').classList.remove('error');
  } else {
    showToast('Correo no encontrado', 'error');
    document.getElementById('emailRecuperar').classList.add('error');
  }
});

// ─── Limpiar error al escribir ─────────────────────────
document.querySelectorAll('.input').forEach(inp => {
  inp.addEventListener('input', () => inp.classList.remove('error'));
});