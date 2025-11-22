
import React, { useState } from "react"
import { useFormik } from "formik"
import * as Yup from "yup"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useDispatch } from "react-redux"
import { addProduct } from "../../../store/slices/productSlice/productApi"
import { toast } from "sonner"

// ✅ Yup validation schema
const validationSchema = Yup.object({
    name_en: Yup.string().required("Required"),
    name_ru: Yup.string().required("Required"),
    name_hy: Yup.string().required("Required"),
    price: Yup.number().required("Required").positive(),
    category: Yup.string().required("Required"),
    type: Yup.string().required("Required"),
})

function AddProductForma() {
    const dispatch = useDispatch()

    const [images, setImages] = useState([])
    const [colors, setColors] = useState([])

    const colorsData = [
        {
            id: 1,
            name_en: "teal",
            name_ru: "бирюзовый",
            name_hy: "թուրքական կանաչ",
            hex: "#008080"
        },
        {
            id: 2,
            name_en: "green",
            name_ru: "зелёный",
            name_hy: "կանաչ",
            hex: "#446F53"
        },
        {
            id: 3,
            name_en: "turquoise",
            name_ru: "бирюза",
            name_hy: "փիրուզագույն",
            hex: "#3180A7"
        },
        {
            id: 4,
            name_en: "purple",
            name_ru: "фиолетовый",
            name_hy: "մանուշակագույն",
            hex: "#4B427B"
        },
        {
            id: 5,
            name_en: "black",
            name_ru: "черный",
            name_hy: "սև",
            hex: "#000000"
        },
        {
            id: 6,
            name_en: "white",
            name_ru: "белый",
            name_hy: "սպիտակ",
            hex: "#FFFFFF"
        },
        {
            id: 7,
            name_en: "beige",
            name_ru: "бежевый",
            name_hy: "բեժ",
            hex: "#F5F5DC"
        },
        {
            id: 8,
            name_en: "bronze",
            name_ru: "бронза",
            name_hy: "բրոնզ",
            hex: "#C87B12"
        },
        {
            id: 9,
            name_en: "gold",
            name_ru: "золото",
            name_hy: "ոսկի",
            hex: "#FFD700"
        },
        {
            id: 10,
            name_en: "navy",
            name_ru: "тёмно-синий",
            name_hy: "մուգ կապույտ",
            hex: "#3B4A56"
        },
        {
            id: 11,
            name_en: "brown",
            name_ru: "коричневый",
            name_hy: "դարչնագույն",
            hex: "#A56B2A"
        },
        {
            id: 12,
            name_en: "pink bronze",
            name_ru: "розовая бронза",
            name_hy: "վարդագույն բրոնզ",
            hex: "#AB6D67"
        },
        {
            id: 13,
            name_en: "mustard yellow",
            name_ru: "горчично-жёлтый",
            name_hy: "մանղեղագույն դեղին",
            hex: "#C8AA4E"
        },
        {
            id: 14,
            name_en: "peach",
            name_ru: "персиковый",
            name_hy: "դեղձագույն",
            hex: "#F37B59"
        },
        {
            id: 15,
            name_en: "pink",
            name_ru: "розовый",
            name_hy: "վարդագույն",
            hex: "#FFC0CB"
        },
        {
            id: 16,
            name_en: "lime green",
            name_ru: "лаймово-зелёный",
            name_hy: "լայմի կանաչ",
            hex: "#A0AF7A"
        }
    ];


    // ✅ convert selected images to base64
    const handleImageChange = (e) => {
        const files = e.target.files
        if (!files) return

        const fileArray = Array.from(files)
        fileArray.forEach((file) => {
            const reader = new FileReader()
            console.log(reader);

            reader.onloadend = () => {
                setImages((prev) => [...prev, reader.result])
            }
            reader.readAsDataURL(file)
        })
    }

    // ✅ Formik setup
    const formik = useFormik({
        initialValues: {
            name_en: "",
            name_ru: "",
            name_hy: "",
            price: "",
            category: "",
            type: "",
            productInfo_en: "",
            productInfo_ru: "",
            productInfo_hy: "",
            colors: []
        },
        validationSchema,
        onSubmit: (values) => {
            const productData = {
                ...values,
                id: Date.now().toString(),
                images,
                color_en: values.colors.map((color) => ({ name: color.name_en, hex: color.hex, id: color.id })),
                color_ru: values.colors.map((color) => ({ name: color.name_ru, hex: color.hex, id: color.id })),
                color_hy: values.colors.map((color) => ({ name: color.name_hy, hex: color.hex, id: color.id })),
                count: 1,
            }

            toast.success("Product added successfully")

            dispatch(addProduct(productData))
            formik.resetForm()
            setImages([])
        },
    })
    console.log(formik.getFieldProps('name_en'));


    return (
        <Card className="max-w-2xl mx-auto !ml-10 !mt-10 shadow-md !p-4">
            <CardHeader>
                <CardTitle className="text-xl font-semibold">Add New Product</CardTitle>
            </CardHeader>

            <CardContent>
                <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">

                    {/* Names */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="flex flex-col gap-2">
                            <Label>Name (EN)</Label>
                            <Input id="name_en" {...formik.getFieldProps("name_en")} />
                            {formik.touched.name_en && formik.errors.name_en && (
                                <p className="text-red-500 text-sm">{formik.errors.name_en}</p>
                            )}
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label>Name (RU)</Label>
                            <Input id="name_ru" {...formik.getFieldProps("name_ru")} />
                            {formik.touched.name_ru && formik.errors.name_ru && (
                                <p className="text-red-500 text-sm">{formik.errors.name_ru}</p>
                            )}
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label>Name (HY)</Label>
                            <Input id="name_hy" {...formik.getFieldProps("name_hy")} />
                            {formik.touched.name_hy && formik.errors.name_hy && (
                                <p className="text-red-500 text-sm">{formik.errors.name_hy}</p>
                            )}
                        </div>
                    </div>

                    {/* Price */}
                    <div className="flex flex-col gap-2">
                        <Label>Price ($)</Label>
                        <Input type="number" id="price" {...formik.getFieldProps("price")} />
                        {formik.touched.price && formik.errors.price && (
                            <p className="text-red-500 text-sm">{formik.errors.price}</p>
                        )}
                    </div>

                    {/* Category & Type */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-2">
                            <Label>Category</Label>
                            <Input id="category" {...formik.getFieldProps("category")} />
                            {formik.touched.category && formik.errors.category && (
                                <p className="text-red-500 text-sm">{formik.errors.category}</p>
                            )}
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label>Type</Label>
                            <Input id="type" {...formik.getFieldProps("type")} />
                            {formik.touched.type && formik.errors.type && (
                                <p className="text-red-500 text-sm">{formik.errors.type}</p>
                            )}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="flex flex-col gap-2">
                            <Label>Info (EN)</Label>
                            <Textarea id="productInfo_en" {...formik.getFieldProps("productInfo_en")} />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Info (RU)</Label>
                            <Textarea id="productInfo_ru" {...formik.getFieldProps("productInfo_ru")} />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Info (HY)</Label>
                            <Textarea id="productInfo_hy" {...formik.getFieldProps("productInfo_hy")} />
                        </div>
                    </div>

                    {/* Image Upload */}
                    <div className="flex flex-col gap-2">
                        <Label>Images (Base64)</Label>
                        <Input type="file" multiple accept="image/*" onChange={handleImageChange} />
                        <div className="!mt-3 grid grid-cols-3 gap-2">
                            {images.map((img, idx) => (
                                <img key={idx} src={img} alt="preview" className="w-full h-32 object-cover rounded-md border" />
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 mt-4">
                        <Label className="font-semibold">Select Colors</Label>

                        <div className="grid grid-cols-3 gap-3">
                            {colorsData.map((color, index) => {
                                const isSelected = formik.values.colors.some(c => c.hex === color.hex);

                                return (
                                    <label
                                        key={index}
                                        className="flex items-center gap-2 cursor-pointer border !p-2 rounded-md"
                                    >

                                        <Checkbox
                                            checked={isSelected}
                                            onCheckedChange={(checked) => {
                                                let updated = [...formik.values.colors];

                                                if (checked) {
                                                    // add
                                                    updated.push(color);
                                                } else {
                                                    // remove
                                                    updated = updated.filter(c => c.hex !== color.hex);
                                                }

                                                formik.setFieldValue("colors", updated);
                                            }}
                                        />

                                        <div
                                            className="w-6 h-6 rounded border"
                                            style={{ backgroundColor: color.hex }}
                                        ></div>

                                        <span>{color.name_en}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* Submit */}
                    <Button type="submit" className="w-full !mt-4">
                        Add Product
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}
export default AddProductForma