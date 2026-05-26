const comidas = [
  {
    titulo: "Pizza Margherita",
    descripcion:
      "Clásica pizza italiana con salsa de tomate natural, mozzarella fresca, albahaca y un toque de aceite de oliva.",
    imagen:
      "https://safrescobaldistatic.blob.core.windows.net/media/2022/11/PIZZA-MARGHERITA.jpg", // Reemplaza por tu URL o directorio
  },
  {
    titulo: "Hamburguesa Gourmet",
    descripcion:
      "Carne de res seleccionada, queso cheddar derretido, tocino crujiente, cebolla caramelizada y salsa de la casa.",
    imagen: "https://okdiario.com/img/2021/03/06/4-hamburguesas-gourmet.jpg",
  },
  {
    titulo: "Sushi Roll Dragon",
    descripcion:
      "Rollo de sushi relleno de camarón tempura y pepino, cubierto de finas láminas de aguacate y salsa unagi.",
    imagen:
      "https://i.pinimg.com/originals/ff/9f/c2/ff9fc2ee539e8cf5b257d83492b62249.png",
  },
  {
    titulo: "Tacos al Pastor",
    descripcion:
      "Tradicionales tacos mexicanos con carne de cerdo adobada, piña, cilantro, cebolla y tortillas de maíz hechas a mano.",
    imagen: "https://www.que.es/wp-content/uploads/2024/01/tacos-al-pastor.jpg",
  },
  {
    titulo: "Lasaña de Carne",
    descripcion:
      "Capas de pasta artesanal intercaladas con una rica salsa boloñesa, bechamel cremosa y mucho queso gratinado.",
    imagen:
      "https://recetacubana.com/wp-content/uploads/2019/12/receta-de-lasana.jpg",
  },
  {
    titulo: "Ensalada César con Pollo",
    descripcion:
      "Lechuga romana fresca, crutones crujientes, queso parmesano rallado y pechuga de pollo a la plancha con aderezo César.",
    imagen:
      "https://comeryrascar.com/wp-content/uploads/2022/02/Ensalada_Cesar-web-553x458-1.jpg",
  },
  {
    titulo: "Paella Valenciana",
    descripcion:
      "Tradicional arroz español cocinado con azafrán, pollo, conejo, judías verdes, garrofó y un toque de romero fresco.",
    imagen:
      "https://olorahierbabuena.com/wp-content/uploads/2019/10/paella-caracoles-m.jpg",
  },
  {
    titulo: "Ramen Tonkotsu",
    descripcion:
      "Sopa japonesa con fideos artesanales, un espeso caldo a base de hueso de cerdo, huevo nitamago, chashu y alga nori.",
    imagen:
      "https://www.foodandwine.com/thmb/0AXGLeY6dYnY8sEXFqxBa8opDrs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Tonkotsu-Ramen-FT-BLOG1122-8fe6c12d609a4fd4ab246bea3aae140e.jpg",
  },
  {
    titulo: "Ceviche Peruano",
    descripcion:
      "Trozos de pescado fresco marinados en jugo de limón puro, acompañados de cebolla morada, ají limo, maíz tierno y camote.",
    imagen:
      "https://cdn0.recetasgratis.net/es/posts/7/4/1/ceviche_peruano_18147_orig.jpg",
  },
];

const catalogContainer = document.getElementById("catalog-container");
const searchInput = document.getElementById("search-input");
const noResults = document.getElementById("no-results");
const themeToggle = document.getElementById("theme-toggle");

function renderCatalog(items) {
  catalogContainer.innerHTML = "";

  if (items.length === 0) {
    noResults.classList.remove("hidden");
    return;
  }

  noResults.classList.add("hidden");

  items.forEach((comida) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <img src="${comida.imagen}" alt="${comida.titulo}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">${comida.titulo}</h3>
                <p class="card-desc">${comida.descripcion}</p>
            </div>
        `;
    catalogContainer.appendChild(card);
  });
}

searchInput.addEventListener("input", (e) => {
  const searchText = e.target.value.toLowerCase();

  const filteredComidas = comidas.filter((comida) => {
    return (
      comida.titulo.toLowerCase().includes(searchText) ||
      comida.descripcion.toLowerCase().includes(searchText)
    );
  });

  renderCatalog(filteredComidas);
});

themeToggle.addEventListener("change", (e) => {
  if (e.target.checked) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
});

renderCatalog(comidas);
