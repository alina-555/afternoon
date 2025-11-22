import { useTranslation } from "react-i18next"
import Button from "../../atoms/Button/Button"
import cozyBack from '../../../assets/images/cozyBack.avif'
import houseBack from '../../../assets/images/houseBack.avif'
import { useEffect, useState } from "react"

function HomeAbout(){
    const {t} = useTranslation()

    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    // Ֆունկցիա, որը թարմացնում է state-ը
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Ավելացնում ենք event listener
    window.addEventListener("resize", handleResize);

    // Հեռացնում ենք event listener-ը կոմպոնենտի փակման ժամանակ
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
    return(
        <div className="container flex md:flex-row flex-col justify-center items-center">
            <div  className="md:w-1/2 w-[95%]  flex flex-col-reverse md:flex-col justify-center items-center !py-20 gap-10">
                <div data-aos="fade-right" className="w-[400px] flex flex-col items-center gap-5 font-extralight tracking-wide">
                    <h2 className="text-[32px]">{t('homePage.cozy.title')}</h2>
                    <p className="text-center text-[17px]">{t('homePage.cozy.text')}</p>
                    <Button variant="secondary">{t('homePage.cozy.btn')}</Button>
                </div>
                <div data-aos={isMobile ? "fade-up" : "fade-right" } className="w-[400px] h-[530px] bg-center bg-no-repeat bg-cover" style={{backgroundImage: `url(${cozyBack})`}}></div>
            </div>
            <div className="md:w-1/2 w-[95%] md:border-l md:border-t-0 border-t flex flex-col justify-center items-center !py-20 gap-10">
                <div data-aos="fade-right" className="w-[400px] h-[530px] bg-center bg-no-repeat bg-cover" style={{backgroundImage: `url(${houseBack})`}}></div>
                <div data-aos="fade-right" className="w-[400px] flex flex-col items-center gap-5 font-extralight tracking-wide">
                    <h2 className="text-[32px] text-center">{t('homePage.houseVisit.title')}</h2>
                    <p className="text-center text-[17px]">{t('homePage.houseVisit.text')}</p>
                    <Button variant="secondary">{t('homePage.houseVisit.btn')}</Button>
                </div>
            </div>
        </div>
    )
}
export default HomeAbout