"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "phosphor-react";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  year: string;
  category: string;
  image?: string;
  tags?: string[];
}

export default function ProjectCard({
  title,
  description,
  year,
  category,
  image,
  tags = [],
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-[#1a1a1a] border border-gray-900 rounded-md overflow-hidden cursor-pointer hover:border-gray-800 transition-all"
    >
      {/* Image Section */}
      <div className="relative h-96 bg-gradient-to-br from-gray-900 to-black overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center relative">
            <span className="text-9xl font-bold text-primary opacity-10">{title.slice(0, 3)}</span>
          </div>
        )}

        {/* Top Meta Info with Marquee */}
        <div className="absolute top-6 left-6 overflow-hidden rounded-full bg-white/10 backdrop-blur-md max-w-[250px]">
          <div className="flex items-center animate-marquee whitespace-nowrap">
            <div className="flex items-center space-x-3 text-sm px-5 py-3">
              <span className="text-gray-300">{year}</span>
              <span className="text-primary text-lg">•</span>
              <span className="text-gray-300">{category}</span>
            </div>
            <div className="flex items-center space-x-3 text-sm px-5 py-3">
              <span className="text-gray-300">{year}</span>
              <span className="text-primary text-lg">•</span>
              <span className="text-gray-300">{category}</span>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-marquee {
            animation: marquee 8s linear infinite;
          }
        `}</style>

        {/* Arrow in top right */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 45 }}
          className="absolute top-6 right-6"
        >
          <div className="w-12 h-12 rounded-full bg-gray-900/50 backdrop-blur-sm flex items-center justify-center border border-gray-800 group-hover:border-primary group-hover:bg-primary/10 transition-all">
            <ArrowUpRight size={24} weight="bold" className="text-gray-400 group-hover:text-primary transition-colors" />
          </div>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="p-8 min-h-[160px] flex flex-col">
        {/* Title */}
        <h3 className="text-3xl font-normal text-white mb-4 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Description - Only visible on hover with smooth animation */}
        <div className="relative overflow-hidden">
          <p className="text-gray-400 leading-relaxed max-h-0 group-hover:max-h-40 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-in-out">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
