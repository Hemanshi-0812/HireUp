import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">Contact us</p>
                    <h1 className="mt-4 text-4xl font-black text-slate-900 dark:text-white sm:text-5xl">
                        Let’s build better hiring together.
                    </h1>
                    <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-300">
                        Need a demo, want to ask a question, or need help with your hiring process? Our team is ready to help.
                    </p>

                    <div className="mt-10 space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Email</p>
                            <a href="mailto:hello@hireup.com" className="mt-2 block text-lg font-medium text-slate-900 hover:text-primary-600 dark:text-white dark:hover:text-primary-400">
                                hello@hireup.com
                            </a>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Phone</p>
                            <a href="tel:+1234567890" className="mt-2 block text-lg font-medium text-slate-900 hover:text-primary-600 dark:text-white dark:hover:text-primary-400">
                                +1 (234) 567-890
                            </a>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Office</p>
                            <p className="mt-2 text-lg text-slate-900 dark:text-white">45 Market Street, Suite 220, San Francisco, CA</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Send a message</h2>
                    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                        <div>
                            <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:ring-primary-500/20"
                                placeholder="Your name"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:ring-primary-500/20"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:ring-primary-500/20"
                                placeholder="Tell us how we can help"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white transition hover:bg-primary-700"
                        >
                            Send Message
                        </button>

                        {submitted && (
                            <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300">
                                Your message has been sent successfully.
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
