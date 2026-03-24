import { CiHeart, CiSearch, CiShoppingCart } from "react-icons/ci"
import "./components.css"

function Box({ item }) {


    return (
        <>
            <div className="plant-card">
                <div className="plant-image-container">
                    <img src={item?.mainImg} alt="" className="plant-image" />


                    <div className="plant-actions-overlay">
                        <button  className="action-btn" title="Add to Cart">
                            <CiShoppingCart />
                        </button>
                        <button className="action-btn" title="Add to Wishlist">
                            <CiHeart />
                        </button>
                        <button className="action-btn" title="Quick View">
                            <CiSearch />
                        </button>
                    </div>
                </div>

                <div className="plant-info">
                    <h3 className="plant-name">Barberton Daisy</h3>
                    <p className="plant-price">${item?.price}  </p>
                </div>
            </div>
        </>
    )
}

export default Box