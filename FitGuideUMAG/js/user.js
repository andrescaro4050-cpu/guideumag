// user.js - Manejo del nombre de usuario
document.addEventListener('DOMContentLoaded', function() {
    const userMenuButton = document.getElementById('user-menu-button');
    const userDropdown = document.getElementById('user-dropdown');
    const userNameInput = document.getElementById('user-name-input');
    const saveNameBtn = document.getElementById('save-name-btn');
    const usernameDisplay = document.getElementById('username-display');

    // Cargar nombre guardado (si existe)
    const savedName = localStorage.getItem('userName');
    if (savedName) {
        usernameDisplay.textContent = savedName;
        if (userNameInput) userNameInput.value = savedName;
    }

    // Mostrar/ocultar menú desplegable
    if (userMenuButton) {
        userMenuButton.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('hidden');
            if (!userDropdown.classList.contains('hidden') && userNameInput) {
                setTimeout(() => {
                    userNameInput.focus();
                }, 100);
            }
        });
    }

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(event) {
        if (!userMenuButton.contains(event.target) && !userDropdown.contains(event.target)) {
            userDropdown.classList.add('hidden');
        }
    });

    // Evitar que el clic en el menú lo cierre
    if (userDropdown) {
        userDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // Guardar nombre
    if (saveNameBtn) {
        saveNameBtn.addEventListener('click', function() {
            const name = userNameInput.value.trim();
            if (name) {
                localStorage.setItem('userName', name);
                usernameDisplay.textContent = name;
                userDropdown.classList.add('hidden');
                mostrarNotificacion('Nombre guardado correctamente', 'exito');
            }
        });
    }

    // Permitir guardar con Enter
    if (userNameInput) {
        userNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const name = userNameInput.value.trim();
                if (name) {
                    localStorage.setItem('userName', name);
                    usernameDisplay.textContent = name;
                    userDropdown.classList.add('hidden');
                    mostrarNotificacion('Nombre guardado correctamente', 'exito');
                }
            }
        });
    }

    // Función para guardar planes
    window.guardarPlan = function(planData) {
        const userName = localStorage.getItem('userName') || 'Usuario';
        const plans = JSON.parse(localStorage.getItem('trainingPlans') || '[]');
        
        const plan = {
            id: Date.now().toString(),
            userName: userName,
            ...planData,
            createdAt: new Date().toISOString()
        };
        
        plans.push(plan);
        localStorage.setItem('trainingPlans', JSON.stringify(plans));
        
        mostrarNotificacion('Plan guardado correctamente', 'exito');
        return true;
    };

    // Función para obtener planes guardados
    window.obtenerPlanesUsuario = function() {
        const userName = localStorage.getItem('userName');
        if (!userName) return [];
        
        const todosLosPlanes = JSON.parse(localStorage.getItem('trainingPlans') || '[]');
        return todosLosPlanes.filter(plan => plan.userName === userName);
    };
});
