import { useDispatch, useSelector } from "react-redux"
import { CloseIcon } from "../../../assets/icons/Icons"
import { cartSelector, closeCart } from "../../../store/slices/cartSlice/cartSlice"
import CartProduct from "../../molecules/CartProduct/CartProduct"
import { useTranslation } from "react-i18next"
import { useEffect } from "react"
import { getCart } from "../../../store/slices/cartSlice/cartApi"
import Button from "../../atoms/Button/Button"

function Cart() {
    const { items, isOpen, totalPrice, totalQuantity } = useSelector(cartSelector)
    const dispatch = useDispatch()
    const { t } = useTranslation()

    useEffect(() => {
        dispatch(getCart())
    }, [dispatch])



    if (!isOpen) return null
    return (
        <div className="w-screen h-screen fixed inset-0 z-[999] !bg-black/40" onClick={() => dispatch(closeCart())}>
            <div className="absolute w-full md:w-[420px]  h-full bg-white right-0 !p-5 font-extralight tracking-wide flex flex-col justify-between" onClick={(e) => e.stopPropagation()}>
                <div className="">

                    <div className="flex justify-between border-b !pb-5">
                        <div className="flex items-end">
                            <h2 className="text-[20px]">{t('cart.title')}</h2>
                            <span className="text-[16px]">({items.length} {t('cart.titleItems')})</span>
                        </div>
                        <button className="cursor-pointer" onClick={() => dispatch(closeCart())}><CloseIcon width={'24px'} height={'24px'} /></button>
                    </div>
                    <div className="flex flex-col gap-4 overflow-y-auto md:max-h-[600px] max-h-[500px]">

                        {
                            items?.map(el => (
                                <CartProduct key={el.id} cartProduct={el} />
                            ))
                        }
                    </div>
                </div>
                <div className="border-t border-gray-300 !pt-2 flex flex-col gap-2">
                    <div className="flex justify-between italic">
                        <span>{t('cart.totalItems')}:</span>
                        <span>{totalQuantity} {t('cart.titleItems')}</span>
                    </div>
                    <div className="flex justify-between italic">
                        <span>{t('cart.totalPrice')}:</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <Button variant="secondary">{t('cart.checkout')}</Button>
                </div>
            </div>

        </div>
    )
}
export default Cart