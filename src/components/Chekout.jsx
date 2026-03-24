import React from 'react'
import "./components.css"
import { Link } from 'react-router-dom'

function Chekout({cart,setCheckout}) {
    return (
        <>
            <div className="receipt-container">

                <div className="receipt-header">
                    <div className="thank-you-box">
                        <div className="icon-envelope">📩</div>
                        <p className="thank-you-text">THANK YOU</p>
                    </div>
                    <p className="status-text">Your order has been received</p>
                </div>


                <div className="info-bar">
                    <div className="info-item">
                        <span>Order Number</span>
                        <strong>19586687</strong>
                    </div>
                    <div className="info-item border-left">
                        <span>Date</span>
                        <strong>15 Sep, 2021</strong>
                    </div>
                    <div className="info-item border-left">
                        <span>Total</span>
                        <strong>2,699.00</strong>
                    </div>
                    <div className="info-item border-left">
                        <span>Payment Method</span>
                        <strong>Cash on delivery</strong>
                    </div>
                </div>


                <div className="order-details">
                    <h3 className="section-title">Order Details</h3>
                    <div className="table-header">
                        <span>Products</span>
                        <div className="header-right">
                            <span>Qty</span>
                            <span>Subtotal</span>
                        </div>
                    </div>



                    <div className="totals">
                        <div className="total-row">
                            <span>Shipping</span>
                            <strong>$16.00</strong>
                        </div>
                        <div className="total-row grand-total">
                            <span>Total</span>
                            <span className="final-price">$2,699.00</span>
                        </div>
                    </div>
                </div>


                <div className="receipt-footer">
                    <p className="footer-note">
                        Your order is currently being processed. You will receive an order confirmation email shortly with the expected delivery date for your items.
                    </p>
                    <button className="track-btn" onClick={()=>{
                        setCheckout(false)

                    }} ><Link to={"/"}>Track your order</Link></button>
                </div>
            </div>
        </>
    )
}

export default Chekout