import React, { useState } from 'react'
import "./Product.css"
import Box from '../../components/Box'
function Pradact() {
    const [number, setNumber] = useState(1)
    const [img, setImg] = useState("/public/imgs/bb.png")
    return (
        <>
            <section>
                <div className="container">
                    <div className="dd">
                        <div className="imgs">
                            <div className="small-imgs">
                                <img id='small' onClick={() => {
                                    setImg("/public/imgs/b1.png")
                                }} src="/public/imgs/b1.png" alt="" />
                                <img onClick={() => {
                                    setImg("/public/imgs/b2.png")
                                }} id='small' src="/public/imgs/b2.png" alt="" />
                                <img onClick={() => {
                                    setImg("/public/imgs/b3.png")
                                }} id='small' src="/public/imgs/b3.png" alt="" />
                                <img onClick={() => {
                                    setImg("/public/imgs/b4.png")
                                }} id='small' src="/public/imgs/b4.png" alt="" />
                            </div>
                            <div className="big-img">
                                <img id='big' src={img} alt="" />

                            </div>
                        </div>
                        <div className="infoo">
                            <h1>
                                Barberton Daisy
                            </h1>
                            <div className="fl">
                                <span>$119.00</span>
                                <p>19 Customer Review</p>
                            </div>
                            <p>The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. </p>
                            <div className="plus-minus">
                                <button onClick={() => {
                                    setNumber(number + 1)
                                }}>+</button><span>{number}</span><button onClick={() => {
                                    if (number > 1) {
                                        setNumber(number - 1)
                                    }
                                }}>-</button>
                            </div>

                        </div>

                        </div><div className="ff">
                            <Box />
                            <Box />
                            <Box />
                            <Box />
                            <Box />
                            <Box />
                            <Box />
                            <Box />
                        </div>

                </div>


            </section>


        </>
    )
}

export default Pradact