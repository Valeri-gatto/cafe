/* eslint-disable react/prop-types */
import { memo, useMemo } from "react";
import Card from "./Card"
import { Cart_item, Modify_card } from "./App";

export type Food_item = {
    id: number,
    img: string,
    name: string,
    full_name: string,
    price: string,
}

const food_info: Food_item[] = [
{
    id: 1,
    img: './assets/images/image-waffle-desktop.jpg',
    name: "Waffle",
    full_name: "Waffle with Berries",
    price: '6.50', 
},{ 
    id: 2,
    img: './assets/images/image-creme-brulee-desktop.jpg',
    name: "Crème Brûlée",
    full_name: "Vanilla Bean Crème Brûlée",
    price: '7.00',
},{ 
    id: 3,
    img: './assets/images/image-macaron-desktop.jpg',
    name: "Macaron",
    full_name: "Macaron Mix of Five",
    price: '8.00',
},{ 
    id: 4,
    img: './assets/images/image-tiramisu-desktop.jpg',
    name: "Tiramisu",
    full_name: "Classic Tiramisu",
    price: '5.50',
},{ 
    id: 5,
    img: './assets/images/image-baklava-desktop.jpg',
    name: "Baklava",
    full_name: "Pistachio Baklava",
    price: '4.00',
},{ 
    id: 6,
    img: './assets/images/image-meringue-desktop.jpg',
    name: "Pie",
    full_name: "Lemon Meringue Pie",
    price: '5.00',
},{ 
    id: 7,
    img: './assets/images/image-cake-desktop.jpg',
    name: "Cake",
    full_name: "Red Velvet Cake",
    price: '4.50',
},{ 
    id: 8,
    img: './assets/images/image-brownie-desktop.jpg',
    name: "Brownie",
    full_name: "Salted Caramel Brownie",
    price: '4.50',
},{ 
    id: 9,
    img: './assets/images/image-panna-cotta-desktop.jpg',
    name: "Panna Cotta",
    full_name: "Vanilla Panna Cotta",
    price: '6.50',
},
]

export default function All_card({addToCart, removeFromCart, cart}: {addToCart: Modify_card, removeFromCart: Modify_card, cart: Cart_item[]}){    
    const countById = useMemo(()=>{
        let result: {[key: number]: number} = {};
        cart.forEach(({id, count})=>{
            result[id] = count;
        })
        return result;
    }, [cart]);

    const CardComponent = memo(Card);
    return (
        <section>
         <h1 className="header-grid">Desserts</h1>   
         <div className="grid-card">
        {food_info.map((food)=> <CardComponent key={food.id} food_info={food} addToCart={addToCart} removeFromCart={removeFromCart} count={countById[food.id]||0} />)}
          </div>
        </section>
    )
}