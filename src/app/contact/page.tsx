"use client";

import Sidebar from "@/components/Sidebar";
import { useState } from "react";
import Image from "next/image";
import { XLogo, InstagramLogo, YoutubeLogo } from "@phosphor-icons/react";
import { TiktokLogo } from "@phosphor-icons/react/dist/ssr";

export default function ContactPage() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    { name: "Twitter", icon: XLogo, url: "#" },
    { name: "Instagram", icon: InstagramLogo, url: "#" },
    { name: "Youtube", icon: YoutubeLogo, url: "#" },
    { name: "Tiktok", icon: TiktokLogo, url: "#" }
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
              <span className="text-white">Contact</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-8xl font-bold mb-16">Say Hello</h1>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl">
              {/* Left Column - Form */}
              <div>
                <p className="text-gray-400 text-xl leading-relaxed mb-12">
                  Fill out the form below to get in touch with me. I'm always excited to hear about new opportunities and I'll do my best to respond to your inquiry within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-5 bg-[#2a2a2a] text-white placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-5 bg-[#2a2a2a] text-white placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <textarea
                      name="message"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={8}
                      className="w-full px-6 py-5 bg-[#2a2a2a] text-white placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-5 bg-primary text-black font-bold text-lg rounded-lg hover:bg-primary/90 transition-all"
                  >
                    Submit
                  </button>
                </form>
              </div>

              {/* Right Column - Social Links */}
              <div>
                <h2 className="text-3xl font-bold mb-8">Also in social</h2>

                <div
                  className="h-px w-full mb-12"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 5px, #4b5563 5px, #4b5563 10px)',
                  }}
                />

                <div className="space-y-8">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.url}
                        className="flex items-center space-x-4 text-gray-400 hover:text-primary transition-colors group"
                      >
                        <Icon size={32} weight="fill" className="group-hover:scale-110 transition-transform" />
                        <span className="text-xl">{social.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
