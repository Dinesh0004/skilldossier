import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, Moon, Sun, Mail, Phone, MapPin, Star, ArrowRight, Bookmark, BookmarkCheck, Linkedin, Github, Globe, ChevronRight, Filter, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

/**
 * SkillDossier.io — Frontend-only demo
 * Brand: guidance, skill development, future readiness
 * Features:
 * - Clean, modern UI with Tailwind + shadcn/ui
 * - Mentor directory with search, filters, bookmarking (localStorage)
 * - Dashboard-style UI (frontend only) with skill progress + charts
 * - Contact form & quick-apply modal (frontend validation)
 * - Fully responsive + accessible + keyboard navigable
 * - Light/Dark mode
 * - Smooth animations (Framer Motion)
 */

// ------- Mock Data -------
const SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Data Science",
  "UI/UX",
  "DevOps",
  "Cloud",
  "Cybersecurity",
  "Career Coaching",
  "System Design",
];

const MENTORS = [
  {
    id: "m1",
    name: "Aarav Sharma",
    role: "Senior Frontend Engineer @ FinTech",
    avatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop",
    rating: 4.9,
    reviews: 112,
    location: "Bengaluru, IN",
    expertise: ["React", "Next.js", "TypeScript", "UI/UX"],
    sessions: 780,
    price: 19,
    links: { linkedin: "#", github: "#", website: "#" },
  },
  {
    id: "m2",
    name: "Ishika Verma",
    role: "Data Scientist @ HealthTech",
    avatar: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=400&auto=format&fit=crop",
    rating: 4.8,
    reviews: 86,
    location: "Pune, IN",
    expertise: ["Python", "Data Science", "ML", "Career Coaching"],
    sessions: 540,
    price: 25,
    links: { linkedin: "#", github: "#", website: "#" },
  },
  {
    id: "m3",
    name: "Kabir Nair",
    role: "Cloud Architect @ SaaS Unicorn",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=400&auto=format&fit=crop",
    rating: 4.7,
    reviews: 73,
    location: "Hyderabad, IN",
    expertise: ["Cloud", "DevOps", "System Design"],
    sessions: 620,
    price: 29,
    links: { linkedin: "#", github: "#", website: "#" },
  },
  {
    id: "m4",
    name: "Neha Kulkarni",
    role: "Security Engineer @ Enterprise",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    rating: 4.6,
    reviews: 58,
    location: "Chennai, IN",
    expertise: ["Cybersecurity", "Python", "Career Coaching"],
    sessions: 410,
    price: 22,
    links: { linkedin: "#", github: "#", website: "#" },
  },
  {
    id: "m5",
    name: "Rohit Saini",
    role: "Backend Engineer @ Logistics",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&auto=format&fit=crop",
    rating: 4.8,
    reviews: 95,
    location: "Delhi, IN",
    expertise: ["Node.js", "System Design", "Career Coaching"],
    sessions: 510,
    price: 21,
    links: { linkedin: "#", github: "#", website: "#" },
  },
];

const SKILL_PROGRESS = [
  { name: "JavaScript", value: 80 },
  { name: "React", value: 75 },
  { name: "UI/UX", value: 65 },
  { name: "Data", value: 50 },
  { name: "Cloud", value: 35 },
];

// ------- Utilities -------
const classNames = (...arr) => arr.filter(Boolean).join(" ");

