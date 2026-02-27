const shoppingList = [];
const removeLastItem =[];

shoppingList.push("Rice", "Beans", "salt","Maggi", "pepper", );
console.log(shoppingList.length);
removeLastItem.push(shoppingList.pop());
//console.log(`the last iteam removed is ${removeLastItem}`);
//console.log(removeLastItem.concat(shoppingList).reverse().unshift("paddlock").sort());
for (let i = 0; i < shoppingList.length; i++) {
    shoppingList[i] = "Item is: " +shoppingList[i]
    console.log(shoppingList[i]);
}