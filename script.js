const form = document.getElementById("form-inscricao");
const nomeInput = document.getElementById("nome-completo");
const dataInput = document.getElementById("data-nascimento");
const sexoInput = document.getElementById("sexo");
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

// mostra a mensagem embaixo do campo (usando a classe .erro que ja tinha no css)
function mostrarErro(input, mensagem) {
  const caixa = input.closest(".input-box");
  caixa.classList.add("erro");
  caixa.querySelector(".erro-msg").textContent = mensagem;
}

function limparErro(input) {
  const caixa = input.closest(".input-box");
  caixa.classList.remove("erro");
  caixa.querySelector(".erro-msg").textContent = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let tudoCerto = true;

  if (nomeInput.value.trim().split(" ").filter((p) => p !== "").length < 2) {
    mostrarErro(nomeInput, "Digite seu nome completo");
    tudoCerto = false;
  } else {
    limparErro(nomeInput);
  }

  if (dataInput.value === "" || new Date(dataInput.value) > new Date()) {
    mostrarErro(dataInput, "Digite uma data de nascimento válida");
    tudoCerto = false;
  } else {
    limparErro(dataInput);
  }

  if (sexoInput.value === "") {
    mostrarErro(sexoInput, "Selecione uma opção");
    tudoCerto = false;
  } else {
    limparErro(sexoInput);
  }

  if (!validarEmail(emailInput.value)) {
    mostrarErro(emailInput, "Insira um e-mail válido");
    tudoCerto = false;
  } else {
    limparErro(emailInput);
  }

  if (!validarTelefone(telefoneInput.value)) {
    mostrarErro(telefoneInput, "Insira um número de telefone válido");
    tudoCerto = false;
  } else {
    limparErro(telefoneInput);
  }

  if (!tudoCerto) {
    return;
  }

  alert("Dados válidos! Enviando inscrição...");
});

// quando clicar em cancelar tira as mensagens de erro tambem
form.addEventListener("reset", () => {
  document.querySelectorAll(".input-box").forEach((caixa) => {
    caixa.classList.remove("erro");
    caixa.querySelector(".erro-msg").textContent = "";
  });
});
