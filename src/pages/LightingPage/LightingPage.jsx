import { useTranslation } from "react-i18next"
import CategoryTitle from "../../components/atoms/CategoryTitle/CategoryTitle"
import CategoryDescription from "../../components/atoms/CategoryDescription/CategoryDescription"
import ProductCategoryMenu from "../../components/molecules/ProductCategoryMenu/ProductCategoryMenu"
import Products from "../../components/organisms/Products/Products"
import ProductFilter from "../../components/molecules/ProductFilter/ProductFilter"
import FilterMobile from "../../components/organisms/FilterMobile/FilterMobile"

function LightingPage(){
    const {t}= useTranslation()
    return(
        <div className="container flex flex-col items-center !px-10">
            <div className="category_content">
                <CategoryTitle>{t('lightingPage.title')}</CategoryTitle>
                <CategoryDescription>{t('lightingPage.description')}</CategoryDescription>
            </div>
            <div className="flex w-full">
                <ProductCategoryMenu />
                <div className="md:w-[80%]">
                    <ProductFilter category='lighting' />
                    <Products category='lighting' />
                </div>
            </div>
            <FilterMobile category='lighting'/>

        </div>
    )
}
export default LightingPage