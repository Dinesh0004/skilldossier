import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

// Animated number counter
function AnimatedNumber({ value }) {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        let frame = 0;
        const interval = setInterval(() => {
            frame++;
            setDisplay(Math.floor((value / 20) * frame));
            if (frame >= 20) clearInterval(interval);
        }, 50);
        return () => clearInterval(interval);
    }, [value]);

    return <span>{display}+</span>;
}

// Stat block with animation
function Stat({ number, label }) {
    return (
        <div>
            <p className="text-2xl font-bold">
                <AnimatedNumber value={parseInt(number)} />
            </p>
            <p className="text-sm text-zinc-500">{label}</p>
        </div>
    );
}

export default function Home({ goMentors }) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="w-full min-h-screen px-12 grid md:grid-cols-2 gap-12 items-center"
        >
            {/* Left column */}
            <div>
                {/* Animated headline with gradient sweep */}
                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                    Grow faster with{" "}
                    <motion.span
                        className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500"
                        initial={{ backgroundPosition: "200% 0" }}
                        animate={{ backgroundPosition: "0% 0" }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        style={{ backgroundSize: "200%" }}
                    >
                        mentorship
                    </motion.span>
                    .
                </h1>

                {/* Description */}
                <motion.p
                    className="mt-4 text-lg text-zinc-600 dark:text-zinc-300"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    SkillDossier connects learners and mentors with a simple, learner-focused
                    experience. Build skills, get guidance, and become future-ready.
                </motion.p>

                {/* Buttons with hover/tap animation */}
                <motion.div
                    className="mt-6 flex gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button size="lg" className="rounded-2xl" onClick={goMentors}>
                            Find a mentor <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button size="lg" variant="outline" className="rounded-2xl">
                            Explore skills
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    className="mt-8 grid grid-cols-3 gap-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                >
                    <Stat number="2000" label="Learners helped" />
                    <Stat number="500" label="Live sessions" />
                    <Stat number="5" label="Avg rating (4.8/5)" />
                </motion.div>
            </div>

            {/* Right column - floating card */}
            <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                    duration: 3,
                    delay: 0.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                }}
            >
                <div
                    className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 blur-2xl rounded-3xl"
                    aria-hidden
                />
                <Card className="relative rounded-3xl shadow-xl">
                    <CardHeader>
                        <CardTitle>Career pathway</CardTitle>
                        <CardDescription>
                            Student → Learner → Intern → Employee
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ol className="grid grid-cols-1 gap-4">
                            {["Student", "Learner", "Intern", "Employee"].map((step, i) => (
                                <li key={step} className="flex items-center gap-3">
                                    <div className="h-9 w-9 rounded-2xl bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-sm font-semibold">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <p className="font-medium">{step}</p>
                                        <p className="text-sm text-zinc-500">
                                            Guidance, projects, interview prep, and continuous
                                            upskilling.
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.section>
    );
}
