import { useTranslation } from "react-i18next";
import NavTopItem from "../../atoms/NavTopItem/NavToItem";

function NavTop(){
    const {t} = useTranslation()
    return(
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-[2px] md:gap-[2px]">
            <NavTopItem>{t('navTop.item1')}</NavTopItem>
            <NavTopItem>{t('navTop.item2')}</NavTopItem>
            <NavTopItem>{t('navTop.item3')}</NavTopItem>
            <NavTopItem>{t('navTop.item4')}</NavTopItem>
        </div>
    )
}
export default NavTop