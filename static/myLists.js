let myLists = JSON.parse(localStorage.getItem("myLists")) || {}; //myLists is a dictionary of lists
const listNameInput = document.getElementById("listNameInput");
const listItemsInput = document.getElementById("listItemsInput");
const addListButton = document.getElementById("addListButton");
let selectedRow = null;
const searchButton = document.getElementById("searchMyListButton");

function UpdateListTable() {
    let tableBody = document.getElementById("table-body")
    tableBody.innerHTML = "";               //get rid of kids

    for (let key in myLists) {                //must use 'let'. dumb js
        const row = document.createElement("tr");

        const keyCell = document.createElement("td"); //first column
        keyCell.textContent = key;
        row.appendChild(keyCell);

        const valueCell = document.createElement("td"); //second column
        valueCell.textContent = myLists[key];
        row.appendChild(valueCell);

        const trashCell = document.createElement("td"); //third
        trashImg = document.createElement("img");
        trashImg.classList.add("clickTrash");
        trashImg.src = document.getElementById("mainTableContainer").dataset.trash;
        trashImg.addEventListener("click", (event) => {
            event.stopPropagation(); //we need this so the row below the icon doesnt fire
            delete myLists[key];
            selectedRow = null;
            localStorage.setItem("myLists", JSON.stringify(myLists)); //update ls for the tabel update

            listNameInput.value = ""; //clear fields
            listItemsInput.value = "";
            UpdateSearchButton();
            UpdateListTable();
        })
        trashCell.appendChild(trashImg);

        row.appendChild(trashCell);

        tableBody.appendChild(row);
        row.addEventListener("click", () => {
            SelectRow(row);
            let firstTd = selectedRow.children[0];
            listNameInput.value = firstTd.textContent;
            let secondTd = selectedRow.children[1];
            listItemsInput.value = secondTd.textContent;
        })
    }

};

function SelectRow(row) {
    let allRows = document.querySelectorAll("#table-body tr"); //all rows in the left table
    for (let tr of allRows) {                                  //it's 'of' now because js is dumb
        tr.style.backgroundColor = "rgb(250, 250, 240)";
    }
    row.style.backgroundColor = "#1fb739ff"
    selectedRow = row;
    UpdateSearchButton();
    return row;
}


addListButton.addEventListener("click", () => {

    let listName = listNameInput.value;     //update local storage
    let listContents = listItemsInput.value;
    myLists[listName] = listContents;
    localStorage.setItem("myLists", JSON.stringify(myLists));

    listNameInput.value = ""; //clear fields
    listItemsInput.value = "";
    selectedRow = null;
    UpdateSearchButton();

    UpdateListTable();
})

searchButton.addEventListener("click", () => {
    let listName = selectedRow.firstChild.textContent;
    let listContents = selectedRow.children[1].textContent;

    const url = `/my-list-search?list=${encodeURIComponent(listName)}&contents=${encodeURIComponent(listContents)}`;
    window.location.href = url;
})

function UpdateSearchButton() {
    searchButton.disabled = true;
    searchButton.textContent = "No List Selected";
    if (selectedRow !== null) {
        searchButton.disabled = false;
        searchButton.textContent = "Search with List!";
    }
}

UpdateListTable();
UpdateSearchButton();

