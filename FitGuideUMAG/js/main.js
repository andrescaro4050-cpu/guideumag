// Menú móvil y funcionalidad principal
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar/ocultar menú móvil
    const botonMenu = document.getElementById('menu-btn');
    const menuMovil = document.getElementById('mobile-menu');
    
    if (botonMenu && menuMovil) {
        botonMenu.addEventListener('click', function() {
            menuMovil.classList.toggle('hidden');
        });
    }

    // Actualizar contador de días seleccionados
    function actualizarContadorDias() {
        const diasSeleccionados = document.querySelectorAll('input[name="dias"]:checked').length;
        const contador = document.getElementById('dias-seleccionados');
        if (contador) {
            contador.textContent = diasSeleccionados;
        }
    }

    // Manejador de selección de días
    const checkboxesDias = document.querySelectorAll('.dia-checkbox input[type="checkbox"]');
    checkboxesDias.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            actualizarContadorDias();
            // Actualizar estilos visuales
            const diaDiv = this.closest('.dia-checkbox').querySelector('div');
            if (this.checked) {
                diaDiv.classList.add('bg-blue-50', 'border-blue-300');
                diaDiv.classList.remove('border-gray-200');
            } else {
                diaDiv.classList.remove('bg-blue-50', 'border-blue-300');
                diaDiv.classList.add('border-gray-200');
            }
        });
    });

    // Inicializar estilos de los checkboxes
    checkboxesDias.forEach(checkbox => {
        const diaDiv = checkbox.closest('.dia-checkbox').querySelector('div');
        if (checkbox.checked) {
            diaDiv.classList.add('bg-blue-50', 'border-blue-300');
            diaDiv.classList.remove('border-gray-200');
        } else {
            diaDiv.classList.remove('bg-blue-50', 'border-blue-300');
            diaDiv.classList.add('border-gray-200');
        }
    });

    // Manejador del botón de generar plan
    const botonGenerar = document.getElementById('generar-plan-btn');
    if (botonGenerar) {
        botonGenerar.addEventListener('click', generarPlanEntrenamiento);
    }

    // Función para generar el plan de entrenamiento
    function generarPlanEntrenamiento() {
        const objetivo = document.querySelector('input[name="objetivo"]:checked');
        const diasSeleccionados = Array.from(document.querySelectorAll('input[name="dias"]:checked')).map(cb => cb.value);

        if (!objetivo) {
            mostrarNotificacion('Por favor selecciona un objetivo de entrenamiento', 'error');
            return;
        }

        if (diasSeleccionados.length === 0) {
            mostrarNotificacion('Selecciona al menos un día de entrenamiento', 'error');
            return;
        }

        const plan = crearPlan(objetivo.value, diasSeleccionados);
        mostrarPlan(plan);
    }

    // Función para crear el plan según el objetivo
    function crearPlan(objetivo, dias) {
        const planes = {
            fuerza: {
                titulo: 'Plan de Fuerza',
                descripcion: 'Enfocado en aumentar la fuerza y masa muscular con ejercicios compuestos.',
                ejercicios: [
                    'Sentadillas: 4 series x 6-8 repeticiones',
                    'Peso muerto: 4 series x 5 repeticiones',
                    'Press de banca: 4 series x 6-8 repeticiones',
                    'Dominadas: 3 series al fallo',
                    'Press militar: 3 series x 8-10 repeticiones'
                ],
                consejos: [
                    'Descansa 2-3 minutos entre series',
                    'Aumenta el peso gradualmente',
                    'Mantén una buena forma en cada ejercicio'
                ]
            },
            resistencia: {
                titulo: 'Plan de Resistencia',
                descripcion: 'Mejora tu resistencia cardiovascular y muscular con este plan.',
                ejercicios: [
                    'Trote continuo: 30-45 minutos',
                    'Burpees: 3 series x 20 repeticiones',
                    'Mountain climbers: 3 series x 30 segundos',
                    'Jumping jacks: 3 series x 45 segundos',
                    'Escaladora: 3 series x 1 minuto'
                ],
                consejos: [
                    'Mantén un ritmo constante',
                    'Controla tu respiración',
                    'Hidrátate adecuadamente'
                ]
            },
            velocidad: {
                titulo: 'Plan de Velocidad',
                descripcion: 'Aumenta tu rapidez y potencia con ejercicios pliométricos.',
                ejercicios: [
                    'Sprint en cuesta: 8-10 repeticiones de 30m',
                    'Saltos al cajón: 4 series x 10 repeticiones',
                    'Burpees: 3 series x 15 repeticiones',
                    'Saltos de rana: 3 series x 12 repeticiones',
                    'Carrera en escalera: 5 series de 30s'
                ],
                consejos: [
                    'Calienta bien antes de empezar',
                    'Enfócate en la técnica',
                    'Descansa lo suficiente entre series'
                ]
            }
        };

        return {
            ...planes[objetivo],
            dias: dias,
            duracion: dias.length * 45 // 45 minutos por sesión
        };
    }

    // Función para mostrar el plan generado en formato de calendario
    function mostrarPlan(plan) {
        const seccionResultado = document.getElementById('plan-resultado');
        const contenidoPlan = document.getElementById('plan-contenido');

        if (seccionResultado && contenidoPlan) {
            seccionResultado.classList.remove('hidden');
            
            // Crear el HTML del plan con formato de calendario
            let htmlPlan = `
                <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div class="p-6">
                        <h3 class="text-2xl font-bold text-gray-900 mb-2">${plan.titulo}</h3>
                        <p class="text-gray-600 mb-6">${plan.descripcion}</p>
                        
                        <!-- Calendario Semanal -->
                        <div class="border rounded-xl overflow-hidden">
                            <!-- Encabezados de los días -->
                            <div class="grid grid-cols-7 bg-gray-100 border-b">
                                ${['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(dia => `
                                    <div class="p-3 text-center font-medium text-gray-600">${dia}</div>
                                `).join('')}
                            </div>
                            

                            <!-- Días del calendario -->
                            <div class="grid grid-cols-7 bg-white">
                                ${['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'].map(dia => {
                                    const esDiaEntrenamiento = plan.dias.includes(dia);
                                    
                                    return `
                                        <div class="min-h-40 p-3 border-r border-b border-gray-200 ${esDiaEntrenamiento ? 'bg-blue-50' : 'bg-white'}">
                                            <div class="flex justify-between items-start">
                                                <span class="font-medium ${esDiaEntrenamiento ? 'text-blue-700' : 'text-gray-500'}">
                                                    ${dia.charAt(0).toUpperCase() + dia.slice(1, 3)}
                                                </span>
                                                ${esDiaEntrenamiento ? 
                                                    '<span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Entreno</span>' : 
                                                    '<span class="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">Descanso</span>'
                                                }
                                            </div>
                                            

                                            ${esDiaEntrenamiento ? `
                                                <div class="mt-2 space-y-1">
                                                    ${plan.ejercicios.slice(0, 3).map((ejercicio, index) => {
                                                        const [nombre, detalle] = ejercicio.split(':');
                                                        return `
                                                            <div class="text-xs bg-white p-2 rounded border border-blue-100 mt-1">
                                                                <div class="font-medium text-blue-800">${nombre}</div>
                                                                <div class="text-gray-600 text-xs">${detalle || ''}</div>
                                                            </div>
                                                        `;
                                                    }).join('')}

                                                    ${plan.ejercicios.length > 3 ? 
                                                        `<div class="text-center text-blue-600 text-xs mt-1">+${plan.ejercicios.length - 3} más</div>` : ''
                                                    }
                                                </div>
                                            ` : `
                                                <div class="flex items-center justify-center h-20 text-gray-400">
                                                    <div class="text-center">
                                                        <i class="fas fa-moon text-xl mb-1"></i>
                                                        <p class="text-xs">Día de descanso</p>
                                                    </div>
                                                </div>
                                            `}
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                        
                        <!-- Resumen del plan -->
                        <div class="mt-8 grid md:grid-cols-2 gap-6">
                            <!-- Días de entrenamiento -->
                            <div class="bg-blue-50 p-4 rounded-xl">
                                <h4 class="font-semibold text-lg text-blue-800 mb-3">Días de Entrenamiento</h4>
                                <div class="flex flex-wrap gap-2">
                                    ${plan.dias.map(dia => `
                                        <span class="bg-white text-blue-700 px-3 py-1 rounded-full text-sm font-medium shadow-sm">
                                            ${dia.charAt(0).toUpperCase() + dia.slice(1)}
                                        </span>
                                    `).join('')}
                                </div>
                                <p class="mt-3 text-sm text-blue-600">Total: ${plan.dias.length} días por semana</p>
                            </div>
                            

                            <!-- Consejos -->
                            <div class="bg-yellow-50 p-4 rounded-xl">
                                <h4 class="font-semibold text-lg text-yellow-800 mb-3">Consejos</h4>
                                <ul class="space-y-2">
                                    ${plan.consejos.map(consejo => `
                                        <li class="flex items-start">
                                            <i class="fas fa-lightbulb text-yellow-500 mt-1 mr-2"></i>
                                            <span class="text-gray-700">${consejo}</span>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            contenidoPlan.innerHTML = htmlPlan;
            seccionResultado.scrollIntoView({ behavior: 'smooth' });

            // Actualizar calendario
            actualizarCalendario(plan.dias);
            if (seccionCalendario) {
                seccionCalendario.classList.remove('hidden');
            }
            
            mostrarNotificacion('¡Plan generado con éxito!', 'exito');
        }
    }

    // Función para actualizar el calendario mensual
    function actualizarCalendario(diasSeleccionados) {
        const contenedorDias = document.getElementById('dias-calendario');
        if (!contenedorDias) return;

        const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
        const diasSemanaCompleto = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
        
        let htmlCalendario = '<div class="bg-gym-dark rounded-xl p-6 border border-gym-red">';
        
        // Generar calendario para los próximos 3 meses
        for (let mesIndex = 0; mesIndex < 3; mesIndex++) {
            const fecha = new Date();
            fecha.setMonth(fecha.getMonth() + mesIndex);
            const año = fecha.getFullYear();
            const mes = fecha.getMonth();
            const primerDia = new Date(año, mes, 1).getDay();
            const diasEnMes = new Date(año, mes + 1, 0).getDate();
            
            htmlCalendario += `
                <div class="mb-6">
                    <h3 class="text-xl font-bold text-gym-red mb-4 text-center">${meses[mes]} ${año}</h3>
                    <div class="grid grid-cols-7 gap-1 mb-2">
                        ${diasSemana.map(dia => `
                            <div class="text-center text-xs font-semibold text-gray-400 p-2">${dia}</div>
                        `).join('')}
                    </div>
                    <div class="grid grid-cols-7 gap-1">
            `;
            
            // Días vacíos al inicio del mes
            for (let i = 0; i < primerDia; i++) {
                htmlCalendario += '<div class="p-2"></div>';
            }
            
            // Días del mes
            for (let dia = 1; dia <= diasEnMes; dia++) {
                const diaSemana = diasSemanaCompleto[new Date(año, mes, dia).getDay()];
                const esDiaEntrenamiento = diasSeleccionados.includes(diaSemana);
                const esHoy = new Date().toDateString() === new Date(año, mes, dia).toDateString();
                
                htmlCalendario += `
                    <div class="p-2 text-center rounded-lg border ${
                        esDiaEntrenamiento 
                            ? 'bg-gym-red border-gym-red text-white font-bold shadow-lg' 
                            : 'bg-gym-gray border-gray-600 text-gray-300'
                    } ${esHoy ? 'ring-2 ring-gym-red' : ''}">
                        <div class="text-sm">${dia}</div>
                        ${esDiaEntrenamiento ? '<div class="w-1 h-1 bg-white rounded-full mx-auto mt-1"></div>' : ''}
                    </div>
                `;
            }
            
            htmlCalendario += '</div></div>';
        }
        
        htmlCalendario += '</div>';
        contenedorDias.innerHTML = htmlCalendario;
    }

    // Función para mostrar notificaciones
    function mostrarNotificacion(mensaje, tipo = 'info') {
        const notificacion = document.getElementById('toast');
        const mensajeNotificacion = document.getElementById('toast-message');
        const iconoNotificacion = document.getElementById('toast-icon');

        if (notificacion && mensajeNotificacion && iconoNotificacion) {
            mensajeNotificacion.textContent = mensaje;
            
            if (tipo === 'error') {
                notificacion.className = 'fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center';
                iconoNotificacion.className = 'fas fa-exclamation-circle mr-2';
            } else {
                notificacion.className = 'fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center';
                iconoNotificacion.className = 'fas fa-check-circle mr-2';
            }

            notificacion.classList.remove('hidden');
            
            setTimeout(() => {
                notificacion.classList.add('hidden');
            }, 3000);
        }
    }

    // Cerrar menú móvil al hacer clic en un enlace
    const enlacesMoviles = document.querySelectorAll('#mobile-menu a');
    enlacesMoviles.forEach(enlace => {
        enlace.addEventListener('click', () => {
            menuMovil.classList.add('hidden');
        });
    });

    // Desplazamiento suave para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(enlace => {
        enlace.addEventListener('click', function (e) {
            e.preventDefault();
            const idDestino = this.getAttribute('href');
            if (idDestino === '#') return;
            
            const elementoDestino = document.querySelector(idDestino);
            if (elementoDestino) {
                window.scrollTo({
                    top: elementoDestino.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Mostrar ejercicios según categoría con registro de marcas
function mostrarEjercicios(categoria) {
    const ejercicios = {
        fuerza: [
            { 
                nombre: 'Sentadillas', 
                series: '4x8-10', 
                descanso: '90s',
                tipoRegistro: 'peso',
                unidad: 'kg',
                progresion: 2.5
            },
            { 
                nombre: 'Peso muerto', 
                series: '4x6-8', 
                descanso: '120s',
                tipoRegistro: 'peso',
                unidad: 'kg',
                progresion: 2.5
            },
            { 
                nombre: 'Press de banca', 
                series: '4x8-10', 
                descanso: '90s',
                tipoRegistro: 'peso',
                unidad: 'kg',
                progresion: 2.5
            }
        ],
        resistencia: [
            { 
                nombre: 'Burpees', 
                series: '3x15-20', 
                descanso: '45s',
                tipoRegistro: 'repeticiones',
                unidad: 'repeticiones',
                progresion: 1
            },
            { 
                nombre: 'Saltos de caja', 
                series: '3x12-15', 
                descanso: '30s',
                tipoRegistro: 'altura',
                unidad: 'cm',
                progresion: 2
            },
            { 
                nombre: 'Mountain climbers', 
                series: '3x30s', 
                descanso: '30s',
                tipoRegistro: 'tiempo',
                unidad: 'segundos',
                progresion: 5
            }
        ],
        velocidad: [
            { 
                nombre: 'Sprints cortos', 
                series: '6x20m', 
                descanso: '60s',
                tipoRegistro: 'tiempo',
                unidad: 'segundos',
                progresion: 0.2
            },
            { 
                nombre: 'Saltos pliométricos', 
                series: '4x8', 
                descanso: '90s',
                tipoRegistro: 'distancia',
                unidad: 'metros',
                progresion: 0.5
            },
            { 
                nombre: 'Carrera en escalera', 
                series: '5x10s', 
                descanso: '45s',
                tipoRegistro: 'repeticiones',
                unidad: 'repeticiones',
                progresion: 1
            }
        ]
    };
    
    const seccionEjercicios = document.createElement('div');
    seccionEjercicios.className = 'mt-8 p-6 bg-white rounded-lg shadow-md';
    seccionEjercicios.id = 'seccion-ejercicios';
    
    const titulo = document.createElement('h3');
    titulo.className = 'text-2xl font-bold mb-6 text-center';
    titulo.textContent = `Plan de ${categoria.charAt(0).toUpperCase() + categoria.slice(1)}`;
    
    // Pestañas para alternar entre ejercicios y progresión
    const tabsContainer = document.createElement('div');
    tabsContainer.className = 'flex border-b mb-6';
    
    const tabEjercicios = document.createElement('button');
    tabEjercicios.className = 'px-4 py-2 font-medium border-b-2 border-blue-500 text-blue-600';
    tabEjercicios.textContent = 'Ejercicios';
    tabEjercicios.onclick = () => mostrarContenido('ejercicios');
    
    const tabProgresion = document.createElement('button');
    tabProgresion.className = 'px-4 py-2 font-medium text-gray-500 hover:text-gray-700';
    tabProgresion.textContent = 'Mi Progresión';
    tabProgresion.onclick = () => mostrarContenido('progresion');
    
    tabsContainer.appendChild(tabEjercicios);
    tabsContainer.appendChild(tabProgresion);
    
    // Contenedor de contenido
    const contenido = document.createElement('div');
    contenido.id = 'contenido-ejercicios';
    
    // Contenido de ejercicios
    const contenidoEjercicios = document.createElement('div');
    contenidoEjercicios.id = 'lista-ejercicios';
    contenidoEjercicios.className = 'space-y-6';
    
    ejercicios[categoria].forEach((ejercicio, index) => {
        const ejercicioElement = document.createElement('div');
        ejercicioElement.className = 'p-6 border rounded-lg hover:shadow-md transition-shadow';
        ejercicioElement.innerHTML = `
            <div class="flex justify-between items-center mb-3">
                <h4 class="text-xl font-bold text-gray-800">${ejercicio.nombre}</h4>
                <span class="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">${ejercicio.series}</span>
            </div>
            <div class="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                    <p class="text-sm text-gray-600"><span class="font-medium">Descanso:</span> ${ejercicio.descanso}</p>
                    <p class="text-sm text-gray-600 mt-1"><span class="font-medium">Tipo:</span> ${ejercicio.tipoRegistro === 'peso' ? 'Peso' : ejercicio.tipoRegistro === 'tiempo' ? 'Tiempo' : 'Repeticiones'}</p>
                </div>
                <div class="flex items-end">
                    <button onclick="mostrarFormularioRegistro(${index}, '${categoria}', ${JSON.stringify(ejercicio).replace(/"/g, '&quot;')})" 
                            class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                        Registrar Marca
                    </button>
                </div>
            </div>
        `;
        contenidoEjercicios.appendChild(ejercicioElement);
    });
    
    // Contenido de progresión (inicialmente oculto)
    const contenidoProgresion = document.createElement('div');
    contenidoProgresion.id = 'contenido-progresion';
    contenidoProgresion.className = 'hidden';
    contenidoProgresion.innerHTML = `
        <div class="bg-blue-50 p-4 rounded-lg mb-6">
            <h4 class="font-bold text-lg mb-2">Tu Progresión</h4>
            <p class="text-gray-700">Aquí podrás ver tu historial de marcas y la evolución en cada ejercicio.</p>
            <div id="historial-marcas" class="mt-4 space-y-4">
                <p class="text-gray-500 italic">No hay registros guardados aún.</p>
            </div>
        </div>
    `;
    
    contenido.appendChild(contenidoEjercicios);
    contenido.appendChild(contenidoProgresion);
    
    // Funcionalidad de pestañas
    function mostrarContenido(tipo) {
        if (tipo === 'ejercicios') {
            document.getElementById('lista-ejercicios').classList.remove('hidden');
            document.getElementById('contenido-progresion').classList.add('hidden');
            tabEjercicios.classList.add('border-blue-500', 'text-blue-600');
            tabEjercicios.classList.remove('border-transparent', 'text-gray-500');
            tabProgresion.classList.remove('border-blue-500', 'text-blue-600');
            tabProgresion.classList.add('border-transparent', 'text-gray-500');
        } else {
            document.getElementById('lista-ejercicios').classList.add('hidden');
            document.getElementById('contenido-progresion').classList.remove('hidden');
            tabProgresion.classList.add('border-blue-500', 'text-blue-600');
            tabProgresion.classList.remove('border-transparent', 'text-gray-500');
            tabEjercicios.classList.remove('border-blue-500', 'text-blue-600');
            tabEjercicios.classList.add('border-transparent', 'text-gray-500');
            cargarHistorialMarcas(categoria);
        }
    }
    
    const botonCerrar = document.createElement('button');
    botonCerrar.className = 'mt-6 w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors';
    botonCerrar.innerHTML = '<i class="fas fa-arrow-left mr-2"></i> Volver a categorías';
    botonCerrar.onclick = function() {
        seccionEjercicios.remove();
    };
    
    seccionEjercicios.appendChild(titulo);
    seccionEjercicios.appendChild(tabsContainer);
    seccionEjercicios.appendChild(contenido);
    seccionEjercicios.appendChild(botonCerrar);
    
    // Eliminar sección anterior si existe
    const seccionAnterior = document.querySelector('#ejercicios .ejercicios-detalle');
    if (seccionAnterior) {
        seccionAnterior.remove();
    }
    
    seccionEjercicios.classList.add('ejercicios-detalle');
    document.getElementById('ejercicios').appendChild(seccionEjercicios);
    
    // Desplazarse a la sección de ejercicios
    window.scrollTo({
        top: document.getElementById('ejercicios').offsetTop - 80,
        behavior: 'smooth'
    });
}

// Función para mostrar el formulario de registro de marca
function mostrarFormularioRegistro(index, categoria, ejercicio) {
    // Guardar datos del ejercicio en localStorage para usarlos al enviar el formulario
    localStorage.setItem('ejercicioActual', JSON.stringify({ index, categoria, ejercicio }));
    
    // Crear el modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50';
    modal.id = 'modal-registro';
    
    // Determinar el tipo de input según el ejercicio
    let inputHTML = '';
    if (ejercicio.tipoRegistro === 'peso') {
        inputHTML = `
            <div class="mb-4">
                <label class="block text-gray-700 mb-2">Peso (${ejercicio.unidad})</label>
                <input type="number" step="0.5" min="0" class="w-full px-3 py-2 border rounded-lg" id="valor-marca" required>
            </div>
            <div class="mb-4">
                <label class="block text-gray-700 mb-2">Repeticiones</label>
                <input type="number" min="1" class="w-full px-3 py-2 border rounded-lg" id="repeticiones" required>
            </div>
        `;
    } else if (ejercicio.tipoRegistro === 'tiempo') {
        inputHTML = `
            <div class="mb-4">
                <label class="block text-gray-700 mb-2">Tiempo (${ejercicio.unidad})</label>
                <input type="number" step="0.1" min="0" class="w-full px-3 py-2 border rounded-lg" id="valor-marca" required>
            </div>
        `;
    } else if (ejercicio.tipoRegistro === 'distancia') {
        inputHTML = `
            <div class="mb-4">
                <label class="block text-gray-700 mb-2">Distancia (${ejercicio.unidad})</label>
                <input type="number" step="0.1" min="0" class="w-full px-3 py-2 border rounded-lg" id="valor-marca" required>
            </div>
        `;
    } else {
        inputHTML = `
            <div class="mb-4">
                <label class="block text-gray-700 mb-2">${ejercicio.unidad.charAt(0).toUpperCase() + ejercicio.unidad.slice(1)}</label>
                <input type="number" min="1" class="w-full px-3 py-2 border rounded-lg" id="valor-marca" required>
            </div>
        `;
    }
    
    modal.innerHTML = `
        <div class="bg-white rounded-lg w-full max-w-md p-6 relative">
            <button onclick="document.getElementById('modal-registro').remove()" class="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
                <i class="fas fa-times text-2xl"></i>
            </button>
            <h3 class="text-xl font-bold mb-4">Registrar Marca - ${ejercicio.nombre}</h3>
            <form id="form-registro-marca" class="space-y-4">
                <div class="mb-4">
                    <label class="block text-gray-700 mb-2">Fecha</label>
                    <input type="date" class="w-full px-3 py-2 border rounded-lg" id="fecha-marca" value="${new Date().toISOString().split('T')[0]}" required>
                </div>
                ${inputHTML}
                <div class="mb-4">
                    <label class="block text-gray-700 mb-2">Notas (opcional)</label>
                    <textarea class="w-full px-3 py-2 border rounded-lg" id="notas-marca" rows="2"></textarea>
                </div>
                <div class="flex justify-end space-x-3 pt-2">
                    <button type="button" onclick="document.getElementById('modal-registro').remove()" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        Cancelar
                    </button>
                    <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        Guardar Marca
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Manejar el envío del formulario
    document.getElementById('form-registro-marca').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarMarca();
    });
}

