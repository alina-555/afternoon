import { useTranslation } from "react-i18next"
import { FbIcon, InstaIcon, TwitterIcon } from "../../../assets/icons/Icons"
import Button from "../../atoms/Button/Button"

function Footer() {
    const { t } = useTranslation()
    return (
        <footer className="bg-[rgb(63,92,88)] text-white">
            <div className="container flex flex-col !p-15 gap-25 font-extralight tracking-wide">
                <div className="flex md:flex-row flex-col  md:items-start items-center md:justify-between gap-10">
                <div className="flex flex-col gap-4 items-center md:hidden">
                    <div className="w-[41px] text-white ">
                        <svg preserveAspectRatio="xMidYMid meet" data-bbox="28.149 47.47 143.701 105.06" xmlns="http://www.w3.org/2000/svg" viewBox="28.149 47.47 143.701 105.06" data-type="color" role="img" aria-label="Homepage"><defs><style dangerouslySetInnerHTML={{ __html: "#comp-k2eeckw8 svg [data-color=\"1\"] {fill: #2E3238;}" }} /></defs>
                            <g>
                                <path fill="white" d="M145.929 98.5v-5.101c0-25.326-20.604-45.929-45.929-45.929-25.327 0-45.932 20.603-45.932 45.929V98.5H28.149v3c0 15.917 11.078 29.262 25.919 32.819v18.211h6v-17.344c.62.034 1.233.094 1.86.094h76.14c.628 0 1.241-.06 1.86-.094v17.344h6v-18.211c14.842-3.556 25.922-16.902 25.922-32.819v-3h-25.921zm-85.861-5.101C60.068 71.382 77.98 53.47 100 53.47c22.017 0 39.929 17.912 39.929 39.929V98.5h-79.86v-5.101zM34.311 104.5h19.758v23.641c-10.575-3.126-18.545-12.383-19.758-23.641zm103.757 24.779h-76.14c-.627 0-1.243-.047-1.86-.088V104.5h79.86v24.691c-.617.041-1.232.088-1.86.088zm7.861-1.138V104.5h19.761c-1.214 11.258-9.185 20.516-19.761 23.641z" data-color={1} />
                            </g>
                        </svg>
                    </div>
                    <h2 className="font-bold text-[21px] tracking-wide">After.noon</h2>
                </div>
                    <div className="flex flex-col gap-5">
                        <h3 className="md:text-[17px] text-[26px]">{t('footer.signUp.title')}</h3>
                        <form className="flex flex-col gap-2 md:w-[390px] w-[260px]">
                            <label className="text-[15px]">{t('footer.signUp.email')}</label>
                            <input type="email" className="border border-white !py-2 !px-4 focus:outline-none " />
                            <div className="flex gap-2 md:flex-row flex-col">
                                <Button className={'!px-10'}>{t('footer.signUp.btn')}</Button>
                                <div className="flex gap-2">
                                    <input type="checkbox" required />
                                    <span className="text-[15px]">{t('footer.signUp.checkText')}</span>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div className="flex flex-col gap-5">
                        <h3 className="text-[17px] ">{t('footer.shop.title')}</h3>
                        <div className="flex flex-col gap-1.5 md:items-start items-center">
                            <p className="text-[15px]">{t('footer.shop.furniture')}</p>
                            <p className="text-[15px]">{t('footer.shop.lighting')}</p>
                            <p className="text-[15px]">{t('footer.shop.rugs')}</p>
                            <p className="text-[15px]">{t('footer.shop.new')}</p>
                            <p className="text-[15px]">{t('footer.shop.sale')}</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-5">
                        <h3 className="text-[17px] text-center">{t('footer.customerService.title')}</h3>
                        <div className="flex flex-col gap-1.5 md:items-start items-center">
                            <p className="text-[15px]">{t('footer.customerService.shipping')}</p>
                            <p className="text-[15px]">{t('footer.customerService.policy')}</p>
                            <p className="text-[15px]">{t('footer.customerService.payment')}</p>
                            <p className="text-[15px]">{t('footer.customerService.faq')}</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-5">
                        <h3 className="text-[17px] text-center">{t('footer.about.title')}</h3>
                        <div className="flex flex-col gap-1.5 md:items-start items-center">
                            <p className="text-[15px]">{t('footer.about.story')}</p>
                            <p className="text-[15px]">{t('footer.about.brands')}</p>
                            <p className="text-[15px]">{t('footer.about.stores')}</p>
                            <p className="text-[15px]">{t('footer.about.contact')}</p>
                        </div>
                    </div>
                </div>
                <div className="flex md:flex-row flex-col gap-10 md:items-start items-center md:justify-between">
                    <div className="flex  gap-15">
                        <div className="md:flex gap-4 items-center hidden">
                            <div className="w-[41px] text-white ">
                                <svg preserveAspectRatio="xMidYMid meet" data-bbox="28.149 47.47 143.701 105.06" xmlns="http://www.w3.org/2000/svg" viewBox="28.149 47.47 143.701 105.06" data-type="color" role="img" aria-label="Homepage"><defs><style dangerouslySetInnerHTML={{ __html: "#comp-k2eeckw8 svg [data-color=\"1\"] {fill: #2E3238;}" }} /></defs>
                                    <g>
                                        <path fill="white" d="M145.929 98.5v-5.101c0-25.326-20.604-45.929-45.929-45.929-25.327 0-45.932 20.603-45.932 45.929V98.5H28.149v3c0 15.917 11.078 29.262 25.919 32.819v18.211h6v-17.344c.62.034 1.233.094 1.86.094h76.14c.628 0 1.241-.06 1.86-.094v17.344h6v-18.211c14.842-3.556 25.922-16.902 25.922-32.819v-3h-25.921zm-85.861-5.101C60.068 71.382 77.98 53.47 100 53.47c22.017 0 39.929 17.912 39.929 39.929V98.5h-79.86v-5.101zM34.311 104.5h19.758v23.641c-10.575-3.126-18.545-12.383-19.758-23.641zm103.757 24.779h-76.14c-.627 0-1.243-.047-1.86-.088V104.5h79.86v24.691c-.617.041-1.232.088-1.86.088zm7.861-1.138V104.5h19.761c-1.214 11.258-9.185 20.516-19.761 23.641z" data-color={1} />
                                    </g>
                                </svg>
                            </div>
                            <h2 className="font-bold text-[21px] tracking-wide">After.noon</h2>
                        </div>
                        <div className="text-center">
                            <p className="text-[15px]">{t('footer.address')}</p>
                            <p className="text-[15px]">123-456-7890 / info@my-domain.com</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <FbIcon />
                        <InstaIcon />
                        <TwitterIcon />
                    </div>
                </div>
            </div>
        </footer>
    )
}
export default Footer