// rafakata/thecinemavault/TheCinemaVault-7603624df0719459adfa47243cd0592fc195d1e4/public/javascripts/app.js

document.addEventListener('DOMContentLoaded', function() {
    // Login: envía datos y gestiona respuesta
    const loginForm = document.querySelector('.area-formulario-login');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const usuario = document.getElementById('usuario').value;
            const password = document.getElementById('password').value;
            const mensaje = document.getElementById('mensaje-login');
            mensaje.textContent = '';
            try {
                const res = await fetch('/login', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json' 
                    },
                    body: JSON.stringify({ usuario, password })
                });
                const data = await res.json();
                if (data.success) {
                    window.location.href = '/';
                } else {
                    mensaje.textContent = data.message || 'Error de login.';
                }
            } catch (err) {
                mensaje.textContent = 'Error de conexión.';
            }
        });
    }

    // Menú de usuario y logout
    var btn = document.getElementById('usuarioMenuBtn');
    var menu = document.getElementById('usuarioMenu');
    
    if (btn && menu) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
        });
        
        document.addEventListener('click', function(e) {
            if (!btn.contains(e.target) && !menu.contains(e.target)) {
                menu.style.display = 'none';
            }
        });

        var cerrarBtn = document.getElementById('cerrarSesionBtn');
        if (cerrarBtn) {
            cerrarBtn.addEventListener('click', async function() {
                try {
                    await fetch('/logout', { method: 'POST' }); 
                    window.location.href = '/';
                } catch (err) {
                    window.location.href = '/';
                }
            });
        }
    }
});