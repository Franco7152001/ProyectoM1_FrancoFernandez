const selectorTamano = document.getElementById(`tamano-paleta`);
const selectorFormato = document.getElementById(`formato-color`);
const btnGenerar = document.getElementById(`btn-generar`);
const contenedorPaleta = document.getElementById(`contenedor-paleta`);
const toast = document.getElementById(`toast`);

let paletaActual = [];
let timeoutToast;

function generarColorHSL() {
    const h = Math.floor(Math.random() * 361);
    const s = Math.floor(Math.random() * 61) + 30;
    const l = Math.floor(Math.random() * 51) + 25;
    return { h, s, l };
}

function hslAHex(h, s, l) {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, `0`);
    }
    return `#${f(0)}${f(8)}${f(4)}` .toUpperCase();
}

function crearObjetoColor() {
    const { h, s, l } = generarColorHSL();
    return {
        hsl: `hsl(${h}, ${s}%, ${l}%)`,
        hex: hslAHex(h, s, l),
        bloqueado: false
    };
}

function guardarEnLocalStorage() {
    localStorage.setItem(`paletaGuardada`, JSON.stringify(paletaActual));
    localStorage.setItem(`tamanoGuardado`, selectorTamano.value);
    localStorage.setItem(`formatoGuardado`, selectorFormato.value);
}

function cargarDesdeLocalStorage() {
    const paletaGuardada = localStorage.getItem(`paletaGuardada`);
    const tamanoGuardado = localStorage.getItem(`tamanoGuardado`);
    const formatoGuardado = localStorage.getItem(`formatoGuardado`);

    if (tamanoGuardado) selectorTamano.value = tamanoGuardado;
    if (formatoGuardado) selectorFormato.value = formatoGuardado;
    
    if (paletaGuardada) {
        paletaActual = JSON.parse(paletaGuardada);
        renderizarPaleta();
    } else {
        generarNuevaPaleta(false);
    }
}

function generarNuevaPaleta(mostrarAviso = true) {
    const cantidad = parseInt(selectorTamano.value, 10);
    const nuevaPaleta = [];

    for (let i = 0; i < cantidad; i++) {
        if (paletaActual[i] && paletaActual[i].bloqueado) {
            nuevaPaleta.push(paletaActual[i]);
        } else {
            nuevaPaleta.push(crearObjetoColor());
        }
    }
    paletaActual = nuevaPaleta;
    guardarEnLocalStorage();
    renderizarPaleta();

    if (mostrarAviso) {
        mostrarToast(`Paleta de ${cantidad} colores generada`);
    }
}

function renderizarPaleta() {
    const formato = selectorFormato.value;
    contenedorPaleta.innerHTML = ``;

    paletaActual.forEach((colorObj, indice) => {
        const codigoTexto = formato === `HEX` ? colorObj.hex : colorObj.hsl;
        
        const tarjeta = document.createElement(`article`);
        tarjeta.className = `tarjeta-color`;

        const muestra = document.createElement(`div`);
        muestra.className = `muestra-color`;
        muestra.style.backgroundColor = colorObj.hex;
        muestra.title = `Haz click para copiar el color` ;
        muestra.addEventListener(`click`, () => copiarAlPortapapeles(codigoTexto));

        const info = document.createElement(`div`);
        info.className = `info-color` ;

        const textoCodigo = document.createElement(`span`);
        textoCodigo.className = `codigo-color`;
        textoCodigo.textContent = codigoTexto;
        textoCodigo.title = `Haz click para copiar el color` ;
        textoCodigo.addEventListener(`click`, () => copiarAlPortapapeles(codigoTexto));

        const btnBloquear = document.createElement(`button`);
        btnBloquear.type = `button`; 
        btnBloquear.className = `btn-bloquear ${colorObj.bloqueado ? `bloqueado` : ``}`;
        btnBloquear.textContent = colorObj.bloqueado ? `🔒` : `🔓` ;
        btnBloquear.setAttribute(`aria-label`, colorObj.bloqueado ? `Desbloquear color` : `Bloquear color`);
        btnBloquear.title = colorObj.bloqueado ? `Desbloquear color` : `Bloquear color`;

        btnBloquear.addEventListener(`click`, () => {
            paletaActual[indice].bloqueado = !paletaActual[indice].bloqueado;
            guardarEnLocalStorage();
            renderizarPaleta();
        });

        info.append(textoCodigo, btnBloquear);
        tarjeta.append(muestra, info);
        contenedorPaleta.appendChild(tarjeta);
    });
}

async function copiarAlPortapapeles(texto) {
    try {
        await navigator.clipboard.writeText(texto);
        mostrarToast(`¡Copiado: ${texto}!`);
    } catch (error) {
        mostrarToast(`No se pudo copiar el color`);    
    }
    
}

function mostrarToast(mensaje) {
    toast.textContent = mensaje;
    toast.classList.add(`visible`);

    clearTimeout(timeoutToast);
    timeoutToast = setTimeout(() => {
        toast.classList.remove(`visible`);
    }, 2500);
}

btnGenerar.addEventListener(`click`, () => generarNuevaPaleta(true));
selectorTamano.addEventListener(`change`, () => generarNuevaPaleta(true));
selectorFormato.addEventListener(`change`, () => {
    guardarEnLocalStorage();
    renderizarPaleta();
});

cargarDesdeLocalStorage();