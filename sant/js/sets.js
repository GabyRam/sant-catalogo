const SET_CROP_LEGGING = {
    nombre: 'Set Crop Top + Legging Cintura V',
    codigo: 'SET-CROP-LEGGING-V',
    productos: [
        {
            id: 'crop',
            nombre: 'Crop Top Cuello Redondo',
            codigo: 'CROPTOPKW-001',
            precio: obtenerPrecio('Crop Top'),
            tallas: ['CH', 'M', 'L', 'XL'],
            colores: [
                { nombre: 'Negro', bg: '#000000', imagen: '../images/crop-tops/crop-negro.jpg' },
                { nombre: 'Blanco', bg: '#f4f2ee', imagen: '../images/crop-tops/crop-blanco.jpg' },
                { nombre: 'Lavanda', bg: '#8b85a8', imagen: '../images/crop-tops/crop-lavanda.png' },
                { nombre: 'Azul', bg: '#adc1f3', imagen: '../images/crop-tops/crop-azul.jpg' },
                { nombre: 'Azul marino', bg: '#394869', imagen: '../images/crop-tops/crop-azul-marino.jpg' },
                { nombre: 'Gris Claro', bg: '#9f9fa9', imagen: '../images/crop-tops/crop-gris.jpg' },
                { nombre: 'Gris oxford', bg: '#616161', imagen: '../images/crop-tops/crop-gris-oxford.jpg' },
                { nombre: 'Verde Jade', bg: '#2a6c7e', imagen: '../images/crop-tops/crop-esmeralda.jpg' },
                { nombre: 'Vino', bg: '#591a2d', imagen: '../images/crop-tops/crop-vino.jpg' }
            ]
        },
        {
            id: 'legging',
            nombre: 'Legging Cintura V',
            codigo: 'LEGGINGKW-001',
            precio: obtenerPrecio('Leggings'),
            tallas: ['CH', 'M', 'L', 'XL'],
            colores: [
                { nombre: 'Azul Rey', bg: '#214bd1', imagen: '../images/leggings/legging-azul-rey.jpeg', noTallas: ['XL'] },
                { nombre: 'Negro', bg: '#000000', imagen: '../images/leggings/legging-negro-V.jpg' },
                { nombre: 'Lavanda', bg: '#a799bc', imagen: '../images/leggings/legging-lavanda.jpg' },
                { nombre: 'Azul', bg: '#adc1f4', imagen: '../images/leggings/legging-azul.jpg' },
                { nombre: 'Azul marino', bg: '#2a385b', imagen: '../images/leggings/legging-azul-marino.jpg' },
                { nombre: 'Gris Oxford', bg: '#808080', imagen: '../images/leggings/legging-gris.jpg' }
            ]
        }
    ]
};
const SET_CROP_LEGGING_PRECIO = SET_CROP_LEGGING.productos.reduce(
    (total, producto) => total + producto.precio,
    0
);

let setInventario = {};
let setCantidad = 1;
let setModalRequest = 0;

setSelect('setCropLeggingPrecio').textContent =
    `$${SET_CROP_LEGGING_PRECIO.toLocaleString('es-MX')} MXN`;
setSelect('setModalPrecio').textContent =
    `$${SET_CROP_LEGGING_PRECIO.toLocaleString('es-MX')} MXN`;

function setSelect(id) {
    return document.getElementById(id);
}

function setSeleccion(producto) {
    return {
        producto,
        color: setSelect(`set${producto.id === 'crop' ? 'Crop' : 'Legging'}Color`).value,
        talla: setSelect(`set${producto.id === 'crop' ? 'Crop' : 'Legging'}Talla`).value
    };
}

function setTallaPermitida(producto, color) {
    const colorConfig = producto.colores.find(item => item.nombre === color);
    return producto.tallas.filter(talla => !colorConfig?.noTallas?.includes(talla));
}

function setRenderTallas(producto) {
    const prefix = producto.id === 'crop' ? 'setCrop' : 'setLegging';
    const tallaInput = setSelect(`${prefix}Talla`);
    const anterior = tallaInput.value;
    const color = setSelect(`${prefix}Color`).value;
    const tallas = setTallaPermitida(producto, color);
    const stockData = setInventario[producto.id];

    if (!tallas.includes(anterior)) tallaInput.value = '';
    setSelect(`${prefix}Tallas`).innerHTML = tallas.map(talla => {
        const variante = stockData?.find(item =>
            item.talla === talla && item.color === color
        );
        const agotada = variante && variante.cantidad === 0;
        const seleccionada = tallaInput.value === talla;
        return `<button type="button" class="set-talla${seleccionada ? ' seleccionada' : ''}"
            aria-pressed="${seleccionada}" ${agotada ? 'disabled' : ''}
            onclick="seleccionarTallaSet('${producto.id}', '${talla}')">${talla}</button>`;
    }).join('');
}

