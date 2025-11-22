import { useTranslation } from "react-i18next"
import { useDispatch } from "react-redux"
import { filterByColor, sortReset } from "../../../store/slices/productSlice/productSlice"
import { useState } from "react"
import { MinusIcon, PlusIcon } from "../../../assets/icons/Icons"

function ColorFilter() {
    const { t } = useTranslation()
    const dispatch = useDispatch()
    const { i18n } = useTranslation()
    const lang = i18n.language
    const [openColorFilter, setColorFilter] = useState()
    const [selectedColor, setSelectedColor] = useState(null)
    const colors = [
        {
            id: 1,
            name: "teal",
            hex: "#008080"
        },
        {
            id: 2,
            name: "green",
            hex: "#446F53"
        },
        {
            id: 3,
            name: "turqoise",
            hex: "#3180A7"
        },
        {
            id: 4,
            name: "purple",
            hex: "#4B427B"
        },
        {
            id: 5,
            name: "black",
            hex: "#000000"
        },
        {
            id: 6,
            name: "white",
            hex: "#FFFFFF"
        },
        {
            id: 7,
            name: "beige",
            hex: "#F5F5DC"
        },
        {
            id: 8,
            name: "bronze",
            hex: "#C87B12"
        },
        {
            id: 9,
            name: "gold",
            hex: "#FFD700"
        },
        {
            id: 10,
            name: "navy",
            hex: "#3B4A56"
        },
        {
            id: 11,
            name: "brown",
            hex: "#A56B2A"
        },
        {
            id: 12,
            name: "pink bronze",
            hex: "#AB6D67"
        },
        {
            id: 13,
            name: "mustard yellow",
            hex: "#C8AA4E"
        },
        {
            id: 14,
            name: "peach",
            hex: "#F37B59"
        },
        {
            id: 15,
            name: "pink",
            hex: "#FFC0CB"
        },
        {
            id: 16,
            name: "lime green",
            hex: "#A0AF7A"
        }
    ]
    const filterColor = (hex) => {
        if (selectedColor === hex) {
          // при повторном клике сбрасываем фильтр
          setSelectedColor(null)
          dispatch(sortReset()) // восстанавливаем оригинальные товары
        } else {
          // выбираем новый цвет
          setSelectedColor(hex)
          dispatch(filterByColor({ lang, hex }))
        }
      }
    const toggle = () => {
        setColorFilter(!openColorFilter)
    }
    return (
        <div>

            <button
                onClick={toggle}
                className="w-full cursor-pointer flex justify-between items-center text-start"
            >
                <h3 className="text-[20px] font-extralight tracking-wide">
                    {t("categoryFilter.filterBy.color")}
                </h3>
                <div>
                    {openColorFilter ? (
                        <MinusIcon width="20px" height="20px" />
                    ) : (
                        <PlusIcon width="20px" height="20px" />
                    )}
                </div>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openColorFilter ? "max-h-60 opacity-100 mt-3" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="w-[140px] flex flex-wrap gap-1.5 !p-1">
                    {colors.map((el) => (
                        <div
                            key={el.id}
                            onClick={() => filterColor(el.hex)}
                            style={{
                                background: el.hex,
                                border:
                                selectedColor === el.hex
                                  ? "2px solid #a6a6a6"
                                  : "1px solid #ccc",
                              transform: selectedColor === el.hex ? "scale(1.1)" : "scale(1)",
                              transition: "0.2s"
                            }}
                            className="cursor-pointer  w-5 h-5 rounded-full"
                        ></div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default ColorFilter