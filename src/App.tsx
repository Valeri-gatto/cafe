import './App.css'
import All_card, { Food_item } from './All_card'
import Cart from './Cart'
import { useEffect, useReducer } from 'react'

export type Cart_item = {
  id: Food_item["id"],
  count: number,
}
export type Cart_actions = {
  type: 'inc' | 'dec' | 'remove',
  id: number,
} | {
  type: 'clear',
}
export type Modify_card = (action: Cart_actions) => void;

function reducer(cart: Cart_item[], action: Cart_actions): Cart_item[] {
  switch (action.type) {
    case 'inc':
      {
        let found = false;
        const newCart = cart.map((el) => {
          if (el.id !== action.id) {
            return el;
          };
          found = true;
          return {
            ...el,
            count: el.count + 1
          }
        });
        if (!found) {
          newCart.push({ id: action.id, count: 1 })
        }
        return newCart;
      }
    case 'dec':
      {
        const idx = cart.findIndex((item) =>
          item.id === action.id);
        if (idx === -1) {
          return cart;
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
        return newCart;
      }
    case 'remove':
      {
        const newCart = cart.filter((el) => el.id !== action.id);
        // const idx = cart.findIndex((item) => item.id === id);
        // const newCart = [...cart];
        // newCart.splice(idx, 1);
        return newCart;
      }
    case 'clear':
      {
        return [];
      }
    default:
      throw new Error('Unknown action');
  }
}

function App() {
  const [cart, dispatch] = useReducer(reducer, JSON.parse(localStorage.getItem('cart') || '[]'));

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  return (
    <main className='main'>
      <All_card cartAction={dispatch} cart={cart} />
      <Cart count_of_items={cart} cartAction={dispatch} />
    </main>
  )
}

export default App
