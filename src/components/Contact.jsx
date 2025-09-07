import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const onChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const submit = (e) => {
        e.preventDefault();
        if (!form.name || !form.email) {
            toast.error("Please fill the required fields");
            return;
        }
        toast.success("Thanks! We'll get back to you.");
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 2000); // reset after 2s
        setForm({ name: "", email: "", phone: "", message: "" });
    };

    const containerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.15 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" },
        },
    };

    return (
        <motion.section
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            exit={{ opacity: 0, y: -12 }}
            className="relative grid md:grid-cols-2 gap-8 py-10"
        >
            {/* Background gradient pulse */}
            <motion.div
                className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-50 via-purple-50 to-indigo-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950"
                animate={{ opacity: [0.95, 1, 0.95] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Contact Info */}
            <motion.div
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="space-y-4"
            >
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold"
                >
                    Let’s talk
                </motion.h2>
                <p className="text-zinc-600 dark:text-zinc-300">
                    Questions about mentorship, partnerships, or enterprise programs? Send
                    us a message.
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                    <motion.li
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center gap-2"
                    >
                        <Mail className="h-4 w-4 text-indigo-500" /> hello@skilldossier.io
                    </motion.li>
                    <motion.li
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center gap-2"
                    >
                        <Phone className="h-4 w-4 text-indigo-500" /> +91 98765 43210
                    </motion.li>
                    <motion.li
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center gap-2"
                    >
                        <MapPin className="h-4 w-4 text-indigo-500" /> Remote-first, India
                    </motion.li>
                </ul>
            </motion.div>

            {/* Contact Form */}
            <motion.form
                onSubmit={submit}
                variants={containerVariants}
                className="bg-white dark:bg-zinc-950 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 grid gap-4 shadow-lg"
            >
                {[
                    { id: "name", label: "Name *", type: "text", required: true },
                    { id: "email", label: "Email *", type: "email", required: true },
                    { id: "phone", label: "Phone", type: "text" },
                ].map((field) => (
                    <motion.div
                        key={field.id}
                        variants={itemVariants}
                        className="grid gap-2"
                    >
                        <Label htmlFor={field.id}>{field.label}</Label>
                        <Input
                            id={field.id}
                            name={field.id}
                            type={field.type}
                            required={field.required}
                            value={form[field.id]}
                            onChange={onChange}
                            className="rounded-2xl"
                        />
                    </motion.div>
                ))}

                <motion.div variants={itemVariants} className="grid gap-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={onChange}
                        className="rounded-2xl"
                        rows={4}
                    />
                </motion.div>

                {/* Submit Button with success animation */}
                <motion.div
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95, y: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                    <AnimatePresence mode="wait">
                        {submitted ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center justify-center gap-2 rounded-2xl w-full bg-green-500 text-white py-2"
                            >
                                <CheckCircle2 className="h-5 w-5" />
                                Sent!
                            </motion.div>
                        ) : (
                            <Button
                                key="send"
                                type="submit"
                                className="rounded-2xl w-full text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-md"
                            >
                                Send
                            </Button>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.form>
        </motion.section>
    );
}
