"use client";

import Sidebar from "@/components/Sidebar";
import { useState } from "react";
import Image from "next/image";
import { MapPin, Circle } from "phosphor-react";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const projects = [
    {
      title: "BizzBuzz",
      description: "A social media platform for entrepreneurs to network and collaborate",
      year: "2023",
      category: "Personal Project",
    },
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
    {
      title: "CryptoVault",
      description: "Secure cryptocurrency wallet with multi-chain support and advanced security features",
      year: "2024",
      category: "Fintech",
    },
    {
      title: "HealthTrack",
      description: "Personal health and fitness tracking application with AI-powered insights",
      year: "2024",
      category: "Healthcare",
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
          <section className="px-8 ml-20 py-20 max-w-7xl">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-3 mb-12">
              <div className="w-16 h-16 rounded-full bg-gray-700 overflow-hidden">
                <Image
                  src="/profile.jpg"
                  alt="Profile"
                  width={64}
                  height={64}
                  className="object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <span className="text-gray-400">John Appleseed</span>
              <span className="text-gray-600">→</span>
              <span className="text-white">Work</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-8xl font-bold mb-16">Projects</h1>

            {/* Description */}
            <p className="text-gray-400 text-xl leading-relaxed max-w-4xl mb-12">
              Check out my portfolio of top-notch projects that I've delivered to both clients and the community. I'm more than happy to answer any questions you may have about how we can collaborate to achieve your objectives. Feel free to get in touch with me.
            </p>

            {/* Bottom Info Bar */}
            <div className="flex items-center space-x-12">
              {/* Get Template Button */}
              <a
                href="#"
                className="inline-flex items-center space-x-3 px-10 py-5 bg-primary text-black font-bold text-lg rounded-full hover:bg-primary/90 transition-all"
              >
                <span>Get Template</span>
                <span>→</span>
              </a>

              {/* Moving Dotted Line */}
              <div
                className="h-px flex-1"
                style={{
                  backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 5px, #4b5563 5px, #4b5563 10px)',
                  backgroundSize: '20px 1px',
                  animation: 'moveDots 1s linear infinite'
                }}
              />

              {/* Location */}
              <div className="flex items-center space-x-3">
                <MapPin size={24} weight="fill" className="text-gray-500" />
                <span className="text-gray-400">Palo Alto, CA (PST)</span>
              </div>

              {/* Moving Dotted Line */}
              <div
                className="h-px flex-1"
                style={{
                  backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 5px, #4b5563 5px, #4b5563 10px)',
                  backgroundSize: '20px 1px',
                  animation: 'moveDots 1s linear infinite'
                }}
              />

              {/* Availability */}
              <div className="flex items-center space-x-3">
                <Circle size={12} weight="fill" className="text-primary" />
                <span className="text-gray-400">Freelance available</span>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className="px-8 ml-20 py-20 max-w-7xl">
            <h2 className="text-6xl font-normal mb-16">
              I help my partners from fintech and crypto industries to reach their goals within the following skillset:
            </h2>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {/* Product Column */}
              <div>
                <h3 className="text-xl font-normal mb-6">product</h3>
                <div
                  className="h-px w-full mb-8"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 3px, #4b5563 3px, #4b5563 6px)',
                  }}
                />
                <ul className="space-y-4 text-gray-400">
                  <li>Art Direction</li>
                  <li>Design System</li>
                  <li className="text-gray-600">User Experience</li>
                </ul>
              </div>

              {/* Strategy Column */}
              <div>
                <h3 className="text-xl font-normal mb-6">strategy</h3>
                <div
                  className="h-px w-full mb-8"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 3px, #4b5563 3px, #4b5563 6px)',
                  }}
                />
                <ul className="space-y-4 text-gray-400">
                  <li>Research</li>
                  <li>Roadmapping</li>
                  <li className="text-gray-600">Product Audit</li>
                </ul>
              </div>

              {/* Marketing Column */}
              <div>
                <h3 className="text-xl font-normal mb-6">marketing</h3>
                <div
                  className="h-px w-full mb-8"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 3px, #4b5563 3px, #4b5563 6px)',
                  }}
                />
                <ul className="space-y-4 text-gray-400">
                  <li>Branding</li>
                  <li>Content Strategy</li>
                  <li className="text-gray-600">Growth Hacking</li>
                </ul>
              </div>
            </div>

            {/* Get Template Button - Right Aligned */}
            <div className="flex justify-end mt-16">
              <a
                href="#"
                className="inline-flex items-center space-x-3 px-8 py-4 border border-gray-700 rounded-full hover:border-primary hover:text-primary transition-all"
              >
                <span>Get Template</span>
                <span>→</span>
              </a>
            </div>
          </section>

          {/* Projects Grid Section */}
          <section className="px-8 ml-20 py-20 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
