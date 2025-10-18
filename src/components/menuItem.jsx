
import { useState } from "react";
import Button from './Button';
import './menuItem.css'

function MenuItem() {
    const [items, setItems] = useState([
        {id: 1, name: "Ноутбук", price: 25000, quantity: 1, description: "Потужний ноутбук для роботи, навчання та ігор."},
        {id: 2, name: "Мишка", price: 800, quantity: 2, description: "Зручна комп’ютерна мишка з точною реакцією."},
        {id: 3, name: "Клавіатура", price: 1200, quantity: 2, description: "Механічна клавіатура з підсвіткою для комфортного набору тексту."},
        {id: 4, name: "Навушники", price: 1500, quantity: 3, description: "Якісні навушники з чистим звуком і глибокими басами."},
    ]);

    function handleIncrease(id){
        setItems(prev => prev.map(item => item.id === id && item.quantity < 10 ? {...item, quantity: item.quantity+1} : item));
    }

    function handleDecrease(id){
        setItems(prev => prev.map(item => item.id === id && item.quantity>0 ? {...item, quantity: item.quantity-1} : item));
    }

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div>
            <h2>Кошик</h2>
            <div className='list'>
                {items.map(item =>(
                    <Button
                        key={item.id}
                        item={item}
                        onIncrease={handleIncrease}
                        onDecrease={handleDecrease}
                    />
                ))}
            </div>
            <h3>Загальна сума: {total}грн</h3>
        </div>
    )
}

export default MenuItem