import React, { useState } from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage, useFormik } from "formik";
import * as Yup from "yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDispatch } from "react-redux";
import { Label } from "@/components/ui/label"
import { addStory } from "../../../store/slices/storiesSlice/storiesApi";
import { toast } from "sonner";


// Yup Validation Schema
const SectionSchema = Yup.object().shape({
    heading_en: Yup.string().required("Required"),
    heading_ru: Yup.string().required("Required"),
    heading_hy: Yup.string().required("Required"),
    text_en: Yup.string().required("Required"),
    text_ru: Yup.string().required("Required"),
    text_hy: Yup.string().required("Required"),
    quote_en: Yup.string().optional(),
    quote_ru: Yup.string().optional(),
    quote_hy: Yup.string().optional(),
});

const FormSchema = Yup.object().shape({
    author_en: Yup.string().required("Required"),
    author_ru: Yup.string().required("Required"),
    author_hy: Yup.string().required("Required"),

    title_en: Yup.string().required("Required"),
    title_ru: Yup.string().required("Required"),
    title_hy: Yup.string().required("Required"),

    subtitle_en: Yup.string().required("Required"),
    subtitle_ru: Yup.string().required("Required"),
    subtitle_hy: Yup.string().required("Required"),

    date_en: Yup.string().required("Required"),

    img: Yup.mixed().required("Image is required"),
    sections: Yup.array().of(SectionSchema).min(1, "Add at least one section"),
});

