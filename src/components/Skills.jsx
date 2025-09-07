import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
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
    LabelList,
} from "recharts";
import { SKILL_PROGRESS, SKILLS } from "../data/skills";

const MotionButton = motion.create(Button);

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
    hover: { scale: 1.03 },
};

export default function Skills() {
    return (
        <motion.section className="flex-1 w-full min-h-screen flex flex-col px-6 py-8 bg-zinc-50 dark:bg-zinc-900">
            <Tabs defaultValue="catalog" className="w-full">
                <TabsList className="rounded-2xl">
                    <TabsTrigger className="rounded-2xl" value="catalog">
                        Skill Catalog
                    </TabsTrigger>
                    <TabsTrigger className="rounded-2xl" value="tracks">
                        Learning Tracks
                    </TabsTrigger>
                </TabsList>

                {/* Skill Catalog */}
                <TabsContent value="catalog" className="mt-6">
                    <AnimatePresence mode="popLayout">
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {SKILLS.map((skill, i) => (
                                <motion.div
                                    key={skill}
                                    className="flex w-full"
                                    variants={cardVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    whileHover="hover"
                                >
                                    <Card className="rounded-3xl shadow-md hover:shadow-xl transition-shadow duration-300 flex-1 flex flex-col">
                                        <CardHeader>
                                            <CardTitle>{skill}</CardTitle>
                                            <CardDescription>
                                                Curated resources & mentors
                                            </CardDescription>
                                        </CardHeader>
                                        <CardFooter>
                                            <MotionButton
                                                whileHover={{ scale: 1.05, y: -3 }}
                                                whileTap={{ scale: 0.95, y: 0 }}
                                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                                className="rounded-2xl w-full text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-md"
                                            >
                                                Explore
                                            </MotionButton>
                                        </CardFooter>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </AnimatePresence>
                </TabsContent>

                {/* Learning Tracks */}
                <TabsContent value="tracks" className="mt-6">
                    <Card className="rounded-3xl shadow-md">
                        <CardHeader>
                            <CardTitle>Frontend Developer Track</CardTitle>
                            <CardDescription>
                                HTML → CSS → JavaScript → React → Next.js → System Design
                            </CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <div className="h-64 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={SKILL_PROGRESS}
                                        margin={{ top: 20, right: 20, left: 0, bottom: 70 }}
                                    >
                                        <defs>
                                            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.9} />
                                                <stop offset="95%" stopColor="#A78BFA" stopOpacity={0.7} />
                                            </linearGradient>
                                        </defs>

                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis
                                            dataKey="name"
                                            interval={0}
                                            angle={-45}
                                            textAnchor="end"
                                            height={60}
                                        />
                                        <YAxis domain={[0, 100]} />
                                        <Tooltip />
                                        <Bar dataKey="value" fill="url(#colorUv)" radius={[8, 8, 0, 0]}>
                                            <LabelList dataKey="value" position="top" />
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </motion.section>
    );
}
