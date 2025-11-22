import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { getProducts } from "../../../store/slices/productSlice/productApi"
import { useTranslation } from "react-i18next"
import Product from "../../molecules/Product/Product"
import { productError, productsLoading, productsSelector } from "../../../store/slices/productSlice/productSlice"
import Loading from "../Loading/Loading"

function Products({category, type}){
    const {data} = useSelector(productsSelector)
    const loading = useSelector(productsLoading)
    const error = useSelector(productError)
    const dispatch = useDispatch()
  
    useEffect(()=>{
        dispatch(getProducts())
    },[dispatch])

    if(loading) return <Loading/>
    if(error) return <p>Error:{error}</p>
    // console.log(data);

    const filteresData = category ? data.filter(el => el.category === category) : []
    const filterTypeData = type ? data.filter(el => el.type === type) : []
    
    const finishedData = filterTypeData.length >0 ? filterTypeData : filteresData.length > 0 ? filteresData : data
    return(
        <div className="flex flex-wrap justify-between gap-10 md:w-full !py-5">
            {
                finishedData?.map(el=>(
                    <Product key={el.id} item={el} className='md:w-1/4'/>
                ))
            }
        </div>
    )
}
export default Products