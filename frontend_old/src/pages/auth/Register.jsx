import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Loader2, User, Building2, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

const passwordValidation = z.string()
    .min(8, { message: "At least 8 characters" })
    .regex(/[A-Z]/, { message: "At least one uppercase letter" })
    .regex(/[a-z]/, { message: "At least one lowercase letter" })
    .regex(/[0-9]/, { message: "At least one number" })
    .regex(/[^A-Za-z0-9]/, { message: "At least one special character" });

const registerSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email({ message: "Invalid email address" }),
    password: passwordValidation,
    role: z.enum(["Candidate", "Recruiter", "Admin"]),
});

const Register = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            role: "Candidate"
        }
    });

    const selectedRole = watch("role");

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            const res = await api.post('/auth/register', data);
            login(res.data);
            toast.success("Account created successfully!");
            // Redirect to OTP verification instead of dashboard immediately
            navigate(`/verify-email`);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Registration failed. Please check your input.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full"
        >
            <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight mb-2">Create an account</h2>
                <p className="text-muted-foreground">
                    Join HireUp to find your dream job or ideal candidate.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                
                <div className="space-y-3 mb-6">
                    <Label>I am a...</Label>
                    <div className="grid grid-cols-2 gap-4">
                        <div 
                            onClick={() => setValue("role", "Candidate")}
                            className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center justify-center gap-2 transition-all duration-200 ${selectedRole === 'Candidate' ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/50 text-muted-foreground'}`}
                        >
                            <User size={24} />
                            <span className="font-semibold">Candidate</span>
                        </div>
                        <div 
                            onClick={() => setValue("role", "Recruiter")}
                            className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center justify-center gap-2 transition-all duration-200 ${selectedRole === 'Recruiter' ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/50 text-muted-foreground'}`}
                        >
                            <Building2 size={24} />
                            <span className="font-semibold">Recruiter</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                        id="name"
                        placeholder="John Doe"
                        className={errors.name ? "border-destructive focus-visible:ring-destructive" : ""}
                        {...register("name")}
                    />
                    {errors.name && (
                        <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Email address</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        className={errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
                        {...register("email")}
                    />
                    {errors.email && (
                        <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a password"
                            className={errors.password ? "border-destructive focus-visible:ring-destructive pr-10" : "pr-10"}
                            {...register("password")}
                        />
                        <button 
                            type="button" 
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                    {errors.password && (
                        <p className="text-sm text-destructive mt-1">{errors.password.message}</p>
                    )}
                </div>

                <Button type="submit" className="w-full mt-2" disabled={isLoading} variant="gradient">
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Creating account...
                        </>
                    ) : (
                        "Create account"
                    )}
                </Button>
            </form>

            <p className="mt-8 text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-primary hover:underline underline-offset-4">
                    Sign in
                </Link>
            </p>
        </motion.div>
    );
};

export default Register;
