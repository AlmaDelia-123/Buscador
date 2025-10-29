import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../dist/public/css/main.css';
import SweetAlert2 from 'sweetalert2';

// Obtener los elementos del HTML
const texto = document.getElementById('bloqueTexto');
const palabra = document.getElementById('palabra');
const palabra_new = document.getElementById('palabra_new');
const btnBuscar = document.getElementById('btnBuscar');
const btnLimpiar = document.getElementById('btnLimpiar');
const resultado = document.getElementById('resultado');

// Cuando se presiona el botón Buscar
btnBuscar.addEventListener('click', () => {
    const frase = texto.value;
    const palabraBuscar = palabra.value;
    const palabraNueva = palabra_new.value;

    // Validar que los campos no estén vacíos
    if (frase === '' || palabraBuscar === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Por favor, ingresa una frase y una palabra para buscar.',
        });
        return;
    }

    // Crear expresión regular para buscar coincidencias sin importar mayúsculas/minúsculas
    const regex = new RegExp(`(${palabraBuscar})`, 'gi');

    // Buscar coincidencias en el texto
    const coincidencias = frase.match(regex);

    // Si no hay coincidencias
    if (!coincidencias) {
        SweetAlert2.fire({
            icon: 'info',
            title: 'Sin resultados',
            text: `No se encontraron coincidencias para "${palabraBuscar}".`,
        });
        resultado.innerHTML = frase; // Muestra el texto sin marcar
        return;
    }

    // Reemplazar coincidencias por texto remarcado
    const resaltado = frase.replace(regex, '<mark>$1</mark>');
    resultado.innerHTML = resaltado;

    // Mostrar alerta con el número de coincidencias encontradas
    SweetAlert2.fire({
        icon: 'success',
        title: 'Búsqueda completada',
        text: `Se encontraron ${coincidencias.length} coincidencia(s) de "${palabraBuscar}".`,
        timer: 2500,
        showConfirmButton: false,
    });
});

// Botón para limpiar todo
btnLimpiar.addEventListener('click', () => {
    texto.value = '';
    palabra.value = '';
    palabra_new.value = '';
    resultado.innerHTML = '';
});
// Botón para cambiar palabra
btnCambiar.addEventListener('click', () => {
    const frase = texto.value;
    const palabraBuscar = palabra.value;
    const palabraNueva = palabra_new.value;

    // Validar que los campos no estén vacíos
    if (frase === '' || palabraBuscar === '' || palabraNueva === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Por favor, ingresa una frase, una palabra para buscar y una palabra nueva.',
        });
        return;
    }

    // Crear expresión regular para buscar coincidencias sin importar mayúsculas/minúsculas
    const regex = new RegExp(`(${palabraBuscar})`, 'gi');

    // Buscar coincidencias en el texto
    const coincidencias = frase.match(regex);

    // Si no hay coincidencias
    if (!coincidencias) {
        SweetAlert2.fire({
            icon: 'info',
            title: 'Sin resultados',
            text: `No se encontraron coincidencias para "${palabraBuscar}".`,
        });
        resultado.innerHTML = frase; // Muestra el texto sin cambios
        return;
    }

    // Reemplazar coincidencias por la palabra nueva
    const cambiado = frase.replace(regex, palabraNueva);
    resultado.innerHTML = cambiado;

    // Mostrar alerta con el número de coincidencias cambiadas
    SweetAlert2.fire({
        icon: 'success',
        title: 'Cambio completado',
        text: `Se cambiaron ${coincidencias.length} coincidencia(s) de "${palabraBuscar}" por "${palabraNueva}".`,
        timer: 2500,
        showConfirmButton: false,
    });
});
