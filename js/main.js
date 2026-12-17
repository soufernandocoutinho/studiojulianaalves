document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const groupLink = target.closest("[data-group-whatsapp]");
    if (!groupLink || typeof window.fbq !== "function") return;

    const buttonPosition = groupLink.getAttribute("data-group-position");
    const eventData = {
      content_name: "CliqueGrupoWhatsApp",
      button_position: buttonPosition,
    };

    window.fbq("track", "Lead", eventData);
    window.fbq("trackCustom", "CliqueGrupoWhatsApp", eventData);
  });
});
