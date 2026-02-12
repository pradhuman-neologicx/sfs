"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function ErpHeroImageSection() {
    const [heading, setHeading] = useState("The School For Schools")
    const [subHeading, setSubHeading] = useState("ERP Platform")
    const [description, setDescription] = useState("Technology shouldn't complicate school life. It should quietly support it.")
    const [imageUrl, setImageUrl] = useState("/images/interactive.jpg")
    const [imageOverlayText, setImageOverlayText] = useState("ERP stands for Enterprise Resource Planning, and the School For Schools ERP platform is designed to remove friction and allow learning and teaching to move forward effortlessly.")

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const [res1, res2, res3, resImage, resOverlay] = await Promise.all([
                    fetch("https://strapi.schoolforschools.ai/api/erp-sec1-heading1"),
                    fetch("https://strapi.schoolforschools.ai/api/erp-sec1-heading2"),
                    fetch("https://strapi.schoolforschools.ai/api/erp-sec1-text"),
                    fetch("https://strapi.schoolforschools.ai/api/erp-sec2-image?populate=*"),
                    fetch("https://strapi.schoolforschools.ai/api/erp-sec2-text")
                ])

                const data1 = await res1.json()
                const data2 = await res2.json()
                const data3 = await res3.json()
                const dataImage = await resImage.json()
                const dataOverlay = await resOverlay.json()

                if (data1?.data?.heading) setHeading(data1.data.heading)
                if (data2?.data?.heading) setSubHeading(data2.data.heading)
                if (data3?.data?.TEXT) setDescription(data3.data.TEXT)
                if (dataOverlay?.data?.text) setImageOverlayText(dataOverlay.data.text)

                // Handle Image
                const imageField = dataImage?.data?.image || dataImage?.data?.Image || dataImage?.data?.img || dataImage?.data?.Img;
                if (imageField?.url) {
                    const url = imageField.url.startsWith("http")
                        ? imageField.url
                        : `https://strapi.schoolforschools.ai${imageField.url}`
                    setImageUrl(url)
                }

            } catch (error) {
                console.error("Failed to fetch content:", error)
            }
        }
        fetchContent()
    }, [])

    return (
        <section className="relative w-full">
            {/* First Div: White Background with Text */}
            <div className="w-full bg-white">
                <div className="w-full max-w-[1400px] xl:max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-12 2xl:px-16 my-4 md:my-7 lg:my-10 xl:my-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* First Line */}
                        <h2 className="text-2xl sm:text-3xl md:text-2xl lg:text-4xl xl:text-5xl 2xl:text-7xl font-bold text-[#353535] leading-tight mb-2 sm:mb-3 md:mb-4 lg:mb-5">
                            {heading} <br />
                            {subHeading}{' '}
                            <span className="block sm:inline text-sm sm:text-base md:text-sm lg:text-lg xl:text-xl 2xl:text-2xl font-normal mt-2 sm:mt-0">
                                {description}
                            </span>
                        </h2>

                    </motion.div>
                </div>
            </div>

            {/* Second Div: Image Section with 20px white padding top and bottom */}
            <div className="w-full bg-white pb-4 sm:pb-5">
                <div className="relative w-full">
                    {/* Image Container */}
                    <div className="relative w-full h-[300px] sm:h-[400px] md:h-[550px] lg:h-[650px] xl:h-[750px] 2xl:h-[850px]">
                        <img
                            src={imageUrl}
                            alt="ERP Platform Interface"
                            className="w-full h-full object-cover"
                        />

                        {/* Bottom Overlay with Text */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 lg:p-10 xl:p-10 2xl:p-10 w-full bg-gradient-to-t from-black/70 to-transparent">
                            <p className="text-sm sm:text-base md:text-sm lg:text-lg xl:text-xl 2xl:text-2xl text-white leading-relaxed text-center font-normal max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto">
                                {imageOverlayText}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
