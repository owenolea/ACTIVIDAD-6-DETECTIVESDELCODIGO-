# Principios de Ingeniería de Software en JavaScript

Principios de *Clean Code* de Robert C. Martin, adaptados para JavaScript y aplicados al generador de contraseñas.

## 👥 Equipo de Desarrollo
Owen Olea

## 🛠️ Stack Tecnológico
Lenguajes: HTML5, CSS3, JavaScript

## 🏗️ Arquitectura del Sistema
Esta aplicación es frontend puro:

- Capa de Presentación: HTML y CSS para la interfaz.
- Lógica: JavaScript para generar la contraseña y copiarla.
- Persistencia: No usa backend.

## � Código sucio
Esta sección muestra una versión más desordenada y menos estructurada, como pide la actividad.

```html
<!DOCTYPE html>
<html>
<head>
  <title>Generador de Contraseña</title>
  <style>body{background:#222;color:#fff;}input{width:80%;}button{padding:10px;}</style>
</head>
<body>
  <h1>Generador</h1>
  <input id="pass" readonly>
  <button id="gen">Generar</button>
  <script>
    document.getElementById('gen').addEventListener('click', function(){
      var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=';
      var pass = '';
      for(var i=0;i<12;i++){
        pass += chars[Math.floor(Math.random()*chars.length)];
      }
      document.getElementById('pass').value = pass;
    });
  </script>
</body>
</html>
```

## 🔧 Código refactorizado
Este es el código actual del proyecto, más limpio y mejor organizado.

```javascript
const generarPassword = document.getElementById('generarPassword');
const copiarPassword = document.getElementById('copiarPassword');
const passwordOutput = document.getElementById('password');

generarPassword.addEventListener('click', () => {
  passwordOutput.value = generarContrasena(12);
  copiarPassword.textContent = 'Copiar';
});

copiarPassword.addEventListener('click', async () => {
  if (!passwordOutput.value) return;
  await navigator.clipboard.writeText(passwordOutput.value);
  copiarPassword.textContent = 'Copiado';
  setTimeout(() => copiarPassword.textContent = 'Copiar', 1400);
});

function generarContrasena(longitud = 12) {
  const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=';
  let resultado = '';
  for (let i = 0; i < longitud; i++) {
    resultado += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
  }
  return resultado;
}
```

## �📁 Estructura del Proyecto
otr/
├── index.html          # Interfaz del generador de contraseñas
├── script.js           # Lógica JavaScript para generar y copiar contraseñas
├── style.css           # Estilos CSS del proyecto
├── LICENSE             # Licencia MIT
├── README.md           # Este archivo
└── .gitignore          # Archivos excluidos del control de versiones

## 🚀 Ejecución
Abrir `index.html` en el navegador.

## 📄 Licencia
Este proyecto se distribuye bajo la licencia MIT.
