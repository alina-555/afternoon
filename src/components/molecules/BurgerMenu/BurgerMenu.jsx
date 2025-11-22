import { useTranslation } from "react-i18next"
import NavAccount from "../../atoms/NavAccount/NavAccount"
import { CloseIcon } from "../../../assets/icons/Icons"
import SelectLanguage from "../SelectLanguage/SelectLanguage"
import { useDispatch, useSelector } from "react-redux"
import { closeBurgerMenu, isOpenBurgerMenuSelector } from "../../../store/slices/burgerMenuSlice/burgerMenuSlice"
import NavMenuItem from "../../atoms/NavMenuItem/NavMenuItem"

function BurgerMenu() {
    const { t } = useTranslation()
    const burgerMenuIsOpen = useSelector(isOpenBurgerMenuSelector)
    const dispatch = useDispatch()

    const handleCloseBurgerMenu = () => {
        dispatch(closeBurgerMenu())
    }
    if (!burgerMenuIsOpen) return null
    return (
        <div data-aos="fade-right" className="w-screen h-screen fixed top-0 right-0 z-[900] bg-white flex flex-col ">
            <div className="flex justify-center !py-10">
                <NavAccount />
            </div>

            <div className="flex justify-end !pr-6">
                <button onClick={handleCloseBurgerMenu} className="cursor-pointer">
                    <CloseIcon width="22px" height="22px" />
                </button>
            </div>
            <div className="flex flex-col gap-15 ">
                <ul className="flex flex-col gap-7 !px-6">
                    <NavMenuItem name={t("navMenu.shopAll")} path='/shopAll' />
                    <NavMenuItem name={t("navMenu.furniture")} path='/furniture' />
                    <NavMenuItem name={t("navMenu.lighting")} path='/lighting' />
                    <NavMenuItem name={t("navMenu.rugs")} path='/rugs' />
                    <NavMenuItem name={t("navMenu.about")} path='/about' />
                    <NavMenuItem name={t("navMenu.stories")} path='/stories' />
                    <NavMenuItem name={t("navMenu.contact")} path='/contact' />
                </ul>

                <div className="!px-6 ">
                    <SelectLanguage />
                </div>
            </div>
        </div>
    )
}
export default BurgerMenu