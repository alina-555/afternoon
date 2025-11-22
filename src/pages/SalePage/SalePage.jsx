import { useTranslation } from "react-i18next"
import CategoryDescription from "../../components/atoms/CategoryDescription/CategoryDescription"
import CategoryTitle from "../../components/atoms/CategoryTitle/CategoryTitle"
import ProductCategoryMenu from "../../components/molecules/ProductCategoryMenu/ProductCategoryMenu"
import Products from "../../components/organisms/Products/Products"
import ProductFilter from "../../components/molecules/ProductFilter/ProductFilter"
import FilterMobile from "../../components/organisms/FilterMobile/FilterMobile"

function SalePage(){
    const {t}= useTranslation()
    return(
        <div className="container flex flex-col items-center !px-10">
            <div className="category_content">
                <CategoryTitle>{t('salePage.title')}</CategoryTitle>
                <CategoryDescription>{t('salePage.description')}</CategoryDescription>
            </div>
            <div className="flex w-full justify-between">
                <ProductCategoryMenu />
                <div className="md:w-[80%]">
                    <ProductFilter type='sale' />
                    <Products type='sale' />
                </div>
            </div>
            <FilterMobile type={'sale'}/>
        </div>
    )
}
export default SalePage