import { useTranslation } from "react-i18next"
import brand1 from '../../../assets/images/brand1.avif'
import brand2 from '../../../assets/images/brand2.avif'
import brand3 from '../../../assets/images/brand3.avif'
import brand4 from '../../../assets/images/brand4.avif'
import brand5 from '../../../assets/images/brand5.avif'


function BrandsDesigners() {
    const { t } = useTranslation()
    return (
        <div className="container md:h-[300px] h-[800px] flex flex-col items-center relative">
            <div className="w-[50%] !p-4 font-extralight md:text-[32px] text-[23px] tracking-wide text-center border bg-white z-40">
                <h2>{t('homePage.brands')}</h2>
            </div>
            <div className="w-full flex flex-col md:flex-row absolute md:top-10 top-8.5">
                <div  className="brand_item md:border border-t h-[170px]">
                    <img src={brand1} alt="" data-aos="fade-right" className="!w-[110px]"/>
                </div>
                <div className="brand_item border-y md:border-r h-[140px]">
                    <img src={brand2} alt="" data-aos="fade-right" className="!w-[110px]"/>
                </div>
                <div className="brand_item md:border-y md:border-r h-[140px]">
                    <img src={brand3} alt="" data-aos="fade-right" className="!w-[110px]"/>
                </div>
                <div className="brand_item border-y md:border-r h-[140px]">
                    <img src={brand4} alt="" data-aos="fade-right" className="!w-[110px]"/>
                </div>
                <div className="brand_item md:border-y md:border-r border-b h-[140px]">
                    <img src={brand5} alt="" data-aos="fade-right" className="!w-[110px]"/>
                </div>
            </div>
        </div>
    )
}
export default BrandsDesigners