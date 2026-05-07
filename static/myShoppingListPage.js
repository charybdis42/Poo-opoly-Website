const ausDate = new Date().toLocaleDateString("en-AU");
let shoppingList = JSON.parse(localStorage.getItem(ausDate)) || []; //get the local storage stuff
const tbody = document.getElementById("table-body");
const trashImg = document.getElementById("main-table-container").dataset.trash; //image is in the html
const title = document.getElementById("My Shopping List");

title.textContent = "My Shopping List: "+ausDate;

shoppingList.forEach(row => {
    const tr = document.createElement("tr");

    row.slice(0, 5).forEach(cell => {           //put data into first 5 cells
        const td = document.createElement("td");
        td.textContent = cell;
        tr.appendChild(td);
    });

    const trashTd = document.createElement("td");     //create 6th cell
    const clickTrash = document.createElement("img");
    clickTrash.src = trashImg;
    clickTrash.classList.add("clickTrash");

    trashTd.appendChild(clickTrash);
    tr.appendChild(trashTd);

    trashTd.addEventListener("click", () => {
        tr.remove();
        removeFromLocalStorage(row)
    })

    tbody.appendChild(tr);
});

function removeFromLocalStorage(removeItem) {
    shoppingList = shoppingList.filter(row => row !== removeItem);
    localStorage.setItem(ausDate, JSON.stringify(shoppingList));
}

