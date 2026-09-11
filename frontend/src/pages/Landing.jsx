import React from 'react';
import { motion } from 'framer-motion';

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
                    </div>
                </div>
            </section>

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
                </div>
            </section>
        </div>
    );
};

export default Landing;
