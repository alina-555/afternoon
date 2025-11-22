import { MinusIcon, PlusIcon } from "../../../assets/icons/Icons"
import { useDispatch } from "react-redux"


function QuantityInp({ className,product, count, setCount}){
    const dispatch = useDispatch()

   const increase = () => setCount(prev=> prev+1)
   const decrease = () => setCount(prev=> (prev>1? prev-1 : 1))

   

    return(
        <div className={`${className} border w-[100px] !py-1 !px-2 flex justify-between`}>
            <button onClick={decrease} disabled={count === 1} className={`w-[22px] flex items-center justify-center transition ${count===1 ? "opacity-40 cursor-not-allowed" : "text-gray-700 cursor-pointer"}`}>
                <MinusIcon width={'22px'} height={'22px'}/>
            </button>
            <span>{count}</span>
            <button onClick={increase} className="w-[22px] flex items-center justify-center transition cursor-pointer" >
                <PlusIcon width={'22px'} height={'22px'}/>
            </button>
        </div>
    )
}
export default QuantityInp