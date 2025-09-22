// Task 1: Array Manipulation Basics

// Create an empty array called shoppingList.

let shoppingList = [];


// Write a function called addItem that takes an item as a parameter and adds it to the shoppingList array.

function addItem(item) {
  shoppingList.push(item);
}
console.log(shoppingList);

// Write a function called removeLastItem that removes the last item from the shoppingList array.

let removeLastItem = shoppingList.pop();
console.log('REMOVED ITEM: ', shoppingList.pop())

// Write a function called displayList that logs all items in the shoppingList array to the console

function displayList() {
  for (let i = 0; i < shoppingList.length; i++) {
    console.log(shoppingList[i]);
  }
}

//   TASK 2

// Modify the addItem function to only add the item if it is not already in the shoppingList array.

shoppingList = ["grapes"];

function addItem(item) {
  if (!shoppingList.includes(item)) {
    shoppingList.push(item);
    console.log(`${item} added to the shopping list.`);
  } else {
    console.log(`${item} is already in the shopping list.`);
  }
}

addItem("peach")
addItem("jollof rice")
addItem("grapes")
console.log(shoppingList);


// Write a function called filterItems that takes a search term as a parameter and returns all items in the shoppingList that contain that search term (case-insensitive).

shoppingList = [
  "grapes",
  "rice",
];

function filterItems(searchItem) {
  const lowerCaseSearchTerm = searchItem.toLowerCase();
  return shoppingList.filter((item) =>
    item.toLowerCase().includes(lowerCaseSearchTerm)
  );
}

const results = filterItems("Grapes");
console.log(results); 

const results1 = filterItems("ice");
console.log(results1); 