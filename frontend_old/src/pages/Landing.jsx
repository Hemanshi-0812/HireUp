import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BrandHeroLogo = () => (
    <div className="flex items-center gap-3 rounded-3xl bg-white/90 p-4 shadow-2xl shadow-slate-900/5 ring-1 ring-slate-200/80 dark:bg-slate-900/90 dark:ring-slate-700/80">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-blue-700 text-white shadow-lg">
            <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" opacity="0.15" />
                <path d="M22 42C22 37.5817 25.5817 34 30 34H38C42.4183 34 46 37.5817 46 42" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path d="M28 26C28 22.6863 30.6863 20 34 20C37.3137 20 40 22.6863 40 26" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path d="M36 20L48 20L48 32" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M44 26L52 26" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
        </div>
        <div className="text-left">
            <p className="text-sm uppercase font-semibold tracking-[0.25em] text-slate-500 dark:text-slate-400">HireUp</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Find Talent. Build Future.</p>
        </div>
    </div>
);

const Landing = () => {
    return (
        <div className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <section className="relative overflow-hidden py-24">
                <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-sky-500/20 to-transparent" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <BrandHeroLogo />
                    <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-900/5 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
                            >
                                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-primary-600" />
                                Build smarter hiring at scale
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1, duration: 0.6 }}
                                className="mt-8 text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-6xl"
                            >
                                AI-powered talent matching for recruiters and candidates.
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2, duration: 0.6 }}
                                className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300"
                            >
                                HireUp helps companies find stronger matches faster, automates candidate screening, and delivers data-driven hiring insights all in one polished platform.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="mt-10 flex flex-wrap items-center gap-4"
                            >
                                <Link to="/register" className="inline-flex items-center justify-center rounded-full bg-primary-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-primary-500/20 transition hover:bg-primary-700">
                                    Get Started
                                </Link>
                                <a href="#features" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
                                    Learn More
                                </a>
                            </motion.div>

                            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <p className="text-4xl font-extrabold text-slate-900 dark:text-white">10k+</p>
                                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Active Candidates</p>
                                </div>
                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <p className="text-4xl font-extrabold text-slate-900 dark:text-white">500+</p>
                                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Top Companies</p>
                                </div>
                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <p className="text-4xl font-extrabold text-slate-900 dark:text-white">98%</p>
                                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Match Accuracy</p>
                                </div>
                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <p className="text-4xl font-extrabold text-slate-900 dark:text-white">24/7</p>
                                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">AI Assistance</p>
                                </div>
                            </div>
                        </div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.25, duration: 0.6 }}
                            className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-slate-100 p-6 shadow-2xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900"
                        >
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.12),_transparent_35%)]" />
                            <div className="relative rounded-[1.75rem] bg-white/90 p-8 shadow-xl shadow-slate-900/5 dark:bg-slate-950/95">
                                <div className="mb-6 flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-primary-600 text-white">
                                        <span className="text-xl font-bold">AI</span>
                                    </div>
                                    <div>
                                        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Intelligent talent hub</p>
                                        <p className="text-xl font-semibold text-slate-900 dark:text-white">Resume analysis & smart matching</p>
                                    </div>
                                </div>
                                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                                    <p>Automated candidate ranking from resumes and job descriptions.</p>
                                    <p>Interview question generation, skills extraction, and matching insights all in one place.</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section id="features" className="bg-slate-100 py-24 dark:bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-600">Why Choose HireUp</p>
                        <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">A complete recruiting experience powered by AI.</h2>
                        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400">From candidate sourcing to screening and analytics, HireUp gives recruiters and candidates a seamless path to better hiring decisions.</p>
                    </div>
                    <div className="mt-16 grid gap-8 lg:grid-cols-3">
                        {[
                            {
                                title: 'Smart matching',
                                description: 'Match candidates to roles using resume understanding, job semantics, and cultural fit signals.',
                                icon: '🧠',
                            },
                            {
                                title: 'Automated screening',
                                description: 'Speed up hiring with AI-generated assessments, interview guides, and candidate scoring.',
                                icon: '⚡',
                            },
                            {
                                title: 'Analytics & reporting',
                                description: 'Track pipeline health, hiring velocity, and match performance with clear dashboards.',
                                icon: '📊',
                            },
                        ].map((feature) => (
                            <div key={feature.title} className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
                                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-100 text-2xl shadow-sm dark:bg-slate-800">{feature.icon}</div>
                                <h3 className="mt-6 text-2xl font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                                <p className="mt-4 text-slate-600 dark:text-slate-400">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-600">Built for scale</p>
                            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">Recruit faster with trusted data and polished experiences.</h2>
                            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-400">HireUp is designed to support modern hiring teams with AI resume parsing, recruiter workflows, secure candidate profiles, and smart alerting for every role.</p>
                            <div className="mt-10 grid gap-6 sm:grid-cols-2">
                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <p className="text-3xl font-bold text-slate-950 dark:text-white">24/7</p>
                                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">AI Assistance</p>
                                </div>
                                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <p className="text-3xl font-bold text-slate-950 dark:text-white">98%</p>
                                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Match Accuracy</p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/30">
                            <div className="space-y-6">
                                <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
                                    <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Candidate success</p>
                                    <p className="mt-4 text-3xl font-semibold">"A seamless platform for finding my next opportunity."</p>
                                </div>
                                <div className="rounded-3xl bg-slate-900/80 p-6">
                                    <p className="text-slate-300">HireUp helped my team reduce screening time and close offers faster. The AI matching recommendations are accurate and easy to act on.</p>
                                </div>
                                <div className="rounded-3xl bg-slate-900/80 p-6">
                                    <p className="text-slate-300">Recruiter teams can now focus on high-potential candidates instead of manual resume reviews.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-slate-950 py-24 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-extrabold sm:text-4xl">Frequently Asked Questions</h2>
                    <div className="mt-12 space-y-6 text-left">
                        <div className="rounded-3xl bg-slate-900/80 p-8 shadow-xl">
                            <h3 className="text-2xl font-semibold">How does the AI matching work?</h3>
                            <p className="mt-4 text-slate-300">HireUp combines resume parsing, job description analysis, and skill matching to surface the best-fit candidates for every role.</p>
                        </div>
                        <div className="rounded-3xl bg-slate-900/80 p-8 shadow-xl">
                            <h3 className="text-2xl font-semibold">Is it free for candidates?</h3>
                            <p className="mt-4 text-slate-300">Yes — candidates can create a profile, upload resumes, and discover job matches at no cost.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-sm uppercase tracking-[0.3em] text-primary-600">Get started</p>
                    <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">Transform your hiring process with HireUp.</h2>
                    <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">Book a demo, invite your team, or create your first recruiter account today.</p>
                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Link to="/register" className="inline-flex items-center justify-center rounded-full bg-primary-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-primary-500/25 transition hover:bg-primary-700">Get Started</Link>
                        <a href="mailto:contact@hireup.com" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800">Contact Us</a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
