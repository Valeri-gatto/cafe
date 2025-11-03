import { ReducerFunc } from "../types/types";

export const reducer: ReducerFunc = (cart, action) => {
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