const useLocalBookmarks = () => {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sd_bookmarks") || "[]");
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("sd_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);
  const toggle = (id) =>
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  return { bookmarks, toggle };
};

// ------- Components -------
function Shell() {
  const [route, setRoute] = useState("home");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50 transition-colors">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500" />
            <button className="text-xl font-semibold" onClick={() => setRoute("home")} aria-label="Go to home">
              SkillDossier<span className="text-indigo-500">.io</span>
            </button>
            <Badge variant="secondary" className="ml-2 hidden sm:inline-flex">beta</Badge>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            <NavBtn label="Home" active={route === "home"} onClick={() => setRoute("home")} />
            <NavBtn label="Mentors" active={route === "mentors"} onClick={() => setRoute("mentors")} />
            <NavBtn label="Skills" active={route === "skills"} onClick={() => setRoute("skills")} />
            <NavBtn label="Dashboard" active={route === "dashboard"} onClick={() => setRoute("dashboard")} />
            <NavBtn label="Contact" active={route === "contact"} onClick={() => setRoute("contact")} />
          </nav>
          <div className="flex items-center gap-2">
            <ThemeSwitch dark={dark} setDark={setDark} />
            <ApplyDialog />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {route === "home" && <Home key="home" goMentors={() => setRoute("mentors")} />}
          {route === "mentors" && <Mentors key="mentors" />}
          {route === "skills" && <Skills key="skills" />}
          {route === "dashboard" && <Dashboard key="dashboard" />}
          {route === "contact" && <Contact key="contact" />}
        </AnimatePresence>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} SkillDossier.io — Empowering growth with mentors.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="inline-flex items-center gap-1 hover:underline"><Linkedin className="h-4 w-4" />LinkedIn</a>
            <a href="#" className="inline-flex items-center gap-1 hover:underline"><Github className="h-4 w-4" />GitHub</a>
            <a href="#" className="inline-flex items-center gap-1 hover:underline"><Globe className="h-4 w-4" />Website</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavBtn({ label, active, onClick }) {
  return (
    <Button variant={active ? "default" : "ghost"} className="rounded-2xl" onClick={onClick}>
      {label}
    </Button>
  );
}

function ThemeSwitch({ dark, setDark }) {
  return (
    <Button variant="outline" className="rounded-2xl" onClick={() => setDark(!dark)} aria-label="Toggle theme">
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}

function Home({ goMentors }) {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }} className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">Grow faster with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">mentorship</span>.</h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">SkillDossier connects learners and mentors with a simple, learner‑focused experience. Build skills, get guidance, and become future‑ready.</p>
        <div className="mt-6 flex gap-3">
          <Button size="lg" className="rounded-2xl" onClick={goMentors}>Find a mentor <ArrowRight className="ml-2 h-4 w-4" /></Button>
          <Button size="lg" variant="outline" className="rounded-2xl">Explore skills</Button>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-4">
          <Stat number="2k+" label="Learners helped" />
          <Stat number="500+" label="Live sessions" />
          <Stat number="4.8/5" label="Avg rating" />
        </div>
      </div>
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 blur-2xl rounded-3xl" aria-hidden />
        <Card className="relative rounded-3xl">
          <CardHeader>
            <CardTitle>Career pathway</CardTitle>
            <CardDescription>Student → Learner → Intern → Employee</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="grid grid-cols-1 gap-4">
              {["Student", "Learner", "Intern", "Employee"].map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-2xl bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-sm font-semibold">{i + 1}</div>
                  <div>
                    <p className="font-medium">{step}</p>
                    <p className="text-sm text-zinc-500">Guidance, projects, interview prep, and continuous upskilling.</p>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
}

function Stat({ number, label }) {
  return (
    <div>
      <p className="text-2xl font-bold">{number}</p>
      <p className="text-sm text-zinc-500">{label}</p>
    </div>
  );
}

function Mentors() {
  const { bookmarks, toggle } = useLocalBookmarks();
  const [query, setQuery] = useState("");
  const [skill, setSkill] = useState("All");
  const [sort, setSort] = useState("top");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let res = MENTORS.filter((m) =>
      (m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q)) &&
      (skill === "All" || m.expertise.includes(skill))
    );
    if (sort === "price") res = res.sort((a, b) => a.price - b.price);
    if (sort === "sessions") res = res.sort((a, b) => b.sessions - a.sessions);
    if (sort === "top") res = res.sort((a, b) => b.rating - a.rating);
    return res;
  }, [query, skill, sort]);

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
        <div className="flex-1 flex items-center gap-2">
          <div className="relative w-full">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <Input aria-label="Search mentors" placeholder="Search mentors, roles…" className="pl-9 rounded-2xl" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Button variant="outline" className="rounded-2xl hidden sm:inline-flex" onClick={() => setShowFilters(true)}>
            <SlidersHorizontal className="h-4 w-4 mr-2" />Filters
          </Button>
        </div>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-[200px] rounded-2xl" aria-label="Sort mentors">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="top">Top rated</SelectItem>
            <SelectItem value="price">Lowest price</SelectItem>
            <SelectItem value="sessions">Most sessions</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Filters Drawer (mobile) */}
      <AnimatePresence>
        {showFilters && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 md:hidden" onClick={() => setShowFilters(false)}>
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 260, damping: 30 }} className="absolute right-0 top-0 h-full w-80 bg-white dark:bg-zinc-900 p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2"><Filter className="h-4 w-4" /> Filters</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)} aria-label="Close filters"><X className="h-4 w-4" /></Button>
              </div>
              <Filters skill={skill} setSkill={setSkill} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid md:grid-cols-[240px_1fr] gap-6">
        <aside className="hidden md:block">
          <Card className="rounded-3xl sticky top-24">
            <CardHeader>
              <CardTitle className="text-base">Filters</CardTitle>
              <CardDescription>Refine by expertise</CardDescription>
            </CardHeader>
            <CardContent>
              <Filters skill={skill} setSkill={setSkill} />
            </CardContent>
          </Card>
        </aside>
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((m) => (
            <MentorCard key={m.id} m={m} bookmarked={bookmarks.includes(m.id)} onBookmark={() => toggle(m.id)} />
          ))}
        </section>
      </div>
    </motion.section>
  );
}

