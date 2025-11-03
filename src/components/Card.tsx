import Decrement from '../assets/icon-decrement-quantity.svg?react';
import Increment from '../assets/icon-increment-quantity.svg?react';
import AddIcon from '../assets/icon-add-to-cart.svg?react';
import { CardProps } from '../types/types';
import { formatCur } from '../utils/currencyConversion';

export default function Card({ food_info, cart_action, count }: CardProps) {
    function minusNumber() {
        cart_action({ type: 'dec', id: food_info.id });
    }
    function plusNumber() {
        cart_action({ type: 'inc', id: food_info.id });
    }

    return (
        <section className="card">
            <div className="food_image" onClick={plusNumber}>
                <img className={count ? "border_img" : ""} src={food_info.img} alt={food_info.name} />
            </div>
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
                    <AddIcon />
                    <span>Add to Cart</span>
                </button>
            }

            <p>{food_info.name}</p>
            <h4>{food_info.full_name}</h4>
            <span>{formatCur(food_info.price)}</span>
        </section>
    )
}