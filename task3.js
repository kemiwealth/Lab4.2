

// Task 3: Render the List in the Browser
// Create an HTML page with an input field, an “Add Item” button, and an unordered list to display the items.
// Write a JavaScript function that adds items to the array and updates the displayed list dynamically when the button is clicked.
// Write another function that removes the last item and updates the displayed list when a “Remove Last Item” button is clicked.

const items = [];

function updateItemList() {
  const itemListElement = document.getElementById("itemList");
  itemListElement.innerHTML = "";

  items.forEach((itemText) => {
    const listItem = document.createElement("li");
    listItem.textContent = itemText;
    itemListElement.appendChild(listItem);
  });
}

function addItem() {
  const itemInput = document.getElementById("itemInput");
  const newItemText = itemInput.value.trim();

  if (newItemText !== "") {
    items.push(newItemText);
    itemInput.value = "";
    updateItemList();
  } else {
    alert("Please enter an item to add.");
  }
}

function removeLastItem() {
  if (items.length > 0) {
    items.pop();
    updateItemList();
  } else {
    alert("The list is already empty.");
  }
}


const shoppingList = [];

const input = document.getElementById('itm-input')
const addButton = document.getElementById("add-btn")
const itemsUL = document.getElementById("shoppingList")

function addAndDisplayItems() {
    // add the item to the array
    shoppingList.push(input.value);

// create a new element
let li = document.createElement

// update the ekement with the text
    Li.textContent = input.value

    // append the new element to the ul
itemsUL.appendChild(li)

    console.log(shoppingList)
}

function removeLastItemAndUpdate() {
    // remove the last item in the array
    shoppingList.pop()

// remove the last item from the ul
itemsUL.lastElementChild.remove()

    console.log(shoppingList)

}

addButton.addEventListener('click', addAndDisplayItems)
removeBtn.addEventListener('click', removeLastItemAndUpdate)