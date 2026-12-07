const form = document.getElementById("form-inscricao");
const emailInput = document.getElementById("title-email");
const telefoneInput = document.getElementById("telefone");

telefoneInput.addEventListener("input", () => {
  let digitos = telefoneInput.value.replace(/\D/g, "").slice(0, 11);

  if (digitos.length > 6) {
    digitos = digitos.replace(/^(\d{2})(\d{4,5})(\d{0,4})/, "($1) $2-$3");
  } else if (digitos.length > 2) {
    digitos = digitos.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
  } else if (digitos.length > 0) {
    digitos = digitos.replace(/^(\d*)/, "($1");
  }
  telefoneInput.value = digitos;
});

function validarEmail(email) {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return regexEmail.test(email.trim());
}
function validarTelefone(telefone) {
const digitos = telefone.replace(/\D/g, "");
return digitos.length === 10 || digitos.length === 11;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailValido = validarEmail(emailInput.value);
  const telefoneValido = validarTelefone(telefoneInput.value);

  if (!emailValido) {
    alert("Digite um e-mail válido (ex.: nome@exemplo.com).");
    emailInput.focus();
    return;
  }

  if (!telefoneValido) {
    alert("Digite um telefone válido com DDD (10 ou 11 dígitos).");
    telefoneInput.focus();
    return;
  }

  alert("Dados válidos! Enviando inscrição...");
});

