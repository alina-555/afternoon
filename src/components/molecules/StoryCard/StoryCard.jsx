import { useTranslation } from "react-i18next"
import { VerticalIcon, ViewIcon } from "../../../assets/icons/Icons"
import { Link } from "react-router-dom";

function StoryCard({ el }) {
    const { i18n } = useTranslation()
    const lang = i18n.language
    console.log(el);

    return (
        <div className=" aspect-square  flex flex-col bg-cover bg-center bg-no-repeat text-white " style={{ backgroundImage: `url(${el.img})` }}>
            <div className="w-full h-full bg-black/40 !p-5 flex flex-col justify-between">
                <div className="flex justify-between items-center">
                    <div className="flex flex-col text-[12px]">
                        <span>{el[`author_${lang}`]}</span>
                        <span>{el[`date_${lang}`]}</span>
                    </div>
                    <span><VerticalIcon/></span>
                </div>
                <div className="flex flex-col ">
                    <Link to={`/${i18n.language}/stories/${el.id}`} className="text-[22px] !pb-2 border-b border-b-white hover:text-gray-700">{el[`title_${lang}`]}</Link>
                    <div className="flex items-center gap-2 !pt-2">
                        <div>
                            <ViewIcon/>
                        </div>
                        <span className="text-[14px]">{el.view}</span>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default StoryCard