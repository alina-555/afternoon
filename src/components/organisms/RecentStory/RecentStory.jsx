import StoryCard from "../../molecules/StoryCard/StoryCard";

function RecentStory({stories,currentId}){
    const currentIndex = stories.findIndex(story => story.id == currentId)

    let nextStories = stories.slice(currentIndex + 1, currentIndex + 4)

    if(nextStories.length < 3) {
        nextStories = [...nextStories,...stories.slice(0,3 - nextStories.length)]
    }
    // console.log(nextStories,"hhhhhhhhhh");
    
    return(
        <div className="md:w-[950px] !px-5 md:!px-0 flex-col md:flex-row flex gap-3 !py-5">
            {
             nextStories.map(el=>(
                <StoryCard el={el}/>
             ))
            }
        </div>
    )
}
export default RecentStory