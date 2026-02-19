const extractNumbers = (str) => {
    const result = [];
    for (const char of str) {
        if (char >= "0" && char <= "9") {
            result.push(Number(char));
        }
    }
    return result;
};
function fib(a, b) {
    console.log(a);

    if (a >= 144) {
        return;
    }

    setTimeout(() => {
        fib(b, a + b);
    }, 1000);
}

fib(0, 1);

async function fetchProductTitles() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");

        const data = await response.json();

        data.forEach((product) => {
            console.log(product.title);
        });
    } catch (error) {
        console.error("Ошибка при получении данных:", error);
    }
}

fetchProductTitles();

const container = document.querySelector("div");

container.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
        const color = event.target.id;

        document.body.style.backgroundColor = color;
    }
});

const toggleBtn = document.getElementById("toggleBtn");
const block = document.getElementById("block");

toggleBtn.addEventListener("click", () => {
    if (block.style.display === "none") {
        block.style.display = "block";
        toggleBtn.textContent = "Скрыть блок";
    } else {
        block.style.display = "none";
        toggleBtn.textContent = "Показать блок";
    }
});

const counterElement = document.getElementById("counter");

let count = 0;

const interval = setInterval(() => {
    count++;
    counterElement.textContent = count;

    if (count >= 100) {
        clearInterval(interval);
    }
}, 1);

const button = document.getElementById("loadBtn");

button.addEventListener("click", async () => {
    try {
        const response = await fetch("./jj.json");

        const data = await response.json();

        console.log(data);

        console.log("Name:", data.name);
        console.log("Image link:", data.link);
    } catch (error) {
        console.error("Ошибка загрузки JSON:", error);
    }
});
