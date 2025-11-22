import { useTranslation } from "react-i18next"
import after1 from '../../../assets/images/afternoon1.jpg'
import after2 from '../../../assets/images/afternoon2.jpg'
import after3 from '../../../assets/images/afternoon3.jpg'
import after4 from '../../../assets/images/afternoon4.jpg'
import after5 from '../../../assets/images/afternoon5.jpg'
import after6 from '../../../assets/images/afternoon6.jpg'
import after7 from '../../../assets/images/afternoon7.jpg'
import after8 from '../../../assets/images/afternoon8.jpg'
import after9 from '../../../assets/images/afternoon9.jpg'
import after10 from '../../../assets/images/afternoon10.jpg'
import after11 from '../../../assets/images/afternoon11.jpg'
import after12 from '../../../assets/images/afternoon12.jpg'
import { useDispatch } from "react-redux"
import { changeItem, openAfternoonModal } from "../../../store/slices/afternoonModalSlice/afternoonModalSlice"


function Afternoon() {
    const { t } = useTranslation()
    const dispatch = useDispatch()


    const changeActiveItem=(item) =>{
        dispatch(changeItem(item))
        dispatch(openAfternoonModal())
    }


    return (
        <div className="container !py-10">
            <h2 className="text-[32px] text-center font-extralight tracking-wider text-[#2E3238] !py-8">#{t('homePage.afternoon')}</h2>
            <div className="grid md:grid-cols-6  grid-cols-2 md:gap-10 gap-3">
                <div className="relative md:col-start-1 md:col-end-2 md:row-start-1 md:row-end-2 group cursor-pointer" onClick={()=> changeActiveItem({img: after1, date: '20 September, 2020'})}>
                    <img src={after1} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/30  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-2 md:col-end-3 md:row-start-1 md:row-end-2  group cursor-pointer relative" onClick={()=> changeActiveItem({img: after2, date: '15 April, 2020'})}>
                    <img src={after2} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-1 md:col-end-3 md:row-start-2 md:row-end-4 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after3, date: '3 September, 2020'})}>
                    <img src={after3} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-15 !px-15">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-3 md:col-end-4 md:row-start-1 md:row-end-2 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after4, date: '9 January, 2020'})}>
                    <img src={after4} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-3 md:col-end-4 md:row-start-2 md:row-end-3 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after5, date: '27 December, 2020'})}>
                    <img src={after5} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-3 md:col-end-4 md:row-start-3 md:row-end-4 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after6, date: '19 March, 2020'})}>
                    <img src={after6} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-4 md:col-end-6 md:row-start-1 md:row-end-3 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after7, date: '20 August, 2020'})}>
                    <img src={after7} alt="" />
                    <div className="absolute  md:group-hover:flex hidden w-full h-full inset-0 bg-black/50  text-white justify-center items-center !py-15 !px-15">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-4 md:col-end-5 md:row-start-3 md:row-end-4 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after8, date: '7 April, 2020'})}>
                    <img src={after8} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-5 md:col-end-6 md:row-start-3 md:row-end-4 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after9, date: '10 June, 2020'})}>
                    <img src={after9} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-6 md:col-end-7 md:row-start-1 md:row-end-2 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after10, date: '30 September, 2020'})}>
                    <img src={after10} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-6 md:col-end-7 md:row-start-2 md:row-end-3 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after11, date: '20 July, 2020'})}>
                    <img src={after11} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
                <div className="md:col-start-6 md:col-end-7 md:row-start-3 md:row-end-4 group cursor-pointer relative" onClick={()=> changeActiveItem({img: after12, date: '20 September, 2020'})}>
                    <img src={after12} alt="" />
                    <div className="absolute  md:group-hover:flex justify-center items-center hidden w-full h-full inset-0 bg-black/50  text-white !py-8 !px-5">
                        <p className="line-clamp-4 overflow-hidden text-center">@wix: #wix, #website, #freewebsite, #websitetemplate, #wix.com</p>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default Afternoon