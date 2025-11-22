import { Autoplay, EffectCreative } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import slide1 from '../../../assets/images/slide1.avif';
import slide2 from '../../../assets/images/slide2.avif';
import slide3 from '../../../assets/images/slide3.avif';
import Button from "../../atoms/Button/Button";
import { useTranslation } from "react-i18next";


function SliderHome() {
    const { t } = useTranslation()
    return (
        <section className="relative w-full h-[90vh] overflow-hidden">
            <Swiper
                modules={[Autoplay, EffectCreative]}
                slidesPerView={1}
                loop={true}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                effect="creative"
                creativeEffect={{
                    prev: {
                        translate: ["-100%", 0, 0],
                        opacity: 0.5,
                    },
                    next: {
                        translate: ["100%", 0, 0],
                        opacity: 1,
                    },
                }}
                className="absolute inset-0 -z-10 h-full w-full">
                <SwiperSlide>
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${slide1})` }} />
                </SwiperSlide>
                <SwiperSlide>
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${slide2})` }} />
                </SwiperSlide>
                <SwiperSlide>
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${slide3})` }} />
                </SwiperSlide>
            </Swiper>
            <div className="absolute md:inset-0 bottom-0 right-0 left-0 flex items-center justify-center z-10">
                <div className="md:w-[500px] w-full flex flex-col gap-5 items-center justify-center text-white bg-[rgb(46,50,56,0.95)] !p-15">
                    <h2 className="text-center md:text-[54px] text-[27px] font-light tracking-wide ">{t('homePage.sliderContent.title')}</h2>
                    <p className="text-center md:text-[17px] text-[16px] font-light">
                        {t('homePage.sliderContent.text')}
                    </p>
                    <Button className='md:text-[15px] text-[14px] text-white border-white font-light'>{t('homePage.sliderContent.btn')}</Button>
                </div>
            </div>
        </section>
    )
}
export default SliderHome