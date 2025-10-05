# 🛒 Pre-Entrega Proyecto Back-End Node JS

Este proyecto forma parte de la Pre-Entrega del curso de Backend con Node.js. El objetivo es integrar conceptos clave como estructuras de código, consumo de APIs y lógica dinámica para construir una herramienta funcional que permita gestionar productos de una tienda en línea directamente desde la terminal.

## 🚀 Tecnologías Utilizadas

- Node.js
- ESModules
- API FakeStore (https://fakestoreapi.com)
- npm scripts

## 📁 Configuración Inicial

1. Clona este repositorio:
   ```bash
   git clone https://github.com/ngatti68/Pre-Entrega_Back-End_NodeJS.git
   cd Pre-Entrega_Back-End_NodeJS
   ```

2. Inicializa el proyecto:
   ```bash
   npm init -y
   ```

3. Asegurate de tener en tu `package.json`:
   ```json
   {
     "type": "module",
     "scripts": {
       "start": "node index.js"
     }
   }
   ```

4. El punto de entrada del programa es `index.js`.

## 🧠 Lógica de Gestión de Productos

El sistema interpreta comandos ingresados por terminal para interactuar con la API FakeStore. A continuación se detallan los comandos disponibles:

### 🔍 Consultar Todos los Productos

```bash
npm run start GET products
```
Realiza una petición GET a la API y muestra todos los productos disponibles.

---

### 🔎 Consultar un Producto Específico

```bash
npm run start GET products/<productId>
```
Ejemplo:
```bash
npm run start GET products/15
```
Devuelve los datos del producto con el ID indicado.

---

### 🆕 Crear un Producto Nuevo

```bash
npm run start POST products <title> <price> <category>
```
Ejemplo:
```bash
npm run start POST products T-Shirt-Rex 300 remeras
```
Envía una petición POST para crear un nuevo producto con los datos proporcionados.

---

### ❌ Eliminar un Producto

```bash
npm run start DELETE products/<productId>
```
Ejemplo:
```bash
npm run start DELETE products/7
```
Envía una petición DELETE para eliminar el producto con el ID indicado.

---

## 📦 Estructura del Proyecto

```
Pre-Entrega_Back-End_NodeJS/
├── index.js
├── package.json
└── README.md
```

## 📌 Notas

- Todos los comandos deben ejecutarse desde la raíz del proyecto.
- Se recomienda validar los datos antes de enviarlos a la API.
- La API FakeStore es pública y puede tener limitaciones o respuestas variables.

## 🧑‍💻 Autor

Proyecto desarrollado por Norberto Gatti como parte del curso de Back-End / Node JS de `<Talento Tech/>`.