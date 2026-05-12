import i18n from "i18next";
import enTranslate from "../language/local/en.json"
import ruTranslate from "../language/local/ru.json"
import uzTranslate from "../language/local/uz.json"

const resources = {
    en: {enTranslate},
    ru: {ruTranslate},
    uz: {uzTranslate},
    
}

i18n.use(initReactI18next).init({
    resources,
    Ing: localStorage.getItem("lang") || "en",
    fallbackLang: "en",
    interpolation: {EscapeValue: false}

});

export default i18;