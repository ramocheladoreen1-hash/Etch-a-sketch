const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resizeBtn");

function createGrid(size) {
    container.innerHTML = "";

    const squareSize = 960 / size;

    for(let i=0; i < size * size; i++) {
        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}

resizeBtn.addEventListener("click", () => {
    let size = prompt("Enter number of squares perside (1-100)");

    size = Number(size);

    if(size >= 1 && size <= 100) {
        createGrid(size);
    } else {
        alert("Pleaser enter a number between 1 and 100." );
    }
});

createGrid(16);
