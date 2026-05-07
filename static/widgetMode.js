let canvas;
let context;
const widgetsPerRow = 5;
const wooliesColour = "#188B43";
const colesColour = "#ED1C24";
const searchBar = document.getElementById("searchForm");
searchTerm = searchBar.dataset.searchterm;
if(searchTerm){searchBar.value = searchTerm;}
let currentTableDataJSON = JSON.parse(document.getElementById("table-data").dataset.products);

function SetDisplayMode() {
    let mode = JSON.parse(localStorage.getItem("mode")) || null; //mode is the local storage value
    let selector = document.getElementById("mode");              //selector is the value inside the selector
    if (mode === null) {
        mode = "table";
        selector.value = "table";
        localStorage.setItem("mode", JSON.stringify(mode))
    }
    else if (mode === "widgets") {
        WidgetDisplay();
    }
    selector.value = mode; //update UI
    selector.addEventListener("change", () => {
        mode = selector.value;                      //get the new value 
        localStorage.setItem("mode", JSON.stringify(mode));
        if (mode === "table") {
            TableDisplay()
        }
        else if (mode === "widgets") {
            WidgetDisplay();
        }
    })
}
function TableDisplay() {
  // 1. Create a form element
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "/table-refresh";

    // 2. Create a hidden input with your JSON data
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = "data";
    input.value = JSON.stringify(currentTableDataJSON); // your table data
    form.appendChild(input);

    // 3. Add the form to the document and submit
    document.body.appendChild(form);
    form.submit();  // this will replace the page
}
function WidgetDisplay() {
    let table = document.getElementById("main-table-container"); //wipe the main table
    table.innerHTML = "";
    CreateWidgets(table);
}
function CreateWidgets(table) {
    for (let item of currentTableDataJSON) {
        const widget = new Widget(item, table);
    }
}
class Widget {
    constructor(item, table) {
        this.all = item;
        this.product = item[0]; //set all the product values
        this.price = item[1];
        this.quantifier = item[2];
        this.discount = item[3];
        this.supermarket = item[4];
        this.imgUrl = item[5];

        // this.width = table.clientWidth / widgetsPerRow;
        this.GetWidthAndHeight(table);
        this.GetColour();

        this.CreateMainDiv(table);
    }
    GetWidthAndHeight(table){
        let totalWidth = table.clientWidth;

        
        this.width = table.clientWidth / widgetsPerRow;
        this.height = this.width;
    }
    GetColour() {
        if (this.supermarket === "Woolworths") {
            this.colour = wooliesColour;
        }
        else if (this.supermarket === "Coles") {
            this.colour = colesColour;
        }
    }
    CreateMainDiv(table) {
        table.style.display = "flex"; //adjust the styling here
        table.style.flexWrap = "wrap";
        table.style.justifyContent = "space-between";
        table.style.gap = "24px"; //dumb 

        this.mainDiv = document.createElement("div")

        this.CreateImgDiv();
        this.CreateWordDiv();
        this.mainDiv.classList.add("widgets");
        this.mainDiv.style.textAlign = "center";
        
        this.CreateButton();
        
        table.appendChild(this.mainDiv);
    }
    CreateImgDiv() {
        this.imgDiv = document.createElement("div");
        this.imgDiv.style.width = this.width + "px"; //fuck js
        this.imgDiv.style.height = this.height + "px";
        this.imgDiv.classList.add("imgDiv");
        this.img = document.createElement("img");
        this.img.src = this.imgUrl;

        this.img.onload = () => {                       //resizing in here
            const naturalWidth = this.img.naturalWidth;
            const naturalHeight = this.img.naturalHeight;

            const widthScale = this.width / naturalWidth;
            const heightScale = this.height / naturalHeight;
            const scaleFactor = Math.min(widthScale, heightScale, 1);

            this.img.width = naturalWidth * scaleFactor;
            this.img.height = naturalHeight * scaleFactor;
            this.img.style.border = "2px solid black"
        };
                                                               
        this.imgDiv.style.backgroundColor = this.colour; //more styling in here cause i'm lazy
        this.imgDiv.style.border = "2px solid" + this.colour;
        this.imgDiv.style.borderRadius = "10px";
        this.imgDiv.appendChild(this.img);
        this.mainDiv.appendChild(this.imgDiv);
    }
    CreateWordDiv() {
        this.wordDiv = document.createElement("div");
        this.wordDiv.innerText = `${this.price + " " + this.quantifier}\n${this.discount}`; //removed this ${this.product}\n
        this.wordDiv.style.fontSize = "18px";
        this.wordDiv.style.backgroundColor = "rgb(249, 249, 151)"; //hardcoded colour
        this.wordDiv.style.border = "2px solid black";
        this.wordDiv.style.borderRadius = "10px";
        this.mainDiv.appendChild(this.wordDiv);
    }
    CreateButton() {
      const button = document.createElement("button");
      button.textContent = "+Shopping List";

      let shoppingList = JSON.parse(localStorage.getItem(ausDate)) || []; //get the shopping list
      const exists = shoppingList.some(item => item[0] === this.product); //set exists bool
      if (exists) {
        button.textContent = "In Shopping List";
        button.disabled = true;
      }

      button.addEventListener("click", () => {
        AddToShoppingList(this.all); //if button is disabled then this won't run
        button.textContent = "In Shopping List";
        button.disabled = true;
      });
      this.mainDiv.appendChild(button);
    }

}
SetDisplayMode();
