import PageTitle from "../../components/atoms/PageTitle/PageTitle";
import { useTranslation } from "react-i18next";
import Stories from "../../components/organisms/Stories/Stories";
import Button from "../../components/atoms/Button/Button";

function StoriesPage(){
    const {t} = useTranslation()
    
    return(
        <div className="container font-extralight tracking-wide">
            <PageTitle title={t('storiesPage.title')} subtitle={t('storiesPage.subtitle')}/>
            <div className="!p-3 flex flex-col gap-3">
                <div className="flex justify-between">
                    <span>{t('storiesPage.allPosts')}</span>
                    <Button className={'border-gray-700 text-gray-700 !py-1 hover:bg-gray-700 hover:text-white'}>{t('storiesPage.logIn')} / {t('storiesPage.signUp')}</Button>
                </div>
                <Stories/>
            </div>

        </div>
    )
}
export default StoriesPage