import { useTranslation } from "react-i18next"

function ContactStoreItem({children}){
    const {t} = useTranslation()
    return(
        <div className="flex flex-col gap-5">
            <h3 className="text-[21px] md:text-[32px] font-extralight tracking-wide">{t('contactPage.store')} {children}</h3>
            <p className="text-[16px]  md:text-[17px] font-extralight tracking-wide">{t('contactPage.address')}</p>
            <div className="flex flex-col text-[16px]  md:text-[17px] font-extralight tracking-wide">
                <span>{t('contactPage.open')}</span>
                <span>{t('contactPage.workingHours1')}</span>
                <span>{t('contactPage.workingHours2')}</span>
            </div>
        </div>
    )
}
export default ContactStoreItem