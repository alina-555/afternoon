import { useTranslation } from "react-i18next"
import { NavLink } from "react-router-dom"
import NavMenuItem from "../../atoms/NavMenuItem/NavMenuItem"
import ColorFilter from "../ColorFilter/ColorFilter"

function ProductCategoryMenu() {
    const { t } = useTranslation()

    return (
        <div className="md:w-[20%] max-md:hidden !pr-8 flex flex-col gap-10">
            <div>
                <h3 className="text-[20px] font-extralight tracking-wide border-b border-b-[rgba(65,65,65,.2)] !pb-2.5">{t('categoryFilter.browseBy.browseByTitle')}</h3>
                <ul className="text-[16px] font-extralight tracking-wide flex flex-col gap-2 !pt-2">
                    <NavMenuItem name={t('categoryFilter.browseBy.allProducts')} path='/shopAll'/>
                    <NavMenuItem name={t('categoryFilter.browseBy.bestsellers')} path='/bestsellers'/>
                    <NavMenuItem name={t('categoryFilter.browseBy.furniture')} path='/furniture'/>
                    <NavMenuItem name={t('categoryFilter.browseBy.lighting')} path='/lighting'/>
                    <NavMenuItem name={t('categoryFilter.browseBy.new')} path='/new'/>
                    <NavMenuItem name={t('categoryFilter.browseBy.rugs')} path='/rugs'/>
                    <NavMenuItem name={t('categoryFilter.browseBy.sale')} path='/sale'/>
                </ul>
            </div>
            <div>
                    <div className="text-[16px] font-extralight tracking-wide border-b border-b-[rgba(65,65,65,.2)] !py-2">
                        <ColorFilter/>
                    </div>
            </div>
        </div>
    )
}
export default ProductCategoryMenu