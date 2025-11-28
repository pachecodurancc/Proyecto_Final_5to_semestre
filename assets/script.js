// ==== Función para mostrar la sección seleccionada ====
function mostrarSeccion(id) {
    // Ocultar todas las secciones
    document.querySelectorAll('.seccion').forEach(sec => sec.classList.remove('activa'));

    // Mostrar solo la elegida
    document.getElementById(id).classList.add('activa');

    // Seleccionamos el main
    const main = document.querySelector('main');

    if (id === 'temporada') {
    main.classList.add('fondo-otono');
    } else {
    main.classList.remove('fondo-otono');
    }
}

//---------------------------------------CARRUSEL----------------------------------------------

document.addEventListener("DOMContentLoaded", function() {
    const totalSlides = 5; 
    let currentSlide = 1; 
    const intervalTime = 3000;
    let interval; 

    // Función para mostrar/ocultar los controles (Flechas)
    function updateControls(slideNumber) {
        // Oculta todos los controles (asegura el reseteo)
        document.querySelectorAll('.slide-control').forEach(ctrl => {
            ctrl.style.display = 'none';
        });
        // Muestra solo los controles para la diapositiva actual
        document.querySelectorAll(`.control-${slideNumber}`).forEach(ctrl => {
            ctrl.style.display = 'block';
        });
    }

    // Función que avanza el carrusel
    function nextSlide() {
        currentSlide++;
        if (currentSlide > totalSlides) {
            currentSlide = 1;
        }

        const nextRadio = document.getElementById(`slide-${currentSlide}`);
        if (nextRadio) {
            nextRadio.checked = true;
            updateControls(currentSlide);
        }
    }
    
    // Función para iniciar o reiniciar el auto-avance
    function startAutoPlay() {
        clearInterval(interval); 
        interval = setInterval(nextSlide, intervalTime);
    }

    // --- Lógica Principal de Inicialización ---
    
    // 1. Inicializar el estado de los botones (importante para el primer slide)
    updateControls(currentSlide); 
    
    // 2. Empezar el ciclo de auto-avance (debe girar desde el inicio)
    startAutoPlay();

    // 3. Manejo de Interacción: Detener/Reanudar con el ratón
    const slideElement = document.querySelector('.slide');
    if (slideElement) {
        slideElement.addEventListener('mouseenter', () => clearInterval(interval));
        slideElement.addEventListener('mouseleave', () => startAutoPlay());
    }
    
    // 4. Función para manejar el clic en cualquier control (Flechas y Círculos)
    function handleControlClick(e) {
        // Buscamos el radio button que quedó marcado después del clic
        const checkedRadio = document.querySelector('.slide-open:checked');
        
        if (checkedRadio) {
            // Actualizar el estado actual del carrusel
            currentSlide = parseInt(checkedRadio.id.replace('slide-', ''));
            
            // Actualizar la visibilidad de los botones de las flechas
            updateControls(currentSlide);
            
            // Reiniciar el ciclo de auto-avance
            startAutoPlay();
        }
    }

    // 5. Agregar listeners de click a todos los controles
    document.querySelectorAll('.slide-control, .slide-circulo').forEach(control => {
        // Usamos addEventListener directamente sin el setTimeout, ya que el evento de click es síncrono
        // y el <label for="..."> ya habrá marcado el input antes de que esta función se ejecute completamente.
        control.addEventListener('click', handleControlClick);
    });
});

// =========================================================
// === CÓDIGO JAVASCRIPT: Lógica de Partículas y Mouse ===
// =========================================================

const canvas = document.getElementById('Canvas');
const ctx = canvas.getContext('2d');

// --- CONFIGURACIÓN CLAVE ---
const NUM_PARTICULAS = 40;
const TAMAÑO_PARTICULA = 50;
const RADIO_REPULSION = 35; // Distancia máxima en píxeles para que reaccionen
const FUERZA_REPULSION = 10; // Qué tan fuerte se alejarán (negativo para repeler)
const IMAGEN = new Image();
IMAGEN.src = 'assets/copo.png'; 

// Coordenadas del ratón
let mouse = {
    x: null,
    y: null
};
        

        
// Colores de bloques
const COLORES = [
    '#a45d06 ', '#d58625 ', '#7e531f '
];

let particulas = [];

// --- EVENTO DEL MOUSE ---
// Actualiza las coordenadas del ratón
window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
});

