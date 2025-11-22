import { PhoneInput } from "react-international-phone"
import 'react-international-phone/style.css';

function PhoneInp(){
    return(
        <PhoneInput 
            containerClassName="!bg-transparent !border !border-white !rounded-none"
            inputClassName="w-full !bg-transparent !rounded-none !text-white "
            dropdownClassName='!bg-transparent !text-white'/>
    )
}
export default PhoneInp