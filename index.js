const [, , metodo, recurso, ...parametros] = process.argv;
const baseUrl = 'https://fakestoreapi.com/products';

if (metodo === 'GET' && recurso === 'products') {
    // Consultar todos los productos
    fetch(baseUrl)
        .then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.log('Error:', err));
}

// Consultar un producto específico
else if (metodo === 'GET' && recurso.indexOf('products/') === 0) {
    const partes = recurso.split('/');
    const productId = partes.length > 1 ? partes[1] : null;

    if (!productId) {
        console.log('Debes indicar el ID del producto');
    } else {        
        fetch(baseUrl + '/' + productId)
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.log('Error:', err));
    }
}

// crear un producto nuevo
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
else if (metodo === 'DELETE' && recurso.indexOf('products/') === 0) {
    const partes = recurso.split('/');
    const productId = partes.length > 1 ? partes[1] : null;

    if (!productId) {
        console.log('Debes indicar el ID del producto a eliminar');
    } else {
        fetch(baseUrl + '/' + productId, {
            method: 'DELETE'
        })
            .then(res => res.json())
            .then(data => console.log('Producto eliminado:', data))
            .catch(err => console.log('Error:', err));
    }
}

else {
    console.log('Comando no reconocido. Revisa los argumentos.');
}