import Afternoon from "../../components/molecules/Afternoon/Afternoon"
import BrandsDesigners from "../../components/molecules/BrandsDesigners/BrandsDesigners"
import HomeMenu from "../../components/molecules/HomeMenu/HomeMenu"
import SliderHome from "../../components/molecules/SliderHome/SliderHome"
import HomeAbout from "../../components/organisms/HomeAbout/HomeAbout"
import HomeBestseller from "../../components/organisms/HomeBestseller/HomeBestseller"

function HomePage() {
    return (
        <div>
            <section className="relative">
                <SliderHome />
                <div className="container flex justify-center md:left-[50%] md:-translate-[50%] md:absolute md:z-20 md:-bottom-22">
                    <HomeMenu />
                </div>
            </section>
            <HomeBestseller/>
            <section>
                <HomeAbout/>
                <BrandsDesigners/>
            </section>
            <section>
                <Afternoon/>
            </section>
        </div>
    )
}
export default HomePage