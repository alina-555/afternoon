import { useDispatch, useSelector } from "react-redux"
import OneStory from "../../components/organisms/OneStory/OneStory"
import { storiesSelector } from "../../store/slices/storiesSlice/storiesSlice"
import { useParams } from "react-router-dom"
import RecentStory from "../../components/organisms/RecentStory/RecentStory"
import { useEffect } from "react"
import { viewStory } from "../../store/slices/storiesSlice/storiesApi"

function OneStoryPage(){
    const {id} = useParams()
    const {stories} = useSelector(storiesSelector)
   
    return(
        <div className="container flex flex-col items-center">
            <OneStory id={id}/>
            <RecentStory stories={stories} currentId={id}/>
        </div>
    )
} 
export default OneStoryPage