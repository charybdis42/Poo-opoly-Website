const defaultTableHeaderColour = document.getElementById("productButton").style.backgroundColor;

class SortingButton {
     constructor(button, functionality) {
          this.button = button;
          this.functionality = functionality;
          this.sortedState = false;
          this.defaultText = this.button.textContent;
          this.setUpButton();
     }
     setUpButton() {
          this.button.addEventListener('click', () => {
               var currentTableData = document.getElementById("table-data");             //get variable when clicked so it's updated
               var currentTableDataJSON = JSON.parse(currentTableData.dataset.products);
               let sorted = this.functionality(currentTableDataJSON, this);
               changeElementColours(this);
               updateTable(sorted);
          })
               
     }
}

function changeElementColours(object) {
     allButtons.forEach(buttonObject => {
          buttonObject.button.style.backgroundColor=defaultTableHeaderColour
          buttonObject.button.textContent = buttonObject.defaultText;
     });
     if (object.sortedState) {
          object.button.style.backgroundColor ="rgb(250, 222, 63)";
          object.button.textContent = object.button.textContent + " ▲"
     }
     else {
          object.button.style.backgroundColor = defaultTableHeaderColour;
          object.button.textContent = object.button.textContent + " ▼"
     }
}


function updateTable(data) {                               //AI code
    const tbody = document.getElementById("table-body");
    tbody.innerHTML = ""; //clear existing rows

    data.forEach(row => {
        const tr = document.createElement("tr");
        tr.classList.add("selectable");

        row.slice(0, 5).forEach(cell => {             //Add the first 5 cells
            const td = document.createElement("td");
            td.textContent = cell;
            tr.appendChild(td);
        });
                                   //Store the hidden image as a data attribute
        tr.dataset.image = row[5]; //6th element of the row array like in the html
        tbody.appendChild(tr);
    });

    callScript(); // reattach listeners
}

function sortByAlphabatise(data, object) {                 //these fns are AI for the sake of time
     let sorted = data.slice().sort((a, b) => {
          if (!object.sortedState) {
               if (a[0] < b[0]) return -1;
               if (a[0] > b[0]) return 1;
          } else {
               if (a[0] < b[0]) return 1;
               if (a[0] > b[0]) return -1;
          }
          return 0;
     });
     object.sortedState = !object.sortedState; //toggle object bool
     return sorted;
}
function sortByPrice(data, object) {
     const sorted = data.slice().sort((a, b) => {
          const priceA = parseFloat(a[1].replace("$", ""));
          const priceB = parseFloat(b[1].replace("$", ""));
          if (!object.sortedState) {
               return priceA - priceB; // low → high
          } else {
               return priceB - priceA; // high → low
          }
     });
     object.sortedState = !object.sortedState;
     return sorted;
}
function sortByDiscount(data, object){
     let sorted = data.slice().sort((a, b) => {
          if (!object.sortedState) {
               if (a[3] < b[3]) return -1;
               if (a[3] > b[3]) return 1;
          } else {
               if (a[3] < b[3]) return 1;
               if (a[3] > b[3]) return -1;
          }
          return 3;
     });
     object.sortedState = !object.sortedState; //toggle object bool
     return sorted;
}
function sortbySupermarket(data, object){
     let sorted = data.slice().sort((a, b) => {
          if (!object.sortedState) {
               if (a[4] < b[4]) return -1;
               if (a[4] > b[4]) return 1;
          } else {
               if (a[4] < b[4]) return 1;
               if (a[4] > b[4]) return -1;
          }
          return 4;
     });
     object.sortedState = !object.sortedState; //toggle object bool
     return sorted;
}

let allButtons = [];
const productButton = new SortingButton(document.getElementById("productButton"), sortByAlphabatise);
allButtons.push(productButton);
const priceButton = new SortingButton(document.getElementById("priceButton"), sortByPrice);
allButtons.push(priceButton);
const diccountButton = new SortingButton(document.getElementById("discountButton"), sortByDiscount);
allButtons.push(diccountButton);
const supermarketButton = new SortingButton(document.getElementById("supermarketButton"), sortbySupermarket);
allButtons.push(supermarketButton);

