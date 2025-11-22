import { useDispatch, useSelector } from "react-redux"
import { productsSelector, sortPriceHighLow, sortPriceLowHigh, sortProductsAZ, sortProductsZA, sortReset } from "../../../store/slices/productSlice/productSlice"
import { useTranslation } from "react-i18next"
import { useEffect, useState } from "react"
import { openFilterMobile } from "../../../store/slices/filterMobile/filterMobileSlice"

function ProductFilter({ category, type }) {
    const { data } = useSelector(productsSelector)
    const { t } = useTranslation()
    const [isOpen, setIsOpen] = useState()
    const [isMobile, setIsMobile] = useState(false)
    const [selectedFilter, setSelectedFilter] = useState('recommended')
    const dispatch = useDispatch()

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768)
        handleResize()
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const handleClick = () => {
        if (isMobile) {
            dispatch(openFilterMobile())
        } else {
            setIsOpen(!isOpen)
        }
    }

    const filteresData = category ? data.filter(el => el.category === category) : data
    const filterTypeData = type ? data.filter(el => el.type === type) : []
    const finishedData = filterTypeData.length > 0 ? filterTypeData : filteresData.length > 0 ? filteresData : data

    const changeFilter = (filter) => {
        setSelectedFilter(filter)
        setIsOpen(false)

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
        <div className="flex justify-between">
            <div className="text-[15px] font-extralight tracking-wide text-[#414141] !py-1">{finishedData.length} {t('productFilter.products')}</div>
            <div className="relative">
                <div
                    className="flex items-center gap-1 cursor-pointer rounded-md px-3 py-1 text-sm text-[#414141] hover:text-[#7a7979] transition-all"
                    onClick={handleClick}
                >
                    {isMobile
                        ? t('productFilter.filterSort') // 
                        : `${t('productFilter.sortBy')}: ${t(`productFilter.${selectedFilter}`)}` //
                    }
                </div>

                {!isMobile && isOpen && (
                    <ul className="absolute right-0 mt-1 w-52 bg-white border border-[#414141]/20 shadow-lg rounded-lg overflow-hidden z-[500] animate-fadeIn !p-2">
                        {['recommended', 'nameAZ', 'nameZA', 'priceLowHigh', 'priceHighLow'].map((f) => (
                            <li
                                key={f}
                                className="cursor-pointer !px-3 !py-2 hover:bg-gray-100 rounded-md text-sm"
                                onClick={() => changeFilter(f)}
                            >
                                {t(`productFilter.${f}`)}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}
export default ProductFilter