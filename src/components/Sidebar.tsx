"use client";

import { House, FolderSimple, User, Article, EnvelopeOpen, List, Strategy, At, YoutubeLogo, InstagramLogo, XLogo } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/", icon: House },
  { name: "Projects", href: "/projects", icon: FolderSimple },
  { name: "About", href: "/about", icon: User },
  // { name: "Blog", href: "/blog", icon: Article },
  { name: "Contact", href: "/contact", icon: EnvelopeOpen },
];

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

export default function Sidebar({ isCollapsed, setIsCollapsed }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <AnimatePresence mode="wait">
        {!isCollapsed ? (
          /* Full Sidebar */
          <motion.aside
            key="expanded"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
            className="fixed left-0 top-0 h-screen w-80 bg-[#0a0a0a] flex flex-col z-50"
          >
            {/* Logo and Menu Button at Top */}
            <div className="p-6 flex items-start justify-between">
              <Link href="/">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center space-x-2"
                >
                  <Strategy size={28} weight="fill" className="text-gray-600" />
                  <span className="text-gray-500 text-xl tracking-widest uppercase">Odusiji</span>
                </motion.div>
              </Link>

              {/* Hamburger Menu Button - Top Right */}
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="bg-primary p-4 rounded-2xl overflow-hidden group"
              >
                <motion.div
                  className="relative z-10"
                  animate={{ rotate: isCollapsed ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <List size={24} weight="bold" className="text-black" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-primary/80"
                  initial={{ y: "100%" }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-2">
              <ul className="space-y-2">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;

                  return (
                    <motion.li
                      key={item.name}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link href={item.href}>
                        <motion.div
                          whileHover="hover"
                          className={`flex items-center space-x-5 px-5 py-5 rounded-xl transition-all relative overflow-hidden ${
                            isActive
                              ? "text-primary"
                              : "text-gray-500 hover:text-primary hover:bg-gray-900"
                          }`}
                        >
                          <motion.div
                            variants={{
                              hover: { y: -4, transition: { duration: 0.2 } }
                            }}
                            className="relative z-10"
                          >
                            <Icon size={32} weight="fill" />
                          </motion.div>
                          <span className="text-md font-light relative z-10">{item.name}</span>

                          {/* Hover background effect */}
                          <motion.div
                            className="absolute inset-0 bg-primary/5"
                            initial={{ y: "100%" }}
                            variants={{
                              hover: { y: 0, transition: { duration: 0.3 } }
                            }}
                          />
                        </motion.div>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Footer */}
            <div className="p-6 border-t border-gray-800">
              {/* Social Icons */}
              <div className="flex items-center justify-between mb-6">
                <Link
                  href="mailto:hello@fatihaodusiji.com"
                  className="text-gray-600 hover:text-primary transition-colors"
                  aria-label="Email"
                >
                  <EnvelopeOpen size={28} weight="fill" />
                </Link>

                <Link
                  href="#"
                  className="text-gray-600 hover:text-primary transition-colors"
                  aria-label="YouTube"
                >
                  <YoutubeLogo size={28} weight="fill" />
                </Link>

                <Link
                  href="#"
                  className="text-gray-600 hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramLogo size={26} weight="fill" />
                </Link>

                <Link
                  href="#"
                  className="text-gray-600 hover:text-primary transition-colors"
                  aria-label="Twitter"
                >
                  <XLogo size={26} weight="fill" />
                </Link>
              </div>

              <p className="text-xs text-gray-600 text-center">© 2025</p>
            </div>
          </motion.aside>
        ) : (
          /* Collapsed Sidebar */
          <motion.aside
            key="collapsed"
            initial={{ x: -96 }}
            animate={{ x: 0 }}
            exit={{ x: -96 }}
            transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
            className="fixed left-0 top-0 h-screen w-24 bg-[#0a0a0a] flex flex-col items-center z-50"
          >
            {/* Menu Button at Top */}
            <div className="px-2 py-4 w-full flex justify-center">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCollapsed(false)}
                className="bg-primary px-3 py-2 rounded-2xl overflow-hidden group"
              >
                <motion.div
                  className="relative z-10"
                  animate={{ rotate: 180 }}
                  transition={{ duration: 0.3 }}
                >
                  <List size={28} weight="bold" className="text-black" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-primary/80"
                  initial={{ y: "-100%" }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </div>

            {/* Collapsed Navigation Icons */}
            <nav className="flex-1 py-4 flex flex-col items-center space-y-6">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link key={item.name} href={item.href}>
                    <motion.div
                      whileHover={{ scale: 1.1, y: -2 }}
                      className={`p-3 rounded-xl transition-colors ${
                        isActive
                          ? "text-primary bg-primary/10"
                          : "text-gray-600 hover:text-primary hover:bg-gray-900"
                      }`}
                    >
                      <Icon size={32} weight="fill" />
                    </motion.div>
                  </Link>
                );
              })}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Glassmorphism overlay between sidebar and main content */}
      <motion.div
        animate={{
          left: isCollapsed ? '96px' : '320px'
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 h-screen w-px z-40"
        style={{
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 0 20px rgba(255,255,255,0.05)'
        }}
      />
    </>
  );
}
