import React from 'react'
import "./cart.css"
import { TbTrash } from 'react-icons/tb'
import Box from '../../components/Box'
import Chekout from '../../components/Chekout'
function Cart({ chekout, setChekout }) {

    return (
        <>
            <section>
              
                <div className="container">
                    <div className="carts">
                        <div className="cart">
                            <img src="./public/imgs/b1.png" alt="" />
                            <span>
                                $119.00
                            </span>
                            <div className="plus-minus">
                                <button >+</button><span>1</span><button>-</button>
                            </div>
                            <span>
                                $119.00
                            </span>
                            <i><TbTrash /></i>


                        </div> <div className="cart">
                            <img src="./public/imgs/b1.png" alt="" />
                            <span>
                                $119.00
                            </span>
                            <div className="plus-minus">
                                <button >+</button><span>1</span><button>-</button>
                            </div>
                            <span>
                                $119.00
                            </span>
                            <i><TbTrash /></i>


                        </div> <div className="cart">
                            <img src="./public/imgs/b1.png" alt="" />
                            <span>
                                $119.00
                            </span>
                            <div className="plus-minus">
                                <button >+</button><span>1</span><button>-</button>
                            </div>
                            <span>
                                $119.00
                            </span>
                            <i><TbTrash /></i>


                        </div> <div className="cart">
                            <img src="./public/imgs/b1.png" alt="" />
                            <span>
                                $119.00
                            </span>
                            <div className="plus-minus">
                                <button >+</button><span>1</span><button>-</button>
                            </div>
                            <span>
                                $119.00
                            </span>
                            <i><TbTrash /></i>


                        </div>

                    </div>
                    <div className="btn1">
                        <button>
                            Proceed To Checkout
                        </button>

                    </div>
                    <div className="ff">
                        <Box /><Box /><Box /><Box /><Box /><Box /><Box /><Box />
                    </div>


                </div>

            </section>



        </>
    )
}

export default Cart