import { useTranslation } from "react-i18next"
import { sortPriceHighLow, sortPriceLowHigh, sortProductsAZ, sortProductsZA, sortReset } from "../../../store/slices/productSlice/productSlice"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { MinusIcon, PlusIcon } from "../../../assets/icons/Icons"

function SortBy() {
    const { t } = useTranslation()
    const [selectedFilter, setSelectedFilter] = useState('recommended')
    const dispatch = useDispatch()
    const [isOpen, setIsOpen] = useState(true)


    const changeFilter = (filter) => {
        setSelectedFilter(filter)

        switch (filter) {
            case 'nameAZ':
                dispatch(sortProductsAZ())
                break;
            case 'nameZA':
                dispatch(sortProductsZA())
                break;
            case 'priceLowHigh':
                dispatch(sortPriceLowHigh())
                break;
            case 'priceHighLow':
                dispatch(sortPriceHighLow())
                break;
            case 'recommended':
                dispatch(sortReset())
            default:
                break;
        }
    }
    return (
        <div className="flex flex-col gap-2 border-b border-gray-300 !pb-3 text-[16px] font-extralight tracking-wide">
            <button onClick={() => setIsOpen(!isOpen)} className="flex justify-between">
                <span>{t('productFilter.sortBy')}</span>
                <span className="cursor-pointer">
                {isOpen ? (
                    <MinusIcon width="20px" height="20px" />
                ) : (
                    <PlusIcon width="20px" height="20px" />
                )}
                </span>
            </button>
            {isOpen && (
        <ul className="flex flex-col gap-1.5 mt-1 transition-all duration-300">
          {["recommended", "nameAZ", "nameZA", "priceLowHigh", "priceHighLow"].map((f) => (
            <li
              key={f}
              onClick={() => changeFilter(f)}
              className="cursor-pointer flex gap-2 items-center"
            >
              <input
                checked={selectedFilter === f}
                onChange={() => changeFilter(f)}
                className="accent-black cursor-pointer"
                type="radio"
                name="sortOption"
              />
              {t(`productFilter.${f}`)}
            </li>
          ))}
        </ul>
      )}
        </div>
    )
}
export default SortBy