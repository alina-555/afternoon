function PageTitle({ title, subtitle }) {
    return (
        <div className="bg-[rgb(46,50,56)] text-white flex flex-col items-center md:!py-15 md:!px-27 !p-5">
            <h2 className="md:text-[54px] text-[28px] font-extralight tracking-wider">{title}</h2>
            <p className="text-center md:text-[17px] text-[16px] font-extralight tracking-wide">{subtitle}</p>
        </div>
    )
}
export default PageTitle