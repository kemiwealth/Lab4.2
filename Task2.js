let shoppingList = ["Milk", "Bread"];

function addItem(item) {
  if (!shoppingList.includes(item)) {
    shoppingList.push(item);
    console.log(`${item} added to the shopping list.`);
  } else {
    console.log(`${item} is already in the shopping list.`);
  }
}

addItem("Lemon")
addItem("jollof")
addItem("Milk")
console.log(shoppingList);