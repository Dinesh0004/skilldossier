import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";
import { SKILL_PROGRESS } from "../data/skills";
import Metric from "./Metric";
import { BookOpen, Code2, Palette } from "lucide-react";

export default function Dashboard() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: false, rootMargin: "-100px 0px" });

    // Animations
    const containerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.15 } },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
        hover: { scale: 1.02, transition: { duration: 0.3 } },
    };

    const metricVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" },
        }),
    };

    const upcomingVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
        }),
        hover: { y: -5, transition: { duration: 0.3 } },
    };

    const UPCOMING = [
        { t: "System Design 101", d: "Wed, 4 Sep · 7:00 PM", icon: BookOpen },
        { t: "React Patterns", d: "Fri, 6 Sep · 6:30 PM", icon: Code2 },
        { t: "UI/UX Workshop", d: "Mon, 9 Sep · 5:00 PM", icon: Palette },
    ];

    return (
        <motion.section
            ref={containerRef}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid lg:grid-cols-3 gap-6 px-4 sm:px-6 py-8"
        >
            {/* Learning Overview */}
            <motion.div variants={cardVariants} whileHover="hover" className="lg:col-span-2">
                <Card className="rounded-3xl shadow-md hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                        <CardTitle>Your Learning Overview</CardTitle>
                        <CardDescription>
                            Track progress, achievements, and upcoming sessions
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* Metrics */}
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
                            {[
                                { label: "Weekly goal", value: "5 hrs", progress: 70 },
                                { label: "Lessons done", value: "12", progress: 55 },
                                { label: "Practice streak", value: "7 days", progress: 80 },
                            ].map((m, i) => (
                                <motion.div
                                    key={m.label}
                                    custom={i}
                                    variants={metricVariants}
                                    initial="hidden"
                                    animate={isInView ? "visible" : "hidden"}
                                >
                                    <Metric {...m} />
                                   
                                </motion.div>
                            ))}
                        </div>

                        {/* Skill Progress Bar Chart */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="h-96"
                        >
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={SKILL_PROGRESS}
                                    margin={{ top: 20, right: 20, left: 0, bottom: 60 }}
                                    barGap={16}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis
                                        dataKey="name"
                                        angle={-30}
                                        textAnchor="end"
                                        interval={0}
                                        height={60}
                                    />
                                    <YAxis domain={[0, 100]} />
                                    <Tooltip />
                                    <defs>
                                        <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366F1" stopOpacity={0.9} />
                                            <stop offset="95%" stopColor="#A78BFA" stopOpacity={0.7} />
                                        </linearGradient>
                                    </defs>
                                    <Bar
                                        dataKey="value"
                                        fill="url(#colorUv)"
                                        radius={[8, 8, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </motion.div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Upcoming */}
            <div className="space-y-6">
                {UPCOMING.map((e, i) => {
                    const Icon = e.icon;
                    return (
                        <motion.div
                            key={e.t}
                            custom={i}
                            variants={upcomingVariants}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            whileHover="hover"
                        >
                            <Card className="rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
                                <CardContent className="p-4 flex items-center gap-3">
                                    <Icon className="h-6 w-6 text-indigo-500" />
                                    <div>
                                        <p className="font-medium">{e.t}</p>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                            {e.d}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}
                <motion.div
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95, y: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                    <Button className="rounded-2xl w-full bg-indigo-600 hover:bg-indigo-700 shadow-md">
                        Schedule new
                    </Button>
                </motion.div>
            </div>
        </motion.section>
    );
}
