const formulario = document.getElementById('registroForm');
const botonEnviar = document.getElementById('btnEnviar');

// Elementos de los campos
const campos = {
    nombre: document.getElementById('nombre'),
    email: document.getElementById('email'),
    pass: document.getElementById('pass'),
    confirm: document.getElementById('confirmPass'),
    edad: document.getElementById('edad')
};

// Expresiones regulares (RegEx)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;

const validarFormulario = () => {
    // Validar cada campo
    const vNombre = campos.nombre.value.length >= 3;
    const vEmail = emailRegex.test(campos.email.value);
    const vPass = passRegex.test(campos.pass.value);
    const vConfirm = campos.pass.value === campos.confirm.value && campos.confirm.value !== "";
    const vEdad = parseInt(campos.edad.value) >= 18;

    // Función pequeña para mostrar/ocultar errores y cambiar colores
    const toggleEstado = (input, errorId, esValido) => {
        const errorMsg = document.getElementById(errorId);
        if (input.value === "") { // Si está vacío no mostrar error todavía
            input.classList.remove('valid', 'invalid');
            errorMsg.style.display = 'none';
        } else {
            input.classList.toggle('valid', esValido);
            input.classList.toggle('invalid', !esValido);
            errorMsg.style.display = esValido ? 'none' : 'block';
        }
    };

    toggleEstado(campos.nombre, 'err-nombre', vNombre);
    toggleEstado(campos.email, 'err-email', vEmail);
    toggleEstado(campos.pass, 'err-pass', vPass);
    toggleEstado(campos.confirm, 'err-confirm', vConfirm);
    toggleEstado(campos.edad, 'err-edad', vEdad);

    // Habilitar botón solo si todo es true
    botonEnviar.disabled = !(vNombre && vEmail && vPass && vConfirm && vEdad);
};

// Escuchar cuando el usuario escribe
formulario.addEventListener('input', validarFormulario);

// Alerta al enviar
formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("🚀 ¡Formulario validado con éxito!");
});