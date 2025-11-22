import { Outlet } from "react-router-dom";
import NavBar from "../components/organisms/NavBar/NavBar";
import Footer from "../components/organisms/Footer/Footer";
import NavMobile from "../components/organisms/NavMobile/NavMobile";
import BurgerMenu from "../components/molecules/BurgerMenu/BurgerMenu";
import AfternoonModal from "../components/organisms/AfternoonModal/AfternoonModal";
import Cart from "../components/organisms/Cart/Cart";

function HomeWrapper(){
    return(
        <div>
            <NavBar/>
            <NavMobile/>
            <BurgerMenu/>
            <Cart/>
            <AfternoonModal/>
            <Outlet/>
            <Footer/>
        </div>
    )
}
export default HomeWrapper