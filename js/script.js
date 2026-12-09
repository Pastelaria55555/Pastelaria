// 1. Validação acessível do formulário
const formulario = document.querySelector("#form-contacto");
const mensagemFormulario = document.querySelector("#form-mensagem");

if (formulario && mensagemFormulario) {
  formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!formulario.checkValidity()) {
      mensagemFormulario.textContent =
        "Por favor, preencha todos os campos obrigatórios e corrija os dados inválidos.";

      formulario.reportValidity();
      return;
    }

    mensagemFormulario.textContent =
      "Formulário validado com sucesso! Esta é apenas uma demonstração e a mensagem não foi enviada.";

    formulario.reset();
  });
}

// 2. Mostrar e esconder informação adicional
const botaoInfo = document.querySelector("#toggle-info");
const infoFormulario = document.querySelector("#info-formulario");

if (botaoInfo && infoFormulario) {
  botaoInfo.addEventListener("click", function () {
    const vaiMostrar = infoFormulario.hidden;

    infoFormulario.hidden = !vaiMostrar;
    botaoInfo.setAttribute("aria-expanded", String(vaiMostrar));
    botaoInfo.textContent = vaiMostrar
      ? "Esconder informação adicional"
      : "Mostrar informação adicional";
  });
}

// 3. Alternador de alto contraste
const botaoContraste = document.querySelector("#toggle-contraste");

if (botaoContraste) {
  botaoContraste.addEventListener("click", function () {
    const ativo = document.body.classList.toggle("alto-contraste");

    botaoContraste.setAttribute("aria-pressed", String(ativo));
    botaoContraste.textContent = ativo
      ? "Desativar alto contraste"
      : "Ativar alto contraste";
  });
}