export default function AddStoriesForma() {
    const dispatch = useDispatch()
    const [img, setImg] = useState(null)

// Форматируем дату для EN
const formatDateEN = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }
  
  // Форматируем дату для RU
  const formatDateRU = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' });
  }
  
  // Форматируем дату для HY
  const formatDateHY = (dateStr) => {
    const date = new Date(dateStr);
    const monthsHY = [
      "հունվար", "փետրվար", "մարտ", "ապրիլ", "մայիս", "հունիս",
      "հուլիս", "օգոստոս", "սեպտեմբեր", "հոկտեմբեր", "նոյեմբեր", "դեկտեմբեր"
    ];
    const day = date.getDate();
    const month = monthsHY[date.getMonth()];
    const year = date.getFullYear();
    return `${year}թ․ ${month}ի ${day}`;
  };
    return (
        <Card className="max-w-2xl mx-auto !ml-10 !mt-10 shadow-md !p-4">
            <CardHeader>
                <CardTitle className="text-2xl font-bold !mb-4">Add New Story</CardTitle>
            </CardHeader>
            <CardContent>
                <Formik
                    initialValues={{
                        author_en: "",
                        author_ru: "",
                        author_hy: "",
                        title_en: "",
                        title_ru: "",
                        title_hy: "",
                        subtitle_en: "",
                        subtitle_ru: "",
                        subtitle_hy: "",
                        date_en: "",
                        date_ru: "",
                        date_hy: "",
                        img: null,
                        sections: []
                    }}
                    validationSchema={FormSchema}
                    onSubmit={(values, { resetForm }) => {
                        const storyData = {
                            ...values,
                            id: Date.now().toString(),
                            img,
                            date_en: formatDateEN(values.date_en),
                            date_ru: formatDateRU(values.date_en),
                            date_hy: formatDateHY(values.date_en),

                        }
                        toast.success("Story added successfully")
                        resetForm()
                        dispatch(addStory(storyData))
                        setImg(null)

                    }}
                >
                    {({ values, setFieldValue }) => (
                        <Form className="!space-y-6 flex flex-col gap-4">


                            <div className="grid grid-cols-3 gap-4">
                                <div className="flex flex-col gap-2">
                                    <Label>Author (EN)</Label>
                                    <Field as={Input} name="author_en" />
                                    <ErrorMessage name="author_en" component="p" className="text-red-500 text-sm" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Label>Author (RU)</Label>
                                    <Field as={Input} name="author_ru" />
                                    <ErrorMessage name="author_ru" component="p" className="text-red-500 text-sm" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Label>Author (HY)</Label>
                                    <Field as={Input} name="author_hy" />
                                    <ErrorMessage name="author_hy" component="p" className="text-red-500 text-sm" />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="flex flex-col gap-2">
                                    <Label>Title (EN)</Label>
                                    <Field as={Input} name="title_en" />
                                    <ErrorMessage name="title_en" component="p" className="text-red-500 text-sm" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Label>Title (RU)</Label>
                                    <Field as={Input} name="title_ru" />
                                    <ErrorMessage name="title_ru" component="p" className="text-red-500 text-sm" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Label>Title (HY)</Label>
                                    <Field as={Input} name="title_hy" />
                                    <ErrorMessage name="title_hy" component="p" className="text-red-500 text-sm" />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="flex flex-col gap-2">
                                    <Label>Subtitle (EN)</Label>
                                    <Field as={Textarea} name="subtitle_en" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Label>Subtitle (RU)</Label>
                                    <Field as={Textarea} name="subtitle_ru" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Label>Subtitle (HY)</Label>
                                    <Field as={Textarea} name="subtitle_hy" />
                                </div>
                            </div>

                            <Field name="date_en">
                                {({ field, form }) => (
                                    <Input
                                        type="date"
                                        {...field}
                                        value={field.value}
                                        onChange={(e) => form.setFieldValue("date_en", e.target.value)}
                                    />
                                )}
                            </Field>

                            <div className="flex flex-col gap-2">
                                <Label>Image</Label>
                                <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onload = () => {
                                                setImg(reader.result);
                                                setFieldValue("img", reader.result); // ← ВАЖНО!
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                />
                                {img && (
                                    <img
                                        src={img}
                                        alt="preview"
                                        className="w-32 h-32 object-cover rounded-md mt-2 border"
                                    />
                                )}
                            </div>

                            <FieldArray name="sections">
                                {({ push, remove }) => (
                                    <div className="!space-y-6">
                                        {values.sections.map((_, index) => (
                                            <Card key={index} className="!p-4 !space-y-4">
                                                <CardContent className="!space-y-4">
                                                    {/* Headings */}
                                                    <div className="grid grid-cols-3 gap-4">
                                                        <div>
                                                            <Field name={`sections.${index}.heading_en`} className="!px-2" as={Input} placeholder="Heading EN" />
                                                            <ErrorMessage name={`sections.${index}.heading_en`} component="div" className="text-red-500 text-sm" />
                                                        </div>

                                                        <div>
                                                            <Field name={`sections.${index}.heading_ru`} className="!px-2" as={Input} placeholder="Heading RU" />
                                                            <ErrorMessage name={`sections.${index}.heading_ru`} component="div" className="text-red-500 text-sm" />
                                                        </div>

                                                        <div>
                                                            <Field name={`sections.${index}.heading_hy`} className="!px-2" as={Input} placeholder="Heading HY" />
                                                            <ErrorMessage name={`sections.${index}.heading_hy`} component="div" className="text-red-500 text-sm" />
                                                        </div>
                                                    </div>

                                                    {/* Texts */}
                                                    <div className="grid grid-cols-3 gap-4">
                                                        <div>
                                                            <Field name={`sections.${index}.text_en`} className="!px-2" as={Textarea} placeholder="Text EN" />
                                                            <ErrorMessage name={`sections.${index}.text_en`} component="div" className="text-red-500 text-sm" />
                                                        </div>
                                                        <div>
                                                            <Field name={`sections.${index}.text_ru`} className="!px-2" as={Textarea} placeholder="Text RU" />
                                                            <ErrorMessage name={`sections.${index}.text_ru`} component="div" className="text-red-500 text-sm" />
                                                        </div>
                                                        <div>
                                                            <Field name={`sections.${index}.text_hy`} className="!px-2" as={Textarea} placeholder="Text HY" />
                                                            <ErrorMessage name={`sections.${index}.text_hy`} component="div" className="text-red-500 text-sm" />
                                                        </div>
                                                    </div>

                                                    {/* Quotes */}
                                                    <div className="grid grid-cols-3 gap-4">
                                                        <Field name={`sections.${index}.quote_en`} className="!px-2" as={Input} placeholder="Quote EN (optional)" />
                                                        <Field name={`sections.${index}.quote_ru`} className="!px-2" as={Input} placeholder="Quote RU (optional)" />
                                                        <Field name={`sections.${index}.quote_hy`} className="!px-2" as={Input} placeholder="Quote HY (optional)" />
                                                    </div>

                                                    <Button variant="destructive" className="!py-2 !px-4" type="button" onClick={() => remove(index)}>
                                                        Remove Section
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        ))}

                                        <Button
                                            type="button"
                                            className="!py-2 !px-4"
                                            onClick={() =>
                                                push({
                                                    heading_en: "",
                                                    heading_ru: "",
                                                    heading_hy: "",
                                                    text_en: "",
                                                    text_ru: "",
                                                    text_hy: "",
                                                    quote_en: "",
                                                    quote_ru: "",
                                                    quote_hy: "",
                                                })
                                            }
                                        >
                                            + Add Section
                                        </Button>
                                    </div>
                                )}
                            </FieldArray>

                            <Button type="submit" className="!px-4 !py-2">Submit</Button>
                        </Form>
                    )}
                </Formik>
            </CardContent>
        </Card>
    );
}