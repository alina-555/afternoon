import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

function ProductImgSlider({ product }) {
  const images = product?.images || []

  if (!images.length) return null

  return (
    <div className="w-full max-w-md mx-auto">
        <style>
    {`
      .swiper-pagination-bullet {
        background-color: #ccc;
        opacity: 0.6;
      }
      .swiper-pagination-bullet-active {
        background-color: #000;
        opacity: 1;
      }
    `}
  </style>
      <Swiper
        modules={[Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        className="border"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <img
              src={img}
              alt={`product-${i}`}
              className="w-full h-auto object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ProductImgSlider