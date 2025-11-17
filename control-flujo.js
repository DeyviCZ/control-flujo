document
  .getElementById("registroForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    validarFormulario();
  });

function validarFormulario() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const ageValue = document.getElementById("age").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    // Validación nombre
    if (name === "") {
      throw "El nombre no puede estar vacío.";
    }

    // Validación email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw "El correo electrónico no es válido.";
    }

    // Validación edad
    const edad = Number(ageValue);
    if (ageValue === "" || isNaN(edad) || edad < 18 || edad > 99) {
      throw "La edad debe estar entre 18 y 99 años.";
    }

    // Validación contraseña
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passRegex.test(password)) {
      throw "La contraseña debe tener mínimo 8 caracteres, una mayúscula, una minúscula y un número.";
    }

    // Si todo está bien
    alert("Formulario enviado correctamente.");
    document.getElementById("registroForm").reset();
  } catch (error) {
    alert(error);
  }
}
