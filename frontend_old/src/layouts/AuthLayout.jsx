import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AuthLayout = () => {
    return (
        <div className="min-h-screen flex w-full bg-background">
            {/* Left side - Decorative */}
            <div className="hidden lg:flex w-1/2 bg-slate-950 relative overflow-hidden flex-col justify-between p-12">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-900/20 z-0"></div>
                
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <motion.div 
                        animate={{ 
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{ 
                            duration: 15,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute -top-24 -left-24 w-96 h-96 bg-primary/30 rounded-full blur-3xl"
                    ></motion.div>
                    <motion.div 
                        animate={{ 
                            scale: [1, 1.5, 1],
                            opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{ 
                            duration: 20,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 2
                        }}
                        className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-indigo-600/20 rounded-full blur-3xl"
                    ></motion.div>
                </div>

                <div className="relative z-10">
                    <Link to="/" className="inline-flex items-center gap-3 text-white">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/30">
                            H
                        </div>
                        <span className="font-bold text-2xl tracking-tight">HireUp</span>
                    </Link>
                </div>

                <div className="relative z-10 text-white space-y-6 max-w-lg">
                    <h1 className="text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                        Discover your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">career move</span> powered by AI.
                    </h1>
                    <p className="text-lg text-slate-300">
                        Join thousands of professionals finding perfect job matches with our advanced ATS and skill-gap analysis.
                    </p>
                </div>

                <div className="relative z-10">
                    <div className="flex -space-x-4">
                        {[1,2,3,4].map((i) => (
                            <img key={i} className="w-12 h-12 rounded-full border-2 border-slate-950 shadow-md" src={`https://i.pravatar.cc/150?img=${i+10}`} alt="User avatar" />
                        ))}
                    </div>
                    <p className="mt-4 text-sm text-slate-400">Trusted by over <strong className="text-white">10,000+</strong> candidates worldwide.</p>
                </div>
            </div>

            {/* Right side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-background relative">
                <div className="absolute top-8 left-8 lg:hidden">
                    <Link to="/" className="inline-flex items-center gap-2 text-foreground">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center font-bold text-white shadow-md">
                            H
                        </div>
                        <span className="font-bold text-xl tracking-tight">HireUp</span>
                    </Link>
                </div>
                
                <div className="w-full max-w-md w-full">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
