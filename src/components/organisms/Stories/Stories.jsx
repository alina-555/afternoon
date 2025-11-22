import { getStories } from "../../../store/slices/storiesSlice/storiesApi"
import { useDispatch, useSelector } from "react-redux"
import { storiesError, storiesLoading, storiesSelector } from "../../../store/slices/storiesSlice/storiesSlice"
import { useEffect } from "react"
import StoryCard from "../../molecules/StoryCard/StoryCard"
import Loading from "../Loading/Loading"

function Stories(){
    const {stories} = useSelector(storiesSelector)
    const loading = useSelector(storiesLoading)
    const error = useSelector(storiesError)
    const dispatch = useDispatch()

    useEffect(()=>{
        dispatch(getStories())
    },[dispatch])

    if(loading) return <Loading/>
    if(error) return <p>Error: {error}</p>

    console.log(stories,'---------');
    return(
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
            {
                stories.map(el=> (
                    <StoryCard key={el.id} el={el}/>
                ))
            }

        </div>
    )
}
export default Stories