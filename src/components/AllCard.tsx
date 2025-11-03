import { memo, useMemo } from "react";
import Card from "./Card"
import { AllCardProps } from "../types/types";
import { food_info } from "../data/food_info";

export default function AllCard({ cart_action, cart }: AllCardProps) {
    const countById = useMemo(() => {
        let result: { [key: number]: number } = {};
        cart.forEach(({ id, count }) => {
            result[id] = count;
        })
        return result;
    }, [cart]);

    const CardComponent = memo(Card);

    return (
        <section>
            <h1 className="header-grid">Desserts</h1>
            <div className="grid-card">
                {food_info.map((food) => <CardComponent key={food.id} food_info={food} cart_action={cart_action} count={countById[food.id] || 0} />)}
            </div>
        </section>
    )
}