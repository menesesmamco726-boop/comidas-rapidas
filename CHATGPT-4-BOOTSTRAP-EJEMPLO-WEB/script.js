// ==============================
// SABOR EXPRESS
// ==============================

// CARRITO

let carrito = [];

let total = 0;

// BOTONES

const botonesOrdenar =
    document.querySelectorAll(".ordenar-btn");

// RECORRER BOTONES

botonesOrdenar.forEach((boton) => {

    boton.addEventListener("click", () => {

        const card =
            boton.parentElement;

        const nombre =
            card.querySelector(".card-title").textContent;

        const precios = {

            "Hamburguesa Especial": 25000,
            "Pizza Italiana": 35000,
            "Ensalada Fresh": 18000

        };

        const precio = precios[nombre];

        // AGREGAR AL CARRITO

        carrito.push({

            producto: nombre,
            precio: precio

        });

        total += precio;

        // ALERTA

        alert(
`🛒 Producto agregado

🍔 ${nombre}

💲 Precio: $${precio}

🧾 Total carrito: $${total}`
        );

        console.log(carrito);

    });

});

// ==============================
// FORMULARIO
// ==============================

const formulario =
    document.getElementById("formulario");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    alert(
        "✅ Mensaje enviado correctamente"
    );

    formulario.reset();

});

// ==============================
// NAVBAR SCROLL
// ==============================

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.backgroundColor =
            "#111";

    } else {

        navbar.style.backgroundColor =
            "#1f1f1f";

    }

});

// ==============================
// SCROLL SUAVE HERO
// ==============================

const botonHero =
    document.querySelector(".btn-primary");

botonHero.addEventListener("click", () => {

    const productos =
        document.getElementById("productos");

    productos.scrollIntoView({

        behavior: "smooth"

    });

});

// ==============================
// ANIMACIÓN CARDS
// ==============================

const cards =
    document.querySelectorAll(".card");

cards.forEach((card) => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(40px)";

    card.style.transition =
        "all 0.5s";

});

const mostrarCards = () => {

    cards.forEach((card) => {

        const posicion =
            card.getBoundingClientRect().top;

        if (posicion < window.innerHeight - 100) {

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

        }

    });

};

window.addEventListener("scroll", mostrarCards);

mostrarCards();

// ==============================
// MENSAJE CONSOLA
// ==============================

console.log(
    "🍔 SABOR EXPRESS CARGADO"
);