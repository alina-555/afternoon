import { useTranslation } from "react-i18next"
import { AdminIcon, FbIcon, InstaIcon, TwitterIcon, VerticalIcon, WhatsAppIcon } from "../../../assets/icons/Icons"
import { useDispatch, useSelector } from "react-redux"
import { storiesSelector } from "../../../store/slices/storiesSlice/storiesSlice"
import { useEffect } from "react"
import { getStories, viewStory } from "../../../store/slices/storiesSlice/storiesApi"
import Loading from "../Loading/Loading"

function OneStory({ id }) {
    const { t, i18n } = useTranslation()
    const lang = i18n.language
    const { stories } = useSelector(storiesSelector)
    const dispatch = useDispatch()
    const oneStory = stories.find(el => el.id == id)
    useEffect(() => {
        // Load all stories once
        dispatch(getStories())
        if (oneStory) {
            dispatch(viewStory({ ...oneStory, view: oneStory.view + 1 }))
        }
    }, [dispatch])


   

    if(!oneStory) return <Loading/>

    return (
        <div className="md:w-[950px] border-0 md:border !p-[60px] flex flex-col gap-5 font-extralight tracking-wide">
            <div className="flex  justify-between">
                <div className="flex items-center gap-2">
                    <div>
                        <AdminIcon width={'32px'} height={'32px'} />
                    </div>
                    <span className="text-[14px]">{oneStory[`author_${lang}`]}</span>
                    <span className="text-[14px]">{oneStory[`date_${lang}`]}</span>
                </div>
                <div>
                    <VerticalIcon />
                </div>
            </div>
            <h2 className="text-[32px] tracking-wider">{oneStory[`title_${lang}`]}</h2>
            <h3 className="text-[15px]">{oneStory[`subtitle_${lang}`]}</h3>
            <div><img src={oneStory.img} alt="" /></div>
            <div className="flex flex-col gap-5">
                {
                    oneStory.sections.map((section, index) => (
                        <div key={index} className="flex flex-col gap-2">
                            {
                                section[`heading_${lang}`] && (
                                    <h3 className="text-[15px] font-medium">{section[`heading_${lang}`]}</h3>
                                )
                            }
                            {
                                section[`quote_${lang}`] && (
                                    <blockquote className="text-[21px] border-l-3 border-l-[rgb(63,92,88)] !pl-5 font-medium italic text-[#2E3238]">{section[`quote_${lang}`]}</blockquote>
                                )
                            }
                            {
                                section[`text_${lang}`] && (
                                    <p className="text-[15px]">{section[`text_${lang}`]}</p>
                                )
                            }
                        </div>
                    ))
                }
            </div>
            <div className="border-y border-y-gray-300 flex !py-6 gap-5">
                <div>
                    <FbIcon width={'20px'} height={'20px'}/>
                </div>
                <div>
                    <TwitterIcon width={'20px'} height={'20px'}/>
                </div>
                <div>
                    <InstaIcon width={'20px'} height={'20px'}/>
                </div>
                <div>
                    <WhatsAppIcon width={'20px'} height={'20px'}/>
                </div>
            </div>
            <span className="text-[15px]">{oneStory.view} views</span>

        </div>
    )
}
export default OneStory