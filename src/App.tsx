import './App.css'
import All_card, { Food_item } from './All_card'
import Cart from './Cart'
import { useState } from 'react'

export type Cart_item = {
  id: Food_item["id"],
  count: number,
}
export type Modify_card = (id: Food_item["id"]) => void;

function App() {
  const [cart, setCart] = useState<Cart_item[]>([]);

  function addToCart(id: Food_item["id"]) {
    let found = false;
    const newCart = cart.map((el) => {
      if (el.id !== id) {
        return el;
      };
      found = true;
      return {
        ...el,
        count: el.count + 1
      }
    });
    if (!found) {
      newCart.push({ id, count: 1 })
    }
    setCart(newCart);
  };

  function removeFromCart(id: Food_item["id"]) {
    const idx = cart.findIndex((item) =>
      item.id === id);
    if (idx === -1) {
      return;
    }
    const newCart = [...cart];
    if (newCart[idx].count > 1) {
      newCart.splice(idx, 1, {
        ...cart[idx],
        count: cart[idx].count - 1,
      })
    } else {
      newCart.splice(idx, 1)
    }
    setCart(newCart);
  };

  function removeItems(id: Food_item["id"]) {
    const newCart = cart.filter((el) => el.id !== id);
    // const idx = cart.findIndex((item) => item.id === id);
    // const newCart = [...cart];
    // newCart.splice(idx, 1);
    setCart(newCart);
  }


  return (
    <main className='main'>
      <All_card addToCart={addToCart} removeFromCart={removeFromCart} cart={cart} />
      <Cart count_of_items={cart} removeItems={removeItems} />
    </main>
  )
}

export default App
