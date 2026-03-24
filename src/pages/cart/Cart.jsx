import React from 'react'
import "./cart.css"
import { TbTrash } from 'react-icons/tb'
import Box from '../../components/Box'

function Cart({ cart, setCart, setCheckout, data }) {

    const deleteItem = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const updateCount = (id, action) => {
        setCart(cart.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    count: action === 'plus' ? item.count + 1 : (item.count > 1 ? item.count - 1 : 1)
                };
            }
            return item;
        }));
    };

    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.count), 0);

    return (
        <section>
            <div className="container">
                <div className="carts">
                    {cart.length > 0 ? (
                        cart.map((item) => (
                            <div className="cart" key={item.id}>
                                <img src={item.img} id='po' />

                                <div className="cart-info">
                                    <h4>{item.title}</h4>
                                    <p>Price: ${item.price}</p>
                                </div>

                                <div className="plus-minus">
                                    <button onClick={() => updateCount(item.id, 'plus')}>+</button>
                                    <span>{item.count}</span>
                                    <button onClick={() => updateCount(item.id, 'minus')}>-</button>
                                </div>

                                <span>
                                    ${(item.price * item.count).toFixed(2)}
                                </span>

                                <i onClick={() => deleteItem(item.id)} style={{ cursor: 'pointer' }}>
                                    <TbTrash />
                                </i>
                            </div>
                        ))
                    ) : (
                        <div className="empty-cart">
                            <h2>Your cart is currently empty</h2>
                        </div>
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="cart-totals">
                        <h3>Cart Totals</h3>
                        <div className="total-row">
                            <span>Total:</span>
                            <span className="total-price">${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="btn1">
                            <button onClick={() => setCheckout(true)}>
                                Proceed To Checkout
                            </button>
                        </div>
                    </div>
                )}

                <div className="ff">
                    <div className="related-items" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                        {data.slice(0, 4).map((item) => (
                            <Box key={item.id} item={item} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Cart;