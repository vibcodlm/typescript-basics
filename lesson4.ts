type Category = "electronics" | "jewelery" | "men's clothing" | "women's clothing";

interface Product {
    id: number;
    title: string;
    price: number;
    category: Category;
    discount?: number;
}

let cart: Product[] = [
    {id: 0, title: "jeans", price: 30, category: "men's clothing", discount: 0.1},
    {id: 1, title: "shirt", price: 25, category: "men's clothing"},
    {id: 2, title: "necklace", price: 50, category: "jewelery"},
]

function getFinalPrice(product: Product): number {
    if(product.discount) {
        return product.price - product.price * product.discount;
    }
    return product.price;
}

console.log(getFinalPrice(cart[0]));  // 9
console.log(getFinalPrice(cart[1]));  // 15
console.log(getFinalPrice(cart[2]));  // 50