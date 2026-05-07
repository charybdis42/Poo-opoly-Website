function callScript() {

  class HoverImage {
    constructor(index, event, tableRow) {
      this.index = index;
      this.event = event;
      this.tableRow = tableRow;
      this.CreateElements();
      this.defaultRowColour = document.getElementById("main-table").style.backgroundColor;
    }

    CreateElements() {
      // Create wrapper
      this.wrapper = document.createElement("div");
      this.wrapper.classList.add("hoverButtonWrapper");
      // this.wrapper.style.position = "relative";
      // this.wrapper.style.zIndex = 9999;

      // Create inner elements
      this.img = this.CreateImage();
      this.button = this.CreateButton();

      // Position wrapper at cursor
      this.PositionWrapper(this.event);

      // Assemble
      this.wrapper.appendChild(this.img);
      this.wrapper.appendChild(this.button);

      // // Add to DOM
      document.body.appendChild(this.wrapper);

      // Hover-out destroys everything
      this.tableRow.style.backgroundColor = this.backgroundColor;
      this.wrapper.addEventListener("mouseleave", () => this.Destroy());
    }

    PositionWrapper(event) {
      if (event.clientY + this.img.height > window.innerHeight) {
        this.wrapper.style.top = event.clientY - this.img.height + "px";
      }
      else {
        this.wrapper.style.top = event.clientY + "px"; //need to add px cause its the css style
      }
      if (event.clientX + this.img.width > window.innerWidth) {
        this.wrapper.style.left = event.clientX - this.img.width + "px";
      }
      else {
        this.wrapper.style.left = event.clientX + "px"; //need to add px cause its the css style
      }
    }

    CreateImage() {
      const img = document.createElement("img");
      img.src = tableData[this.index][5];
      img.classList.add("popup-image");

      img.style.border = "5px solid";
      img.style.borderColor = getBorderColour(this.index);
      this.backgroundColor = img.style.borderColor;

      return img;
    }

    CreateButton() {
      const button = document.createElement("button");
      button.textContent = "+Shopping List";
      button.classList.add("hoverButton");

      //check if item is in shopping list
      let shoppingList = JSON.parse(localStorage.getItem(ausDate)) || []; //get the shopping list
      const exists = shoppingList.some(item => item[0] === tableData[this.index][0]); //set exists bool
      if (exists) {
        button.textContent = "In Shopping List";
        button.disabled = true;
      }

      button.addEventListener("click", () => {
        AddToShoppingList(tableData[this.index]); //if button is disabled then this won't run
        button.textContent = "In Shopping List";
        button.disabled = true;
      });


      return button;
    }

    Destroy() {
      this.tableRow.style.backgroundColor = this.defaultRowColour;
      if (this.wrapper) {
        this.wrapper.remove();
        this.wrapper = null;
      }
    }
  }


  let currentImg = null;
  var table = document.getElementById("table-body");

  var tableData = Array.from(table.rows).map(row => {

    let rowCells = Array.from(row.cells).slice(0, 5).map(cell => cell.innerText); // Get first 5 cells as individual elements
    rowCells.push(row.dataset.image); // Push the hidden image as the 6th element
    return rowCells;
  });

  //console.log(tableData);

  function getBorderColour(index) {
    var colour;
    if (tableData[index][4] === "Woolworths") {
      colour = "#188B43"
    }
    else if (tableData[index][4] === "Coles") {
      colour = "#ED1C24"
    }
    return colour;
  }

  for (let i = 0; i < table.rows.length; i++) { // skip header
    // table.rows[i].addEventListener("click", function () {
    //   for (let j = 0; j < table.rows.length; j++) {   // remove 'selected' from all other rows
    //     table.rows[j].classList.remove("selected");
    //   }
    //   this.classList.add("selected"); // toggle selected class on clicked row
    // });

    table.rows[i].addEventListener("mouseenter", (event) => {
      if (currentImg !== null) {
        currentImg.Destroy();
      }
      currentImg = new HoverImage(i, event, table.rows[i]);


    })
  }
}
callScript();



