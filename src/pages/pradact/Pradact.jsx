import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "./Product.css";
import Box from '../../components/Box';


function Product({ data, addToCart }) {
    const { id } = useParams();


    const product = data.find((item) => item.id === Number(id));

    const [number, setNumber] = useState(1);
    const [img, setImg] = useState("");

    useEffect(() => {
        if (product) {
            setImg(product.mainImg);
            setNumber(1);
        }
    }, [product]);


    if (!product) {
        return <div className="container"><h2>Mahsulot topilmadi!</h2></div>;
    }


    const handleAddToCart = () => {
        const obj = {
            id: product.id,
            img: product.mainImg,
            title: product.category,
            price: product.price,
            count: number,
        };

        addToCart(obj);
        
    };

    return (
        <section>
            <div className="container">
                <div className="dd">
                    <div className="imgs">
                        <div className="small-imgs">
                            {product.imgs.map((el, index) => (
                                <img
                                    key={index}
                                    id="small"
                                    src={el}
                                    alt=""
                                    onClick={() => setImg(el)}
                                />
                            ))}
                        </div>

                        <div id="big">
                            <img id="big" src={img} alt="" />
                        </div>
                    </div>

                    <div className="infoo">
                        <h1>{product.category}</h1>

                        <div className="fl">
                            <span>${product.price}</span>
                            <p>{product.count} Customer Review</p>
                        </div>

                        <p>{product.desc}</p>

                        <div className="plus-minus">
                            <button onClick={() => setNumber(number + 1)}>+</button>
                            <span>{number}</span>
                            <button
                                onClick={() => {
                                    if (number > 1) setNumber(number - 1);
                                }}
                            >
                                -
                            </button>

                            <button id="ll" onClick={handleAddToCart}>Buy NOW</button>


                            <button id="ll" onClick={handleAddToCart}>
                                Add to cart
                            </button>
                        </div>
                    </div>
                </div>

                
            </div>
        </section>
    );
}

export default Product;