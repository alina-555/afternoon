import { useTranslation } from "react-i18next"
import aboutImg from '../../assets/images/aboutImg.avif'
import PageTitle from "../../components/atoms/PageTitle/PageTitle"

function AboutPage() {
    const { t } = useTranslation()

    return (
        <div className="container flex flex-col md:gap-20 md:!pb-20">
            <PageTitle title={t('aboutPage.title')} subtitle={t('aboutPage.firstText')}/>
            <div className="w-full flex flex-col-reverse md:flex-row md:border items-stretch">
                <div className="md:!p-20 !p-5 md:w-[60%] md:border-r md:border-t-0 border-t flex flex-col  gap-5 justify-center ">
                    <p className="text-[17px] font-extralight tracking-wide text-center md:text-start">{t('aboutPage.secondText')}</p>
                    <p className="text-[17px] font-extralight tracking-wide text-center md:text-start">{t('aboutPage.thirdText')}</p>
                </div>
                <div className=" md:w-[40%] md:h-auto h-[320px] relative flex">
                    <img src={aboutImg} alt="" className="w-full h-full absolute inset-0 object-cover" />
                </div>
            </div>

        </div>
    )
}
export default AboutPage