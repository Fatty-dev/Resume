"use client";

import { motion } from "framer-motion";
import { MapPin, Circle, ArrowRight } from "phosphor-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-8 ml-20 overflow-visible">
      {/* Animated Blob Background */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-10 right-10 w-[500px] h-[500px]"
        style={{ zIndex: 1 }}
      >
        <Image
          src="/Variant 1.svg"
          alt="decorative blob"
          width={500}
          height={500}
          className="object-contain"
          priority
        />
      </motion.div>

      <div className="max-w-7xl w-full relative" style={{ zIndex: 10 }}>
        <div className="max-w-4xl">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-3 mb-12"
          >
            <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
              <span className="text-white text-lg font-bold">F</span>
            </div>
            <span className="text-gray-400">Fatiha Odusiji</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl lg:text-7xl font-normal mb-8 leading-tight"
          >
            <span className="inline-block">I am software developer,</span>
            <br />
            <span className="inline-block">indie maker, and digital</span>
            <br />
            <span className="inline-block">nomad living in internet</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-lg mb-12 max-w-3xl"
          >
            I'm a software developer specializing in building MVPs and SaaS solutions.
            I help startups and businesses bring their ideas to life with scalable,
            production-ready applications.
          </motion.p>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap items-center gap-8"
          >
            <div
              className="h-px w-28 bg-gradient-to-r from-transparent via-gray-600 to-transparent"
              style={{
                backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 5px, #4b5563 5px, #4b5563 10px)',
                backgroundSize: '20px 1px',
                animation: 'moveDots 1s linear infinite'
              }}
            />

            <div className="flex items-center space-x-2 text-gray-400">
              <MapPin size={20} weight="fill" />
              <span>Remote</span>
            </div>

            <div
              className="h-px w-32 bg-gradient-to-r from-transparent via-gray-600 to-transparent"
              style={{
                backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 5px, #4b5563 5px, #4b5563 10px)',
                backgroundSize: '20px 1px',
                animation: 'moveDots 1s linear infinite'
              }}
            />

            <div className="flex items-center space-x-2">
              <Circle size={12} weight="fill" className="text-primary" />
              <span className="text-gray-400">Available for work</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
