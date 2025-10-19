    const api = "http://localhost:3000/api/citas";
    const mensaje = document.querySelector("#mensajeError");

    document.querySelector("form").addEventListener("submit", (e) => {
        e.preventDefault();

        const Name = document.querySelector('#name').value.trim();
        const lastname = document.querySelector('#lastname').value.trim();
        const cedula = document.querySelector('#cedula').value.trim();
        const hora = document.querySelector('#hora').value.trim();
        const sucursal = document.querySelector('#sucursal').value.trim();
        const tipoPaciente = document.querySelector('#tipoPaciente').value.trim();

        if (!Name || !lastname || !cedula || !hora || !sucursal || !tipoPaciente) {
            mensaje.classList.remove("hidden");
            setTimeout(() => {
                mensaje.classList.add("hidden");
            }, 2000);
            return;
        }

        const cita = new Cita(Name, lastname, cedula, hora, sucursal, tipoPaciente);
        enviarDb(cita);
    });

    class Cita {
        constructor(nombre, apellido, cedula, horario, sucursal, tipoPaciente) {
            this.nombre = nombre;
            this.apellido = apellido;
            this.cedula = cedula;
            this.horario = horario;
            this.sucursal = sucursal;
            this.tipoPaciente = tipoPaciente;
        }
    }

    function enviarDb(cita) {
        fetch(api, {
            method: "POST",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify(cita),
        })
        .then(response => {
            if (!response.ok) throw new Error("Error al enviar la cita.");
            return response.json();
        })
        .then(data => {
            alert("Cita enviada correctamente.");
            document.querySelector("form").reset();
        })
        .catch(error => {
            console.error(error);
            alert("Hubo un problema al enviar la cita.");
        });
    }
