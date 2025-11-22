import { useTranslation } from "react-i18next"
import { NavLink } from "react-router-dom"


function NavMenuItem({ name, path}) {
  const { t, i18n } = useTranslation()

  return (
    <li className="text-base font-extralight">
      <NavLink
        to={`/${i18n.language}${path}`}
        end
        className={({ isActive }) =>
          `transition-all duration-300 hover:text-gray-400 md:text-[15px] text-[21px] tracking-wide ${isActive
            ? "text-gray-500 translate-y-[-2px] border-b border-gray-500"
            : ""
          }`
        }
      >
        {name}
      </NavLink>
    </li >
  )
}
export default NavMenuItem