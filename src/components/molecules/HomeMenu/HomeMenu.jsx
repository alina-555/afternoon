import { useTranslation } from "react-i18next"

function HomeMenu() {
    const { t } = useTranslation()
    return (
        <div className="container flex md:border-b md:flex-row flex-col bg-white">
            <div className="home_menu_item md:border-r md:border-b-0 border-b">
                <svg style={{ width: '41px', height: '29px' }} preserveAspectRatio="xMidYMid meet" data-bbox="34 52 132 96" xmlns="http://www.w3.org/2000/svg" width={41} height={29} viewBox="34 52 132 96" data-type="color" role="presentation" aria-hidden="true" aria-label><defs><style dangerouslySetInnerHTML={{ __html: "#comp-k2eflne6 svg [data-color=\"1\"] {fill: #2E3238;}" }} /></defs>
                    <g>
                        <path fill="#3F5C58" d="M34 52v96h132V52H34zm6 90V58h58.5v84H40zm120 0h-55.5V58H160v84z" data-color={1} />
                        <path d="M127 88v24h-6V88h6z" fill="#3F5C58" data-color={1} />
                        <path d="M80.5 88v24h-6V88h6z" fill="#3F5C58" data-color={1} />
                    </g>
                </svg>

                <h3>{t('homePage.type.furniture')}</h3>
            </div>
            <div className="home_menu_item md:border-r md:border-b-0 border-b">
                <svg style={{ width: '41px', height: '29px' }} preserveAspectRatio="xMidYMid meet" data-bbox="58.063 53.195 83.873 93.609" xmlns="http://www.w3.org/2000/svg" width={26} height={30} viewBox="58.063 53.195 83.873 93.609" data-type="color" role="presentation" aria-hidden="true" aria-label><defs><style dangerouslySetInnerHTML={{ __html: "#comp-k2efqkxy svg [data-color=\"1\"] {fill: #2E3238;}" }} /></defs>
                    <g>
                        <path fill="#3F5C58" d="M141.936 123.279c0-21.993-17.026-40.05-38.584-41.767V53.195h-6v28.281c-21.889 1.377-39.289 19.573-39.289 41.803v3h16.801c2.382 11.696 12.747 20.525 25.136 20.525s22.754-8.829 25.136-20.525h16.8v-3zm-41.935 17.526c-9.061 0-16.687-6.171-18.951-14.525h37.901c-2.263 8.353-9.889 14.525-18.95 14.525zm-35.813-20.526C65.716 101.86 81.195 87.342 100 87.342s34.283 14.518 35.812 32.937H64.188z" data-color={1} />
                    </g>
                </svg>

                <h3>{t('homePage.type.lighting')}</h3>
            </div>
            <div className="home_menu_item md:border-r md:border-b-0 border-b">
                <svg style={{ width: '41px', height: '29px' }} preserveAspectRatio="xMidYMid meet" data-bbox="24.75 48.75 150.5 102.499" xmlns="http://www.w3.org/2000/svg" width={44} height={29} viewBox="24.75 48.75 150.5 102.499" data-type="color" role="presentation" aria-hidden="true" aria-label><defs><style dangerouslySetInnerHTML={{ __html: "#comp-k2efs9ne svg [data-color=\"1\"] {fill: #2E3238;}" }} /></defs>
                    <g>
                        <path fill="#3F5C58" d="M175.25 68.501v-6h-15.498V48.75h-6V62.5h-16.5V48.75h-6V62.5h-18V48.75h-6V62.5H92.25V48.75h-6V62.5h-18V48.75h-6V62.5h-16.5V48.75h-6V62.5h-15v6h15V85h-15v6h15v18h-15v6h15v16.5h-15v6h15v13.749h6V137.5h16.5v13.749h6V137.5h18v13.749h6V137.5h15.001v13.749h6V137.5h18v13.749h6V137.5h16.5v13.749h6V137.5h15.498v-6h-15.498V115h15.498v-6h-15.498V91h15.498v-6h-15.498V68.5h15.499zm-129.5 0h108.001v63H45.75v-63z" data-color={1} />
                        <path fill="#3F5C58" d="M77.917 100.001l23.335 23.335 23.332-23.335-23.332-23.333-23.335 23.333zm23.335 14.85L86.401 100l14.851-14.849L116.1 100l-14.848 14.851z" data-color={1} />
                    </g>
                </svg>
                <h3>{t('homePage.type.rugs')}</h3>
            </div>
            <div className="home_menu_item">
                <svg style={{ width: '41px', height: '29px' }} preserveAspectRatio="xMidYMid meet" data-bbox="65.1 45.6 69.8 108.8" xmlns="http://www.w3.org/2000/svg" width={21} height={34} viewBox="65.1 45.6 69.8 108.8" data-type="color" role="presentation" aria-hidden="true" aria-label><defs><style dangerouslySetInnerHTML={{ __html: "#comp-k35z35qg svg [data-color=\"1\"] {fill: #2E3238;}" }} /></defs>
                    <g>
                        <path d="M112.82 102.55l4.242 4.242-29.768 29.77-4.243-4.243 29.769-29.77z" fill="#3f5c58" data-color={1} />
                        <path d="M97.1 110.1a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" clipRule="evenodd" fillRule="evenodd" fill="#3f5c58" data-color={1} />
                        <path d="M116.2 129.3a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" clipRule="evenodd" fillRule="evenodd" fill="#3f5c58" data-color={1} />
                        <path fill="#3f5c58" d="M134.9 154.4H65.1V74.3L100 45.6l34.9 28.7v80.1zm-63.8-6h57.8V77.1L100 53.3 71.1 77.1v71.3z" data-color={1} />
                        <path fill="#3f5c58" d="M100 93.9c-6.9 0-12.6-5.6-12.6-12.6S93 68.7 100 68.7c6.9 0 12.6 5.6 12.6 12.6s-5.7 12.6-12.6 12.6zm0-19.1c-3.6 0-6.6 2.9-6.6 6.6S96.3 88 100 88s6.6-2.9 6.6-6.6-3-6.6-6.6-6.6z" data-color={1} />
                    </g>
                </svg>
                <h3>{t('homePage.type.sale')}</h3>
            </div>
            {/* {
                `${name}_${i18n.language}`
            } */}
        </div>
    )
}
export default HomeMenu