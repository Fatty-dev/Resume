"use client";

import Sidebar from "@/components/Sidebar";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const workExperience = [
    {
      period: "2018 — Present",
      company: "BloomHub",
      role: "Product Designer",
      description: "As a product designer at a leading e-commerce company, I was responsible for designing user interfaces for the company's online shopping platform. I collaborated closely with the company's marketing and development teams to create designs that not only looked great but also drove conversions and increased sales."
    },
    {
      period: "2014 — 2018",
      company: "Skyward Technologies",
      role: "Product Designer",
      description: "At a software startup, I worked as a product designer on a team that was responsible for developing a new mobile app. I was responsible for creating wireframes, designing user interfaces, and conducting user testing to ensure that the app was intuitive and user-friendly. My work helped the company launch a successful app that received positive feedback from users."
    },
    {
      period: "2006 — 2014",
      company: "Atlas Innovations",
      role: "Product Designer",
      description: "As a freelance product designer, I worked with a variety of clients across different industries. I designed packaging for a new food product, created marketing materials for a fashion brand, and developed user interfaces for a healthcare application. My ability to adapt to different industries and work with clients to bring their visions to life was key to my success as a freelance designer."
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Strategy",
      description: "We choose the most effective way to reach your goal"
    },
    {
      number: "02",
      title: "Execution",
      description: "We start the creative process and get the project done"
    },
    {
      number: "03",
      title: "Discovery",
      description: "We will test and iterate it until it makes the match"
    }
  ];

  const stats = [
    { value: "12+", label: "Years of experience" },
    { value: "100+", label: "Completed Projects" },
    { value: "$16M", label: "Partners Raised" },
    { value: "5.00", label: "Customer Success" }
  ];

  return (
    <>
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      <main
        className="transition-all duration-300 p-4 "
        style={{
          marginLeft: isCollapsed ? '96px' : '320px'
        }}
      >
        <div className="rounded-3xl bg-[#171717]  min-h-[calc(100vh-2rem)] overflow-visible">
          {/* Hero Section */}
          <section className="px-8 ml-20 py-20 max-w-7xl">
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
              <span className="text-white">About</span>
            </div>

            <h1 className="text-7xl font-bold mb-12">About</h1>

            <div className="max-w-4xl">
              <p className="text-gray-400 text-2xl leading-relaxed mb-16">
                With over 12 years of dedicated focus on designing products that achieve business goals, I have established myself as a trusted professional in the industry.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div
                      className="h-px w-full mb-4"
                      style={{
                        backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 3px, #4b5563 3px, #4b5563 6px)',
                      }}
                    />
                    <div className="text-5xl font-bold text-primary mb-2">{stat.value}</div>
                    <div className="text-gray-500 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>


             {/* Results not pixels Section */}
             <section className="px-8 ml-20 py-20 max-w-7xl">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              {/* Image Box */}
              <div className="w-full md:w-1/2 aspect-square bg-gradient-to-br from-gray-200 to-gray-100 rounded-lg overflow-hidden">
                <Image
                  src="/profile-large.jpg"
                  alt="Profile"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2">
                <h2 className="text-5xl font-bold mb-8">Results, not pixels</h2>

                <div
                  className="h-px w-full mb-8"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 5px, #4b5563 5px, #4b5563 10px)',
                    backgroundSize: '20px 1px',
                    animation: 'moveDots 1s linear infinite'
                  }}
                />

                <p className="text-gray-400 text-lg leading-relaxed">
                  We're focused on diving into your problems and goals to find the most optimal way of execution. Our philosophy is based on "Why?" question which prevents our clients from getting a monkey job and unnecessary spendings.
                </p>
              </div>
            </div>
          </section>

      
          {/* My Process Section */}
          <section className="px-8 ml-20 py-20 max-w-7xl">
            <h2 className="text-5xl font-bold mb-16">My Process</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-7xl font-bold text-primary">{step.number}</span>
                    <div
                      className="h-px flex-1"
                      style={{
                        backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 3px, #4b5563 3px, #4b5563 6px)',
                      }}
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </section>

       

              {/* Work Experience Section */}
              <section className="px-8 ml-20 py-20 max-w-7xl">
            <h2 className="text-5xl font-bold mb-16">Work Experience</h2>

            <div className="space-y-16">
              {workExperience.map((work, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                  <div className="md:col-span-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="text-gray-500">{work.period}</span>
                      <div
                        className="h-px flex-1"
                        style={{
                          backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 3px, #4b5563 3px, #4b5563 6px)',
                        }}
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <h3 className="text-3xl font-bold mb-2">{work.company}</h3>
                    <p className="text-gray-500 mb-4">{work.role}</p>
                    <p className="text-gray-400 leading-relaxed">{work.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
