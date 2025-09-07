import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Linkedin, Github, Globe } from "lucide-react";

import NavBtn from "./NavBtn";
import ThemeSwitch from "./ThemeSwitch";
import ApplyDialog from "./ApplyDialog";

import Home from "./Home";
import Mentors from "./Mentors";
import Skills from "./Skills";
import Dashboard from "./Dashboard";
import Contact from "./Contact";

export default function Shell() {
    const [route, setRoute] = useState("home");
    const [dark, setDark] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
    }, [dark]);

    // Framer Motion variants
    const navVariants = {
        hidden: { opacity: 0, y: -10 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                staggerChildren: 0.1, // stagger each button
            },
        },
    };

    const navItem = {
        hidden: { opacity: 0, scale: 0.8 },
        show: { opacity: 1, scale: 1 },
    };

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50 transition-colors">
            {/* Header */}
            <motion.header
                className="sticky top-0 z-40 backdrop-blur border-b border-zinc-200 dark:border-zinc-800"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                    {/* Brand */}
                    <motion.div
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        
                        

                        <motion.div
                            className="cursor-pointer text-xl font-extrabold 
             bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500
             bg-clip-text text-transparent animate-gradient
             dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-400"
                            onClick={() => setRoute("home")}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            SkillDossier.io
                        </motion.div>
                        <span className="ml-2 px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 text-xs">
                            beta
                        </span>
                    </motion.div>

                    {/* Navbar with animation */}
                    <motion.nav
                        className="hidden md:flex items-center gap-1"
                        variants={navVariants}
                        initial="hidden"
                        animate="show"
                    >
                        {[
                            { label: "Home", key: "home" },
                            { label: "Mentors", key: "mentors" },
                            { label: "Skills", key: "skills" },
                            { label: "Dashboard", key: "dashboard" },
                            { label: "Contact", key: "contact" },
                        ].map((item) => (
                            <motion.div
                                key={item.key}
                                variants={navItem}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <NavBtn
                                    label={item.label}
                                    active={route === item.key}
                                    onClick={() => setRoute(item.key)}
                                />
                            </motion.div>
                        ))}
                    </motion.nav>

                    {/* Actions */}
                    <motion.div
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <ThemeSwitch dark={dark} setDark={setDark} />
                        <ApplyDialog />
                    </motion.div>
                </div>
            </motion.header>

            {/* Main Routes */}
            <main className="w-full min-h-screen flex flex-col">
                <AnimatePresence mode="wait">
                    {route === "home" && (
                        <Home key="home" goMentors={() => setRoute("mentors")} />
                    )}
                    {route === "mentors" && <Mentors key="mentors" />}
                    {route === "skills" && <Skills key="skills" />}
                    {route === "dashboard" && <Dashboard key="dashboard" />}
                    {route === "contact" && <Contact key="contact" />}
                </AnimatePresence>
            </main>

            {/* Footer */}
            <footer className="border-t border-zinc-200 dark:border-zinc-800">
                <div className="w-full px-12 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-2">
                    <p>
                        © {new Date().getFullYear()} SkillDossier.io — Empowering growth
                        with mentors.
                    </p>
                    <div className="flex items-center gap-4">
                        <a
                            href="#"
                            className="inline-flex items-center gap-1 hover:underline"
                        >
                            <Linkedin className="h-4 w-4" />
                            LinkedIn
                        </a>
                        <a
                            href="#"
                            className="inline-flex items-center gap-1 hover:underline"
                        >
                            <Github className="h-4 w-4" />
                            GitHub
                        </a>
                        <a
                            href="#"
                            className="inline-flex items-center gap-1 hover:underline"
                        >
                            <Globe className="h-4 w-4" />
                            Website
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
