document.addEventListener("DOMContentLoaded", () => {
  const grilla = document.getElementById("productos-grid");

  // Acá hacemos de cuenta que lee el JSON de tus productos
  // Cuando tengas la tienda en Netlify, esto va a traer la ropa real
  grilla.innerHTML = `
    <div class="producto-demo">
      <p>Tus productos van a aparecer acá cuando los subas desde el admin en /admin</p>
    </div>
  `;
});