function renderColoresSet(producto) {
    const prefix = producto.id === 'crop' ? 'setCrop' : 'setLegging';
    const input = setSelect(`${prefix}Color`);
    setSelect(`${prefix}Colores`).innerHTML = producto.colores.map(color => {
        const seleccionada = input.value === color.nombre;
        return `<button type="button" class="set-swatch${seleccionada ? ' seleccionada' : ''}"
            style="--set-swatch-color:${color.bg}" aria-label="${color.nombre}"
            aria-pressed="${seleccionada}"
            onclick="seleccionarColorSet('${producto.id}', '${color.nombre}')"></button>`;
    }).join('');
    setSelect(`${prefix}ColorNombre`).textContent = input.value || 'Elige un color';
}

function seleccionarColorSet(productoId, colorNombre) {
    const producto = SET_CROP_LEGGING.productos.find(item => item.id === productoId);
    const prefix = productoId === 'crop' ? 'setCrop' : 'setLegging';
    const color = producto.colores.find(item => item.nombre === colorNombre);
    setSelect(`${prefix}Color`).value = colorNombre;
    setSelect(`${prefix}Talla`).value = '';
    renderColoresSet(producto);
    setRenderTallas(producto);
    actualizarImagenSet(producto, color);
    actualizarEstadoSet();
}

function seleccionarTallaSet(productoId, talla) {
    const producto = SET_CROP_LEGGING.productos.find(item => item.id === productoId);
    const prefix = productoId === 'crop' ? 'setCrop' : 'setLegging';
    setSelect(`${prefix}Talla`).value = talla;
    setRenderTallas(producto);
    actualizarEstadoSet();
}

function actualizarImagenSet(producto, color) {
    const imagen = setSelect('setModalImagen');
    imagen.src = color.imagen;
    imagen.alt = `${producto.nombre} color ${color.nombre}`;
    setSelect('setModalImagenLabel').textContent = `${producto.nombre} · ${color.nombre}`;
}

function setDisponibilidad(seleccion) {
    const stockData = setInventario[seleccion.producto.id];
    if (!seleccion.color || !seleccion.talla) return { cantidad: null, mensaje: 'Elige color y talla.' };
    if (!stockData) return { cantidad: null, mensaje: 'No se pudo consultar el inventario; disponibilidad por confirmar.' };

    const variante = stockData.find(item =>
        item.talla === seleccion.talla && item.color === seleccion.color
    );
    if (!variante || variante.cantidad === 0) {
        return { cantidad: 0, mensaje: 'Esta combinación no está disponible.' };
    }
    const enCarrito = carrito.reduce((total, item) => {
        const componentes = item.componentes || [item];
        const unidades = componentes
            .filter(componente =>
                componente.codigo === seleccion.producto.codigo &&
                componente.talla === seleccion.talla &&
                componente.color === seleccion.color
            )
            .length;
        return total + unidades * item.cantidad;
    }, 0);
    const disponible = Math.max(0, variante.cantidad - enCarrito);
    return {
        cantidad: disponible,
        mensaje: disponible ? `${disponible} disponible(s).` : 'No hay más piezas disponibles para esta combinación.'
    };
}

function actualizarEstadoSet() {
    const selecciones = SET_CROP_LEGGING.productos.map(setSeleccion);
    let maximo = Infinity;
    let listo = true;

    selecciones.forEach(seleccion => {
        const prefijo = seleccion.producto.id === 'crop' ? 'setCrop' : 'setLegging';
        const estado = setDisponibilidad(seleccion);
        const mensaje = setSelect(`${prefijo}Stock`);
        mensaje.textContent = estado.mensaje;
        mensaje.classList.toggle('agotado', estado.cantidad === 0);

        if (!seleccion.color || !seleccion.talla || estado.cantidad === 0) listo = false;
        if (estado.cantidad !== null) maximo = Math.min(maximo, estado.cantidad);
    });

    const agregarBtn = setSelect('setAgregarBtn');
    agregarBtn.disabled = !listo;
    const cantidadOutput = setSelect('setCantidad');
    if (Number.isFinite(maximo) && maximo > 0 && setCantidad > maximo) {
        setCantidad = maximo;
        cantidadOutput.value = String(setCantidad);
        cantidadOutput.textContent = String(setCantidad);
    }
    const botonesCantidad = setSelect('setModal').querySelectorAll('.set-cantidad button');
    botonesCantidad[0].disabled = !listo || setCantidad <= 1;
    botonesCantidad[1].disabled = !listo || (Number.isFinite(maximo) && setCantidad >= maximo);
}

