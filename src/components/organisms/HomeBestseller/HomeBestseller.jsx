import { useDispatch, useSelector } from "react-redux"
import { productError, productsLoading, productsSelector } from "../../../store/slices/productSlice/productSlice"
import Product from "../../molecules/Product/Product"
import { useEffect } from "react"
import { getProducts } from "../../../store/slices/productSlice/productApi"
import Loading from "../Loading/Loading"

function HomeBestseller(){
    const {data} = useSelector(productsSelector)
    const loading = useSelector(productsLoading)
    const error = useSelector(productError)
    const dispatch = useDispatch()

    useEffect(()=>{
        dispatch(getProducts())
    },[dispatch])

    const bestseller = data?.filter(el=> el.type === 'bestseller') || []

    if(loading) return <Loading/>
    if(error) return <p>Error:{error}</p>
    return(
        <div className="md:!mt-10 !px-10 !py-20 flex flex-col gap-10 justify-center items-center">
            <h3 className="md:text-[32px] text-[23px] font-extralight tracking-wide">Bestsellers</h3>
            <div className="flex justify-between w-full md:flex-row flex-col gap-10">
                {
                    bestseller.length > 0? (
                        bestseller.map((el)=>(
                            <Product key={el.id} item={el} className='md:w-1/5'/>
                        ))
                    ): <p>No Bestsellers</p>
                }
            </div>
        </div>
    )
}
export default HomeBestseller