import { useTranslation } from "react-i18next"
import ProductState from "../../atoms/ProductState/ProductState"
import { Link, useParams } from "react-router-dom"

function Product({item, className}){

      const {i18n} = useTranslation()
        const lang = i18n.language

        const formatPrice =(price) =>{
            return Number(price).toFixed(2)
        }
    return(
        <div className={`flex flex-col items-center w-full text-center gap-4 font-extralight tracking-wide ${className}`} >
            <div className=" w-full relative">
                <div className="absolute z-50">
                    <ProductState item={item} />
                </div>
                {item?.images[0] && <img src={item.images[0]} alt=""/>}
            </div>
            <Link to={`/${i18n.language}/product/${item.id}`} className="flex flex-col gap-1.5">
                <p className="text-[17px] ">{item[`name_${lang}`]}</p>
                <span className="text-[16px]">${formatPrice(item.price)}</span>
            </Link>
            
        </div>
    )
}
export default Product