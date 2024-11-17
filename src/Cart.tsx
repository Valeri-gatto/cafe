/* eslint-disable react/prop-types */
export default function Cart({count_of_items}) {

    const all_count = count_of_items.length;

    let cart_inner = <div className="empty_cart">
            <img src="./assets/images/illustration-empty-cart.svg" alt="Empty cart" />
            <p>Your added items will appear here</p>
        </div>

    
    return (
        <section className="cart">
            <h1>Your Cart ({all_count})</h1>
            {cart_inner}
        </section>
    )
}