"use client";

import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import Sidebar from "@/components/Sidebar";
import { useState } from "react";

export default function Home() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const projects = [
    {
      title: "AquaFlow",
      description: "A smart water management system that helps users track and optimize their water consumption with real-time analytics.",
      year: "2023",
      category: "Case Study",
    },
    {
      title: "Snackify",
      description: "A healthy snack subscription service that curates personalized snack boxes based on your dietary preferences",
      year: "2023",
      category: "Case Study",
    },
    {
      title: "TaskMaster Pro",
      description: "Enterprise project management tool with AI-powered task prioritization and team collaboration features.",
      year: "2024",
      category: "SaaS Platform",
    },
  ];

  return (
    <>
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      <main
        className="transition-all duration-300 p-4"
        style={{
          marginLeft: isCollapsed ? '96px' : '320px'
        }}
      >
        <div className="rounded-3xl bg-[#171717] min-h-[calc(100vh-2rem)] overflow-visible">
          {/* Hero Section */}
          <Hero />

        {/* Projects Section */}
        <section className="px-8 py-20 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-gray-400 text-lg">
              Recent MVPs and SaaS solutions I've built for clients and personal projects.
            </p>
          </div>

          {/* Featured Project Card - Full Width */}
          <div className="mb-12">
            <ProjectCard
              title="Featured Project"
              description="A comprehensive project showcasing the best of my work with cutting-edge technologies and innovative solutions."
              year="2024"
              category="Featured Work"
            />
          </div>

          {/* Two Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </section>

        {/* Little About Me Section */}
        <section className="px-8 py-20 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            {/* Image Box */}
            <div className="w-full md:w-1/2 aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl font-bold text-gray-700">Image</span>
              </div>
            </div>

            {/* Content */}
            <div className="w-full md:w-1/2">
              <div
                className="h-px w-48 mb-8"
                style={{
                  backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 5px, #4b5563 5px, #4b5563 10px)',
                  backgroundSize: '20px 1px',
                  animation: 'moveDots 1s linear infinite'
                }}
              />

              <h2 className="text-5xl font-bold mb-6">Results, not pixels</h2>

              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                We're focused on diving into your problems and goals to find the most optimal way of execution. Our philosophy is based on "Why?" question which prevents our clients from getting a monkey job and unnecessary spendings.
              </p>

              <a
                href="/about"
                className="inline-flex items-center space-x-3 px-8 py-4 border border-gray-700 rounded-full hover:border-primary hover:text-primary transition-all"
              >
                <span>More about me</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </section>
        </div>
      </main>
    </>
  );
}
