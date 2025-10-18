import React, {useState} from 'react'
import './Button.css'

function Button({item, onIncrease, onDecrease}) {
    const [showDesc, setShowDesc] = useState(false);

    const disableDecrease = item.quantity <= 0;
    const disableIncrease = item.quantity >= 10;

    return(
        <div className='card'>
            <h4>{item.name}</h4>
            <p>Ціна: {item.price}грн</p>

            <div className="controls">
                <button
                    onClick={() => onDecrease(item.id)}
                    disabled={disableDecrease}
                    className={disableDecrease ? 'inactive' : ''}
                >-</button>

                <span className="count">{item.quantity}</span>

                <button
                    onClick={() => onIncrease(item.id)}
                    disabled={disableIncrease}
                    className={disableIncrease ? 'inactive' : ''}
                >+</button>
            </div>

            <div className="description-area">
                <button
                    onClick={() => setShowDesc(prev => !prev)}
                    className="toggle-desc"
                >
                    {showDesc ? 'Сховати опис' : 'Показати опис'}
                </button>

                {showDesc && (
                    <p className="description">{item.description}</p>
                )}
            </div>
        </div>
    )
}

export default Button

