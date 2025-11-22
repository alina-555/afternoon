import { useTranslation } from "react-i18next"
import ProductImgSlider from "../../molecules/ProductImgSlider/ProductImgSlider"
import ProductInfo from "../../molecules/ProductInfo/ProductInfo"
import ProductMeta from "../../molecules/ProductMeta/ProductMeta"
import { useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { productsSelector } from "../../../store/slices/productSlice/productSlice"
import { useEffect } from "react"
import { getProducts } from "../../../store/slices/productSlice/productApi"

function ProductDetails() {
    const { t } = useTranslation()
    const { id } = useParams()
    const { data } = useSelector(productsSelector)
    const dispatch = useDispatch()

    // Загружаем продукты, если их ещё нет
    useEffect(() => {
        if (!data || data.length === 0) {
            dispatch(getProducts())
        }
    }, [data, dispatch])
    const oneProduct = data?.find(el => el.id == id)

    if (!oneProduct) {
        return <p className="text-center py-10">Loading product...</p>
    }


    return (
        <div className="max-w-[980px] flex gap-10 flex-col md:flex-row  md:!px-0 !px-5">
          <div className="flex flex-col gap-5 justify-center items-center !py-5">
            <ProductImgSlider product={oneProduct}/>
            <div className="text-[17px] font-extralight tracking-wide">
                <p>{t('oneProductPage.description')}</p>
            </div>
          </div>
          <div className="flex  flex-col gap-5 !py-5">
            <ProductMeta  product={oneProduct}/>
            <ProductInfo  product={oneProduct}/>
          </div>
        </div>
      )
}
export default ProductDetails