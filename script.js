const generarPassword = document.getElementById("generarPassword");
const copiarPassword = document.getElementById("copiarPassword");
const passwordOutput = document.getElementById("password");

generarPassword.addEventListener("click", () => {
    passwordOutput.value = generarContrasena(12);
    copiarPassword.textContent = "Copiar";
});

copiarPassword.addEventListener("click", async () => {
    if (!passwordOutput.value) return;

    try {
        await navigator.clipboard.writeText(passwordOutput.value);
        copiarPassword.textContent = "Copiado";
        setTimeout(() => {
            copiarPassword.textContent = "Copiar";
        }, 1400);
    } catch (error) {
        alert("No se pudo copiar la contraseña.");
    }
});

function generarContrasena(longitud = 12) {
    const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=";
    let resultado = "";

    for (let i = 0; i < longitud; i++) {
        resultado += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }

    return resultado;
}
