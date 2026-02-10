"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ArrowRight, Youtube, Instagram, Heart, Target, Sparkles, Music2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import GuestForm from "@/components/guest-form"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" },
}

const values = [
  { name: "Discipline", icon: "💪", description: "Building consistent habits for lasting transformation" },
  { name: "Faith", icon: "🙏", description: "Trust in the journey and the process" },
  { name: "Empathy", icon: "❤️", description: "Understanding and connecting with others deeply" },
  { name: "Growth", icon: "🌱", description: "Continuous improvement in all areas of life" },
  { name: "Honesty", icon: "✨", description: "Truth and authenticity in every conversation" },
  { name: "Patience", icon: "⏳", description: "Embracing the timeline of meaningful change" },
]

export default function OneDefiesAudioPage() {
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
            <div className="flex items-center gap-4">
              <Link
                href="#mission"
                className="hidden text-sm text-gray-300 transition-colors hover:text-white sm:inline-block"
              >
                Mission
              </Link>
              <Link
                href="#values"
                className="hidden text-sm text-gray-300 transition-colors hover:text-white sm:inline-block"
              >
                Values
              </Link>
              <Link
                href="#guest-form"
                className="hidden text-sm text-purple-300 transition-colors hover:text-purple-100 sm:inline-block font-semibold"
              >
                Be a Guest
              </Link>
              <Link
                href="/policy"
                className="text-sm text-gray-300 transition-colors hover:text-white"
              >
                Policy
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 pt-32 pb-20 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent" />
        <div className="mx-auto max-w-5xl text-center relative z-10">
          <motion.div {...fadeInUp}>
            <div className="mb-8 flex justify-center">
              <Image
                src="/oda-circle.png"
                alt="OneDefiesAudio Logo"
                width={120}
                height={120}
                className="rounded-full shadow-2xl ring-4 ring-purple-500/50"
              />
            </div>
            <h1 className="font-bold text-5xl sm:text-6xl lg:text-7xl leading-tight bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              OneDefiesAudio
            </h1>
            <p className="mt-6 text-xl sm:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Transforming Lives Through Powerful Conversations
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 shadow-lg hover:shadow-xl transition-all"
              >
                <a
                  href="https://youtube.com/@onedefiesaudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Youtube className="h-5 w-5" />
                  Watch on YouTube
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-green-400 bg-transparent text-green-300 hover:bg-green-500/20 font-semibold px-8"
              >
                <a
                  href="https://open.spotify.com/show/7zTdh3k9PBAdUVUNoJhNY7?si=nq0h8iyHTtKBGz6UyUAxPA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Music2 className="h-5 w-5" />
                  Listen on Spotify
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-purple-400 bg-transparent text-purple-300 hover:bg-purple-500/20 font-semibold px-8"
              >
                <a
                  href="https://instagram.com/onedefiesaudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Instagram className="h-5 w-5" />
                  Follow on Instagram
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="px-4 py-20 sm:px-6 lg:px-8 bg-slate-900/50 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl">
          <motion.div {...fadeInUp} className="text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <Target className="h-8 w-8 text-purple-400" />
              <h2 className="font-bold text-3xl sm:text-4xl">Our Mission</h2>
            </div>
            <p className="mt-6 text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              To ensure the audio is beneficial to the listener. Topics revolve around transformation in{" "}
              <span className="text-purple-400 font-semibold">health</span>,{" "}
              <span className="text-pink-400 font-semibold">wealth</span>, and{" "}
              <span className="text-purple-400 font-semibold">relationships</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <motion.div {...fadeInUp} className="text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles className="h-8 w-8 text-pink-400" />
              <h2 className="font-bold text-3xl sm:text-4xl">Our Vision</h2>
            </div>
            <p className="mt-6 text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              To grow a community of powerful listeners and make them{" "}
              <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-bold">
                strong human beings
              </span>
              .
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section id="values" className="px-4 py-20 sm:px-6 lg:px-8 bg-slate-900/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <Heart className="h-8 w-8 text-purple-400" />
              <h2 className="font-bold text-3xl sm:text-4xl">Our Values</h2>
            </div>
            <p className="mt-4 text-lg text-gray-400">The principles that guide every conversation</p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <motion.div
                key={value.name}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group h-full border-purple-500/20 bg-gradient-to-br from-slate-800/80 to-purple-900/20 backdrop-blur-sm p-6 transition-all hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-1">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{value.name}</h3>
                  <p className="text-gray-400 leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <motion.div {...fadeInUp} className="text-center">
            <h2 className="font-bold text-4xl sm:text-5xl mb-6">
              Join Our Community
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Start your transformation journey today. Subscribe to our podcast and become part of a growing community of powerful listeners.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 shadow-lg hover:shadow-xl transition-all"
              >
                <a
                  href="https://youtube.com/@onedefiesaudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  Subscribe Now
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Guest Scheduling */}
      <GuestForm />

      {/* Footer */}
      <footer className="border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8 bg-slate-900/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <div className="font-bold text-xl tracking-wide">OneDefiesAudio</div>
              <div className="mt-1 text-sm text-gray-400">Transforming lives through powerful conversations</div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-gray-400 hover:text-purple-400 hover:bg-purple-500/10"
              >
                <a href="https://youtube.com/@onedefiesaudio" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <Youtube className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-gray-400 hover:text-green-400 hover:bg-green-500/10"
              >
                <a href="https://open.spotify.com/show/7zTdh3k9PBAdUVUNoJhNY7?si=nq0h8iyHTtKBGz6UyUAxPA" target="_blank" rel="noopener noreferrer" aria-label="Spotify">
                  <Music2 className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-gray-400 hover:text-pink-400 hover:bg-pink-500/10"
              >
                <a href="https://instagram.com/onedefiesaudio" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-gray-500">
            <Link href="/policy" className="hover:text-purple-400 transition-colors">
              Remote Worker Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
