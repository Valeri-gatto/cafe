/* eslint-disable react/prop-types */
import { useState } from "react";
import { food_info } from "./All_card";
import { Cart_item, Modify_card } from "./App";
import Remover from './assets/icon-remove-item.svg?react';
import Order from "./Order";

export default function Cart({ count_of_items, cartAction }: { count_of_items: Cart_item[], cartAction: Modify_card }) {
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
                    <span className="cost">@ {new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                    }).format(full_info.price)}</span>
                    <span>{new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                    }).format(info.count * full_info.price)}
                    </span>
                </div>
            </div>
            <button className="change_number remover" onClick={() => cartAction({ type: "remove", id: info.id })}>
                <Remover />
            </button>
        </div>)
    }

    return (<>
        <section className="cart">
            <h1>Your Cart ({item})</h1>

            {count_of_items.length ? <div className="full_cart">
                {count_of_items.map((item) => cart_item(item))}
                <p className="total">Order Total <span>{new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                }).format(total_count)}</span></p>
                <button className="confirm_button" onClick={() => setModalActive(true)}>Confirm Order</button>
            </div> :
                <div className="empty_cart">
                    <img src="./assets/images/illustration-empty-cart.svg" alt="Empty cart" />
                    <p>Your added items will appear here</p>
                </div>}
        </section>
        {modalActive && <Order setActive={setModalActive} count_of_items={count_of_items} cartAction={cartAction} />}
    </>
    )
}