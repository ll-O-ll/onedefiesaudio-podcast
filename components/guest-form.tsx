"use client"

import { motion } from "framer-motion"
import { Mic2 } from "lucide-react"
import { useEffect, useState } from "react"

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" },
}

export default function GuestForm() {
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)

        const script = document.createElement("script")
        script.src = "https://assets.calendly.com/assets/external/widget.js"
        script.async = true
        document.body.appendChild(script)

        return () => {
            if (document.body.contains(script)) {
                document.body.removeChild(script)
            }
        }
    }, [])

    return (
        <section id="guest-form" className="px-4 py-20 sm:px-6 lg:px-8 bg-slate-900/50 backdrop-blur-sm">
            <div className="mx-auto max-w-5xl">
                <motion.div {...fadeInUp} className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <Mic2 className="h-8 w-8 text-purple-400" />
                        <h2 className="font-bold text-3xl sm:text-4xl">Schedule Your Introductory Call</h2>
                    </div>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Want to share your story and insights on health, wealth, or relationships?
                        Select a time below to hop on a quick introductory call.
                    </p>
                </motion.div>

                <motion.div {...fadeInUp} className="bg-white rounded-lg overflow-hidden shadow-2xl">
                    {/* Check for mounting to prevent hydration mismatch */}
                    {isMounted ? (
                        <div
                            className="calendly-inline-widget"
                            data-url="https://calendly.com/onedefiesaudio/15min?primary_color=9548d2"
                            style={{ minWidth: "320px", height: "700px" }}
                        />
                    ) : (
                        <div className="h-[700px] w-full flex items-center justify-center bg-gray-50">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                        </div>
                    )}
                </motion.div>
            </div>
        </section>
    )
}
