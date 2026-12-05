export{}

interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
    image: string;
}

let cart: Product[] = [
    {id: 0, title: "apple", price: 10, category: "fruit", image: "apple.jpg"},
    {id: 1, title: "banana", price: 5, category: "fruit", image: "banana.jpg"},
]

function getTotal(cart: Product[]): number {
    const reduce = cart.reduce((sum, item) => sum + item.price, 0);
    return reduce;
}

function findProduct(cart: Product[], id: number): Product | undefined {
    const find = cart.find(item => id === item.id);
    return find;
}

function filterByCategory(cart: Product[], category: string): Product[] | [] {
    return cart.filter(item => category === item.category)
}

console.log(getTotal(cart));

console.log(findProduct(cart, 1));
console.log(findProduct(cart, 4));

console.log(filterByCategory(cart, "fruit"));
console.log(filterByCategory(cart, "cars"));