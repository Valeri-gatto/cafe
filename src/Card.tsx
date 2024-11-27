/* eslint-disable react/prop-types */
import { Food_item } from "./All_card";
import { Modify_card } from "./App";
import Decrement from './assets/icon-decrement-quantity.svg?react';
import Increment from './assets/icon-increment-quantity.svg?react';

export default function Card({ food_info, cartAction, count }: { food_info: Food_item, cartAction: Modify_card, count: number }) {
    function minusNumber() {
        cartAction({ type: 'dec', id: food_info.id });
    }
    function plusNumber() {
        cartAction({ type: 'inc', id: food_info.id });
    }

    return (
        <section className="card">
            <div className="food_image"><img className={count ? "border_img" : ""} src={food_info.img} alt="" /></div>
            {/* сделать клик по картинке */}
            {
                count ? <div className="add active">
                    <button className="change_number" onClick={minusNumber}>
                        <Decrement />
                    </button>
                    {count}
                    <button className="change_number" onClick={plusNumber}>
                        <Increment />
                    </button>
                </div> : <button className="add" onClick={plusNumber}>
                    <img src="./assets/images/icon-add-to-cart.svg" alt="basket" />
                    <span>Add to Cart</span>
                </button>
            }

            <p>{food_info.name}</p>
            <h4>{food_info.full_name}</h4>
            <span>{new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
            }).format(food_info.price)}
            </span>
        </section>
    )
}