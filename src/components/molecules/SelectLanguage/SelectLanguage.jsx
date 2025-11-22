import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function SelectLanguage() {
    const { i18n } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const currentLang = i18n.language
    const languages = ["en", "ru", "hy"];

    const changeLanguage = (newLang) => {
        if (newLang === currentLang) return;

        i18n.changeLanguage(newLang);

        const segments = location.pathname.split("/");

        if (!languages.includes(segments[1])) {
            segments.splice(1, 0, newLang);
        } else {
            segments[1] = newLang;
        }

        const newPath = segments.join("/") || "/";
        navigate(newPath, { replace: true });

        localStorage.setItem('lang', newLang)
    };


    useEffect(() => {
        const langFromUrl = location.pathname.split("/")[1];
        if (languages.includes(langFromUrl) && langFromUrl !== currentLang) {
            i18n.changeLanguage(langFromUrl);
        }
    }, [location.pathname]);

    return (
        <div className="flex gap-2 text-sm font-extralight">
            {languages.map((lang) => (
                <button
                    key={lang}
                    onClick={() => changeLanguage(lang)}
                    className={`transition-all duration-200 ${currentLang === lang
                            ? "translate-y-[-2px] font-medium border-b border-white"
                            : "opacity-70 hover:opacity-100"
                        }`}
                >
                    {lang.toUpperCase()}
                </button>
            ))}
        </div>
    );
}

export default SelectLanguage;
