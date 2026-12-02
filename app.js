
const API_URL = "http://localhost:8081/api/estudiantes";

// Obtener referencias del formulario y la tabla
const formulario = document.getElementById("formEstudiante");
const tabla = document.getElementById("tablaEstudiantes");

// Cargar estudiantes al iniciar la página
document.addEventListener("DOMContentLoaded", listarEstudiantes);

// FUNCIÓN 1: LISTAR ESTUDIANTES
async function listarEstudiantes() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("Error al obtener estudiantes");
        }

        const estudiantes = await respuesta.json();

        tabla.innerHTML = "";

        estudiantes.forEach(estudiante => {
            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${estudiante.id}</td>
                <td>${estudiante.nombres}</td>
                <td>${estudiante.apellidos}</td>
                <td>${estudiante.dni ?? ""}</td>
                <td>${estudiante.correo}</td>
                <td>
                    <button class="btn btn-sm btn-warning"
                        onclick="editarEstudiante(${estudiante.id})">
                        Editar
                    </button>
                    <button class="btn btn-sm btn-danger"
                        onclick="eliminarEstudiante(${estudiante.id})">
                        Eliminar
                    </button>
                </td>
            `;

            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error("Error:", error);
        alert("No se pudieron cargar los estudiantes.");
    }
}

// FUNCIÓN 2: REGISTRAR ESTUDIANTE
formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const estudiante = {
        nombres: document.getElementById("nombres").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        dni: document.getElementById("dni").value.trim(),
        correo: document.getElementById("correo").value.trim()
    };

    if (!/^\d{8}$/.test(estudiante.dni)) {
        alert("El DNI debe tener exactamente 8 números.");
        return;
    }

    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(estudiante)
        });

        if (!respuesta.ok) {
            throw new Error("No se pudo registrar el estudiante");
        }

        alert("¡Estudiante registrado correctamente!");

        formulario.reset();
        await listarEstudiantes();

    } catch (error) {
        console.error("Error:", error);
        alert("Error al registrar. Verifica los datos y el DNI.");
    }
});

// FUNCIÓN 3: EDITAR ESTUDIANTE
async function editarEstudiante(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`);

        if (!respuesta.ok) {
            throw new Error("No se encontró el estudiante");
        }

        const estudiante = await respuesta.json();

        document.getElementById("nombres").value = estudiante.nombres;
        document.getElementById("apellidos").value = estudiante.apellidos;
        document.getElementById("dni").value = estudiante.dni ?? "";
        document.getElementById("correo").value = estudiante.correo;

        alert("Modifica los datos y pulsa Actualizar.");

        formulario.dataset.id = id;

        formulario.querySelector('button[type="submit"]').classList.add("d-none");
        document.getElementById("btnActualizar").classList.remove("d-none");
        document.getElementById("btnCancelar").classList.remove("d-none");

    } catch (error) {
        console.error(error);
        alert("No se pudo cargar el estudiante.");
    }
}

// FUNCIÓN 4: ACTUALIZAR ESTUDIANTE
document.getElementById("btnActualizar").addEventListener("click", async function() {
    const id = formulario.dataset.id;

    const estudiante = {
        nombres: document.getElementById("nombres").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        dni: document.getElementById("dni").value.trim(),
        correo: document.getElementById("correo").value.trim()
    };

    if (!/^\d{8}$/.test(estudiante.dni)) {
        alert("El DNI debe tener exactamente 8 números.");
        return;
    }

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(estudiante)
        });

        if (!respuesta.ok) {
            throw new Error("No se pudo actualizar");
        }

        alert("Estudiante actualizado correctamente.");

        cancelarEdicion();
        await listarEstudiantes();

    } catch (error) {
        console.error(error);
        alert("Error al actualizar el estudiante.");
    }
});

// FUNCIÓN 5: ELIMINAR ESTUDIANTE
async function eliminarEstudiante(id) {
    if (!confirm("¿Estás seguro de eliminar este estudiante?")) {
        return;
    }

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error("No se pudo eliminar");
        }

        alert("Estudiante eliminado correctamente.");
        await listarEstudiantes();

    } catch (error) {
        console.error(error);
        alert("Error al eliminar el estudiante.");
    }
}

// FUNCIÓN 6: CANCELAR EDICIÓN
function cancelarEdicion() {
    formulario.reset();
    delete formulario.dataset.id;

    formulario.querySelector('button[type="submit"]').classList.remove("d-none");
    document.getElementById("btnActualizar").classList.add("d-none");
    document.getElementById("btnCancelar").classList.add("d-none");
}

document.getElementById("btnCancelar").addEventListener("click", cancelarEdicion);
