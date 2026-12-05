let cart = [
    { id: 0, title: "apple", price: 10, category: "fruit", image: "apple.jpg" },
    { id: 1, title: "banana", price: 5, category: "fruit", image: "banana.jpg" },
];
function getTotal(cart) {
    const reduce = cart.reduce((sum, item) => sum + item.price, 0);
    return reduce;
}
function findProduct(cart, id) {
    const find = cart.find(item => id === item.id);
    return find;
}
function filterByCategory(cart, category) {
    return cart.filter(item => category === item.category);
}
console.log(getTotal(cart));
console.log(findProduct(cart, 1));
console.log(findProduct(cart, 4));
console.log(filterByCategory(cart, "fruit"));
console.log(filterByCategory(cart, "cars"));
export {};
