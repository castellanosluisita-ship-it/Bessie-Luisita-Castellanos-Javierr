document.getElementById("formularioLogin").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que se recargue la página

    // Obtener valores
    const usuario = document.getElementById("usuario").value;
    const contrasena = document.getElementById("contrasena").value;

    // Validación
    if (usuario === "Bessie" && contrasena === "2468") {
        alert("Inicio de sesión exitoso. ¡Bienvenido!");

        // Redirigir a otra página (mejor que Facebook)
        window.location.href ="login.html";
    } else {
        alert("Usuario o contraseña incorrectos. Intenta nuevamente.");
    }
});