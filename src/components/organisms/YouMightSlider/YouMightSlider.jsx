import { Keyboard, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Product from "../../molecules/Product/Product"
import "swiper/css"
import "swiper/css/navigation"
import { NextIcon, PrevIcon } from "../../../assets/icons/Icons"


function YouMightSlider({ products, currentId }) {
    const filtered = products.filter(el => el.id !== currentId)
    return (
        <div className="container relative !px-10 !py-20">
            <button className="swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10  !text-gray-500 !hidden md:!flex  hover:scale-105 transition">
                <PrevIcon width={'24px'} height={'24px'}/>
            </button>
            <button className="swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 !text-gray-500 !hidden md:!flex rounded-full p-5 hover:scale-105 transition">
                <NextIcon />
            </button>
            <Swiper
                modules={[Navigation, Keyboard]}
                slidesPerView={5}
                spaceBetween={20}
                navigation={{
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev"
                }}
                keyboard={{ enabled: true }}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 5 }
                }}
            >
                {
                    filtered.map(el => (
                        <SwiperSlide key={el.id}>
                            <Product item={el} />
                        </SwiperSlide>
                    ))
                }

            </Swiper>
        </div>
    )
}
export default YouMightSlider