// Limpia las coordenadas si el ratón sale de la ventana
window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});


// --- MANEJO DEL CANVAS ---
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ---------------------------------------------------------
// Clase para representar cada partícula (bloque)
// ---------------------------------------------------------
class Particula {
    constructor(x, y, color, tamaño) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.tamaño = tamaño;
        this.velocidadY = Math.random() * 0.375 + 0.275; 
        this.velocidadX = (Math.random() - 0.5) * 0.5; 
    }

    // Mueve la partícula y aplica la interacción con el mouse
    actualizar() {
        // 1. Movimiento básico de caída
        this.y += this.velocidadY;
        this.x += this.velocidadX;
                
        // 2. Lógica de Interacción con el Mouse
        if (mouse.x !== null) {
            // Calcular la distancia entre la partícula y el ratón
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const distancia = Math.sqrt(dx * dx + dy * dy);

            // Si está dentro del radio de repulsión
            if (distancia < RADIO_REPULSION) {
                const fuerza = FUERZA_REPULSION / distancia; 
                        
                // Aplicar la fuerza en la dirección opuesta al ratón
                this.x += dx * fuerza;
                this.y += dy * fuerza;
                }
            }

            // 3. Reiniciar si sale de la pantalla
            if (this.y > canvas.height || this.x < -this.tamaño || this.x > canvas.width) {
                this.reiniciar();
            }
        }

        dibujar() {
            //ctx.fillStyle = this.color;
            //ctx.fillRect(this.x, this.y, this.tamaño, this.tamaño);
            ctx.drawImage(IMAGEN, this.x, this.y, this.tamaño, this.tamaño);
        }

        reiniciar() {
            this.x = Math.random() * canvas.width;
            this.y = -this.tamaño;
            this.color = COLORES[Math.floor(Math.random() * COLORES.length)];
            this.velocidadY = Math.random() * 0.5 + 0.5;
            this.velocidadX = (Math.random() - 0.5) * 0.5; 
        }
    }

    // ---------------------------------------------------------
    // Funciones de Inicialización y Animación
    // ---------------------------------------------------------
    function inicializarParticulas() {
        for (let i = 0; i < NUM_PARTICULAS; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height; 
            const color = COLORES[Math.floor(Math.random() * COLORES.length)];
            particulas.push(new Particula(x, y, color, TAMAÑO_PARTICULA));
        }
    }

    function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height); 
            
        particulas.forEach(p => {
            p.actualizar(); // Aquí se aplica el movimiento y la repulsión
            p.dibujar();
        });

        window.requestAnimationFrame(animar);
    }

    // --- INICIO ---
    inicializarParticulas();
    animar();

//---------------------------------------BACKGROUND-COLOR----------------------------------------------
const backgrounds = {
    "uno":   "#64A8F3ff",
    "dos":   "#4F91ECff",
    "tres":  "#387AE5ff",
    "cuatro": "#2C6CD9ff",
    "cinco":  "#1F5ECCff",
    "seis":   "#164FBFff",
    "siete":  "#0F40B3ff",
    "ocho":   "#0A339Fff",
    "nueve":  "#062882ff",
    "diez":   "#041C66ff"
};




function cambiarFondo() {
    const sections = document.querySelectorAll(".temporada_inv");
    const windowHeight = window.innerHeight;
    let found = false;

    for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top < windowHeight * 0.5 && rect.bottom > windowHeight * 0.3) {
            const id = section.id;
            const color = backgrounds[id];
            if (color && !found) {
                document.getElementById("temporada").style.backgroundColor = color;
                found = true;
            }
        }
    }

    if (!found) {
        document.getElementById("temporada").style.backgroundColor = "";
    }
}

window.addEventListener("scroll", cambiarFondo);
window.addEventListener("load", cambiarFondo);

//---------------------------------------MODO LECTURA----------------------------------------------


const boton = document.getElementById('modoLecturaBtn');
const cuerpo = document.body;

boton.addEventListener('click', () => {
    cuerpo.classList.toggle('modo-lectura');
});

/* -----------------------------------------------MODO LECTURA----------------------------------*/

// Esta función inicializa el traductor de Google
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'es', // Idioma original de la página
        includedLanguages: 'es,en,fr,it,de,pt', // Idiomas disponibles para traducir
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE // Diseño simple del traductor
    },
    'google_translate_element' // ID del contenedor donde se mostrará el traductor
    );
}

/* -----------------------------------------------ASIDE----------------------------------*/

