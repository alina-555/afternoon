import NavLogo from "../../atoms/NavLogo/NavLogo";
import NavBottom from "../../molecules/NavBottom/NavBottom";
import NavMenu from "../../molecules/NavMenu/NavMenu";
import NavTop from "../../molecules/NavTop/NavTop";

function NavBar() {
    return (
        <nav>
            <NavTop />
            <div className="  hidden md:flex flex-col  !px-9 ">
                <div className="logo_menu flex justify-between border-b !py-5">
                    <NavLogo className='flex items-center gap-1'/>
                    <NavMenu />
                </div>
                <NavBottom />
            </div>
        </nav>
    )
}
export default NavBar