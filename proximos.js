const contenedor = document.getElementById("contenedorEventos");
const buscador = document.getElementById("search");
const contenedorCategorias = document.getElementById("contenedorCategorias");

let eventos = data.evento.filter(evento =>
    evento.dato > data.currentDate
);

crearCategorias();
filtrarEventos();

function crearCategorias() {

    const categorias = [];

    eventos.forEach(evento => {

        if (!categorias.includes(evento.categoria)) {
            categorias.push(evento.categoria);
        }

    });

    contenedorCategorias.innerHTML = "";

    categorias.forEach(categoria => {

        const div = document.createElement("div");

        div.className = "form-check";

        div.innerHTML = `
            <input
                class="form-check-input categoria"
                type="checkbox"
                value="${categoria}"
            >
            <label class="form-check-label">
                ${categoria}
            </label>
        `;

        contenedorCategorias.appendChild(div);
    });

    document
        .querySelectorAll(".categoria")
        .forEach(check =>
            check.addEventListener("change", filtrarEventos)
        );
}

buscador.addEventListener("input", filtrarEventos);

function filtrarEventos() {

    const texto = buscador.value.toLowerCase();

    const categoriasSeleccionadas =
        [...document.querySelectorAll(".categoria:checked")]
        .map(check => check.value);

    let resultado = eventos.filter(evento =>
        evento.nombre.toLowerCase().includes(texto)
    );

    if (categoriasSeleccionadas.length > 0) {

        resultado = resultado.filter(evento =>
            categoriasSeleccionadas.includes(evento.categoria)
        );
    }

    pintarEventos(resultado);
}

function pintarEventos(array) {

    contenedor.innerHTML = "";

    if (array.length === 0) {

        contenedor.innerHTML = `
            <div class="col-12 text-center">
                <h2>No se encontraron resultados</h2>
            </div>
        `;

        return;
    }

    array.forEach(evento => {

        contenedor.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card h-100">

                    <img src="${evento.imagen}" class="card-img-top">

                    <div class="card-body d-flex flex-column">

                        <h5>${evento.nombre}</h5>

                        <p>${evento.descripcion}</p>

                        <p><strong>$${evento.precio}</strong></p>

                        <a href="details.html?id=${evento.id}"
                           class="btn btn-danger mt-auto">
                           Ver más
                        </a>

                    </div>

                </div>
            </div>
        `;
    });
}