import React from 'react'
import { FaSearch } from 'react-icons/fa'
import { FaCartShopping } from 'react-icons/fa6'
import { IoLogOutOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'
import "../components.css"

function Nav({ setSignup }) {
    return (
        <>
            <nav>
                <div className="container">
                    <div className="flex">
                        <div className="logo">
                            <img src="/imgs/hero1.png" alt="" />
                        </div>



                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/p">Shop</Link></li>
                            <li><Link to="">Plant Care</Link></li>
                            <li><Link to="">Blogs</Link></li>
                        </ul>

                        <div className="icon">
                            <b><FaSearch /></b>
                            <Link to={"/cart"}><b><FaCartShopping /></b></Link>

                            <button onClick={() => setSignup(true)}>
                                <IoLogOutOutline /> Login
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Nav