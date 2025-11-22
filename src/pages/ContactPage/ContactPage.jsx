import { useTranslation } from "react-i18next"
import PhoneInp from "../../components/atoms/PhoneInp/PhoneInp"
import ContactMap from "../../components/molecules/ContactMap/ContactMap"
import ContactForm from "../../components/molecules/ContactForm/ContactForm"
import ContactStore from "../../components/organisms/ContactStore/ContactStore"

function ContactPage() {
    const { t } = useTranslation()

    return (
        <div className="container flex flex-col  md:!pb-20">
            <div className="md:!pb-20">
                <div className="bg-[rgb(46,50,56)] text-white flex flex-col items-center md:!py-15 md:!px-27 !p-8">
                    <h2 className="md:text-[54px] text-[28px] font-extralight tracking-wider">{t('contactPage.title')}</h2>
                </div>
            </div>
            <div className="w-full flex flex-col md:flex-row md:border">
                <div className="md:w-[50%] !p-20 flex flex-col justify-center  md:items-start items-center text-center md:text-start gap-5">
                    <h3 className="text-[32px] font-extralight tracking-wide">{t('contactPage.customerTitle')}</h3>
                    <p className="text-[17px] font-extralight tracking-wide">{t('contactPage.customerText')}</p>
                    <div className="text-[17px] font-extralight tracking-wide flex flex-col gap-1">
                        <span>{t('contactPage.tel')}: 123-456-7890</span>
                        <span>{t('contactPage.email')}: info@my-domain.com</span>
                    </div>
                </div>
                <div className="md:w-[50%] bg-[#3F5C58] !p-20">
                    <ContactForm />
                </div>
            </div>
            <div className="container h-[450px]">
                <ContactMap />
            </div>
            <div className="container">
                <ContactStore />
            </div>
        </div>
    )
}
export default ContactPage