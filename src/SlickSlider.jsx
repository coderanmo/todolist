import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';

export default function SlickSlider() {
    var settings = {
        dots:false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    infinite: true,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                }
            }
        ]
    };

    return (
        <div className='max-w-[1320px] mx-auto my-[50px] '>
            <Slider {...settings} >
                <div>
                    <div className='shadow-lg border-2 rounded-[5px] p-[50px] lg:mx-[10px] sm:mx-[5px] mx-[0px]'>
                        <h3 className='text-center text-[30px] '>1</h3>
                    </div>
                </div>
                <div>
                    <div className='shadow-lg border-2 rounded-[5px] p-[50px]  lg:mx-[10px] sm:mx-[5px] mx-[0px]'>
                        <h3 className='text-center text-[30px] '>2</h3>
                    </div>
                </div>
                <div>
                    <div className='shadow-lg border-2 rounded-[5px] p-[50px]  lg:mx-[10px] sm:mx-[5px] mx-[0px]'>
                        <h3 className='text-center text-[30px] '>3</h3>
                    </div>
                </div>
                <div>
                    <div className='shadow-lg border-2 rounded-[5px] p-[50px]  lg:mx-[10px] sm:mx-[5px] mx-[0px]'>
                        <h3 className='text-center text-[30px] '>4</h3>
                    </div>
                </div>
                <div>
                    <div className='shadow-lg border-2 rounded-[5px] p-[50px]  lg:mx-[10px] sm:mx-[5px] mx-[0px]'>
                        <h3 className='text-center text-[30px] '>5</h3>
                    </div>
                </div>
                <div>
                    <div className='shadow-lg border-2 rounded-[5px] p-[50px]  lg:mx-[10px] sm:mx-[5px] mx-[0px]'>
                        <h3 className='text-center text-[30px] '>6</h3>
                    </div>
                </div>

            </Slider>
        </div>
    )
}
