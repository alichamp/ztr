function extractNumbers(str) {
    return str.match(/\d+/g)?.map(Number) || [];
}

console.log(extractNumbers("a1fg5hj6"));

function printFibonacci(a = 0, b = 1) {
    if (a > 144) return;

    console.log(a);

    setTimeout(() => printFibonacci(b, a + b), 1000);
}

printFibonacci();

async function getTitles() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const products = await response.json();

        products.forEach(product => {
            console.log(product.title);
        });
    } catch (error) {
        console.log("Ошибка:", error);
    }
}

getTitles();

const colors = document.getElementById("colors");

colors.addEventListener("click", event => {
    if (event.target.tagName === "BUTTON") {
        document.body.style.backgroundColor = event.target.textContent;
    }
});

const menu = document.getElementById("menu");
const openMenu = document.getElementById("openMenu");

openMenu.addEventListener("click", () => {
    menu.classList.toggle("open");
});

menu.addEventListener("click", event => {
    if (event.target.classList.contains("menu-item")) {
        menu.querySelectorAll(".menu-item").forEach(item => {
            item.classList.remove("active");
        });

        event.target.classList.add("active");
    }
});

const counter = document.getElementById("counter");
let count = 0;

const timer = setInterval(() => {
    count++;
    counter.textContent = count;

    if (count >= 100) {
        clearInterval(timer);
    }
}, 1);

async function loadStock() {
    try {
        const response = await fetch("products.json");
        const products = await response.json();

        const stock = document.getElementById("stock");

        products
            .filter(product => product.inStock)
            .forEach(product => {
                const card = document.createElement("div");
                card.className = "card";

                card.innerHTML = `
                    <h3>${product.name}</h3>
                    <p>Цена: ${product.price}</p>
                `;

                stock.appendChild(card);
            });
    } catch (error) {
        console.log("Ошибка:", error);
    }
}

loadStock();

let allProducts = [];

const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");

function renderProducts(products) {
    productsContainer.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${product.title}</h3>
            <p>Цена: ${product.price}</p>
            <p>Рейтинг: ${product.rating.rate}</p>
        `;

        productsContainer.appendChild(card);
    });
}

async function loadProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        allProducts = await response.json();

        renderProducts(allProducts);
    } catch (error) {
        console.log("Ошибка:", error);
    }
}

document.getElementById("loadProducts").addEventListener("click", loadProducts);

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(value)
    );

    renderProducts(filteredProducts);
});