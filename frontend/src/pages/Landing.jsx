import React from 'react';
import { motion } from 'framer-motion';

<<<<<<< HEAD
const features = [
    {
        title: 'Smart Candidate Matching',
        description: 'AI matches applicants to roles using skills, experience, and intent so recruiters can focus on the best fit first.',
    },
    {
        title: 'Faster Screening',
        description: 'Automate resume review and ranking to move top talent through your pipeline without slowing down hiring.',
    },
    {
        title: 'Recruiter Insights',
        description: 'Understand hiring trends, application volume, and team performance with real-time dashboards and analytics.',
    },
];

const stats = [
    { value: '10k+', label: 'Active Candidates' },
    { value: '500+', label: 'Companies' },
    { value: '98%', label: 'Match Accuracy' },
    { value: '24/7', label: 'AI Support' },
];

const testimonials = [
    {
        quote: 'HireUp helped us reduce time-to-hire dramatically while keeping our recruiting process personal and efficient.',
        name: 'Aisha Khan',
        role: 'Head of Talent, NorthStar Labs',
    },
    {
        quote: 'I found the right role quickly because the platform surfaced the best opportunities based on my skills and goals.',
        name: 'Marcus Lee',
        role: 'Product Designer, Career Switcher',
    },
];

const Landing = () => {
    return (
        <div className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.18),_transparent_45%)]" />
                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mx-auto max-w-3xl text-center"
                    >
                        <span className="inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700 dark:border-primary-500/30 dark:bg-primary-500/10 dark:text-primary-300">
                            AI Hiring Platform
                        </span>
                        <h1 className="mt-8 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                            Build better teams with <span className="text-primary-600 dark:text-primary-400">smarter hiring</span>.
                        </h1>
                        <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
                            Connect top candidates to the right opportunities using AI-powered matching, recruiter insights, and streamlined hiring workflows.
                        </p>
                        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <a href="/register" className="rounded-md bg-primary-600 px-8 py-3 text-base font-semibold text-white transition hover:bg-primary-700">
                                Get Started
                            </a>
                            <a href="/contact" className="rounded-md border border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-900 transition hover:border-primary-500 hover:text-primary-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-primary-400 dark:hover:text-primary-400">
                                Contact Us
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section id="features" className="bg-white py-20 dark:bg-slate-900">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">Why HireUp</p>
                        <h2 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                            Hiring that feels fast, fair, and future-ready.
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        {features.map((feature) => (
                            <div key={feature.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-xl text-primary-700 dark:bg-primary-500/10 dark:text-primary-300">
                                    ✦
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{feature.title}</h3>
                                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-primary-600 py-20 text-white">
                <div className="mx-auto grid max-w-7xl gap-8 px-4 text-center sm:px-6 md:grid-cols-4 lg:px-8">
                    {stats.map((stat) => (
                        <div key={stat.label}>
                            <div className="text-4xl font-black md:text-5xl">{stat.value}</div>
                            <div className="mt-2 text-primary-100">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-slate-50 py-20 dark:bg-slate-950">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">Testimonials</p>
                        <h2 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white">Loved by teams and candidates alike</h2>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        {testimonials.map((item) => (
                            <div key={item.name} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                                <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">“{item.quote}”</p>
                                <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-700">
                                    <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
                                </div>
                            </div>
                        ))}
=======
const Landing = () => {
    return (
        <div className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl"
                >
                    AI-Powered <span className="text-primary-600">Talent Matching</span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="mt-6 max-w-2xl mx-auto text-xl text-slate-500 dark:text-slate-400"
                >
                    Connect with the right candidates and top companies instantly. HireUp uses cutting-edge AI to make recruitment smarter and faster.
                </motion.p>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="mt-10 flex justify-center gap-4"
                >
                    <a href="/register" className="bg-primary-600 text-white px-8 py-3 rounded-md font-medium hover:bg-primary-700 transition">Get Started</a>
                    <a href="#features" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 px-8 py-3 rounded-md font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition">Learn More</a>
                </motion.div>
            </section>

            {/* Features Section */}
            <section id="features" className="bg-white dark:bg-slate-800 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Why Choose HireUp?</h2>
                    </div>
                    <div className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-3">
                        <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-lg shadow-sm">
                            <h3 className="text-xl font-bold mb-2">Smart Matching</h3>
                            <p className="text-slate-600 dark:text-slate-400">Our AI analyzes resumes and job descriptions to find the perfect fit.</p>
                        </div>
                        <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-lg shadow-sm">
                            <h3 className="text-xl font-bold mb-2">Automated Screening</h3>
                            <p className="text-slate-600 dark:text-slate-400">Save hours with automated pre-screening interviews and assessments.</p>
                        </div>
                        <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-lg shadow-sm">
                            <h3 className="text-xl font-bold mb-2">Advanced Analytics</h3>
                            <p className="text-slate-600 dark:text-slate-400">Track hiring metrics and make data-driven recruitment decisions.</p>
                        </div>
>>>>>>> origin/vedi
                    </div>
                </div>
            </section>

<<<<<<< HEAD
            <section className="bg-white py-20 dark:bg-slate-900">
                <div className="mx-auto max-w-4xl rounded-3xl bg-slate-100 px-6 py-12 text-center dark:bg-slate-800 sm:px-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Ready to transform your hiring process?</h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
                        Book a quick demo and see how HireUp helps your team hire faster with less effort.
                    </p>
                    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                        <a href="/contact" className="rounded-md bg-primary-600 px-8 py-3 font-semibold text-white transition hover:bg-primary-700">
                            Contact Sales
                        </a>
                        <a href="/register" className="rounded-md border border-slate-300 bg-white px-8 py-3 font-semibold text-slate-900 transition hover:border-primary-500 hover:text-primary-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-primary-400 dark:hover:text-primary-400">
                            Join Now
                        </a>
                    </div>
=======
            {/* Statistics Section */}
            <section className="py-20 bg-primary-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-4xl font-extrabold">10k+</div>
                        <div className="mt-2 text-primary-100">Active Candidates</div>
                    </div>
                    <div>
                        <div className="text-4xl font-extrabold">500+</div>
                        <div className="mt-2 text-primary-100">Top Companies</div>
                    </div>
                    <div>
                        <div className="text-4xl font-extrabold">98%</div>
                        <div className="mt-2 text-primary-100">Match Accuracy</div>
                    </div>
                    <div>
                        <div className="text-4xl font-extrabold">24/7</div>
                        <div className="mt-2 text-primary-100">AI Assistance</div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold text-center mb-12">What Our Users Say</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                            <p className="italic text-slate-600 dark:text-slate-300">"HireUp cut our hiring time in half. The AI matching is incredibly accurate."</p>
                            <p className="mt-4 font-bold">- Tech Recruiter, Innovate Corp</p>
                        </div>
                        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                            <p className="italic text-slate-600 dark:text-slate-300">"I found my dream job within a week of signing up. The platform is seamless."</p>
                            <p className="mt-4 font-bold">- Software Engineer, Candidate</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="py-20 bg-white dark:bg-slate-800">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-bold">How does the AI matching work?</h3>
                            <p className="mt-2 text-slate-600 dark:text-slate-400">Our AI uses natural language processing to analyze skills, experience, and requirements to suggest the best matches.</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">Is it free for candidates?</h3>
                            <p className="mt-2 text-slate-600 dark:text-slate-400">Yes, HireUp is completely free for candidates looking for their next opportunity.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-extrabold mb-8">Ready to transform your hiring process?</h2>
                    <p className="mb-8 text-slate-600 dark:text-slate-400">Get in touch with our team to schedule a demo.</p>
                    <a href="mailto:contact@hireup.com" className="bg-primary-600 text-white px-8 py-3 rounded-md font-medium hover:bg-primary-700 transition">Contact Us</a>
>>>>>>> origin/vedi
                </div>
            </section>
        </div>
    );
};

export default Landing;
