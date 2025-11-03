import './App.css';
import { useEffect, useReducer } from 'react';
import { reducer } from './utils/reducer';
import AllCard from './components/AllCard';
import Cart from './components/Cart';

function App() {
  const [cart, dispatch] = useReducer(reducer, JSON.parse(localStorage.getItem('cart') || '[]'));

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  return (
    <main className='main'>
      <AllCard cart_action={dispatch} cart={cart} />
      <Cart count_of_items={cart} cart_action={dispatch} />
    </main>
  )
}

export default App
