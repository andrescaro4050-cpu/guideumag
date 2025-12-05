document.addEventListener('DOMContentLoaded', function() {
    
    // Calendario - Navegación de semanas
    const prevWeekBtn = document.getElementById('prev-week');
    const nextWeekBtn = document.getElementById('next-week');
    const currentWeekElement = document.getElementById('current-week');
    
    if (prevWeekBtn && nextWeekBtn && currentWeekElement) {
        let currentWeek = 0; // Semana actual (0 = semana actual, 1 = +1 semana, etc.)
        
        // Función para actualizar la semana mostrada
        function updateWeekDisplay() {
            const today = new Date();
            const startDate = new Date(today);
            startDate.setDate(today.getDate() + (currentWeek * 7) - today.getDay() + 1);
            
            const endDate = new Date(startDate);
            endDate.setDate(startDate.getDate() + 6);
            
            const options = { day: 'numeric', month: 'long' };
            const startDateStr = startDate.toLocaleDateString('es-ES', options);
            const endDateStr = endDate.toLocaleDateString('es-ES', options);
            
            currentWeekElement.textContent = `Semana del ${startDateStr} al ${endDateStr}`;
            
            // Actualizar fechas en los días del calendario
            const dayElements = document.querySelectorAll('.day h4');
            dayElements.forEach((dayElement, index) => {
                const dayDate = new Date(startDate);
                dayDate.setDate(startDate.getDate() + index);
                const dayName = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'][index];
                dayElement.textContent = `${dayName} ${dayDate.getDate()}`;
            });
        }
        
        // Event listeners para los botones de navegación
        prevWeekBtn.addEventListener('click', () => {
            currentWeek--;
            updateWeekDisplay();
        });
        
        nextWeekBtn.addEventListener('click', () => {
            currentWeek++;
            updateWeekDisplay();
        });
        
        // Inicializar el calendario
        updateWeekDisplay();
    }
    
    // --- Funcionalidad de Calendario - Generar Plan ---
    const planLevelSelect = document.getElementById('plan-level');
    const planButton = document.getElementById('btn-generar-plan');
    const daysGrid = document.getElementById('days-grid');
    const planMensaje = document.getElementById('plan-mensaje');

    const diaNombre = {
        lunes: 'Lunes', martes: 'Martes', miercoles: 'Miércoles',
        jueves: 'Jueves', viernes: 'Viernes', sabado: 'Sábado', domingo: 'Domingo'
    };

    function obtenerSesionPorNivel(level, index) {
        const sesiones = {
            novato: [
                'Full body básico: sentadillas al aire, flexiones con rodillas, remo con mancuerna, plancha abdominal.',
                'Full body suave: zancadas, remo con mancuerna, puente de glúteos, plancha lateral.',
                'Cardio suave + movilidad: caminata rápida y estiramientos generales.'
            ],
            intermedio: [
                'Tren inferior: sentadilla goblet, zancadas, puente de glúteos y core.',
                'Tren superior: flexiones, remo con mancuernas, press hombro con mancuernas.',
                'Full body: circuito de sentadillas, flexiones, remo y plancha.'
            ],
            avanzado: [
                'Fuerza tren inferior: sentadilla con mancuernas pesadas, zancadas caminando, peso muerto rumano con mancuernas.',
                'Fuerza tren superior: flexiones explosivas, remo con mancuernas pesado, press hombro con mancuernas.',
                'Full body avanzado: circuito intenso de sentadillas, flexiones, remo y core.'
            ]
        };
        return sesiones[level][index % sesiones[level].length];
    }

    function generarPlanBasico() {
        if (!planLevelSelect || !daysGrid || !planButton) return;
        const level = planLevelSelect.value || 'novato';
        const checkboxes = document.querySelectorAll('.days-checkboxes input[type="checkbox"]:checked');
        const diasSeleccionados = Array.from(checkboxes).map(cb => cb.value);

        if (diasSeleccionados.length === 0) {
            if (planMensaje) planMensaje.textContent = 'Selecciona al menos un día para generar tu plan.';
            return;
        }

        if (planMensaje) planMensaje.textContent = '';
        
        const todosLosDias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
        let diaIndex = 0;
        daysGrid.innerHTML = '';
        
        todosLosDias.forEach((dia, index) => {
            const box = document.createElement('div');
            box.className = 'day';
            
            if (dia === 'domingo' && !diasSeleccionados.includes(dia)) {
                box.className += ' rest-day';
            }

            const title = document.createElement('h4');
            title.textContent = `${diaNombre[dia]} ${index + 1}`;

            if (diasSeleccionados.includes(dia)) {
                const workout = document.createElement('p');
                workout.className = 'workout';
                workout.textContent = 'Entrenamiento';
                const exercise = document.createElement('p');
                exercise.textContent = obtenerSesionPorNivel(level, diaIndex);
                const flexibility = document.createElement('p');
                flexibility.className = 'flexibility';
                flexibility.textContent = 'Flexibilidad - 15 min';
                box.appendChild(title);
                box.appendChild(workout);
                box.appendChild(exercise);
                box.appendChild(flexibility);
                diaIndex++;
            } else if (dia === 'domingo') {
                const workout = document.createElement('p');
                workout.className = 'workout';
                workout.textContent = 'Descanso Activo';
                const activity = document.createElement('p');
                activity.textContent = 'Caminata ligera - 30 min';
                const flexibility = document.createElement('p');
                flexibility.className = 'flexibility';
                flexibility.textContent = 'Estiramientos - 20 min';
                box.appendChild(title);
                box.appendChild(workout);
                box.appendChild(activity);
                box.appendChild(flexibility);
            } else {
                const workout = document.createElement('p');
                workout.className = 'workout';
                workout.textContent = 'Descanso';
                const rest = document.createElement('p');
                rest.textContent = 'Recuperación activa';
                box.appendChild(title);
                box.appendChild(workout);
                box.appendChild(rest);
            }
            daysGrid.appendChild(box);
        });
    }

    if (planButton) {
        planButton.addEventListener('click', generarPlanBasico);
    }
    
    // Aplicar estilos iniciales para la animación
    document.querySelectorAll('.exercise-card, .flexibility-card, .meal, .day').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Función de animación al hacer scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.exercise-card, .flexibility-card, .meal, .day');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Ejecutar animación al cargar y al hacer scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Efecto de carga inicial
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);

    // --- Nutrición: sugerencias según objetivo ---
    const nutritionGoalSelect = document.getElementById('nutrition-goal');
    const nutritionLevelSelect = document.getElementById('nutrition-level');

    const nutritionPlans = {
        definicion: {
            desayuno: {
                desc: '🥚 Tortilla de claras con espinaca y tomate + 1 rebanada de pan integral + té o café sin azúcar.',
                macros: 'Porción recomendada: Proteínas 45% · Carbohidratos 30% · Grasas saludables 25%'
            },
            almuerzo: {
                desc: '🥗 Pechuga de pollo a la plancha, ensalada grande de hojas verdes, brócoli y zanahoria + 1/2 taza de quinoa o arroz integral.',
                macros: 'Porción recomendada: Proteínas 40% · Carbohidratos 35% · Grasas saludables 25%'
            },
            cena: {
                desc: '🐟 Filete de pescado blanco al horno con calabacín, pimiento y espárragos al vapor.',
                macros: 'Porción recomendada: Proteínas 50% · Carbohidratos 20% · Grasas saludables 30%'
            }
        },
        masa: {
            desayuno: {
                desc: '🥣 Avena con leche o bebida vegetal, banana, frutos rojos, mantequilla de maní y 1 scoop de proteína.',
                macros: 'Porción recomendada: Proteínas 30% · Carbohidratos 55% · Grasas 15–20%'
            },
            almuerzo: {
                desc: '🍛 Carne magra o pollo con arroz o pasta integral, aceite de oliva y una porción de vegetales (brócoli, zanahoria, maíz).',
                macros: 'Porción recomendada: Proteínas 25–30% · Carbohidratos 55–60% · Grasas 15–20%'
            },
            cena: {
                desc: '🍣 Salmón o atún a la plancha con batata asada y ensalada de palta/aguacate y hojas verdes.',
                macros: 'Porción recomendada: Proteínas 30–35% · Carbohidratos 40–45% · Grasas 20–25%'
            }
        },
        mantenimiento: {
            desayuno: {
                desc: '🥐 Tostadas integrales con queso fresco o ricota + 1 yogur natural y una porción de fruta fresca.',
                macros: 'Porción recomendada: Proteínas 25–30% · Carbohidratos 45–50% · Grasas 25%'
            },
            almuerzo: {
                desc: '🥗 Plato balanceado: pollo o legumbres, arroz o papa al horno y ensalada variada de colores.',
                macros: 'Porción recomendada: Proteínas 25–30% · Carbohidratos 45–50% · Grasas 20–25%'
            },
            cena: {
                desc: '🍲 Sopa de verduras con legumbres (lentejas, garbanzos) y una pequeña porción de pan integral o tostadas.',
                macros: 'Porción recomendada: Proteínas 25% · Carbohidratos 45% · Grasas 25–30%'
            }
        }
    };

    const macroBars = {
        protein: document.querySelector('.macro-bar .protein'),
        carbs: document.querySelector('.macro-bar .carbs'),
        fats: document.querySelector('.macro-bar .fats')
    };

    const macroPercentsByGoalLevel = {
        definicion: {
            novato:      { protein: 30, carbs: 40, fats: 30 },
            intermedio:  { protein: 35, carbs: 35, fats: 30 },
            avanzado:    { protein: 40, carbs: 30, fats: 30 }
        },
        masa: {
            novato:      { protein: 25, carbs: 50, fats: 25 },
            intermedio:  { protein: 25, carbs: 55, fats: 20 },
            avanzado:    { protein: 30, carbs: 55, fats: 15 }
        },
        mantenimiento: {
            novato:      { protein: 25, carbs: 50, fats: 25 },
            intermedio:  { protein: 25, carbs: 50, fats: 25 },
            avanzado:    { protein: 30, carbs: 45, fats: 25 }
        }
    };

    function updateMacroBars(goal, level) {
        const lvl = level || (nutritionLevelSelect ? nutritionLevelSelect.value : 'novato');
        const cfg = macroPercentsByGoalLevel[goal] && macroPercentsByGoalLevel[goal][lvl];
        if (!cfg || !macroBars.protein || !macroBars.carbs || !macroBars.fats) return;

        macroBars.protein.style.width = cfg.protein + '%';
        macroBars.carbs.style.width = cfg.carbs + '%';
        macroBars.fats.style.width = cfg.fats + '%';

        macroBars.protein.textContent = cfg.protein + '%';
        macroBars.carbs.textContent = cfg.carbs + '%';
        macroBars.fats.textContent = cfg.fats + '%';
    }

    function updateNutritionSuggestions(goal) {
        const plan = nutritionPlans[goal];
        if (!plan) return;

        const desayuno = plan.desayuno;
        const almuerzo = plan.almuerzo;
        const cena = plan.cena;

        const desayunoDesc = document.getElementById('meal-desayuno');
        const desayunoMacros = document.getElementById('meal-desayuno-macros');
        const almuerzoDesc = document.getElementById('meal-almuerzo');
        const almuerzoMacros = document.getElementById('meal-almuerzo-macros');
        const cenaDesc = document.getElementById('meal-cena');
        const cenaMacros = document.getElementById('meal-cena-macros');

        if (desayunoDesc && desayunoMacros && almuerzoDesc && almuerzoMacros && cenaDesc && cenaMacros) {
            desayunoDesc.textContent = desayuno.desc;
            desayunoMacros.textContent = desayuno.macros;

            almuerzoDesc.textContent = almuerzo.desc;
            almuerzoMacros.textContent = almuerzo.macros;

            cenaDesc.textContent = cena.desc;
            cenaMacros.textContent = cena.macros;
        }
    }

    // Inicializar siempre las sugerencias de nutrición
    const initialGoal = nutritionGoalSelect ? (nutritionGoalSelect.value || 'definicion') : 'definicion';
    const initialLevel = nutritionLevelSelect ? (nutritionLevelSelect.value || 'novato') : 'novato';
    updateNutritionSuggestions(initialGoal);
    updateMacroBars(initialGoal, initialLevel);

    if (nutritionGoalSelect) {

        nutritionGoalSelect.addEventListener('change', (e) => {
            const goal = e.target.value;
            const level = nutritionLevelSelect ? nutritionLevelSelect.value : 'novato';
            updateNutritionSuggestions(goal);
            updateMacroBars(goal, level);
        });

        if (nutritionLevelSelect) {
            nutritionLevelSelect.addEventListener('change', (e) => {
                const level = e.target.value;
                const goal = nutritionGoalSelect.value || 'definicion';
                updateMacroBars(goal, level);
            });
        }
    } else {
        // En caso de no haber selector, dejar valores por defecto de definición nivel novato
        updateMacroBars('definicion', 'novato');
    }

    // Modal de comidas
    const mealModal = document.getElementById('meal-modal');
    const mealModalTitle = document.getElementById('meal-modal-title');
    const mealModalDesc = document.getElementById('meal-modal-desc');
    const mealModalMacros = document.getElementById('meal-modal-macros');
    const mealModalClose = document.getElementById('meal-modal-close');

    function openMealModal(mealKey) {
        // Asegurarse de que las sugerencias estén actualizadas
        const goal = nutritionGoalSelect ? (nutritionGoalSelect.value || 'definicion') : 'definicion';
        updateNutritionSuggestions(goal);

        const titleBase = mealKey.charAt(0).toUpperCase() + mealKey.slice(1);

        const descEl = document.getElementById(`meal-${mealKey}`);
        const macrosEl = document.getElementById(`meal-${mealKey}-macros`);

        if (!mealModal || !mealModalTitle || !mealModalDesc || !mealModalMacros || !descEl || !macrosEl) return;

        mealModalTitle.textContent = `${titleBase} · ${goal === 'definicion' ? 'Definición' : 'Aumento de masa muscular'}`;
        mealModalDesc.textContent = descEl.textContent;
        mealModalMacros.textContent = macrosEl.textContent;

        mealModal.classList.remove('hidden');
    }

    if (mealModal && mealModalClose) {
        mealModalClose.addEventListener('click', () => {
            mealModal.classList.add('hidden');
        });

        mealModal.addEventListener('click', (e) => {
            if (e.target === mealModal) {
                mealModal.classList.add('hidden');
            }
        });
    }

    const mealButtons = document.querySelectorAll('.meal-open');
    console.log('Botones de comida encontrados:', mealButtons.length);
    
    mealButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const mealKey = btn.getAttribute('data-meal');
            console.log('Botón de comida clickeado:', mealKey);
            openMealModal(mealKey);
        });
    });
});

// Event listeners para los botones de comida
document.querySelectorAll('.meal-open').forEach(button => {
    button.addEventListener('click', (e) => {
        const mealType = e.target.dataset.meal;
        const modal = document.getElementById('meal-modal');
        const title = document.getElementById('meal-modal-title');
        const desc = document.getElementById('meal-modal-desc');
        const macros = document.getElementById('meal-modal-macros');

        // Actualizar el modal con la información de la comida
        if (mealType === 'desayuno') {
            title.textContent = 'Desayuno Saludable';
            desc.textContent = 'Ejemplo: Avena con frutas y nueces';
            macros.textContent = 'Proteínas: 20g | Carbos: 60g | Grasas: 15g';
        }
        // ... más comidas según sea necesario

        // Mostrar el modal
        modal.classList.remove('hidden');
    });
});

// Cerrar el modal
document.getElementById('meal-modal-close').addEventListener('click', () => {
    document.getElementById('meal-modal').classList.add('hidden');
});

// Cerrar al hacer clic fuera del contenido
document.querySelector('.meal-modal-backdrop').addEventListener('click', (e) => {
    if (e.target === document.querySelector('.meal-modal-backdrop')) {
        document.getElementById('meal-modal').classList.add('hidden');
    }
});