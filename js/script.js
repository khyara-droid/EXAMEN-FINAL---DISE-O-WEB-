const form = document.querySelector("form");
if (form) {
  const msg = document.createElement("div");
  form.prepend(msg);

  form.addEventListener("submit", e => {
    e.preventDefault();

    const nombre = document.getElementById("nombre");
    const telefono = document.getElementById("telefono");

    nombre.classList.remove("is-invalid");
    telefono.classList.remove("is-invalid");
    msg.innerHTML = "";

    if (!nombre.value.trim() || !telefono.value.trim()) {
      if (!nombre.value.trim()) nombre.classList.add("is-invalid");
      if (!telefono.value.trim()) telefono.classList.add("is-invalid");
      msg.innerHTML = '<div class="alert alert-danger">Completa los campos obligatorios.</div>';
      return;
    }

    msg.innerHTML = `<div class="alert alert-success">¡Gracias ${nombre.value.trim()}! Pronto nos contactaremos.</div>`;
    form.reset();

    setTimeout(() => msg.innerHTML = "", 5000);
  });
}
