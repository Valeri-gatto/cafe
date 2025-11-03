import { useState } from "react";
import Remover from '../assets/icon-remove-item.svg?react';
import EmptyCart from '../assets/illustration-empty-cart.svg?react';
import Order from "./Order";
import { Cart_item, CartProps } from "../types/types";
import { food_info } from "../data/food_info";
import { formatCur } from "../utils/currencyConversion";

export default function Cart({ count_of_items, cart_action }: CartProps) {
    const [modalActive, setModalActive] = useState(false);

    let total_count = 0;
    let items = 0;
    const item = count_of_items.reduce((ac, cur) => ac + cur.count, items,);

    if (modalActive) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'visible';
    }

    function cart_item(info: Cart_item) {
        const full_info = food_info.find((el) => el.id === info.id);
        if (!full_info) {
            return
        }
        total_count = total_count + info.count * full_info.price;
        return (<div key={info.id}>
            <div className="info">
                <p>{full_info.full_name}</p>
                <div className="amount">
                    <span>{info.count}x</span>
                    <span className="cost">@ {formatCur(full_info.price)}</span>
                    <span>{formatCur(info.count * full_info.price)}</span>
                </div>
            </div>
            <button className="change_number remover" onClick={() => cart_action({ type: "remove", id: info.id })}>
                <Remover />
            </button>
        </div>)
    }

    return (<>
        <section className="cart">
            <h1>Your Cart ({item})</h1>

            {count_of_items.length ? <div className="full_cart">
                {count_of_items.map((item) => cart_item(item))}
                <p className="total">Order Total <span>{formatCur(total_count)}</span></p>
                <button className="confirm_button" onClick={() => setModalActive(true)}>Confirm Order</button>
            </div> :
                <div className="empty_cart">
                    <EmptyCart />
                    <p>Your added items will appear here</p>
                </div>}
        </section>
        {modalActive && <Order setActive={setModalActive} count_of_items={count_of_items} cart_action={cart_action} />}
    </>
    )
}