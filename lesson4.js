"use strict";
let cart = [
    { id: 0, title: "jeans", price: 30, category: "men's clothing", discount: 0.1 },
    { id: 1, title: "shirt", price: 25, category: "men's clothing" },
    { id: 2, title: "necklace", price: 50, category: "jewelery" },
];
function getFinalPrice(product) {
    if (product.discount) {
        return product.price - product.price * product.discount;
    }
    return product.price;
}
function getCartTotal(cart) {
    // let total = cart.reduce((sum, item) => sum + item.price, 0);
    // return total;
    let total = 0;
    for (const item of cart) {
        total += getFinalPrice(item);
    }
    return total;
}
console.log(getFinalPrice(cart[0]));
console.log(getFinalPrice(cart[1]));
console.log(getFinalPrice(cart[2]));
console.log("====================");
console.log(getCartTotal(cart));
// npx tsc lesson4.ts
// node lesson4.ts
