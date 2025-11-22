import { useDispatch, useSelector } from "react-redux"
import { closeFilterMobile, isOpenFilterMobileSelector } from "../../../store/slices/filterMobile/filterMobileSlice"
import { productsSelector } from "../../../store/slices/productSlice/productSlice"
import { CloseIcon } from "../../../assets/icons/Icons"
import { useTranslation } from "react-i18next"
import SortBy from "../../molecules/SortBy/SortBy"
import ColorFilter from "../../molecules/ColorFilter/ColorFilter"

function FilterMobile({ category, type }) {
    const { t } = useTranslation()
    const dispatch = useDispatch()
    const { data } = useSelector(productsSelector)
    const filterMobileIsOpen = useSelector(isOpenFilterMobileSelector)

    const filteresData = category ? data.filter(el => el.category === category) : data
    const filterTypeData = type ? data.filter(el => el.type === type) : []
    const finishedData = filterTypeData.length > 0 ? filterTypeData : filteresData.length > 0 ? filteresData : data

    const handleCloseFilterMobile = () => {
        dispatch(closeFilterMobile())
    }

    if (!filterMobileIsOpen) return null
    return (
        <div className="w-screen h-screen fixed inset-0 z-50 bg-white">
            <div className="flex justify-between border-b border-gray-300 !p-3">
                <div className="">
                    <h3 className="text-[14px] font-extralight tracking-wide">{t('productFilter.filterSort')}</h3>
                    <span className="text-[14px] font-extralight tracking-wide text-[#999997]">({finishedData.length} {t('productFilter.products')})</span>
                </div>
                <button onClick={handleCloseFilterMobile} className="cursor-pointer"><CloseIcon /></button>
            </div>
            <div className="!p-3">
                <SortBy />
                <div className="border-b border-gray-300 !py-3">

                <ColorFilter />
                </div>
            </div>
        </div>
    )
}
export default FilterMobile