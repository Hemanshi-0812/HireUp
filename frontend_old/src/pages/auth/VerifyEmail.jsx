import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const verifySchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    otp: z.string().length(6, { message: "OTP must be exactly 6 digits" }),
});

const VerifyEmail = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(verifySchema),
    });

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            await api.post('/auth/verify-email', data);
            toast.success("Email verified successfully! You can now login.");
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Verification failed. Please check your OTP.');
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
                <h2 className="text-3xl font-bold tracking-tight mb-2">Verify your email</h2>
                <p className="text-muted-foreground">
                    We sent a 6-digit code to your email address.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
                    <Label htmlFor="otp">6-Digit Code</Label>
                    <Input
                        id="otp"
                        type="text"
                        placeholder="123456"
                        maxLength={6}
                        className={`text-center tracking-widest text-lg ${errors.otp ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        {...register("otp")}
                    />
                    {errors.otp && (
                        <p className="text-sm text-destructive mt-1">{errors.otp.message}</p>
                    )}
                </div>

                <Button type="submit" className="w-full mt-2" disabled={isLoading} variant="gradient">
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Verifying...
                        </>
                    ) : (
                        "Verify Email"
                    )}
                </Button>
            </form>

            <p className="mt-8 text-center text-sm text-muted-foreground">
                Didn't receive the code?{' '}
                <button type="button" className="font-semibold text-primary hover:underline underline-offset-4" onClick={() => toast.info("Resend functionality coming soon.")}>
                    Resend
                </button>
            </p>
        </motion.div>
    );
};

export default VerifyEmail;
