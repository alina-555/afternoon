import { useTranslation } from "react-i18next"
import Button from "../../atoms/Button/Button"
import ProductColors from "../../atoms/ProductColors/ProductColors"
import QuantityInp from "../../atoms/QuantityInp/QuantityInp"
import { useDispatch, useSelector } from "react-redux"
import { addToCart, getCart, putCart } from "../../../store/slices/cartSlice/cartApi"
import { useEffect, useState } from "react"
import { cartSelector } from "../../../store/slices/cartSlice/cartSlice"


function ProductMeta({ product }) {
    const { t } = useTranslation()
    const { i18n } = useTranslation()
    const lang = i18n.language
    const dispatch = useDispatch()
    const [selectedColor, setSelectedColor] = useState(null);
    const [count, setCount] = useState(product?.count || 1)
    const { items } = useSelector(cartSelector)
    const colors = product?.[`color_${lang}`] || [];


    console.log(items, 'aaaa');

    useEffect(() => {
        if (colors.length === 1) {
            setSelectedColor(colors[0]);
        }
    }, [colors]);
    useEffect(() => {
        dispatch(getCart())
    }, [dispatch])


    const handleAddToCart = () => {
        const existingProduct = items.find(el => el.id === product.id)
        const itemToAdd = {
            id: product.id,
            name: product[`name_${lang}`],
            images: product.images[0],
            price: product.price,
            count: count,
            color: selectedColor.name
        }
        if (!existingProduct) {
            dispatch(addToCart(itemToAdd))
        } else {
            dispatch(putCart({
                ...existingProduct,
                count: existingProduct.count + count
            }))
        }
        console.log(product.selectedColor);

    }

    const formatPrice = (price) => {
        return Number(price).toFixed(2)
    }

    return (
        <div className=" tracking-wide font-extralight flex flex-col gap-5">
            <div className="">
                <h2 className="text-[32px]">{product[`name_${lang}`]}</h2>
                <span className="text-[15px]">{t('oneProductPage.sku')}: 00{product.id}</span>
            </div>

            <span className="text-[21px]">${formatPrice(product.price)}</span>

            <div>
                <ProductColors product={product} colors={colors} selectedColor={selectedColor} setSelectedColor={setSelectedColor} />
            </div>

            <div className="flex flex-col gap-1">
                <span className="text-[15px]">{t('oneProductPage.quantity')}</span>
                <QuantityInp product={product} count={count} setCount={setCount} />
            </div>
            <Button onClick={handleAddToCart} variant="secondary" className={'text-[15px] bg-[#2E3238]'}>{t('oneProductPage.btn')}</Button>
        </div>
    )
}
export default ProductMeta