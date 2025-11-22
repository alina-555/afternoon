import { useDispatch, useSelector } from "react-redux";
import { CartIcon } from "../../../assets/icons/Icons";
import { cartSelector, openCart } from "../../../store/slices/cartSlice/cartSlice";

function NavCart() {
    const dispatch = useDispatch()
    const {items} = useSelector(cartSelector)
    return (
        <button onClick={()=> dispatch(openCart())} className="flex gap-2 items-center cursor-pointer">
            <span><CartIcon width={'20px'} height={'20px'} /></span>
            <span>{items.length}</span>
        </button>
    )
}
export default NavCart