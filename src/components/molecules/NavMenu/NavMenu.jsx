import NavMenuItem from "../../atoms/NavMenuItem/NavMenuItem";
import { useTranslation } from "react-i18next";

function NavMenu(){
    const {t} = useTranslation()

    return(
        <ul className="flex  gap-7 ">
            <NavMenuItem name={t("navMenu.shopAll")} path='/shopAll' />
            <NavMenuItem name={t("navMenu.furniture")} path='/furniture' />
            <NavMenuItem name={t("navMenu.lighting")} path='/lighting' />
            <NavMenuItem name={t("navMenu.rugs")} path='/rugs' />
            <NavMenuItem name={t("navMenu.about")} path='/about'/>
            <NavMenuItem name={t("navMenu.stories")} path='/stories' />
            <NavMenuItem name={t("navMenu.contact")} path='/contact' />
        </ul>
    )
}
export default NavMenu