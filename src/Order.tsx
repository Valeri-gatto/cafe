import { food_info } from "./All_card";
import { Cart_item, Modify_card } from "./App";


export default function Order({ setActive, count_of_items, cartAction }: { setActive: React.Dispatch<React.SetStateAction<boolean>>, count_of_items: Cart_item[], cartAction: Modify_card }) {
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
                        <span className="cost">@ {new Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "USD",
                        }).format(full_info.price)}</span>
                    </div>
                </div>
            </div>
            <span>{new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
            }).format(info.count * full_info.price)}
            </span>
        </div>)
    }

    return (
        <section className="modal" onClick={() => setActive(false)}>
            <div className="modal_content" onClick={e => e.stopPropagation()}>
                <img src="./assets/images/icon-order-confirmed.svg" alt="confirm" />
                <div className="confirmed">
                    <h1>Order Confirmed</h1>
                    <p>We hope you enjoy your food!</p>
                </div>
                <article className="order">
                    {count_of_items.map((item) => order_item(item))}
                    <p className="total">Order Total <span>{new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                    }).format(total_count)}</span></p>
                </article>
                <button className="confirm_button" onClick={() => {
                    cartAction({ type: 'clear' });
                    setActive(false);
                }}>Start New Order</button>
            </div>
        </section>
    )
}