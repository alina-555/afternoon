import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

function ProductColors({ product, colors, selectedColor, setSelectedColor }) {
    const { t, i18n } = useTranslation();
    const lang = i18n.language;

    

   

    if (!colors.length) return null;

    return (
        <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
                <span className="text-[15px]">{t("oneProductPage.color")}:</span>
                {selectedColor && (
                    <span className="text-[15px] font-extralight first-letter:uppercase text-gray-800">
                        {selectedColor.name}
                    </span>
                )}
            </div>

            <div className="flex  gap-1">
                {colors.map((color, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedColor((prev)=>prev?.hex === color.hex ? null : color)}
                        className={`cursor-pointer rounded-full border transition-all duration-200 
              !p-[1px]
              ${selectedColor?.hex === color.hex
                                ? "ring ring-black scale-110"
                                : "hover:scale-105"
                            }`}
                        style={{
                            backgroundColor: "#fff",
                            borderColor:
                                color.hex.toLowerCase() === "#ffffff" ? "#ccc" : "transparent",
                        }}
                    >
                        <div
                            className="w-5 h-5 rounded-full"
                            style={{ backgroundColor: color.hex }}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}

export default ProductColors;