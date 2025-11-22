import { useTranslation } from "react-i18next";
import { AccountIcon } from "../../../assets/icons/Icons";

function NavAccount() {
    const {t} = useTranslation()
    return (
        <div className="flex gap-2 items-center">
            <span><AccountIcon width={'26px'} height={'26px'} /></span>
            <span className="text-base">{t('storiesPage.logIn')}</span>
        </div>
    )
}
export default NavAccount