async function abrirSelectorSet() {
    const modal = setSelect('setModal');
    const requestId = ++setModalRequest;
    setInventario = {};
    setCantidad = 1;
    setSelect('setCantidad').value = '1';
    setSelect('setCantidad').textContent = '1';

    SET_CROP_LEGGING.productos.forEach(producto => {
        const prefijo = producto.id === 'crop' ? 'setCrop' : 'setLegging';
        setSelect(`${prefijo}Color`).value = '';
        setSelect(`${prefijo}Talla`).value = '';
        setSelect(`${prefijo}Stock`).textContent = 'Consultando inventario…';
        renderColoresSet(producto);
        setRenderTallas(producto);
    });
    setSelect('setModalImagen').src = '../images/lifestyle/conjunto-azul-rey.jpg';
    setSelect('setModalImagen').alt = 'Modelo con Crop Top y Legging Cintura V';
    setSelect('setModalImagenLabel').textContent = 'Vista del conjunto';

    modal.hidden = false;
    setSelect('setModalBackdrop').classList.add('visible');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modal.classList.add('visible'));
    actualizarEstadoSet();

    const resultados = await Promise.all(SET_CROP_LEGGING.productos.map(async producto => ({
        id: producto.id,
        stock: await consultarStock(producto.codigo)
    })));
    if (requestId !== setModalRequest) return;

    resultados.forEach(resultado => {
        setInventario[resultado.id] = resultado.stock;
    });
    SET_CROP_LEGGING.productos.forEach(producto => {
        setRenderTallas(producto);
        renderColoresSet(producto);
    });
    actualizarEstadoSet();
    setSelect('setCropColores').querySelector('button')?.focus();
}

function cerrarSelectorSet() {
    setModalRequest++;
    setSelect('setModal').classList.remove('visible');
    setSelect('setModalBackdrop').classList.remove('visible');
    document.body.style.overflow = '';
    window.setTimeout(() => {
        if (!setSelect('setModal').classList.contains('visible')) {
            setSelect('setModal').hidden = true;
        }
    }, 300);
}

function cambiarCantidadSet(cambio) {
    const selecciones = SET_CROP_LEGGING.productos.map(setSeleccion);
    const cantidades = selecciones.map(setDisponibilidad).map(estado => estado.cantidad);
    const maximo = cantidades.every(cantidad => cantidad !== null)
        ? Math.min(...cantidades)
        : Infinity;
    setCantidad = Math.max(1, Math.min(maximo, setCantidad + cambio));
    setSelect('setCantidad').value = String(setCantidad);
    setSelect('setCantidad').textContent = String(setCantidad);
    actualizarEstadoSet();
}

function agregarSetAlCarrito() {
    const componentes = SET_CROP_LEGGING.productos.map(producto => {
        const seleccion = setSeleccion(producto);
        const disponibilidad = setDisponibilidad(seleccion);
        if (!seleccion.color || !seleccion.talla || disponibilidad.cantidad === 0) return null;
        return {
            nombre: producto.nombre,
            codigo: producto.codigo,
            precio: producto.precio,
            talla: seleccion.talla,
            color: seleccion.color,
            stock: disponibilidad.cantidad
        };
    });

    if (componentes.some(componente => !componente)) {
        actualizarEstadoSet();
        return;
    }

    const stock = componentes.every(componente => componente.stock !== null)
        ? Math.min(...componentes.map(componente => componente.stock))
        : null;
    agregarSetSeleccionado({
        nombre: SET_CROP_LEGGING.nombre,
        codigo: SET_CROP_LEGGING.codigo,
        precio: componentes.reduce((total, componente) => total + componente.precio, 0),
        talla: '—',
        color: '—',
        stock,
        componentes
    }, setCantidad);
    cerrarSelectorSet();
}

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !setSelect('setModal').hidden) cerrarSelectorSet();
});
