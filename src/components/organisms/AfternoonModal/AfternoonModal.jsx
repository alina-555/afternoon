import { useDispatch, useSelector } from "react-redux"
import { CloseIcon, InstaIcon } from "../../../assets/icons/Icons"
import { afternoonModalItemSelector, closeAfternoonModal, isOpenAfternoonModalSelector } from "../../../store/slices/afternoonModalSlice/afternoonModalSlice"

function AfternoonModal() {
    const dispatch = useDispatch()
    const isModal = useSelector(isOpenAfternoonModalSelector)
    const activeItem = useSelector(afternoonModalItemSelector)
    console.log(activeItem);


    const handleCloseAfternoonModal = () => {
        dispatch(closeAfternoonModal())
    }

    const handleOverlayClick = (e) =>{
        if(e.target === e.currentTarget){
            handleCloseAfternoonModal()
        }
    }

    if (!isModal) return null
    return (
        <div className="modal flex flex-col justify-center items-center fixed top-0 left-0 z-[999] w-screen h-screen bg-[rgb(46,50,56,0.5)] " onClick={handleOverlayClick}>
            <button onClick={handleCloseAfternoonModal} className="absolute top-5 right-10 text-white cursor-pointer" >
                <CloseIcon width={'30px'} height={'30px'} />
            </button>
            <div className="modal_window">
                <div className="max-w-[800px] max-h-[600px] min-w-[450px] min-h-[450px] bg-white flex">
                    <div className="w-[60%]">
                        <img src={activeItem?.img} alt="" />
                    </div>
                    <div className="w-[40%]">
                        <div className="flex justify-between !p-3 items-center border-b border-gray-300">
                            <div className="flex gap-5">
                                <span className="w-[40px] h-[40px] flex justify-center text-gray-400 text-[20px] font-bold items-center bg-gray-300 rounded-full">N</span>
                                <div className="text-[14px]">
                                    <p className="tracking-wide">after.noon.template</p>
                                    <span className="text-gray-400 tracking-wide">October 6, 2025</span>
                                </div>
                            </div>
                            <div className="text-gray-400">
                                <InstaIcon />
                            </div>
                        </div>
                        <div className="!p-3 text-[14px] text-gray-400">
                            <p>@wix: #wix, #website, #freewebsite, #websitetemplate,#wix.com</p>
                            <p>{activeItem?.date}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default AfternoonModal