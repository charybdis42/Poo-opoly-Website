const ausDate = new Date().toLocaleDateString("en-AU"); // Aussie date

function AddToShoppingList(data) {
    let shoppingList = JSON.parse(localStorage.getItem(ausDate)) || [];
    shoppingList.push(data);
    localStorage.setItem(ausDate, JSON.stringify(shoppingList));
}