function Filters({ skill, setSkill }) {
  return (
    <div className="space-y-3">
      <Select value={skill} onValueChange={setSkill}>
        <SelectTrigger className="rounded-2xl" aria-label="Filter by skill">
          <SelectValue placeholder="By skill" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All skills</SelectItem>
          {SKILLS.map((s) => (
            <SelectItem value={s} key={s}>{s}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs text-zinc-500">Tip: combine search + filters to find the perfect mentor.</p>
    </div>
  );
}

function MentorCard({ m, bookmarked, onBookmark }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <Card className="rounded-3xl h-full flex flex-col">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={m.avatar} alt={m.name} />
                <AvatarFallback>{m.name.split(" ").map((p) => p[0]).join("")}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-base">{m.name}</CardTitle>
                <CardDescription className="line-clamp-1">{m.role}</CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="icon" aria-label={bookmarked ? "Remove bookmark" : "Bookmark mentor"} onClick={onBookmark}>
              {bookmarked ? <BookmarkCheck className="h-5 w-5 text-indigo-500" /> : <Bookmark className="h-5 w-5" />}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="text-sm flex-1">
          <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-300">
            <span className="inline-flex items-center gap-1"><Star className="h-4 w-4" />{m.rating} ({m.reviews})</span>
            <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{m.location}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {m.expertise.map((e) => (
              <Badge key={e} variant="secondary" className="rounded-2xl">{e}</Badge>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xl font-semibold">₹{m.price}</p>
              <p className="text-xs text-zinc-500">per session</p>
            </div>
            <div>
              <p className="text-xl font-semibold">{m.sessions}</p>
              <p className="text-xs text-zinc-500">sessions</p>
            </div>
            <div>
              <p className="text-xl font-semibold">{m.expertise.length}</p>
              <p className="text-xs text-zinc-500">skills</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button className="rounded-2xl flex-1">Book session</Button>
          <Button variant="outline" className="rounded-2xl"><ArrowRight className="h-4 w-4" /></Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

function Skills() {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
      <Tabs defaultValue="catalog" className="w-full">
        <TabsList className="rounded-2xl">
          <TabsTrigger className="rounded-2xl" value="catalog">Skill Catalog</TabsTrigger>
          <TabsTrigger className="rounded-2xl" value="tracks">Learning Tracks</TabsTrigger>
        </TabsList>
        <TabsContent value="catalog" className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((s) => (
              <Card key={s} className="rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-base">{s}</CardTitle>
                  <CardDescription>Curated resources & mentors</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="outline" className="rounded-2xl">Explore</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="tracks" className="mt-6">
          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle>Frontend Developer Track</CardTitle>
              <CardDescription>HTML → CSS → JavaScript → React → Next.js → System Design</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">A clear path from fundamentals to production-grade apps. Build projects, get reviews, and mock interviews.</p>
                <ul className="mt-4 space-y-2 text-sm list-disc pl-5">
                  <li>Weekly mentor checkpoints</li>
                  <li>Project-based learning</li>
                  <li>Interview prep & code reviews</li>
                </ul>
              </div>
              <div>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SKILL_PROGRESS}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.section>
  );
}

function Dashboard() {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="grid lg:grid-cols-3 gap-6">
      <Card className="rounded-3xl lg:col-span-2">
        <CardHeader>
          <CardTitle>Your Learning Overview</CardTitle>
          <CardDescription>Track progress and upcoming sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            <Metric label="Weekly goal" value="5 hrs" progress={70} />
            <Metric label="Lessons done" value="12" progress={55} />
            <Metric label="Practice streak" value="7 days" progress={80} />
          </div>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SKILL_PROGRESS}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl">
        <CardHeader>
          <CardTitle>Upcoming</CardTitle>
          <CardDescription>Sessions & reminders</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[{ t: "System Design 101", d: "Wed, 4 Sep · 7:00 PM" }, { t: "React Patterns", d: "Fri, 6 Sep · 6:30 PM" }].map((e) => (
            <div key={e.t} className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <p className="font-medium">{e.t}</p>
              <p className="text-xs text-zinc-500">{e.d}</p>
            </div>
          ))}
        </CardContent>
        <CardFooter>
          <Button className="rounded-2xl w-full">Schedule new</Button>
        </CardFooter>
      </Card>
    </motion.section>
  );
}

function Metric({ label, value, progress }) {
  return (
    <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800">
      <p className="text-sm text-zinc-500">{label}</p>
      <p className="text-xl font-semibold mt-1">{value}</p>
      <Progress value={progress} className="mt-3" />
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Please fill the required fields");
      return;
    }
    toast.success("Thanks! We'll get back to you.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="grid md:grid-cols-2 gap-8">
      <div>
        <h2 className="text-3xl font-bold">Let's talk</h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">Questions about mentorship, partnerships, or enterprise programs? Send a message.</p>
        <ul className="mt-6 space-y-2 text-sm">
          <li className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> hello@skilldossier.io</li>
          <li className="inline-flex items-center gap-2"><Phone className="h-4 w-4" /> +91 98765 43210</li>
          <li className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> Remote‑first, India</li>
        </ul>
      </div>
      <form onSubmit={submit} className="bg-white dark:bg-zinc-950 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Name *</Label>
          <Input id="name" name="name" value={form.name} onChange={onChange} className="rounded-2xl" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" value={form.email} onChange={onChange} className="rounded-2xl" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" value={form.phone} onChange={onChange} className="rounded-2xl" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" name="message" value={form.message} onChange={onChange} className="rounded-2xl" rows={4} />
        </div>
        <Button type="submit" className="rounded-2xl">Send</Button>
      </form>
    </motion.section>
  );
}

function ApplyDialog() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({ name: "", email: "", track: "Frontend" });

  const submit = () => {
    if (!data.name || !data.email) return;
    setOpen(false);
    toast.success("Application submitted! We will contact you shortly.");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-2xl">Apply</Button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl">
        <DialogHeader>
          <DialogTitle>Quick Apply</DialogTitle>
          <DialogDescription>Tell us a bit about you and your interests.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="aname">Name</Label>
            <Input id="aname" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} className="rounded-2xl" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="aemail">Email</Label>
            <Input id="aemail" type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} className="rounded-2xl" />
          </div>
          <div className="grid gap-2">
            <Label>Track</Label>
            <Select value={data.track} onValueChange={(v) => setData({ ...data, track: v })}>
              <SelectTrigger className="rounded-2xl"><SelectValue placeholder="Select a track" /></SelectTrigger>
              <SelectContent>
                {[
                  "Frontend",
                  "Backend",
                  "Full‑stack",
                  "Data Science",
                  "Cloud & DevOps",
                  "Cybersecurity",
                ].map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={submit} className="rounded-2xl">Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Default export so Canvas can render it
export default function App() {
  return <Shell />;
}

/**
README (add this to your repository root as README.md)

# SkillDossier.io (Frontend Demo)

Responsive, modern UI for a mentorship platform connecting learners with mentors. Built with **React**, **TailwindCSS**, **shadcn/ui**, **Framer Motion**, and **Recharts**.

## Features
- Mentor directory with search, filter, sort, bookmarking (localStorage)
- Dashboard-style UI with progress metrics and charts
- Skill catalog & learning track preview
- Contact form + quick apply modal (frontend only)
- Fully responsive, accessible, and keyboard navigable
- Light/Dark theme toggle
- Smooth animations

## Tech Stack
- React (Vite or Next.js)
- TailwindCSS
- shadcn/ui + lucide-react icons
- Framer Motion
- Recharts

## Getting Started (Vite)
```bash
npm create vite@latest skilldossier -- --template react
cd skilldossier
npm i tailwindcss postcss autoprefixer framer-motion recharts lucide-react class-variance-authority tailwind-merge @radix-ui/react-icons sonner
npx tailwindcss init -p
```
Configure **tailwind.config.js** `content` to include `./index.html`, `./src/**/*.{js,ts,jsx,tsx}`.

Create `src/App.jsx` and paste the component from this canvas. Add Tailwind base to `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
Run:
```bash
npm run dev
```

## Getting Started (Next.js + shadcn)
```bash
npx create-next-app@latest skilldossier --ts --eslint --tailwind --app --src-dir
cd skilldossier
npm i framer-motion recharts sonner lucide-react
# (Optional) install shadcn/ui components per docs
```
Replace `app/page.tsx` with the component from this canvas and ensure the Tailwind & shadcn styles are configured.

## Deploy
- **Vercel**: connect the repo and deploy main branch
- **Netlify**: new site from Git, build `npm run build`, publish `dist` (Vite) or `.next` (Next)
- **GitHub Pages (Vite)**: `npm run build && npm run preview` locally; use gh-pages for static hosting

## Screenshots
Add screenshots of key pages: Home, Mentors, Dashboard, Skills.

## Accessibility
- Semantic HTML, labeled controls, keyboard focusable components
- Color‑contrast aware dark mode

## License
MIT
*/
