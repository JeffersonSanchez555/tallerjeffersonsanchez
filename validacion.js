class Validarformulario {

    constructor(nombre, email, contrasena) {

        this.nombre = nombre;
        this.email = email;
        this.contrasena = contrasena;
    }

    validarnombre() {

        if (this.nombre === "") {
            return "El nombre es obligatorio";
        }

        if (this.nombre.length < 4) {
            return "El nombre debe tener mínimo 4 caracteres";
        }

        return "";
    }

    validarcorreo() {

        if (this.email === "") {
            return "El correo es obligatorio";
        }

        if (!this.email.includes("@")) {
            return "Correo inválido";
        }

        return "";
    }

    validarpassword() {

        if (this.contrasena === "") {
            return "La contraseña es obligatoria";
        }

        if (this.contrasena.length < 8) {
            return "La contraseña debe tener mínimo 8 caracteres";
        }

        return "";
    }
}


// Evento formulario

document.getElementById("formulario").addEventListener("submit", function (e) {

    e.preventDefault();

    // Capturar datos

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("mail").value;
    let contrasena = document.getElementById("password").value;

    // Crear objeto

    let formulario = new Validarformulario(nombre, correo, contrasena);

    // Validaciones

    let errornombre = formulario.validarnombre();
    let errorcorreo = formulario.validarcorreo();
    let errorpassword = formulario.validarpassword();

    // Mostrar errores

    document.getElementById("errornombre").innerHTML = errornombre;
    document.getElementById("errormail").innerHTML = errorcorreo;
    document.getElementById("errorpassword").innerHTML = errorpassword;

    // Mensaje final

    if (errornombre === "" && errorcorreo === "" && errorpassword === "") {

        document.getElementById("mensaje").innerHTML =
            "Formulario enviado correctamente";

    } else {

        document.getElementById("mensaje").innerHTML = "";
    }

});