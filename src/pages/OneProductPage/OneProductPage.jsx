import { useParams } from "react-router-dom"
import ProductDetails from "../../components/organisms/ProductDetails/ProductDetails"
import YouMightSlider from "../../components/organisms/YouMightSlider/YouMightSlider"
import { useSelector } from "react-redux"
import { productsSelector } from "../../store/slices/productSlice/productSlice"

function OneProductPage(){
    const {id} = useParams()
    const {data} = useSelector(productsSelector)

    return(
        <div className="flex flex-col items-center">
            <ProductDetails/>
            <YouMightSlider products={data} currentId={Number(id)}/>
        </div>
    )
}
export default OneProductPage