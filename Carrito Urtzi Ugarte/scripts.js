class Carrito {
    constructor() {
        this.productos = [];
        this.currency = "€";
    }

    agregarProducto(producto, unidades = 1) {
        const existente = this.productos.find(p => p.sku === producto.SKU);
        if (existente) {
            existente.quantity += unidades;
        } else {
            this.productos.push({
                sku: producto.SKU,
                title: producto.title,
                price: parseFloat(producto.price),
                quantity: unidades
            });
        }
    }

    actualizarUnidades(sku, unidades) {
        const producto = this.productos.find(p => p.sku === sku);
        if (producto) {
            producto.quantity = unidades;
            if (unidades <= 0) {
                this.productos = this.productos.filter(p => p.sku !== sku);
            }
        } else if (unidades > 0) {
            const productoNuevo = this.todosLosProductos.find(p => p.SKU === sku);
            if (productoNuevo) this.agregarProducto(productoNuevo, unidades);
        }
    }

    obtenerCarrito() {
        const total = this.productos.reduce((acc, p) => acc + p.price * p.quantity, 0);
        return {
            total: total.toFixed(2),
            currency: this.currency,
            products: this.productos
        };
    }
}

// JSON cargado directamente (sin fetch)
const productos = [
    { "SKU": "IPHONE17PRO", "title": "iPhone 17 Pro", "price": "938.99" },
    { "SKU": "FUNDA", "title": "Funda", "price": "49.99" },
    { "SKU": "CABLEUSB-C", "title": "Cable", "price": "29.99" },
    { "SKU": "PROTECTORDEPANTALLA", "title": "Protector de Pantalla", "price": "19.99" },
    { "SKU": "AIRPODSPRO3", "title": "AirPods Pro 3", "price": "249.99" },
    { "SKU": "IPADPRO", "title": "iPad Pro", "price": "649.99" },
    { "SKU": "MACBOOKPRO", "title": "Macbook Pro", "price": "1949.99" }
];

const cuerpoTabla = document.getElementById("cuerpoTabla");
const totalFinal = document.getElementById("totalFinal");
const carrito = new Carrito();

function inicializar() {
    carrito.todosLosProductos = productos;

    productos.forEach(producto => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
      <td class="tituloProducto">${producto.title}</td>
      <td>
        <div class="contenedorCantidad">
          <input type="number" min="0" value="0" id="input-${producto.SKU}">
        </div>
      </td>
      <td>${producto.price} €</td>
      <td id="total-${producto.SKU}">0 €</td>
    `;

        cuerpoTabla.appendChild(fila);

        const input = fila.querySelector("input");
        const totalCelda = fila.querySelector(`#total-${producto.SKU}`);

        input.addEventListener("input", e => {
            const unidades = parseInt(e.target.value) || 0;
            carrito.actualizarUnidades(producto.SKU, unidades);

            totalCelda.textContent = `${(producto.price * unidades).toFixed(2)} €`;
            actualizarCarrito();
        });
    });
}

function actualizarCarrito() {
    const carritoInfo = carrito.obtenerCarrito();
    const productosCarritoDiv = document.getElementById("productosCarrito");

    productosCarritoDiv.innerHTML = "";

    carritoInfo.products.forEach(p => {
        const linea = document.createElement("div");
        linea.classList.add("lineaCompra");
        linea.textContent = `${p.title}: ${p.quantity} unidades`;
        productosCarritoDiv.appendChild(linea);
    });

    totalFinal.textContent = `${carritoInfo.total} ${carritoInfo.currency}`;
}


function actualizarTotal() {
    const info = carrito.obtenerCarrito();
    totalFinal.textContent = `${info.total} ${info.currency}`;
}

inicializar();
