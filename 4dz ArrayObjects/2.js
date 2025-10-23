let inventory = [
    {id: 1, name: "Apple", price: 0.50, quantity: 200},
    {id: 2, name: "Banana", price: 0.30, quantity: 150},
    {id: 3, name: "Cherry", price: 0.90, quantity: 50}
];

// inventory.forEach(item => {
//     console.log(item.name);
// });


// function updateInventory(productId, amount) {
//     let product = inventory.find(product => product.id === productId);
//     if (!product) {
//         console.log(`Товар с ID ${productId} не найден!`);
//         return false;
//     }
//
//     let newProductAmount = product.quantity + amount;
//
//     if (newProductAmount < 0) {
//         console.log(`Количество товара ${product.name} не может быть меньше 0.`);
//         return false;
//     }
//
//     console.log(` id товара - ${product.id}, название товара - ${product.name}, Новое количество - ${newProductAmount}.`);
// }
//
// updateInventory(5, 950);


// function findLowStock(threshold) {
//     let newArray = inventory.filter(item => item.quantity < threshold).map(item => item.name);
//     console.log(newArray);
// }
//
// findLowStock(201);

// let inventory = {
//     Apple: 200,
//     Banana: 150,
//     Cherry: 50
// };
//
// function findLowStock(threshold) {
//     let newArray = Object.entries(inventory)
//         .filter(([name, quantity]) => quantity < threshold)
//         .map(([name]) => name);
//     console.log(newArray);
// }
//
// findLowStock(152);


function totalInventoryValue() {
    let totalProductsPrice = 0;
    for (let item of inventory) {
        totalProductsPrice += item.price * item.quantity;
    }
    return totalProductsPrice;
}

console.log(totalInventoryValue());