import { useTranslation } from "react-i18next"
import { useLocation, useNavigate } from "react-router-dom"
import NavAccount from "../../atoms/NavAccount/NavAccount"
import NavCart from "../../atoms/NavCart/NavCart"
import SelectLanguage from "../SelectLanguage/SelectLanguage";

function NavBottom() {
 

  return (
    <div className="flex justify-between !py-5">
      <SelectLanguage/>

      <div className="flex gap-5 text-sm font-extralight">
        <NavAccount />
        <NavCart />
      </div>
    </div>
  );
}

export default NavBottom