// Función para guardar una nueva marca
function guardarMarca() {
    const ejercicioData = JSON.parse(localStorage.getItem('ejercicioActual'));
    if (!ejercicioData) return;
    
    const { index, categoria, ejercicio } = ejercicioData;
    const fecha = document.getElementById('fecha-marca').value;
    const valor = parseFloat(document.getElementById('valor-marca').value);
    const repeticiones = ejercicio.tipoRegistro === 'peso' ? parseInt(document.getElementById('repeticiones').value) : null;
    const notas = document.getElementById('notas-marca').value || '';
    
    // Crear objeto de marca
    const marca = {
        id: Date.now(),
        ejercicio: ejercicio.nombre,
        categoria,
        tipo: ejercicio.tipoRegistro,
        valor,
        repeticiones,
        fecha,
        notas,
        unidad: ejercicio.unidad,
        progresion: ejercicio.progresion
    };
    
    // Obtener marcas existentes o inicializar array vacío
    let marcas = JSON.parse(localStorage.getItem('marcas')) || [];
    
    // Agregar nueva marca
    marcas.push(marca);
    
    // Guardar en localStorage
    localStorage.setItem('marcas', JSON.stringify(marcas));
    
    // Cerrar el modal
    document.getElementById('modal-registro').remove();
    
    // Mostrar mensaje de éxito
    const mensaje = document.createElement('div');
    mensaje.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
    mensaje.innerHTML = '<i class="fas fa-check-circle mr-2"></i> Marca guardada correctamente';
    document.body.appendChild(mensaje);
    
    setTimeout(() => {
        mensaje.remove();
    }, 3000);
    
    // Actualizar la vista de progresión si está abierta
    const seccionProgresion = document.getElementById('contenido-progresion');
    if (seccionProgresion && !seccionProgresion.classList.contains('hidden')) {
        cargarHistorialMarcas(categoria);
    }
}