function toggleSettingsBar() {
    document.getElementById('settings-bar').classList.toggle('open'); // La abre
}


/* -----------------------------------------------BARRA DE BUSQUEDA-RECONOCIMIENTO DE VOZ----------------------------------*/

/* Estilo y funcionalidad del botón---------------------------------------------------------------------------------*/
document.getElementById("search-button").addEventListener("click", function() {
    const micr =document.getElementById("start-btn")
    const input = document.getElementById("search-input");
    input.classList.toggle("abrir");
    input.placeholder = "Buscar.....";
    if (input.classList.contains("abrir")){
        input.placeholder = "Buscar.....";
            
        micr.classList.remove("microfono_cerrado");
        micr.classList.add("microfono_abierto");
    }
    else{
        input.placeholder="";
                
        micr.classList.remove("microfono_abierto");
        micr.classList.add("microfono_cerrado");
    }
    
});


/* Reconocimiento de voz---------------------------------------------------------------------------------*/
const RECONOCIMIENTOVOZ = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!RECONOCIMIENTOVOZ) {
    alert('Tu navegador no soporta el reconocimiento de voz');
}

const recognition = new RECONOCIMIENTOVOZ();
recognition.lang = 'es-ES';
recognition.interimResults = true;
recognition.continuous = true;

const transcriptionElement = document.getElementById('search-input');
const startBtn = document.getElementById('start-btn');
const audio = document.getElementById('audio');

let silenceTimer = null;
let isListening = false;

startBtn.addEventListener('click', () => {
    if (isListening) {
        recognition.stop();
        return;
    }

    // Reiniciar el audio al principio (por si ya se había reproducido antes)
    audio.currentTime = 0;   
    
    // Reproducir el audio
    audio.play()
        .then(() => {
            // Éxito en la reproducción
            console.log("Audio se reprodujo correctamente.");
        })
        .catch(error => {
            // Manejar errores de reproducción (ej. navegador bloquea la reproducción)
            console.error("Error al intentar reproducir el audio:", error);
        });    
    
    transcriptionElement.value = " Escuchando...";
    isListening = true;
    recognition.start();
});

recognition.addEventListener('result', (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
    }
    transcriptionElement.value = transcript.trim();

    clearTimeout(silenceTimer);
    silenceTimer = setTimeout(() => {
        recognition.stop();
    }, 2000);
});

recognition.addEventListener('end', () => {
    clearTimeout(silenceTimer);
    isListening = false;
    transcriptionElement.value += ' (Reconocimiento terminado)';
    // Reiniciar el audio al principio (por si ya se había reproducido antes)
    audio.currentTime = 0;   
    
    // Reproducir el audio
    audio.play()
        .then(() => {
            // Éxito en la reproducción
            console.log("Audio se reprodujo correctamente.");
        })
        .catch(error => {
            // Manejar errores de reproducción (ej. navegador bloquea la reproducción)
            console.error("Error al intentar reproducir el audio:", error);
        });      
});

//---------------------------------------ASIDE_FORMULARIO----------------------------------------------

document.addEventListener('DOMContentLoaded', function() {
    const botonRegistrar = document.getElementById("registrar");

    // Elementos de la interfaz que controlan la visibilidad del carrito
    const inicio_secion = document.getElementById("inicio_secion"); // El <fieldset> del formulario
    const tablaCarrito = document.getElementById('carrito');
    const botonComprar = document.getElementById('btn-comprar'); // Asegúrate de que este botón tiene el ID 'btn-comprar'
    
    // El elemento que contiene el mensaje inicial (asumiendo que tiene la clase o ID 'leyenda')
    const leyenda = inicio_secion ? inicio_secion.querySelector('p') : null; 
    
    // 1. Datos correctos (Credenciales de ejemplo)
    const nombre_correcto = "Camila Pacheco";
    const gmail_correcto = "cmpacdu@gmail.com";
    const contrasena_correcta = "holis08";

    // Verificar que el botón exista antes de agregar el event listener
    if (botonRegistrar && inicio_secion && tablaCarrito && botonComprar) {
        botonRegistrar.addEventListener("click", function() {
            
            // 2. Obtener los VALORES escritos por el usuario (usando .trim() para quitar espacios accidentales)
            const name_input = document.getElementById("name");
            const email_input = document.getElementById("email"); 
            const password_input = document.getElementById("password");
            
            const nombre_usuario = name_input ? name_input.value.trim() : '';
            const email_usuario = email_input ? email_input.value.trim() : '';
            const contrasena_usuario = password_input ? password_input.value.trim() : '';

            // 3. Lógica de Verificación de CREDENCIALES
            if (nombre_usuario === nombre_correcto && 
                email_usuario === gmail_correcto && 
                contrasena_usuario === contrasena_correcta) 
            {
                // =======================================================
                // ÉXITO DE INICIO DE SESIÓN
                // =======================================================

                alert("¡Inicio de sesión exitoso!"); 
                
                // a) Ocultar el formulario
                const form = inicio_secion.closest('form');
                if (form) {
                    form.style.display = 'none';
                }

                // b) Remover el mensaje inicial
                if (leyenda && inicio_secion.contains(leyenda)) {
                    leyenda.remove();
                }
                
                // d) Mostrar la tabla del carrito y el botón de Comprar (Control de visibilidad)
                tablaCarrito.classList.remove('hidden');
                botonComprar.classList.remove('hidden');

            } else {
                // =======================================================
                // FALLO DE INICIO DE SESIÓN
                // =======================================================
                alert("Error de inicio de sesión. Por favor, verifica tus credenciales.");
            }
        });
    }
});

