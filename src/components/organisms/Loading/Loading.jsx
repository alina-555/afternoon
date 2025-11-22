function Loading(){
    console.log("loading");
    
    return(
        <div className="fixed bg-black/40 w-screen h-screen inset-0 flex justify-center items-center">
            <span className="loader"></span>
        </div>
    )
}
export default Loading