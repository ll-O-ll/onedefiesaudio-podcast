"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowLeft, Users, Globe, Clock, Shield } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" },
}

export default function PolicyPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-900/80 backdrop-blur-md">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <Link href="/" className="flex items-center gap-3 font-bold text-xl tracking-wide">
                            <Image
                                src="/oda-circle.png"
                                alt="OneDefiesAudio Logo"
                                width={40}
                                height={40}
                                className="rounded-full"
                            />
                            <span className="hidden sm:inline">OneDefiesAudio</span>
                        </Link>
                        <Button
                            asChild
                            variant="ghost"
                            className="text-gray-300 hover:text-white hover:bg-white/10"
                        >
                            <Link href="/" className="inline-flex items-center gap-2">
                                <ArrowLeft className="h-4 w-4" />
                                Back to Home
                            </Link>
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative px-4 pt-32 pb-12 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-4xl">
                    <motion.div {...fadeInUp} className="text-center">
                        <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                            Remote Worker Policy
                        </h1>
                        <p className="mt-6 text-xl text-gray-300">
                            Guidelines for our distributed team members
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Policy Content */}
            <section className="px-4 py-12 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-4xl">
                    <div className="bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 sm:p-12 space-y-12">

                        {/* Overview */}
                        <motion.div {...fadeInUp}>
                            <div className="flex items-center gap-3 mb-4">
                                <Globe className="h-6 w-6 text-purple-400" />
                                <h2 className="text-2xl font-bold">Overview</h2>
                            </div>
                            <p className="text-gray-300 leading-relaxed">
                                OneDefiesAudio embraces remote work as a core part of our operational philosophy. We believe that
                                talented individuals can contribute meaningfully from anywhere in the world, and we're committed to
                                creating an environment that supports flexibility while maintaining excellence.
                            </p>
                        </motion.div>

                        {/* Eligibility */}
                        <motion.div {...fadeInUp}>
                            <div className="flex items-center gap-3 mb-4">
                                <Users className="h-6 w-6 text-pink-400" />
                                <h2 className="text-2xl font-bold">Eligibility</h2>
                            </div>
                            <div className="text-gray-300 leading-relaxed space-y-3">
                                <p>Remote work opportunities are available to team members who:</p>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Demonstrate strong self-management and communication skills</li>
                                    <li>Have reliable internet connectivity and appropriate workspace</li>
                                    <li>Can maintain regular availability during agreed-upon working hours</li>
                                    <li>Align with our core values of discipline, honesty, and growth</li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* Work Hours & Availability */}
                        <motion.div {...fadeInUp}>
                            <div className="flex items-center gap-3 mb-4">
                                <Clock className="h-6 w-6 text-purple-400" />
                                <h2 className="text-2xl font-bold">Work Hours & Availability</h2>
                            </div>
                            <div className="text-gray-300 leading-relaxed space-y-3">
                                <p>
                                    We value flexibility but also recognize the importance of collaboration. Remote workers are expected to:
                                </p>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Maintain core hours for team synchronization (to be agreed upon with management)</li>
                                    <li>Be responsive during working hours via designated communication channels</li>
                                    <li>Communicate schedule changes or time off in advance</li>
                                    <li>Attend virtual team meetings and collaborative sessions as required</li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* Communication & Collaboration */}
                        <motion.div {...fadeInUp}>
                            <div className="flex items-center gap-3 mb-4">
                                <Shield className="h-6 w-6 text-pink-400" />
                                <h2 className="text-2xl font-bold">Communication & Collaboration</h2>
                            </div>
                            <div className="text-gray-300 leading-relaxed space-y-3">
                                <p>Effective communication is essential for remote success:</p>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Use designated platforms for team communication (Slack, email, etc.)</li>
                                    <li>Provide regular updates on project progress and deliverables</li>
                                    <li>Practice empathy and patience in all virtual interactions</li>
                                    <li>Maintain professionalism in all digital communications</li>
                                    <li>Respect time zones and working hours of team members</li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* Equipment & Technology */}
                        <motion.div {...fadeInUp}>
                            <h2 className="text-2xl font-bold mb-4">Equipment & Technology</h2>
                            <div className="text-gray-300 leading-relaxed space-y-3">
                                <p>Remote workers are responsible for:</p>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Maintaining a reliable internet connection (minimum speeds to be specified)</li>
                                    <li>Providing their own workspace that is conducive to productivity</li>
                                    <li>Ensuring proper equipment for audio/video calls and content creation</li>
                                    <li>Protecting company information and maintaining data security</li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* Performance & Accountability */}
                        <motion.div {...fadeInUp}>
                            <h2 className="text-2xl font-bold mb-4">Performance & Accountability</h2>
                            <div className="text-gray-300 leading-relaxed space-y-3">
                                <p>
                                    Remote work is a privilege that comes with responsibility. Performance will be evaluated based on:
                                </p>
                                <ul className="list-disc list-inside space-y-2 ml-4">
                                    <li>Quality and timeliness of deliverables</li>
                                    <li>Communication effectiveness and responsiveness</li>
                                    <li>Contribution to team goals and mission alignment</li>
                                    <li>Adherence to our core values and professional standards</li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* Policy Updates */}
                        <motion.div {...fadeInUp} className="pt-8 border-t border-purple-500/20">
                            <p className="text-sm text-gray-400 italic">
                                This policy is subject to updates as our organization evolves. Team members will be notified of any
                                significant changes. For questions or clarifications, please contact management.
                            </p>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="px-4 py-20 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.div {...fadeInUp}>
                        <Button
                            asChild
                            size="lg"
                            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 shadow-lg hover:shadow-xl transition-all"
                        >
                            <Link href="/" className="inline-flex items-center gap-2">
                                <ArrowLeft className="h-5 w-5" />
                                Return to Homepage
                            </Link>
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8 bg-slate-900/80 backdrop-blur-sm">
                <div className="mx-auto max-w-7xl text-center">
                    <div className="font-bold text-xl tracking-wide">OneDefiesAudio</div>
                    <div className="mt-1 text-sm text-gray-400">Transforming lives through powerful conversations</div>
                </div>
            </footer>
        </div>
    )
}
