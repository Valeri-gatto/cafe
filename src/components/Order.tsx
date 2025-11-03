import { food_info } from "../data/food_info";
import { Cart_item, OrderProps } from "../types/types";
import { formatCur } from "../utils/currencyConversion";
import ConfirmedIcon from '../assets/icon-order-confirmed.svg?react';

export default function Order({ setActive, count_of_items, cart_action }: OrderProps) {
    let total_count = 0;

    function order_item(info: Cart_item) {
        const full_info = food_info.find((el) => el.id === info.id);
        if (!full_info) {
            return
        }
        total_count = total_count + info.count * full_info.price;
        return (<div className="total_list" key={info.id}>
            <div className="order_info">
                <img src={full_info.min_img} />
                <div>
                    <p>{full_info.full_name}</p>
                    <div className="amount order_amount">
                        <span>{info.count}x</span>
                        <span className="cost">@ {formatCur(full_info.price)}</span>
                    </div>
                </div>
            </div>
            <span>{formatCur(info.count * full_info.price)}</span>
        </div>)
    }

    return (
        <section className="modal" onClick={() => setActive(false)}>
            <div className="modal_content" onClick={e => e.stopPropagation()}>
                <ConfirmedIcon />
                <div className="confirmed">
                    <h1>Order Confirmed</h1>
                    <p>We hope you enjoy your food!</p>
                </div>
                <article className="order">
                    {count_of_items.map((item) => order_item(item))}
                    <p className="total">Order Total <span>{formatCur(total_count)}</span></p>
                </article>
                <button className="confirm_button" onClick={() => {
                    cart_action({ type: 'clear' });
                    setActive(false);
                }}>Start New Order</button>
            </div>
        </section>
    )
}