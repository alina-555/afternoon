import { Link } from "react-router-dom";
import Button from "../../components/atoms/Button/Button";
import { useTranslation } from "react-i18next";

function ErrorPage(){
    const {i18n} = useTranslation()
    const lang = i18n.language
    return(
        <div className="w-screen h-screen flex justify-center items-center">
            <div className="flex flex-col gap-3 items-center">
                <span className="text-5xl font-bold text-gray-700">404</span>
                <span className="text-[20px] text-gray-400">Oops, This Page Not Found!</span>
               <Link to={`/${lang}`}> <Button variant="secondary">Go Back Home</Button></Link>
            </div>
        </div>
    )
}
export default ErrorPage