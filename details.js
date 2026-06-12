const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));

const evento = data.evento.find(e => e.id === id);

const detalle = document.getElementById("detalle");


detalle.innerHTML = `
    <div class="container mt-5">
        <div class="card shadow mx-auto" style="max-width: 600px;">
            <img src="${evento.imagen}" class="card-img-top" alt="${evento.nombre}">

            <div class="card-body text-center">
                <h1 class="card-title">${evento.nombre}</h1>

                <p class="card-text">${evento.descripcion}</p>

                <p><strong>Categoría:</strong> ${evento.categoria}</p>
                <p><strong>Fecha:</strong> ${evento.dato}</p>
                <p><strong>Precio:</strong> $${evento.precio}</p>

                <a href="index.html" class="btn btn-danger">
                    Volver al inicio
                </a>
            </div>
        </div>
    </div>
`;