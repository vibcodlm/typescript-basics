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