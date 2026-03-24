import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import "./Heroslider.css"

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function App() {
    return (
        <>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
            >
                <SwiperSlide><div className="bg">
                    <div className="container">
                        <div className="flex">
                            <div className="infohero">
                                <h3>Welcome to GreenShop</h3>
                                <h1>Let’s Make a
                                    Better <span>Planet</span></h1>
                                <p>We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!</p>
                                <button>
                                    SHOP NOW
                                </button>
                            </div>
                            <div className='imgsss'>
                                <img src="http://localhost:5173/public/imgs/hero2.png" alt="" />

                            </div>
                        </div>
                    </div>
                </div></SwiperSlide>
                <SwiperSlide><div className="bg">
                    <div className="container">
                        <div className="flex">
                            <div className="infohero">
                                <h3>Welcome to GreenShop</h3>
                                <h1>Let’s Make a
                                    Better <span>Planet</span></h1>
                                <p>We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!</p>
                                <button>
                                    
                                    SHOP NOW
                                </button>
                            </div>
                            <div className='imgsss'>
                                <img src="http://localhost:5173/public/imgs/hero2.png" alt="" />

                            </div>
                        </div>
                    </div>
                </div></SwiperSlide>
                <SwiperSlide><div className="bg">
                    <div className="container">
                        <div className="flex">
                            <div className="infohero">
                                <h3>Welcome to GreenShop</h3>
                                <h1>Let’s Make a
                                    Better <span>Planet</span></h1>
                                <p>We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!</p>
                                <button>
                                    SHOP NOW
                                </button>
                            </div>
                            <div className='imgsss'>
                                <img src="http://localhost:5173/public/imgs/hero2.png" alt="" />

                            </div>
                        </div>
                    </div>
                </div></SwiperSlide>
            </Swiper>
        </>
    );
}
