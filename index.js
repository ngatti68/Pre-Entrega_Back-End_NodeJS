const [, , metodoRaw, recursoRaw, ...parametros] = process.argv;

const metodo = metodoRaw?.toUpperCase();
const recurso = recursoRaw?.toLowerCase();
const baseUrl = 'https://fakestoreapi.com/products';

function obtenerProductIdValido(recurso) {
    const partes = recurso.split('/');
    const productId = partes.length > 1 ? partes[1].split('?')[0] : null;
    const esEnteroPositivo = /^[1-9]\d*$/.test(productId);
    return esEnteroPositivo ? productId : null;
}

// Consultar todos los productos
if (metodo === 'GET' && recurso === 'products') {
    fetch(baseUrl)
        .then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.log('Error:', err));
}

// Consultar un producto específico
else if (metodo === 'GET' && recurso?.startsWith('products/')) {
    const productId = obtenerProductIdValido(recurso);

    if (!productId) {
        console.log('Debes indicar un ID de producto válido (entero mayor que cero)');
    } else {
        fetch(baseUrl + '/' + productId)
            .then(async res => {
                if (!res.ok) {
                    console.log(`Producto con ID ${productId} no encontrado (status ${res.status})`);
                    return;
                }
                try {
                    const data = await res.json();
                    console.log(data);
                } catch (err) {
                    console.log(`Producto con ID ${productId} no encontrado`);
                }
            })
            .catch(err => console.log('Error en la solicitud:', err.message));
    }
}

// Crear un producto nuevo
else if (metodo === 'POST' && recurso === 'products') {
    const [title, price, category] = parametros;

    if (!title || !price || !category) {
        console.log('Faltan datos: <title> <price> <category>');
    } else {
        const nuevoProducto = {
            title: title,
            price: parseFloat(price),
            description: ' ',
            image: ' ',
            category: category
        };

        fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoProducto)
        })
            .then(res => res.json())
            .then(data => console.log('Producto creado:', data))
            .catch(err => console.log('Error:', err));
    }
}

// Eliminar un producto
else if (metodo === 'DELETE' && recurso?.startsWith('products/')) {
    const productId = obtenerProductIdValido(recurso);

    if (!productId) {
        console.log('Debes indicar un ID de producto válido (entero mayor que cero)');
    } else {
        fetch(baseUrl + '/' + productId, {
            method: 'DELETE'
        })
            .then(async res => {
                if (!res.ok) {
                    console.log(`No se pudo eliminar el producto con ID ${productId} (status ${res.status})`);
                    return;
                }
                try {
                    const data = await res.json();
                    console.log('Producto eliminado:', data);
                } catch (err) {
                    console.log(`No se pudo eliminar el producto con ID ${productId}`);
                }
            })
            .catch(err => console.log('Error en la solicitud:', err.message));
    }
}

else {
    console.log('Comando no reconocido. Revisa los argumentos.');
}