import { useTranslation } from "react-i18next"
import PhoneInp from "../../atoms/PhoneInp/PhoneInp"
import * as Yup from 'yup'
import { useFormik } from "formik"
import Button from "../../atoms/Button/Button"

function ContactForm() {
    const { t } = useTranslation()

    const validationSchema = Yup.object({
        firstName: Yup.string()
            .min(2, t('validation.minName'))
            .required(t('validation.required')),
        lastName: Yup.string()
            .min(2, t('validation.minName'))
            .required(t('validation.required')),
        email: Yup.string()
            .email(t('validation.invalidEmail'))
            .required(t('validation.required')),
        message: Yup.string()
            .min(5, t('validation.minMessage'))
            .required(t('validation.required'))
    })

    const formik = useFormik({
        initialValues: {
            firstName: '',
            lastName: '',
            email: '',
            message: ''
        },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            alert('Message sent!')
            resetForm()
        }
    })
    return (
        <div>
            <form onSubmit={formik.handleSubmit} className="text-white text-[15px] font-extralight tracking-wide flex flex-col gap-3">
                <div className="flex gap-5 md:flex-row flex-col">
                    <label className="flex flex-col md:min-w-[200px] md:w-[48%]">
                        <span className="text-[15px] font-extralight tracking-wide !pb-[8px]">{t('contactPage.form.first')}</span>
                        <input
                            type="text"
                            name="firstName"
                            value={formik.values.firstName}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-full border border-white !px-3 !py-2 text-white resize-none focus:outline-0 " />
                        {formik.touched.firstName && formik.errors.firstName && (
                            <p className="text-[#FF4040] text-[14px]">{formik.errors.firstName}</p>
                        )}
                    </label>
                    <label className="flex flex-col md:min-w-[200px] md:w-[48%]">
                        <span className="text-[15px] font-extralight tracking-wide !pb-[8px]">{t('contactPage.form.last')}</span>
                        <input 
                            type="text"
                            name="lastName"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.lastName}
                            className="w-full border border-white !px-3 !py-2 text-white resize-none focus:outline-0" />
                        {formik.touched.lastName && formik.errors.lastName && (
                            <p className="text-[#FF4040] text-[14px]">{formik.errors.lastName}</p>
                        )}
                    </label>
                </div>
                <div className="flex gap-5 md:flex-row flex-col">
                    <label className="flex flex-col md:min-w-[200px] md:w-[48%]">
                        <span className="text-[15px] font-extralight tracking-wide !pb-[8px]">{t('contactPage.form.email')}</span>
                        <input 
                            type="email"
                            name="email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-full border border-white !px-3 !py-2 text-white resize-none focus:outline-0" />
                        {formik.touched.lastName && formik.errors.lastName && (
                            <p className="text-[#FF4040] text-[14px]">{formik.errors.lastName}</p>
                        )}
                    </label>
                    <label className="flex flex-col md:min-w-[200px] md:w-[48%]">
                        <span className="text-[15px] font-extralight tracking-wide !pb-[8px]">{t('contactPage.form.phone')}</span>
                        <PhoneInp />
                    </label>
                </div>
                <label className="md:min-w-[420px] md:w-[100%]">
                    <span className="text-[15px] font-extralight tracking-wide !pb-[8px]">{t('contactPage.form.message')}</span>
                    <textarea 
                        name="message"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.message}
                        className="w-full min-h-[140px] border border-white !p-3 text-white resize-none focus:outline-0" />
                    {formik.touched.lastName && formik.errors.lastName && (
                            <p className="text-[#FF4040] text-[14px]">{formik.errors.lastName}</p>
                        )}
                </label>
                <Button className='md:min-w-[420px] md:w-[100%]'>Submit</Button>
            </form>
        </div>
    )
}
export default ContactForm