// Función para abrir/cerrar el aside
function toggleSettingsBar() {
    document.getElementById('settings-bar').classList.toggle('open');
}

//-------------------------------------------------AGREGAR AL CARRITO----------------------------------------------

// =======================================================
// 1. VARIABLES GLOBALES Y FUNCIÓN HELPER
// =======================================================
let totalCarrito = 0;

/**
 * Limpia el texto del precio (ej. "$6,999") y lo convierte a un número decimal.
 * @param {string} precioTexto - El string de precio a limpiar.
 * @returns {number} El valor numérico del precio.
 */
function limpiarYConvertirPrecio(precioTexto) {
    // 1. Eliminar el símbolo '$'
    // 2. Reemplazar la coma (,) por un punto vacío si es separador de miles (asumiendo formato latinoamericano)
    // 3. Eliminar cualquier espacio
    const precioLimpio = precioTexto.replace('$', '').trim().replace(',', '');
    return parseFloat(precioLimpio);
}

// =======================================================
// 2. LÓGICA DE AÑADIR AL CARRITO Y CALCULAR TOTAL
// =======================================================
document.addEventListener('DOMContentLoaded', () => {
    // Referencias de elementos HTML
    const botones = document.querySelectorAll('.perfume_carrito');
    const tablaBody = document.querySelector('#carrito tbody');
    const elementoTotal = document.getElementById('total-carrito'); // El <h3> con el total
    const resumenDiv = document.getElementById('carrito-resumen'); // El div que contiene el total

    // Asegurarse de que el elemento total existe antes de proceder
    if (!elementoTotal || !resumenDiv) {
        console.error("Faltan los elementos #total-carrito o #carrito-resumen en el HTML.");
        return;
    }


    botones.forEach(boton => {
        boton.addEventListener('click', function() {
            
            // 2. Identificar el DIV padre (contenedor de datos)
            const divOrigen = this.closest('.perfume'); 
            if (!divOrigen) return;

            // 3. Extraer los datos (nombre: .nombre_p, precio: .precio)
            const nombre = divOrigen.querySelector('.nombre_p').textContent;
            const precioTexto = divOrigen.querySelector('.precio').textContent;

            // 4. LIMPIAR, CONVERTIR y SUMAR el precio
            const precioNumerico = limpiarYConvertirPrecio(precioTexto);
            
            if (!isNaN(precioNumerico)) {
                totalCarrito += precioNumerico;
            }

            // 5. Crear y añadir la nueva fila (<tr>) a la tabla
            const nuevaFila = document.createElement('tr');
            nuevaFila.innerHTML = `
                <td>${nombre}</td>
                <td>${precioTexto}</td> 
            `;
            tablaBody.appendChild(nuevaFila);

            // 6. ACTUALIZAR el DOM con el nuevo total
            elementoTotal.textContent = `Total: $${totalCarrito.toFixed(2)}`; 
            
            // Mostrar el resumen si estaba oculto
            resumenDiv.classList.remove('hidden'); 

            // 7. Deshabilitar el botón
            this.disabled = true;
            this.textContent = 'Añadido';
        });
    });
});


function comprar() {
    alert("Se ha realizado la compra");
}