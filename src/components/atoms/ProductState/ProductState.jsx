import { useTranslation } from "react-i18next"

function ProductState({ item }) {
    const { t } = useTranslation()
    return (

        <div className="flex">
            {
                item.type && (
                    <span className="bg-[#3F5C58] !py-[2px] !px-[12px] text-white text-[14px]">
                        {t(`productState.${item.type}`)}
                    </span>
                )
            }
        </div>
    )
}
export default ProductState