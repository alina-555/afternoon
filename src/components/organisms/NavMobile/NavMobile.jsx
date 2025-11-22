import { useDispatch, useSelector } from "react-redux";
import { BurgerIcon } from "../../../assets/icons/Icons";
import NavCart from "../../atoms/NavCart/NavCart";
import NavLogo from "../../atoms/NavLogo/NavLogo";
import { isOpenBurgerMenuSelector, openBurgerMenu } from "../../../store/slices/burgerMenuSlice/burgerMenuSlice";

function NavMobile() {
    const dispath = useDispatch()
    
    const handleOpenBurgerMenu = () =>{
        dispath(openBurgerMenu())
    }


    return(
        <div className="flex md:hidden justify-between items-start !p-5 ">
            <div className="nav_mobile_cart">
                <NavCart/>
            </div>
            <div className="mobile_logo">
                <NavLogo className='flex flex-col items-center gap-2'/>
            </div>
            <div className="burger_icon" onClick={handleOpenBurgerMenu}>
                <BurgerIcon width={'22px'} height={'22px'}/>
            </div>
        </div>
    )
}
export default NavMobile