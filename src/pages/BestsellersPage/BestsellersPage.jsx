import { useTranslation } from "react-i18next"
import CategoryTitle from "../../components/atoms/CategoryTitle/CategoryTitle"
import CategoryDescription from "../../components/atoms/CategoryDescription/CategoryDescription"
import ProductCategoryMenu from "../../components/molecules/ProductCategoryMenu/ProductCategoryMenu"
import Products from "../../components/organisms/Products/Products"
import ProductFilter from "../../components/molecules/ProductFilter/ProductFilter"
import FilterMobile from "../../components/organisms/FilterMobile/FilterMobile"

function BestsellersPage(){
    const {t}= useTranslation()

    return(
        <div className="container flex flex-col items-center !px-10">
            <div className="category_content">
                <CategoryTitle>{t('bestsellersPage.title')}</CategoryTitle>
                <CategoryDescription>{t('bestsellersPage.description')}</CategoryDescription>
            </div>
            <div className="flex w-full">
                <ProductCategoryMenu />
                <div className="md:w-[80%]">
                    <ProductFilter type='bestseller' />
                    <Products type='bestseller' />
                </div>
                <FilterMobile type='bestseller'/>
            </div>
        </div>
    )
}
export default BestsellersPage