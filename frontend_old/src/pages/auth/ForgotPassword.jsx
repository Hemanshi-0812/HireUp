import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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

const forgotSchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
});

const ForgotPassword = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(forgotSchema),
    });

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            const res = await api.post('/auth/forgot-password', data);
            toast.success(res.data.message || "Reset link sent!");
            setIsSent(true);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to send reset email.');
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
                <h2 className="text-3xl font-bold tracking-tight mb-2">Reset password</h2>
                <p className="text-muted-foreground">
                    Enter your email to receive a password reset link.
                </p>
            </div>

            {isSent ? (
                <div className="space-y-6">
                    <div className="bg-primary/10 border border-primary text-primary-foreground p-4 rounded-xl mb-6">
                        <p className="text-primary font-medium">Check your email for a link to reset your password. If it doesn't appear within a few minutes, check your spam folder.</p>
                    </div>
                    <Link to="/login" className="block w-full">
                        <Button className="w-full" variant="outline">Back to login</Button>
                    </Link>
                </div>
            ) : (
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

                    <Button type="submit" className="w-full mt-2" disabled={isLoading} variant="gradient">
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Sending link...
                            </>
                        ) : (
                            "Send Reset Link"
                        )}
                    </Button>

                    <p className="mt-8 text-center text-sm text-muted-foreground">
                        Remember your password?{' '}
                        <Link to="/login" className="font-semibold text-primary hover:underline underline-offset-4">
                            Sign in
                        </Link>
                    </p>
                </form>
            )}
        </motion.div>
    );
};

export default ForgotPassword;
