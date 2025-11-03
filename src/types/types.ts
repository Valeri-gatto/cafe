export type Food_item = {
    id: number,
    img: string,
    min_img: string,
    name: string,
    full_name: string,
    price: number,
}
export type Cart_item = {
    id: Food_item["id"],
    count: number,
}
export type Cart_actions = {
    type: 'inc' | 'dec' | 'remove',
    id: number,
} | {
    type: 'clear',
};
export type Modify_card = (action: Cart_actions) => void;

export type AllCardProps = { cart_action: Modify_card, cart: Cart_item[] };
export type CardProps = { food_info: Food_item, cart_action: Modify_card, count: number };
export type CartProps = { count_of_items: Cart_item[], cart_action: Modify_card };
export type OrderProps = { setActive: React.Dispatch<React.SetStateAction<boolean>>, count_of_items: Cart_item[], cart_action: Modify_card };

export type ReducerFunc = (cart: Cart_item[], action: Cart_actions) => Cart_item[];