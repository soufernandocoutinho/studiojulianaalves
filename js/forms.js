document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");
  const feedback = document.querySelector("#form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent =
      "Demonstração: formulário validado no navegador, mas ainda não conectado a um serviço de envio.";
  });
});
