import { useState } from "react"
import { useTranslation } from "react-i18next"
import { MinusIcon, PlusIcon } from "../../../assets/icons/Icons"

function ProductInfo({ product }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  // "info" открыт по умолчанию
  const [openSections, setOpenSections] = useState(["info"])

  const toggle = (key) => {
    setOpenSections((prev) =>
      prev.includes(key)
        ? prev.filter((s) => s !== key) // если открыт — закрываем
        : [...prev, key] // если закрыт — открываем
    )
  }

  const sections = {
    info: product[`productInfo_${lang}`],
    policy: t("oneProductPage.policyText"),
    shipping: t("oneProductPage.shippingText"),
  }

  const titles = {
    info: t("oneProductPage.productInfo"),
    policy: t("oneProductPage.policyTitle"),
    shipping: t("oneProductPage.shippingTitle"),
  }

  return (
    <div className="w-full font-extralight tracking-wide">
      {Object.keys(sections).map((key) => {
        const isOpen = openSections.includes(key)
        return (
          <div key={key} className="border-b border-gray-300 !p-3">
            <button
              onClick={() => toggle(key)}
              className="w-full cursor-pointer flex justify-between items-center text-start"
            >
              <span className="text-[17px]">{titles[key]}</span>
              <div>

              {isOpen ? (
                <MinusIcon width="20px" height="20px" />
              ) : (
                <PlusIcon width="20px" height="20px" />
              )}
              </div>
            </button>

            <div
              className={`overflow-hidden transition-all duration-400 ease-in-out ${
                isOpen ? "max-h-60 opacity-100 !mt-2" : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-[15px] text-gray-700 leading-relaxed">
                {sections[key]}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ProductInfo