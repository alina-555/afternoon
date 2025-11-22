import { useDispatch } from "react-redux"
import { DeleteIcon } from "../../../assets/icons/Icons"
import { putCart, removeCart } from "../../../store/slices/cartSlice/cartApi"
import QuantityInp from "../../atoms/QuantityInp/QuantityInp"
import { useEffect, useState } from "react"

function CartProduct({ cartProduct }) {
    const dispatch = useDispatch()
    const [count, setCount] = useState(cartProduct?.count || 1)

    const formatPrice = (price) => {
        return Number(price).toFixed(2)
    }
    const productTotalPrice = cartProduct.price * cartProduct.count

    useEffect(() => {
        if (count !== cartProduct.count) {
            dispatch(putCart({
                ...cartProduct,
                count: count
            }))
        }
    }, [count])


    return (
        <div className="flex gap-4 border-b border-b-gray-300 !py-4 ">
            <img src={cartProduct.images} alt={cartProduct.name} className="!w-[75px] object-cover" />

            <div className="flex gap-4 flex-col justify-between w-full">
                <div className="flex justify-between items-start">
                    <h4 className="text-[16px] font-extralight">{cartProduct.name}</h4>

                    <button onClick={() => dispatch(removeCart(cartProduct.id))}>
                        <DeleteIcon width={'20px'} height={'20px'} />
                    </button>
                </div>
                <div>
                    <div className="flex flex-col gap-1 text-[14px]">
                        <span>${formatPrice(cartProduct.price)}</span>
                        <span>Color: {cartProduct.color}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <QuantityInp className='!w-[80px] ' count={count} setCount={setCount} />
                        <span className="text-[16px]">${formatPrice(productTotalPrice)}</span>
                    </div>
                </div>

            </div>
        </div>
    )
}
export default CartProduct