// Función para cargar el historial de marcas
function cargarHistorialMarcas(categoria) {
    const marcas = JSON.parse(localStorage.getItem('marcas')) || [];
    const marcasFiltradas = marcas.filter(m => m.categoria === categoria);
    const contenedor = document.getElementById('historial-marcas');
    
    if (!contenedor) return;
    
    if (marcasFiltradas.length === 0) {
        contenedor.innerHTML = '<p class="text-gray-500 italic">No hay registros guardados aún.</p>';
        return;
    }
    
    // Agrupar por ejercicio
    const ejercicios = {};
    marcasFiltradas.forEach(marca => {
        if (!ejercicios[marca.ejercicio]) {
            ejercicios[marca.ejercicio] = [];
        }
        ejercicios[marca.ejercicio].push(marca);
    });
    
    // Ordenar por fecha (más reciente primero)
    Object.keys(ejercicios).forEach(ejercicio => {
        ejercicios[ejercicio].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    });
    
    // Generar HTML
    let html = '';
    
    Object.entries(ejercicios).forEach(([nombre, registros]) => {
        const ultimoRegistro = registros[0];
        const progresion = ultimoRegistro.progresion || 1;
        const siguienteValor = ultimoRegistro.valor + progresion;
        
        html += `
            <div class="border rounded-lg overflow-hidden mb-6">
                <div class="bg-gray-50 px-4 py-3 border-b">
                    <h4 class="font-bold text-lg">${nombre}</h4>
                </div>
                <div class="p-4">
                    <div class="grid md:grid-cols-3 gap-4 mb-4">
                        <div class="bg-blue-50 p-3 rounded-lg">
                            <p class="text-sm text-gray-600">Última marca</p>
                            <p class="text-xl font-bold">${ultimoRegistro.valor} ${ultimoRegistro.unidad}${ultimoRegistro.repeticiones ? ` x ${ultimoRegistro.repeticiones} rep` : ''}</p>
                            <p class="text-xs text-gray-500 mt-1">${new Date(ultimoRegistro.fecha).toLocaleDateString()}</p>
                        </div>
                        <div class="bg-green-50 p-3 rounded-lg">
                            <p class="text-sm text-gray-600">Próximo objetivo</p>
                            <p class="text-xl font-bold">${siguienteValor} ${ultimoRegistro.unidad}${ultimoRegistro.repeticiones ? ` x ${ultimoRegistro.repeticiones} rep` : ''}</p>
                            <p class="text-xs text-gray-500 mt-1">Incremento: ${progresion} ${ultimoRegistro.unidad}</p>
                        </div>
                        <div class="bg-yellow-50 p-3 rounded-lg">
                            <p class="text-sm text-gray-600">Progreso</p>
                            <div class="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                                <div class="bg-yellow-500 h-2.5 rounded-full" style="width: ${Math.min(100, (ultimoRegistro.valor / (siguienteValor * 1.5)) * 100)}%"></div>
                            </div>
                            <p class="text-xs text-gray-500 mt-1">Sigue así</p>
                        </div>
                    </div>
                    
                    <div class="mt-4">
                        <h5 class="font-medium mb-2 flex justify-between items-center">
                            <span>Historial</span>
                            <button onclick="this.nextElementSibling.classList.toggle('hidden')" class="text-blue-600 text-sm">
                                <i class="fas fa-chevron-down"></i>
                            </button>
                        </h5>
                        <div class="hidden overflow-hidden">
                            <table class="min-w-full divide-y divide-gray-200">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                                        <th class="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Marca</th>
                                        <th class="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Notas</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-200">
                                    ${registros.map(reg => `
                                        <tr>
                                            <td class="px-3 py-2 whitespace-nowrap text-sm text-gray-500">${new Date(reg.fecha).toLocaleDateString()}</td>
                                            <td class="px-3 py-2 whitespace-nowrap text-sm font-medium">${reg.valor} ${reg.unidad}${reg.repeticiones ? ` x ${reg.repeticiones} rep` : ''}</td>
                                            <td class="px-3 py-2 text-sm text-gray-500">${reg.notas || '-'}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    contenedor.innerHTML = html;
}

// Configuración de recomendaciones nutricionales
const recomendacionesNutricionales = {
    musculo: {
        proteinas: 35,
        carbohidratos: 45,
        grasas: 20,
        consejos: [
            "Consume 1.6-2.2g de proteína por kg de peso corporal",
            "Incluye carbohidratos complejos en cada comida principal",
            "No descuides las grasas saludables (aguacate, frutos secos, aceite de oliva)",
            "Realiza 5-6 comidas al día para mantener un flujo constante de nutrientes",
            "Incluye un batido de proteína post-entrenamiento"
        ],
        alimentos: {
            proteinas: "Pechuga de pollo, salmón, huevos, carne magra, requesón, legumbres",
            carbohidratos: "Arroz integral, avena, batata, quinoa, pasta integral, frutas",
            grasas: "Aguacate, frutos secos, semillas, aceite de oliva, pescados azules",
            fibra: "Avena, brócoli, espinacas, manzanas, peras, lentejas"
        }
    },
    definicion: {
        proteinas: 40,
        carbohidratos: 35,
        grasas: 25,
        consejos: [
            "Mantén alta la ingesta de proteína para preservar masa muscular",
            "Reduce carbohidratos progresivamente, especialmente por la noche",
            "Aumenta el consumo de verduras bajas en calorías",
            "Mantente hidratado para controlar el apetito",
            "Incorpora fibra para mejorar la saciedad"
        ],
        alimentos: {
            proteinas: "Pechuga de pavo, pescado blanco, claras de huevo, mariscos, tofu",
            carbohidratos: "Vegetales verdes, calabacín, espárragos, coliflor, arándanos",
            grasas: "Aceite de coco, aceitunas, semillas de chía, nueces, mantequilla de maní natural",
            fibra: "Brócoli, coles de Bruselas, frambuesas, peras, lentejas"
        }
    },
    energia: {
        proteinas: 25,
        carbohidratos: 55,
        grasas: 20,
        consejos: [
            "Prioriza carbohidratos complejos de bajo índice glucémico",
            "Incluye proteínas magras en cada comida",
            "No descuides la hidratación, especialmente en entrenamientos largos",
            "Consume carbohidratos antes y después del ejercicio",
            "Incorpora alimentos ricos en hierro para prevenir la fatiga"
        ],
        alimentos: {
            proteinas: "Huevos, pollo, pescado, legumbres, yogur griego",
            carbohidratos: "Avena, arroz integral, frutas, batata, quinoa, pasta integral",
            grasas: "Aguacate, frutos secos, semillas, aceite de oliva, pescados azules",
            fibra: "Avena, manzanas, peras, lentejas, brócoli, zanahorias"
        }
    }
};

// Actualizar recomendaciones según el objetivo seleccionado
document.addEventListener('DOMContentLoaded', function() {
    const selectorObjetivo = document.getElementById('objetivo-nutricional');
    if (selectorObjetivo) {
        selectorObjetivo.addEventListener('change', actualizarRecomendaciones);
        actualizarRecomendaciones(); // Inicializar con valores por defecto
    }
});

function actualizarRecomendaciones() {
    const objetivo = document.getElementById('objetivo-nutricional').value;
    const recomendaciones = recomendacionesNutricionales[objetivo];
    
    // Actualizar barras de progreso
    document.getElementById('proteina-porcentaje').textContent = `${recomendaciones.proteinas}%`;
    document.getElementById('carbo-porcentaje').textContent = `${recomendaciones.carbohidratos}%`;
    document.getElementById('grasa-porcentaje').textContent = `${recomendaciones.grasas}%`;
    
    document.getElementById('proteina-barra').style.width = `${recomendaciones.proteinas}%`;
    document.getElementById('carbo-barra').style.width = `${recomendaciones.carbohidratos}%`;
    document.getElementById('grasa-barra').style.width = `${recomendaciones.grasas}%`;
    
    // Actualizar lista de recomendaciones
    const listaRecomendaciones = document.getElementById('lista-recomendaciones');
    listaRecomendaciones.innerHTML = '';
    
    // Agregar alimentos recomendados
    listaRecomendaciones.innerHTML += `
        <li class="font-semibold">Alimentos recomendados:</li>
        <li><span class="text-red-500">Proteínas:</span> ${recomendaciones.alimentos.proteinas}</li>
        <li><span class="text-yellow-600">Carbohidratos:</span> ${recomendaciones.alimentos.carbohidratos}</li>
        <li><span class="text-green-600">Grasas saludables:</span> ${recomendaciones.alimentos.grasas}</li>
        <li><span class="text-blue-600">Fuentes de fibra:</span> ${recomendaciones.alimentos.fibra}</li>
        <li class="mt-2 font-semibold">Consejos clave:</li>
    `;
    
    // Agregar consejos específicos
    recomendaciones.consejos.forEach(consejo => {
        const item = document.createElement('li');
        item.textContent = consejo;
        listaRecomendaciones.appendChild(item);
    });
}

// Mostrar ejemplos de comidas según el objetivo
function mostrarEjemplosComida() {
    const objetivo = document.getElementById('objetivo-nutricional').value;
    
    const menus = {
        musculo: {
            titulo: 'Menú para Aumentar Masa Muscular',
            desayuno: 'Tortilla de claras con avena y plátano + Tostadas integrales con aguacate + Batido de proteína con leche de almendras',
            almuerzo: 'Pechuga de pollo a la plancha + Arroz integral + Brócoli al vapor + 1 cucharada de aceite de oliva',
            cena: 'Salmón al horno + Boniato asado + Ensalada de espinacas con nueces',
            snacks: ['Yogur griego con frutos rojos', 'Batido de proteína con plátano', 'Huevos duros con aguacate']
        },
        definicion: {
            titulo: 'Menú para Definición Muscular',
            desayuno: 'Claras de huevo con espinacas + Aguacate + Pan integral tostado',
            almuerzo: 'Pechuga de pavo a la plancha + Quinoa + Espárragos a la plancha + 1/2 aguacate',
            cena: 'Merluza al horno + Coliflor al vapor + Ensalada de rúcula con semillas de calabaza',
            snacks: ['Requesón con canela', 'Zanahorias con hummus', 'Frutos secos sin sal']
        },
        energia: {
            titulo: 'Menú para Energía y Resistencia',
            desayuno: 'Avena con plátano, miel y nueces + Tostada de pan integral con mantequilla de maní',
            almuerzo: 'Arroz integral con pollo al curry + Lentejas + Ensalada variada + 1 fruta',
            cena: 'Pasta integral con atún y verduras + Ensalada de espinacas con semillas',
            snacks: ['Batido de plátano con avena', 'Barrita de cereales casera', 'Yogur con miel y frutos secos']
        }
    };
    
    const menu = menus[objetivo] || menus.musculo; // Por defecto muestra menú de masa muscular
    
    // Crear el contenido del modal
    const contenido = `
        <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div class="p-6">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-2xl font-bold">${menu.titulo}</h3>
                        <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">
                            <i class="fas fa-times text-2xl"></i>
                        </button>
                    </div>
                    
                    <div class="space-y-6">
                        <div class="bg-gym-dark p-4 rounded-lg border border-gym-red">
                            <h4 class="font-bold text-lg text-gym-red mb-2">🍳 Desayuno</h4>
                            <p class="text-gray-300">${menu.desayuno}</p>
                        </div>
                        
                        <div class="bg-gym-dark p-4 rounded-lg border border-gym-red">
                            <h4 class="font-bold text-lg text-gym-red mb-2">🍗 Almuerzo</h4>
                            <p class="text-gray-300">${menu.almuerzo}</p>
                        </div>
                        
                        <div class="bg-gym-dark p-4 rounded-lg border border-gym-red">
                            <h4 class="font-bold text-lg text-gym-red mb-2">🥗 Cena</h4>
                            <p class="text-gray-300">${menu.cena}</p>
                        </div>
                        
                        <div class="bg-gym-dark p-4 rounded-lg border border-gym-red">
                            <h4 class="font-bold text-lg text-gym-red mb-2">🍎 Snacks Saludables</h4>
                            <ul class="list-disc pl-5 space-y-1 text-gray-300">
                                ${menu.snacks.map(snack => `<li>${snack}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div class="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
                            <p class="font-semibold mb-1">💡 Consejos adicionales:</p>
                            <ul class="list-disc pl-5 space-y-1">
                                <li>Bebe al menos 2-3 litros de agua al día</li>
                                <li>Adapta las porciones a tus necesidades calóricas</li>
                                <li>Varía los alimentos para obtener todos los nutrientes</li>
                                <li>Consulta con un nutricionista para un plan personalizado</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="mt-6 flex justify-end">
                        <button onclick="this.closest('.fixed').remove()" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            Cerrar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Agregar el modal al documento
    const div = document.createElement('div');
    div.innerHTML = contenido.trim();
    document.body.appendChild(div.firstChild);
    
    const listaConsejos = document.createElement('ul');
    listaConsejos.className = 'space-y-3';
    
    consejos.forEach(consejo => {
        const item = document.createElement('li');
        item.className = 'flex items-start';
        item.innerHTML = `
            <i class="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
            <span>${consejo}</span>
        `;
        listaConsejos.appendChild(item);
    });
    
    const botonCerrar = document.createElement('button');
    botonCerrar.className = 'mt-4 text-blue-600 font-semibold hover:text-blue-800';
    botonCerrar.textContent = 'Cerrar';
    botonCerrar.onclick = function() {
        seccionConsejos.remove();
    };
    
    seccionConsejos.appendChild(titulo);
    seccionConsejos.appendChild(listaConsejos);
    seccionConsejos.appendChild(botonCerrar);
    
    // Eliminar sección anterior si existe
    const seccionAnterior = document.querySelector('#nutricion .consejos-detalle');
    if (seccionAnterior) {
        seccionAnterior.remove();
    }
    
    seccionConsejos.classList.add('consejos-detalle');
    document.getElementById('nutricion').appendChild(seccionConsejos);
    
    // Desplazarse a la sección de nutrición
    window.scrollTo({
        top: document.getElementById('nutricion').offsetTop - 80,
        behavior: 'smooth'
    });
}

// Generar plan de entrenamiento personalizado
function generarPlan() {
    const nivel = document.getElementById('nivel').value;
    const objetivo = document.querySelector('input[name="objetivo"]:checked')?.value;
    const diasSeleccionados = Array.from(document.querySelectorAll('input[name="dias"]:checked')).map(checkbox => checkbox.value);
    const tiempo = document.getElementById('tiempo').value;
    
    if (!nivel || !objetivo || diasSeleccionados.length === 0 || !tiempo) {
        mostrarAlerta('Por favor, completa todos los campos del formulario.', 'error');
        return;
    }
    
    // Obtener el plan según el objetivo y nivel
    const plan = obtenerPlan(objetivo, nivel);
    if (!plan) {
        mostrarAlerta('No se encontró un plan para la combinación seleccionada.', 'error');
        return;
    }
    
    // Generar el calendario semanal
    const calendario = generarCalendario(diasSeleccionados, plan);
    
    // Mostrar el plan
    mostrarPlan(calendario, plan);
    
    // Hacer scroll al plan generado
    document.getElementById('plan-resultado').scrollIntoView({ behavior: 'smooth' });
}

// Función para obtener el plan según objetivo y nivel
function obtenerPlan(objetivo, nivel) {
    const planes = {
        fuerza: {
            principiante: {
                nombre: 'Fuerza - Principiante',
                descripcion: 'Enfocado en desarrollar fuerza base con ejercicios compuestos. Ideal para quienes comienzan su viaje en el entrenamiento de fuerza.',
                gruposMusculares: {
                    lunes: { grupo: 'Pierna', ejercicios: ['Sentadillas 4x8-10', 'Peso muerto rumano 3x10', 'Prensa de piernas 3x12', 'Gemelos 4x15'] },
                    martes: { grupo: 'Descanso Activo', ejercicios: ['Caminata 30 min', 'Estiramientos 15 min'] },
                    miercoles: { grupo: 'Empuje', ejercicios: ['Press de banca 4x8', 'Press militar 3x10', 'Fondos 3xMAX', 'Extensiones de tríceps 3x12'] },
                    jueves: { grupo: 'Descanso', ejercicios: ['Descanso completo'] },
                    viernes: { grupo: 'Tirón', ejercicios: ['Dominadas 4xMAX', 'Remo con barra 4x10', 'Curl de bíceps 3x12', 'Face pulls 3x15'] },
                    sabado: { grupo: 'Cardio', ejercicios: ['Caminata rápida 30 min', 'Bicicleta 20 min'] },
                    domingo: { grupo: 'Descanso', ejercicios: ['Descanso completo'] }
                },
                consejos: [
                    'Enfócate en la técnica antes de aumentar el peso',
                    'Descansa 2-3 minutos entre series',
                    'Aumenta el peso gradualmente cada semana',
                    'Mantén un registro de tus progresos'
                ]
            },
            intermedio: {
                nombre: 'Fuerza - Intermedio',
                descripcion: 'Mayor volumen e intensidad para continuar progresando en fuerza. Incluye ejercicios accesorios para mejorar el rendimiento.',
                gruposMusculares: {
                    lunes: { grupo: 'Pierna Pesada', ejercicios: ['Sentadillas 5x5', 'Peso muerto 4x5', 'Zancadas 3x10', 'Gemelos 4x15'] },
                    martes: { grupo: 'Empuje Horizontal/Vertical', ejercicios: ['Press de banca 5x5', 'Press militar 4x8', 'Fondos con peso 3x8', 'Extensiones de tríceps 3x12'] },
                    miercoles: { grupo: 'Movilidad', ejercicios: ['Movilidad de cadera 15 min', 'Estiramientos 15 min', 'Core 10 min'] },
                    jueves: { grupo: 'Tirón', ejercicios: ['Dominadas con peso 4x6', 'Remo con barra 4x8', 'Curl martillo 3x12', 'Face pulls 3x15'] },
                    viernes: { grupo: 'Pierna Ligera', ejercicios: ['Sentadilla frontal 4x8', 'Peso muerto rumano 4x8', 'Prensa 3x12', 'Gemelos 4x15'] },
                    sabado: { grupo: 'Accesorios', ejercicios: ['Face pulls 4x15', 'Elevaciones laterales 3x15', 'Planchas 3x30s'] },
                    domingo: { grupo: 'Descanso', ejercicios: ['Descanso completo'] }
                },
                consejos: [
                    'Enfócate en la progresión lineal',
                    'Incorpora periodos de descarga cada 4-6 semanas',
                    'Trabaja en tu movilidad regularmente',
                    'Varía los ejercicios accesorios cada pocas semanas'
                ]
            },
            avanzado: {
                nombre: 'Fuerza - Avanzado',
                descripcion: 'Programa avanzado con periodización y variaciones de ejercicios para superar estancamientos y alcanzar nuevos niveles de fuerza.',
                gruposMusculares: {
                    lunes: { grupo: 'Fuerza Máxima', ejercicios: ['Sentadilla pesada 5x3', 'Peso muerto 5x3', 'Extensiones de pierna 3x12', 'Gemelos 4x15'] },
                    martes: { grupo: 'Empuje Pesado', ejercicios: ['Press de banca pesado 5x3', 'Press militar 5x5', 'Fondos con peso 3x8', 'Fondos de tríceps 3x10'] },
                    miercoles: { grupo: 'Movilidad y Core', ejercicios: ['Movilidad 20 min', 'Core avanzado 15 min', 'Estiramientos 10 min'] },
                    jueves: { grupo: 'Volumen', ejercicios: ['Sentadilla volumen 4x8', 'Peso muerto rumano 4x8', 'Prensa 3x12', 'Gemelos 4x15'] },
                    viernes: { grupo: 'Empuje Volumen', ejercicios: ['Press de banca volumen 4x8', 'Press Arnold 4x10', 'Fondos 3xMAX', 'Extensiones 3x12'] },
                    sabado: { grupo: 'Tirón Avanzado', ejercicios: ['Dominadas con peso 5x5', 'Remo con barra 4x8', 'Curl martillo 4x10', 'Face pulls 4x15'] },
                    domingo: { grupo: 'Descanso', ejercicios: ['Descanso completo'] }
                },
                consejos: [
                    'Implementa periodización ondulante',
                    'Incorpora técnicas de intensidad como series descendentes',
                    'Enfócate en la recuperación activa',
                    'Considera trabajar con un entrenador para perfeccionar la técnica'
                ]
            }
        },
        resistencia: {
            principiante: {
                nombre: 'Resistencia - Principiante',
                descripcion: 'Plan suave para comenzar a desarrollar resistencia cardiovascular. Ideal para quienes inician su camino en el entrenamiento de resistencia.',
                gruposMusculares: {
                    lunes: { grupo: 'Cardio Ligero', ejercicios: ['Caminata rápida 30 min', 'Estiramientos 10 min'] },
                    martes: { grupo: 'Fuerza Básica', ejercicios: ['Sentadillas 3x10', 'Flexiones 3xMAX', 'Plancha 3x20s'] },
                    miercoles: { grupo: 'Descanso Activo', ejercicios: ['Caminata 20 min', 'Estiramientos 15 min'] },
                    jueves: { grupo: 'Cardio Moderado', ejercicios: ['Trote suave 20 min', 'Caminata 10 min'] },
                    viernes: { grupo: 'Fuerza Básica', ejercicios: ['Zancadas 3x10', 'Fondos en banco 3xMAX', 'Plancha lateral 2x15s'] },
                    sabado: { grupo: 'Actividad Recreativa', ejercicios: ['Paseo en bici 30 min', 'Natación 20 min'] },
                    domingo: { grupo: 'Descanso', ejercicios: ['Descanso completo'] }
                },
                consejos: [
                    'Comienza con intensidad baja a moderada',
                    'No aumentes el volumen más del 10% por semana',
                    'Escucha a tu cuerpo y descansa cuando sea necesario',
                    'Mantén una hidratación adecuada durante el ejercicio'
                ]
            },
            intermedio: {
                nombre: 'Resistencia - Intermedio',
                descripcion: 'Programa equilibrado para mejorar la resistencia con mayor volumen e intensidad. Ideal para quienes ya tienen una base de acondicionamiento.',
                gruposMusculares: {
                    lunes: { grupo: 'Carrera Continua', ejercicios: ['Carrera 45 min (ritmo moderado)', 'Estiramientos 10 min'] },
                    martes: { grupo: 'Intervalos', ejercicios: ['Calentamiento 10 min', '8x400m (ritmo 5K) con 90s caminando', 'Vuelta a la calma 10 min'] },
                    miercoles: { grupo: 'Entrenamiento Cruzado', ejercicios: ['Ciclismo 60 min o natación 45 min', 'Estiramientos 10 min'] },
                    jueves: { grupo: 'Fuerza', ejercicios: ['Sentadillas 4x8', 'Peso muerto 4x8', 'Plancha 3x30s', 'Estocadas 3x10'] },
                    viernes: { grupo: 'Cambios de Ritmo', ejercicios: ['Calentamiento 10 min', '6x(3min rápido + 2min suave)', 'Vuelta a la calma 10 min'] },
                    sabado: { grupo: 'Larga Distancia', ejercicios: ['Carrera 60-75 min (ritmo cómodo)', 'Estiramientos 15 min'] },
                    domingo: { grupo: 'Descanso Activo', ejercicios: ['Caminata 30 min', 'Estiramientos 15 min'] }
                },
                consejos: [
                    'Varía la intensidad de los entrenamientos',
                    'Incorpora entrenamiento de fuerza 2-3 veces por semana',
                    'Lleva un registro de tus tiempos y distancias',
                    'No descuides la recuperación entre sesiones'
                ]
            },
            avanzado: {
                nombre: 'Resistencia - Avanzado',
                descripcion: 'Plan desafiante para atletas experimentados que buscan mejorar su rendimiento en carreras de larga distancia o triatlón.',
                gruposMusculares: {
                    lunes: { grupo: 'Carrera Larga', ejercicios: ['Carrera 90-120 min (ritmo constante)', 'Estiramientos 15 min'] },
                    martes: { grupo: 'Intervalos Cortos', ejercicios: ['Calentamiento 15 min', '12x400m (ritmo 5K) con 60s trote', 'Vuelta a la calma 10 min'] },
                    miercoles: { grupo: 'Entrenamiento Cruzado', ejercicios: ['Ciclismo 90 min o natación 60 min', 'Estiramientos 10 min'] },
                    jueves: { grupo: 'Fuerza y Movilidad', ejercicios: ['Sentadillas 4x6', 'Peso muerto 4x6', 'Core avanzado 15 min', 'Movilidad 15 min'] },
                    viernes: { grupo: 'Tempo Run', ejercicios: ['Calentamiento 15 min', '20-30 min a ritmo de umbral', 'Vuelta a la calma 10 min'] },
                    sabado: { grupo: 'Entrenamiento Cruzado 2', ejercicios: ['Escalada 60 min o remo 45 min', 'Estiramientos 10 min'] },
                    domingo: { grupo: 'Descanso Activo', ejercicios: ['Caminata suave 30 min', 'Yoga o estiramientos 20 min'] }
                },
                consejos: [
                    'Planifica periodos de descarga cada 3-4 semanas',
                    'Incorpora trabajo de fuerza específico para corredores/ciclistas',
                    'Presta atención a la nutrición e hidratación',
                    'Considera trabajar con un entrenador para ajustar el plan según tu progreso'
                ]
            }
        },
        velocidad: {
            principiante: {
                descripcion: 'Plan para principiantes que buscan mejorar su velocidad y agilidad de forma segura.',
                dias: {
                    lunes: 'Calentamiento + 6-8 sprints de 30m + Enfriamiento',
                    martes: 'Entrenamiento de fuerza general (cuerpo completo)', 
                    miercoles: 'Descanso activo (estiramientos, movilidad)', 
                    jueves: 'Ejercicios de técnica de carrera + 4-5 sprints de 50m',
                    viernes: 'Descanso',
                    sabado: 'Juegos deportivos o actividad recreativa',
                    domingo: 'Descanso completo'
                },
                consejos: [
                    'Enfócate en la técnica de carrera',
                    'Descansa completamente entre sprints (2-3 min)',
                    'No realices entrenamiento de velocidad en días consecutivos',
                    'Incorpora ejercicios de movilidad regularmente'
                ]
            },
            intermedio: {
                descripcion: 'Programa intermedio para mejorar la velocidad y potencia con mayor intensidad.',
                dias: {
                    lunes: 'Sprints cortos: 8-10x40m (recuperación completa entre sprints)',
                    martes: 'Fuerza explosiva: Sentadillas, Peso muerto, Saltos',
                    miercoles: 'Descanso activo (movilidad, estiramientos)',
                    jueves: 'Sprints largos: 5-6x80m (recuperación 2-3 min)',
                    viernes: 'Pliometría: Saltos, lanzamientos, ejercicios reactivos',
                    sabado: 'Juego de velocidad: Fútbol, baloncesto o tenis',
                    domingo: 'Descanso completo'
                },
                consejos: [
                    'Calienta adecuadamente antes de los sprints',
                    'Mantén la calidad sobre la cantidad en cada repetición',
                    'Incorpora trabajo de fuerza específico para la velocidad',
                    'Duerme al menos 7-8 horas para una óptima recuperación'
                ]
            },
            avanzado: {
                descripcion: 'Plan avanzado para atletas que buscan maximizar su velocidad y rendimiento explosivo.',
                dias: {
                    lunes: 'Sprints de aceleración: 6-8x30m (recuperación completa)',
                    martes: 'Fuerza máxima: Sentadilla pesada, Peso muerto, Press de banca',
                    miercoles: 'Sprints con resistencia: 6-8x40m con paracaídas o trineo',
                    jueves: 'Pliometría avanzada: Saltos en profundidad, Lanzamientos',
                    viernes: 'Sprints con cambios de dirección: Ejercicios de agilidad',
                    sabado: 'Fuerza explosiva: Cargadas, Arranques, Saltos con carga',
                    domingo: 'Descanso completo o recuperación activa'
                },
                consejos: [
                    'Prioriza la calidad sobre la cantidad en cada sesión',
                    'Trabaja con un entrenador para perfeccionar la técnica',
                    'Incorpora periodos de descarga cada 3-4 semanas',
                    'Presta atención a la nutrición post-entrenamiento para la recuperación'
                ]
            }
        }
    };
    
    const plan = planes[objetivo]?.[nivel];
    if (!plan) {
        alert('No se pudo generar un plan con los parámetros seleccionados.');
        return;
    }
    
    const planDetalles = document.getElementById('plan-detalles');
    planDetalles.innerHTML = '';
    
    // Descripción del plan
    const descripcion = document.createElement('div');
    descripcion.className = 'mb-6 p-4 bg-blue-50 rounded-lg';
    descripcion.innerHTML = `
        <h4 class="font-bold text-lg mb-2">Sobre este plan:</h4>
        <p>${plan.descripcion}</p>
    `;
    planDetalles.appendChild(descripcion);
    
    // Días de entrenamiento
    const diasSection = document.createElement('div');
    diasSection.className = 'mb-6';
    
    const diasTitulo = document.createElement('h4');
    diasTitulo.className = 'text-xl font-bold mb-4';
    diasTitulo.textContent = 'Plan Semanal:';
    diasSection.appendChild(diasTitulo);
    
    const diasLista = document.createElement('div');
    diasLista.className = 'space-y-3';
    
    // Mostrar solo los días seleccionados
    const diasTraducidos = {
        lunes: 'Lunes',
        martes: 'Martes',
        miercoles: 'Miércoles',
        jueves: 'Jueves',
        viernes: 'Viernes',
        sabado: 'Sábado',
        domingo: 'Domingo'
    };
    
    // Ordenar los días de la semana
    const ordenDias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
    const diasOrdenados = ordenDias.filter(dia => diasSeleccionados.includes(dia));
    
    // Ajustar el plan según los días seleccionados
    const diasPlan = Object.entries(plan.dias);
    const diasAjustados = {};
    
    // Distribuir los días de entrenamiento de manera equilibrada
    diasOrdenados.forEach((dia, index) => {
        const diaPlan = diasPlan[index % diasPlan.length];
        diasAjustados[dia] = diaPlan[1];
    });
    
    // Mostrar los días seleccionados con su entrenamiento correspondiente
    diasOrdenados.forEach(dia => {
        const diaElement = document.createElement('div');
        diaElement.className = 'flex justify-between items-center p-3 bg-white rounded-lg shadow';
        
        const diaNombre = document.createElement('span');
        diaNombre.className = 'font-medium';
        diaNombre.textContent = diasTraducidos[dia];
        
        const diaEntrenamiento = document.createElement('span');
        diaEntrenamiento.className = 'text-right';
        diaEntrenamiento.textContent = diasAjustados[dia] || 'Descanso';
        
        diaElement.appendChild(diaNombre);
        diaElement.appendChild(diaEntrenamiento);
        diasLista.appendChild(diaElement);
    });
    
    diasSection.appendChild(diasLista);
    planDetalles.appendChild(diasSection);
    
    // Consejos específicos
    const consejosSection = document.createElement('div');
    consejosSection.className = 'mt-8 p-4 bg-yellow-50 rounded-lg';
    
    const consejosTitulo = document.createElement('h4');
    consejosTitulo.className = 'text-lg font-bold mb-3';
    consejosTitulo.textContent = 'Consejos para este plan:';
    consejosSection.appendChild(consejosTitulo);
    
    const consejosLista = document.createElement('ul');
    consejosLista.className = 'list-disc list-inside space-y-2';
    
    plan.consejos.forEach(consejo => {
        const item = document.createElement('li');
        item.textContent = consejo;
        consejosLista.appendChild(item);
    });
    
    consejosSection.appendChild(consejosLista);
    planDetalles.appendChild(consejosSection);
    
    // Mostrar la sección de resultados
    document.getElementById('plan-resultado').classList.remove('hidden');
    
    // Desplazarse a la sección de resultados
    window.scrollTo({
        top: document.getElementById('plan-resultado').offsetTop - 80,
        behavior: 'smooth'
    });
}
